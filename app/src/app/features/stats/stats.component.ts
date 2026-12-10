import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SubjectId } from '../../core/models/study.models';
import { PwaUpdateService } from '../../core/services/pwa-update.service';
import { StudyEngineService } from '../../core/services/study-engine.service';
import { ThemeService } from '../../core/services/theme.service';
import { LATIN_TERMS } from '../../data/curriculum.data';
import { MODULE_MAP, STUDY_MODULES } from '../../data/modules.data';
import { IconComponent } from '../../shared/components/icon.component';
import { ProgressBarComponent } from '../../shared/components/progress-bar.component';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [IconComponent, ProgressBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-4xl mx-auto space-y-5">
      <header class="flex items-center justify-between gap-3">
        <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Profil
        </h1>

        <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1">
          <button
            type="button"
            (click)="tab.set('stats')"
            class="rounded-lg px-3.5 py-1.5 text-xs font-bold transition min-h-[36px]"
            [class]="tab() === 'stats' ? 'bg-sky-800 text-white' : 'text-slate-600 dark:text-slate-300'"
          >
            Statisztika
          </button>
          <button
            type="button"
            (click)="tab.set('settings')"
            class="rounded-lg px-3.5 py-1.5 text-xs font-bold transition min-h-[36px]"
            [class]="tab() === 'settings' ? 'bg-sky-800 text-white' : 'text-slate-600 dark:text-slate-300'"
          >
            Beállítások
          </button>
        </div>
      </header>

      <!-- TAB 1: STATS -->
      @if (tab() === 'stats') {
        <section class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div class="text-xs font-semibold text-amber-600 dark:text-amber-400">Sorozat</div>
            <div class="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              {{ engine.streakDays() }} nap
            </div>
          </div>
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div class="text-xs font-semibold text-sky-800 dark:text-sky-400">Kártyák</div>
            <div class="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              {{ engine.totalCardsReviewed() }}
            </div>
          </div>
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div class="text-xs font-semibold text-teal-700 dark:text-teal-400">Latin</div>
            <div class="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              {{ engine.masteredLatinCount() }}<span class="text-sm text-slate-400">/{{ totalLatin }}</span>
            </div>
          </div>
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div class="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Készültség</div>
            <div class="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              {{ engine.overallMastery() }}%
            </div>
          </div>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- 7-Day Activity -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div class="flex items-center justify-between">
              <h2 class="text-sm font-extrabold text-slate-900 dark:text-white">Elmúlt 7 nap</h2>
              <span class="text-xs text-slate-400">{{ engine.totalGamesPlayed() }} játék</span>
            </div>
            <div class="grid grid-cols-7 gap-2 items-end h-32 pt-3">
              @for (day of recentDays(); track day.date) {
                <div class="flex flex-col items-center gap-1 h-full justify-end">
                  <span class="text-[11px] font-bold text-slate-500">{{ day.cards > 0 ? day.cards : '' }}</span>
                  <div class="w-full max-w-[30px] flex-1 flex items-end">
                    <div
                      class="w-full rounded-t-lg transition-all"
                      [class]="day.active ? 'bg-gradient-to-t from-sky-800 to-teal-500' : 'bg-slate-200/80 dark:bg-slate-800'"
                      [style.height.%]="barHeightPercent(day.cards, day.active)"
                    ></div>
                  </div>
                  <span class="text-xs font-semibold text-slate-500">{{ day.label }}</span>
                </div>
              }
            </div>
          </div>

          <!-- Per-module mastery -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h2 class="text-sm font-extrabold text-slate-900 dark:text-white">Modulok</h2>
            <div class="space-y-3">
              @for (row of moduleRows(); track row.meta.id) {
                <div class="space-y-1">
                  <div class="flex items-center justify-between text-xs">
                    <span class="font-bold text-slate-800 dark:text-slate-100">{{ row.meta.shortTitle }}</span>
                    <span class="font-bold text-sky-800 dark:text-teal-400">{{ row.summary.masteryPercent }}%</span>
                  </div>
                  <app-progress-bar
                    [value]="row.summary.masteryPercent"
                    heightClass="h-1.5"
                    [colorClass]="row.summary.masteryPercent >= 80 ? 'bg-emerald-600' : 'bg-sky-800 dark:bg-teal-500'"
                    [ariaLabel]="row.meta.shortTitle"
                  />
                </div>
              }
            </div>
          </div>
        </section>

        @if (engine.state().quizHistory.length > 0) {
          <section class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h2 class="text-sm font-extrabold text-slate-900 dark:text-white">Legutóbbi tesztek</h2>
            <div class="divide-y divide-slate-100 dark:divide-slate-800">
              @for (q of engine.state().quizHistory.slice(0, 5); track q.id) {
                <div class="py-2.5 flex items-center justify-between text-xs sm:text-sm">
                  <span class="font-semibold text-slate-800 dark:text-slate-200">{{ quizSubjectLabel(q.subjectId) }}</span>
                  <span class="font-extrabold text-sky-800 dark:text-teal-400">
                    {{ q.score }}/{{ q.total }} ({{ Math.round((q.score / q.total) * 100) }}%)
                  </span>
                </div>
              }
            </div>
          </section>
        }
      }

      <!-- TAB 2: SETTINGS & BACKUP -->
      @else {
        <section class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
            <div class="space-y-1.5">
              <label for="learner-name" class="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Név
              </label>
              <input
                id="learner-name"
                type="text"
                [value]="theme.userName()"
                (input)="theme.setUserName($any($event.target).value)"
                placeholder="pl. Nina"
                class="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white min-h-[42px]"
              />
            </div>

            <div class="flex items-center justify-between">
              <span class="text-sm font-bold text-slate-900 dark:text-white">Sötét mód</span>
              <button
                type="button"
                role="switch"
                [attr.aria-checked]="theme.isDark()"
                (click)="theme.toggleTheme()"
                class="relative inline-flex h-7 w-13 items-center rounded-full transition"
                [class]="theme.isDark() ? 'bg-teal-600' : 'bg-slate-300 dark:bg-slate-700'"
              >
                <span
                  class="inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition"
                  [class]="theme.isDark() ? 'translate-x-7' : 'translate-x-1'"
                ></span>
              </button>
            </div>

            <div class="space-y-2">
              <div class="text-sm font-bold text-slate-900 dark:text-white">Betűméret</div>
              <div class="grid grid-cols-3 gap-2">
                @for (opt of fontOptions; track opt.value) {
                  <button
                    type="button"
                    (click)="theme.setFontSize(opt.value)"
                    class="rounded-xl border py-2 text-xs font-bold transition min-h-[40px]"
                    [class]="
                      theme.fontSize() === opt.value
                        ? 'border-sky-800 bg-sky-800 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    "
                  >
                    {{ opt.label }}
                  </button>
                }
              </div>
            </div>

            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <label for="daily-goal" class="text-sm font-bold text-slate-900 dark:text-white">
                  Napi pakli
                </label>
                <span class="text-xs font-extrabold text-teal-700 dark:text-teal-400">
                  {{ theme.dailyCardGoal() }} kártya
                </span>
              </div>
              <input
                id="daily-goal"
                type="range"
                min="8"
                max="30"
                step="2"
                [value]="theme.dailyCardGoal()"
                (input)="theme.setDailyCardGoal(+$any($event.target).value)"
                class="w-full accent-teal-600"
              />
            </div>
          </div>

          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <!-- Auto-Save Live Status -->
            <div class="rounded-xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 space-y-1">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                  <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
                  Automatikus mentés aktív
                </span>
                @if (lastSavedTimeLabel()) {
                  <span class="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    {{ lastSavedTimeLabel() }}
                  </span>
                }
              </div>
              <p class="text-xs text-slate-600 dark:text-slate-300">
                Minden kártya, olvasási pont, 3D eredmény és beállítás azonnal mentődik erre az eszközre (helyi tár + IndexedDB).
              </p>
              @if (engine.persistentStorageGranted()) {
                <div class="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  Tartós tárhely védelem engedélyezve
                </div>
              }
            </div>

            <div class="space-y-2">
              <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500">
                Átköltözés másik eszközre (opcionális JSON)
              </h2>

              <div class="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  (click)="downloadBackup()"
                  class="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-800 hover:bg-sky-900 text-white px-3 py-3 text-xs font-bold min-h-[44px]"
                >
                  <app-icon name="download" sizeClass="w-4 h-4" />
                  <span>Export</span>
                </button>
                <label
                  class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-3 text-xs font-bold text-slate-800 dark:text-slate-100 cursor-pointer min-h-[44px]"
                >
                  <app-icon name="upload" sizeClass="w-4 h-4" />
                  <span>Import</span>
                  <input type="file" accept="application/json,.json" class="hidden" (change)="onImportFile($event)" />
                </label>
              </div>
            </div>

            @if (statusMessage(); as msg) {
              <div
                class="rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                [class]="
                  msg.ok
                    ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                "
              >
                {{ msg.text }}
              </div>
            }

            <div class="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 p-3.5 text-xs text-slate-600 dark:text-slate-300 space-y-1">
              <div class="font-bold text-teal-900 dark:text-teal-300">
                Offline PWA · {{ pwa.isOffline() ? 'Offline aktív' : 'Kész' }}
              </div>
              <div>iOS: Megosztás → Főképernyőhöz adás · Android: Telepítés</div>
            </div>

            <div class="pt-2 border-t border-slate-100 dark:border-slate-800">
              @if (!confirmReset()) {
                <button
                  type="button"
                  (click)="confirmReset.set(true)"
                  class="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                >
                  <app-icon name="trash" sizeClass="w-3.5 h-3.5" />
                  <span>Haladás nullázása</span>
                </button>
              } @else {
                <div class="flex items-center justify-between gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 p-2.5 text-xs">
                  <span class="font-bold text-rose-800 dark:text-rose-300">Biztosan törlöd?</span>
                  <div class="flex gap-1.5">
                    <button type="button" (click)="confirmReset.set(false)" class="rounded-lg bg-white dark:bg-slate-800 px-2.5 py-1 font-semibold">
                      Mégse
                    </button>
                    <button type="button" (click)="resetNow()" class="rounded-lg bg-rose-600 text-white px-2.5 py-1 font-bold">
                      Törlés
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>
        </section>
      }
    </div>
  `,
})
export class StatsComponent {
  protected readonly engine = inject(StudyEngineService);
  protected readonly theme = inject(ThemeService);
  protected readonly pwa = inject(PwaUpdateService);
  protected readonly Math = Math;

  protected readonly tab = signal<'stats' | 'settings'>('stats');
  protected readonly totalLatin = LATIN_TERMS.length;
  protected readonly confirmReset = signal(false);
  protected readonly statusMessage = signal<{ ok: boolean; text: string } | null>(null);

  protected readonly fontOptions: { value: 'sm' | 'md' | 'lg'; label: string }[] = [
    { value: 'sm', label: 'Kicsi' },
    { value: 'md', label: 'Normál' },
    { value: 'lg', label: 'Nagy' },
  ];

  protected readonly lastSavedTimeLabel = computed(() => {
    const iso = this.engine.lastSavedAt();
    if (!iso) return null;
    try {
      return new Date(iso).toLocaleTimeString('hu-HU', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
    } catch {
      return null;
    }
  });

  protected readonly recentDays = computed(() => this.engine.getRecentDaysActivity(7));
  protected readonly maxDailyCards = computed(() =>
    Math.max(10, ...this.recentDays().map((d) => d.cards)),
  );

  protected readonly moduleRows = computed(() => {
    const summaries = this.engine.moduleMastery();
    return STUDY_MODULES.map((meta) => ({
      meta,
      summary: summaries.find((s) => s.subjectId === meta.id)!,
    }));
  });

  protected barHeightPercent(cards: number, active: boolean): number {
    if (!active) return 8;
    if (cards === 0) return 20;
    return Math.max(18, Math.round((cards / this.maxDailyCards()) * 100));
  }

  protected quizSubjectLabel(id: SubjectId | 'all'): string {
    if (id === 'all') return 'Vegyes próbavizsga';
    return MODULE_MAP[id]?.shortTitle ?? id;
  }

  protected downloadBackup(): void {
    const bundle = this.engine.exportData();
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fitcoach-study-backup-${this.engine.todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.statusMessage.set({ ok: true, text: 'Mentés letöltve!' });
  }

  protected onImportFile(ev: Event): void {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const res = this.engine.importData(content);
      this.statusMessage.set({ ok: res.ok, text: res.message });
      input.value = '';
    };
    reader.readAsText(file);
  }

  protected resetNow(): void {
    this.engine.resetAllProgress();
    this.confirmReset.set(false);
    this.statusMessage.set({ ok: true, text: 'Előzmények törölve.' });
  }
}
