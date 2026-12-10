import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudyEngineService } from '../../core/services/study-engine.service';
import { ThemeService } from '../../core/services/theme.service';
import { LATIN_TERMS } from '../../data/curriculum.data';
import { MODULE_MAP, STUDY_MODULES } from '../../data/modules.data';
import { IconComponent } from '../../shared/components/icon.component';
import { ProgressBarComponent } from '../../shared/components/progress-bar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, IconComponent, ProgressBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-4xl mx-auto space-y-6">
      <!-- Lean Greeting Row -->
      <header class="flex items-center justify-between gap-3">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            {{ todayFormatted() }}
          </p>
          <h1 class="mt-0.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {{ greetingText() }}
          </h1>
        </div>

        <div class="flex items-center gap-2">
          <span
            class="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-900/60 px-3 py-1.5 text-xs font-bold text-amber-800 dark:text-amber-300"
          >
            <app-icon name="flame" sizeClass="w-3.5 h-3.5 text-amber-500" />
            {{ engine.streakDays() }} nap
          </span>
          <span
            class="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1.5 text-xs font-bold text-sky-900 dark:text-sky-300"
          >
            {{ engine.overallMastery() }}% kész
          </span>
        </div>
      </header>

      <!-- Focused Hero: Napi Zsebpakli -->
      <section
        class="rounded-3xl bg-gradient-to-br from-sky-900 via-sky-800 to-teal-700 text-white p-5 sm:p-7 shadow-md"
      >
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div class="space-y-3 flex-1">
            <div class="flex items-center gap-2 text-xs font-semibold text-teal-100">
              <span>Napi Zsebpakli</span>
              <span>·</span>
              <span>{{ goal().cardsDone }}/{{ goal().cardsGoal }} kártya</span>
              @if (goal().completed) {
                <span class="rounded-full bg-emerald-400/25 px-2 py-0.5 text-emerald-100 font-bold">
                  Kész ✓
                </span>
              }
            </div>

            <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">
              @if (goal().completed) {
                Mai cél teljesítve!
              } @else if (goal().cardsDone > 0) {
                Még {{ goal().remainingCards }} kártya van hátra
              } @else {
                Indítsd a mai {{ goal().cardsGoal }} kártyát
              }
            </h2>

            <div class="h-2 w-full max-w-md overflow-hidden rounded-full bg-white/20">
              <div
                class="h-full rounded-full transition-all duration-500"
                [class]="goal().completed ? 'bg-emerald-400' : 'bg-teal-300'"
                [style.width.%]="goal().percent"
              ></div>
            </div>
          </div>

          <div class="flex sm:flex-col gap-2 shrink-0">
            <a
              routerLink="/flashcards"
              [queryParams]="{ mode: 'daily' }"
              class="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-2xl bg-white text-sky-900 hover:bg-sky-50 px-5 py-3 text-sm font-extrabold shadow-xs transition min-h-[46px]"
            >
              <app-icon name="play" sizeClass="w-4 h-4" />
              <span>Indítás</span>
            </a>
            <a
              routerLink="/flashcards"
              [queryParams]="{ tab: 'quiz' }"
              class="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-2xl bg-white/15 hover:bg-white/25 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition min-h-[44px]"
            >
              <app-icon name="clipboard" sizeClass="w-4 h-4" />
              <span>Vizsgateszt</span>
            </a>
          </div>
        </div>
      </section>

      <!-- 3 Lean Quick Action Tiles -->
      <section class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <a
          routerLink="/anatomia-3d"
          class="group rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-teal-50/40 dark:bg-teal-950/20 p-4 flex items-center justify-between gap-3 hover:border-teal-500 transition"
        >
          <div class="flex items-center gap-3 min-w-0">
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white"
            >
              <app-icon name="bone" sizeClass="w-5 h-5" />
            </div>
            <div class="min-w-0">
              <div class="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                Anatomia 3D
              </div>
              <div class="text-xs text-slate-500 dark:text-slate-400 truncate">
                3D Testtérkép játék
              </div>
            </div>
          </div>
          <app-icon
            name="chevron-right"
            sizeClass="w-4 h-4 text-slate-400 group-hover:text-teal-600 shrink-0"
          />
        </a>

        <a
          routerLink="/latin-game"
          class="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-3 hover:border-teal-500 transition"
        >
          <div class="flex items-center gap-3 min-w-0">
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300"
            >
              <app-icon name="sparkles" sizeClass="w-5 h-5" />
            </div>
            <div class="min-w-0">
              <div class="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                Anatomia Latina
              </div>
              <div class="text-xs text-slate-500 dark:text-slate-400 truncate">
                {{ engine.masteredLatinCount() }}/{{ totalLatinTerms }} latin szó
              </div>
            </div>
          </div>
          <app-icon
            name="chevron-right"
            sizeClass="w-4 h-4 text-slate-400 group-hover:text-teal-600 shrink-0"
          />
        </a>

        @if (engine.lastRead(); as last) {
          <a
            [routerLink]="['/library', last.subjectId, last.chapterId]"
            class="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-3 hover:border-sky-500 transition"
          >
            <div class="flex items-center gap-3 min-w-0">
              <div
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300"
              >
                <app-icon name="book" sizeClass="w-5 h-5" />
              </div>
              <div class="min-w-0">
                <div class="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                  {{ last.chapterTitle }}
                </div>
                <div class="text-xs text-slate-500 dark:text-slate-400 truncate">
                  Folytatás · {{ moduleShort(last.subjectId) }}
                </div>
              </div>
            </div>
            <app-icon
              name="chevron-right"
              sizeClass="w-4 h-4 text-slate-400 group-hover:text-sky-700 shrink-0"
            />
          </a>
        } @else {
          <a
            routerLink="/library"
            class="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-3 hover:border-sky-500 transition"
          >
            <div class="flex items-center gap-3 min-w-0">
              <div
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300"
              >
                <app-icon name="book" sizeClass="w-5 h-5" />
              </div>
              <div class="min-w-0">
                <div class="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                  Eredeti jegyzetek
                </div>
                <div class="text-xs text-slate-500 dark:text-slate-400 truncate">
                  5 tantárgy · szótár
                </div>
              </div>
            </div>
            <app-icon
              name="chevron-right"
              sizeClass="w-4 h-4 text-slate-400 group-hover:text-sky-700 shrink-0"
            />
          </a>
        }
      </section>

      <!-- Practice Reminder (only if hard cards exist) -->
      @if (engine.hardCards().length > 0) {
        <a
          routerLink="/flashcards"
          [queryParams]="{ mode: 'hard' }"
          class="flex items-center justify-between gap-3 rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 px-4 py-3.5 hover:border-amber-400 transition"
        >
          <div class="flex items-center gap-3 text-sm font-bold text-amber-900 dark:text-amber-300">
            <app-icon name="rotate" sizeClass="w-4 h-4 shrink-0" />
            <span>{{ engine.hardCards().length }} gyakorlandó kártya vár átnézésre</span>
          </div>
          <app-icon name="chevron-right" sizeClass="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
        </a>
      }

      <!-- Lean 5-Module Mastery List -->
      <section class="space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-base font-extrabold text-slate-900 dark:text-white">Tantárgyak</h2>
          <a routerLink="/stats" class="text-xs font-semibold text-sky-800 dark:text-teal-400 hover:underline">
            Statisztika →
          </a>
        </div>

        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
          @for (item of moduleCards(); track item.meta.id) {
            <div class="p-4 flex items-center justify-between gap-4">
              <a
                [routerLink]="['/library', item.meta.id]"
                class="flex items-center gap-3.5 min-w-0 flex-1 group"
              >
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  [class]="item.meta.badgeClasses"
                >
                  <app-icon [name]="item.meta.icon" sizeClass="w-5 h-5" />
                </div>
                <div class="min-w-0 flex-1 space-y-1.5">
                  <div class="flex items-center justify-between gap-2">
                    <span
                      class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-800 dark:group-hover:text-teal-400 truncate transition"
                    >
                      {{ item.meta.shortTitle }}
                    </span>
                    <span class="text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0">
                      {{ item.summary.masteryPercent }}%
                    </span>
                  </div>
                  <app-progress-bar
                    [value]="item.summary.masteryPercent"
                    heightClass="h-1.5"
                    [colorClass]="
                      item.summary.masteryPercent >= 80
                        ? 'bg-emerald-600 dark:bg-emerald-500'
                        : 'bg-sky-800 dark:bg-teal-500'
                    "
                    [ariaLabel]="item.meta.shortTitle + ' készültség'"
                  />
                </div>
              </a>

              <a
                routerLink="/flashcards"
                [queryParams]="{ subject: item.meta.id }"
                class="shrink-0 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-sky-800 hover:text-white dark:hover:bg-teal-600 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 transition min-h-[38px] inline-flex items-center"
              >
                Kártyák
              </a>
            </div>
          }
        </div>
      </section>
    </div>
  `,
})
export class DashboardComponent {
  protected readonly engine = inject(StudyEngineService);
  protected readonly theme = inject(ThemeService);

  protected readonly totalLatinTerms = LATIN_TERMS.length;
  protected readonly goal = this.engine.dailyGoalProgress;

  protected readonly greetingText = computed(() => {
    const hour = new Date().getHours();
    const name = this.theme.userName();
    const prefix = hour < 11 ? 'Jó reggelt' : hour < 18 ? 'Szia' : 'Szép estét';
    return name ? `${prefix}, ${name}!` : `${prefix}!`;
  });

  protected readonly todayFormatted = computed(() => {
    try {
      return new Intl.DateTimeFormat('hu-HU', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }).format(new Date());
    } catch {
      return 'Mai nap';
    }
  });

  protected readonly moduleCards = computed(() => {
    const summaries = this.engine.moduleMastery();
    return STUDY_MODULES.map((meta) => ({
      meta,
      summary: summaries.find((s) => s.subjectId === meta.id)!,
    }));
  });

  protected moduleShort(id: keyof typeof MODULE_MAP): string {
    return MODULE_MAP[id]?.shortTitle ?? id;
  }
}
