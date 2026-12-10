import { Injectable, signal } from '@angular/core';

const DB_NAME = 'fitcoach_study_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv';

/**
 * Dual-layer offline storage: synchronous localStorage for instant boot +
 * IndexedDB mirror + navigator.storage.persist() for bulletproof mobile PWA auto-save.
 */
@Injectable({ providedIn: 'root' })
export class StorageService {
  private dbPromise: Promise<IDBDatabase | null> | null = null;

  readonly lastSavedAt = signal<string | null>(null);
  readonly persistentStorageGranted = signal<boolean>(false);

  constructor() {
    void this.requestPersistentStorage();
  }

  private async requestPersistentStorage(): Promise<void> {
    if (typeof navigator === 'undefined' || !navigator.storage) return;
    try {
      if (navigator.storage.persisted) {
        const already = await navigator.storage.persisted();
        if (already) {
          this.persistentStorageGranted.set(true);
          return;
        }
      }
      if (navigator.storage.persist) {
        const granted = await navigator.storage.persist();
        this.persistentStorageGranted.set(granted);
      }
    } catch {
      // Silently ignore if unsupported in restricted browser contexts
    }
  }

  private openDb(): Promise<IDBDatabase | null> {
    if (this.dbPromise) return this.dbPromise;
    if (typeof indexedDB === 'undefined') {
      this.dbPromise = Promise.resolve(null);
      return this.dbPromise;
    }

    this.dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });

    return this.dbPromise;
  }

  readSync<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  async readAsync<T>(key: string): Promise<T | null> {
    const db = await this.openDb();
    if (db) {
      try {
        const val = await new Promise<T | null>((resolve) => {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const store = tx.objectStore(STORE_NAME);
          const req = store.get(key);
          req.onsuccess = () => resolve((req.result as T) ?? null);
          req.onerror = () => resolve(null);
        });
        if (val !== null) return val;
      } catch {
        // Fallback to localStorage below
      }
    }
    return this.readSync<T>(key);
  }

  write<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      this.lastSavedAt.set(new Date().toISOString());
    } catch {
      // Ignore quota errors on localStorage; IndexedDB handles larger payloads
    }

    void this.openDb().then((db) => {
      if (!db) return;
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(value, key);
        if (!this.lastSavedAt()) {
          this.lastSavedAt.set(new Date().toISOString());
        }
      } catch {
        // Silently ignore IDB write error in restricted private browsing
      }
    });
  }

  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
    void this.openDb().then((db) => {
      if (!db) return;
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(key);
      } catch {
        // ignore
      }
    });
  }
}
