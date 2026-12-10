import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { UserSettings } from '../models/study.models';
import { StorageService } from './storage.service';

const SETTINGS_KEY = 'fitcoach_settings_v1';

const DEFAULT_SETTINGS: UserSettings = {
  userName: 'Nina',
  theme: 'light',
  fontSize: 'md',
  dailyCardGoal: 10,
};

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storage = inject(StorageService);

  private readonly _settings = signal<UserSettings>(this.loadInitialSettings());

  readonly settings = this._settings.asReadonly();
  readonly isDark = computed(() => this._settings().theme === 'dark');
  readonly fontSize = computed(() => this._settings().fontSize);
  readonly userName = computed(() => this._settings().userName);
  readonly dailyCardGoal = computed(() => this._settings().dailyCardGoal);

  constructor() {
    effect(() => {
      const current = this._settings();
      this.applyToDom(current);
      this.storage.write(SETTINGS_KEY, current);
    });

    // Hydrate settings from IndexedDB if localStorage was wiped
    if (!this.storage.readSync<Partial<UserSettings>>(SETTINGS_KEY)) {
      void this.storage.readAsync<Partial<UserSettings>>(SETTINGS_KEY).then((idb) => {
        if (idb && typeof idb === 'object') {
          this.importSettings(idb);
        }
      });
    }
  }

  private loadInitialSettings(): UserSettings {
    const saved = this.storage.readSync<Partial<UserSettings>>(SETTINGS_KEY);
    if (saved) {
      return {
        userName: typeof saved.userName === 'string' ? saved.userName : DEFAULT_SETTINGS.userName,
        theme: saved.theme === 'dark' ? 'dark' : 'light',
        fontSize: saved.fontSize === 'sm' || saved.fontSize === 'lg' ? saved.fontSize : 'md',
        dailyCardGoal:
          typeof saved.dailyCardGoal === 'number' && saved.dailyCardGoal >= 5 && saved.dailyCardGoal <= 40
            ? Math.round(saved.dailyCardGoal)
            : DEFAULT_SETTINGS.dailyCardGoal,
      };
    }
    const prefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    return {
      ...DEFAULT_SETTINGS,
      theme: prefersDark ? 'dark' : 'light',
    };
  }

  private applyToDom(s: UserSettings): void {
    if (typeof document === 'undefined') return;
    const html = document.documentElement;
    html.classList.toggle('dark', s.theme === 'dark');
    html.setAttribute('data-font-size', s.fontSize);

    const meta = document.querySelector('meta[name="theme-color"]:not([media])') as HTMLMetaElement | null;
    if (meta) {
      meta.content = s.theme === 'dark' ? '#0F172A' : '#075985';
    }
  }

  toggleTheme(): void {
    this._settings.update((s) => ({
      ...s,
      theme: s.theme === 'dark' ? 'light' : 'dark',
    }));
  }

  setTheme(theme: 'light' | 'dark'): void {
    this._settings.update((s) => ({ ...s, theme }));
  }

  setFontSize(fontSize: 'sm' | 'md' | 'lg'): void {
    this._settings.update((s) => ({ ...s, fontSize }));
  }

  setUserName(name: string): void {
    this._settings.update((s) => ({ ...s, userName: name.trim().slice(0, 32) }));
  }

  setDailyCardGoal(goal: number): void {
    const clamped = Math.max(5, Math.min(35, Math.round(goal)));
    this._settings.update((s) => ({ ...s, dailyCardGoal: clamped }));
  }

  importSettings(incoming: Partial<UserSettings>): void {
    this._settings.update((prev) => ({
      userName: typeof incoming.userName === 'string' ? incoming.userName.trim().slice(0, 32) : prev.userName,
      theme: incoming.theme === 'dark' || incoming.theme === 'light' ? incoming.theme : prev.theme,
      fontSize:
        incoming.fontSize === 'sm' || incoming.fontSize === 'md' || incoming.fontSize === 'lg'
          ? incoming.fontSize
          : prev.fontSize,
      dailyCardGoal:
        typeof incoming.dailyCardGoal === 'number' && incoming.dailyCardGoal >= 5 && incoming.dailyCardGoal <= 40
          ? Math.round(incoming.dailyCardGoal)
          : prev.dailyCardGoal,
    }));
  }
}
