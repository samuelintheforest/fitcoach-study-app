import { ChangeDetectionStrategy, Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs/operators';
import { CalloutType, LatinTerm, StudyChapter, SubjectId } from '../../core/models/study.models';
import { StudyEngineService } from '../../core/services/study-engine.service';
import {
  CHAPTERS_BY_SUBJECT,
  FLASHCARDS_BY_SUBJECT,
  QUIZZES_BY_SUBJECT,
} from '../../data/curriculum.data';
import { MODULE_MAP, STUDY_MODULES } from '../../data/modules.data';
import { IconComponent, IconName } from '../../shared/components/icon.component';
import { LatinTooltipComponent } from '../../shared/components/latin-tooltip.component';
import { ProgressBarComponent } from '../../shared/components/progress-bar.component';
import { RichTextComponent } from '../../shared/components/rich-text.component';

@Component({
  selector: 'app-library',
  standalone: true,
  imports: [
    RouterLink,
    IconComponent,
    ProgressBarComponent,
    RichTextComponent,
    LatinTooltipComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-4xl mx-auto space-y-5">
      <!-- VIEW 1: Clean 5-Module List -->
      @if (!activeSubjectId()) {
        <header>
          <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Tananyag
          </h1>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Eredeti Fitness Company jegyzetek · lépésről lépésre, kattintható latin szótárral
          </p>
        </header>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          @for (mod of modulesWithStats(); track mod.meta.id) {
            <a
              [routerLink]="['/library', mod.meta.id]"
              class="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 hover:border-sky-400 dark:hover:border-teal-600 transition"
            >
              <div class="flex items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <div
                    class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    [class]="mod.meta.badgeClasses"
                  >
                    <app-icon [name]="mod.meta.icon" sizeClass="w-5 h-5" />
                  </div>
                  <div class="min-w-0">
                    <h2
                      class="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-sky-800 dark:group-hover:text-teal-400 truncate transition"
                    >
                      {{ mod.meta.shortTitle }}
                    </h2>
                    <div class="text-xs text-slate-500 dark:text-slate-400">
                      {{ mod.summary.chaptersTotal }} fejezet · {{ mod.flashcardCount }} kártya
                    </div>
                  </div>
                </div>
                <span class="text-xs font-extrabold text-sky-800 dark:text-teal-400 shrink-0">
                  {{ mod.summary.masteryPercent }}%
                </span>
              </div>

              <app-progress-bar
                [value]="mod.summary.masteryPercent"
                heightClass="h-1.5"
                colorClass="bg-sky-800 dark:bg-teal-500"
                [ariaLabel]="mod.meta.shortTitle + ' haladás'"
              />
            </a>
          }
        </div>
      }

      <!-- VIEW 2: Clean Chapter List for One Module -->
      @else if (activeModule(); as mod) {
        @if (!activeChapter()) {
          <nav class="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <a routerLink="/library" class="hover:text-sky-800 dark:hover:text-teal-400 font-medium">
              Tananyag
            </a>
            <app-icon name="chevron-right" sizeClass="w-3.5 h-3.5" />
            <span class="font-semibold text-slate-900 dark:text-white">{{ mod.shortTitle }}</span>
          </nav>

          <header class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {{ mod.title }}
              </h1>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{{ mod.sourceLabel }}</p>
            </div>
            <div class="flex gap-2 shrink-0">
              <a
                routerLink="/flashcards"
                [queryParams]="{ subject: mod.id }"
                class="inline-flex items-center gap-1.5 rounded-xl bg-sky-800 hover:bg-sky-900 text-white px-3.5 py-2 text-xs font-bold min-h-[40px]"
              >
                <app-icon name="layers" sizeClass="w-4 h-4" />
                <span>Kártyák ({{ subjectFlashcardCount() }})</span>
              </a>
              <a
                routerLink="/flashcards"
                [queryParams]="{ tab: 'quiz', subject: mod.id }"
                class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 min-h-[40px]"
              >
                <app-icon name="clipboard" sizeClass="w-4 h-4" />
                <span>Teszt ({{ subjectQuizCount() }})</span>
              </a>
            </div>
          </header>

          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
            @for (ch of subjectChapters(); track ch.id) {
              <a
                [routerLink]="['/library', mod.id, ch.id]"
                class="group px-4 py-3.5 sm:px-5 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <span
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold"
                    [class]="
                      engine.isChapterCompleted(ch.id)
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    "
                  >
                    @if (engine.isChapterCompleted(ch.id)) {
                      <app-icon name="check" sizeClass="w-4 h-4" />
                    } @else {
                      {{ ch.order }}
                    }
                  </span>
                  <div class="min-w-0">
                    <div
                      class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-800 dark:group-hover:text-teal-400 truncate transition"
                    >
                      {{ ch.title }}
                    </div>
                    <div class="text-xs text-slate-500 dark:text-slate-400">
                      {{ ch.sections.length }} lépés · ~{{ ch.readMinutes }} perc
                    </div>
                  </div>
                </div>
                <app-icon name="chevron-right" sizeClass="w-4 h-4 text-slate-400 shrink-0" />
              </a>
            }
          </div>
        }

        <!-- VIEW 3: Focused Step-by-Step Original Reader (1 section at a time!) -->
        @else if (activeChapter(); as ch) {
          <article class="reading-prose mx-auto space-y-4">
            <!-- Compact Top Bar -->
            <div class="flex items-center justify-between gap-2">
              <a
                [routerLink]="['/library', mod.id]"
                class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-sky-800 dark:hover:text-teal-400"
              >
                <app-icon name="arrow-left" sizeClass="w-4 h-4" />
                <span>{{ mod.shortTitle }}</span>
              </a>

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  (click)="showAllSections.update((v) => !v)"
                  class="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-sky-400"
                >
                  {{ showAllSections() ? 'Lépésenkénti nézet' : 'Teljes fejezet' }}
                </button>
                <button
                  type="button"
                  (click)="engine.toggleChapterCompleted(ch)"
                  class="rounded-lg px-2.5 py-1.5 text-xs font-bold transition"
                  [class]="
                    engine.isChapterCompleted(ch.id)
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  "
                >
                  {{ engine.isChapterCompleted(ch.id) ? 'Kész ✓' : 'Készre jelöl' }}
                </button>
              </div>
            </div>

            <!-- Lean Chapter Title + Section Progress -->
            <header class="space-y-2.5">
              <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug">
                {{ ch.order }}. {{ ch.title }}
              </h1>

              @if (!showAllSections() && ch.sections.length > 1) {
                <div class="flex items-center gap-3">
                  <select
                    [value]="sectionIndex()"
                    (change)="goToSection(+$any($event.target).value)"
                    aria-label="Ugrás alfejezetre"
                    class="flex-1 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    @for (sec of ch.sections; track $index) {
                      <option [value]="$index">{{ $index + 1 }}/{{ ch.sections.length }} · {{ sec.heading }}</option>
                    }
                  </select>
                </div>
                <app-progress-bar
                  [value]="((sectionIndex() + 1) / ch.sections.length) * 100"
                  heightClass="h-1.5"
                  colorClass="bg-teal-600 dark:bg-teal-500"
                  ariaLabel="Fejezet olvasási haladás"
                />
              }
            </header>

            <!-- Focused Original Section Card(s) -->
            <div class="space-y-4">
              @for (sec of visibleSections(); track sec.heading + '-' + $index) {
                <section
                  class="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-4 shadow-2xs"
                >
                  <h2 class="text-base sm:text-lg font-extrabold text-sky-900 dark:text-sky-300">
                    {{ sec.heading }}
                  </h2>

                  @for (p of sec.paragraphs; track $index) {
                    <p class="text-sm sm:text-base leading-7 text-slate-700 dark:text-slate-200">
                      <app-rich-text [text]="p" (latinSelect)="selectedLatinTerm.set($event)" />
                    </p>
                  }

                  @if (sec.bullets && sec.bullets.length > 0) {
                    <ul class="space-y-2 pl-0.5">
                      @for (b of sec.bullets; track $index) {
                        <li class="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                          <span class="mt-2.5 h-1.5 w-1.5 rounded-full bg-teal-600 dark:bg-teal-400 shrink-0"></span>
                          <span>
                            <app-rich-text [text]="b" (latinSelect)="selectedLatinTerm.set($event)" />
                          </span>
                        </li>
                      }
                    </ul>
                  }

                  @if (sec.callouts && sec.callouts.length > 0) {
                    <div class="space-y-2.5 pt-1">
                      @for (c of sec.callouts; track $index) {
                        <div class="rounded-xl border-l-4 p-3.5 space-y-1" [class]="calloutContainerClass(c.type)">
                          <div class="flex items-center gap-1.5 text-xs font-extrabold" [class]="calloutTitleClass(c.type)">
                            <app-icon [name]="calloutIcon(c.type)" sizeClass="w-3.5 h-3.5 shrink-0" />
                            <span>{{ c.title }}</span>
                          </div>
                          <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                            <app-rich-text [text]="c.content" (latinSelect)="selectedLatinTerm.set($event)" />
                          </p>
                        </div>
                      }
                    </div>
                  }
                </section>
              }
            </div>

            <!-- Calm Stepper Footer -->
            @if (!showAllSections() && ch.sections.length > 1) {
              <div class="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  [disabled]="sectionIndex() === 0"
                  (click)="prevSection()"
                  class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-sky-400 transition min-h-[48px]"
                >
                  <app-icon name="chevron-left" sizeClass="w-4 h-4" />
                  <span>Előző</span>
                </button>

                <span class="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {{ sectionIndex() + 1 }} / {{ ch.sections.length }}
                </span>

                @if (sectionIndex() + 1 < ch.sections.length) {
                  <button
                    type="button"
                    (click)="nextSection()"
                    class="inline-flex items-center gap-1.5 rounded-xl bg-sky-800 hover:bg-sky-900 text-white px-5 py-3 text-sm font-bold transition min-h-[48px]"
                  >
                    <span>Következő</span>
                    <app-icon name="chevron-right" sizeClass="w-4 h-4" />
                  </button>
                } @else {
                  <button
                    type="button"
                    (click)="completeAndContinue(ch)"
                    class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 text-sm font-bold transition min-h-[48px]"
                  >
                    <app-icon name="check" sizeClass="w-4 h-4" />
                    <span>{{ nextChapter() ? 'Fejezet kész' : 'Elolvasva ✓' }}</span>
                  </button>
                }
              </div>
            }

            <!-- Prev / Next Chapter Bar -->
            <footer class="flex items-center justify-between gap-3 pt-3 border-t border-slate-200/80 dark:border-slate-800">
              @if (prevChapter(); as prev) {
                <a
                  [routerLink]="['/library', mod.id, prev.id]"
                  class="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-sky-800 dark:hover:text-teal-400 truncate"
                >
                  ← {{ prev.order }}. {{ prev.title }}
                </a>
              } @else {
                <span></span>
              }

              @if (nextChapter(); as next) {
                <a
                  [routerLink]="['/library', mod.id, next.id]"
                  class="text-xs sm:text-sm font-bold text-sky-800 dark:text-teal-400 hover:underline truncate"
                >
                  {{ next.order }}. {{ next.title }} →
                </a>
              }
            </footer>
          </article>
        }
      }

      <app-latin-tooltip [term]="selectedLatinTerm()" (closed)="selectedLatinTerm.set(null)" />
    </div>
  `,
})
export class LibraryComponent {
  private readonly route = inject(ActivatedRoute);
  protected readonly engine = inject(StudyEngineService);

  protected readonly selectedLatinTerm = signal<LatinTerm | null>(null);
  protected readonly sectionIndex = signal<number>(0);
  protected readonly showAllSections = signal<boolean>(false);

  private readonly routeParams = toSignal(
    this.route.paramMap.pipe(
      map((pm) => ({
        subjectId: pm.get('subjectId') as SubjectId | null,
        chapterId: pm.get('chapterId'),
      })),
    ),
    { initialValue: { subjectId: null as SubjectId | null, chapterId: null as string | null } },
  );

  protected readonly activeSubjectId = computed<SubjectId | null>(() => {
    const id = this.routeParams().subjectId;
    return id && MODULE_MAP[id] ? id : null;
  });

  protected readonly activeModule = computed(() => {
    const id = this.activeSubjectId();
    return id ? MODULE_MAP[id] : null;
  });

  protected readonly subjectChapters = computed<StudyChapter[]>(() => {
    const id = this.activeSubjectId();
    return id ? CHAPTERS_BY_SUBJECT[id] : [];
  });

  protected readonly subjectFlashcardCount = computed(() => {
    const id = this.activeSubjectId();
    return id ? FLASHCARDS_BY_SUBJECT[id].length : 0;
  });

  protected readonly subjectQuizCount = computed(() => {
    const id = this.activeSubjectId();
    return id ? QUIZZES_BY_SUBJECT[id].length : 0;
  });

  protected readonly activeChapter = computed<StudyChapter | null>(() => {
    const chId = this.routeParams().chapterId;
    if (!chId) return null;
    return this.subjectChapters().find((c) => c.id === chId) ?? null;
  });

  protected readonly visibleSections = computed(() => {
    const ch = this.activeChapter();
    if (!ch) return [];
    if (this.showAllSections()) return ch.sections;
    const idx = Math.max(0, Math.min(this.sectionIndex(), ch.sections.length - 1));
    return ch.sections[idx] ? [ch.sections[idx]] : [];
  });

  protected readonly prevChapter = computed<StudyChapter | null>(() => {
    const ch = this.activeChapter();
    if (!ch) return null;
    const list = this.subjectChapters();
    const idx = list.findIndex((c) => c.id === ch.id);
    return idx > 0 ? list[idx - 1] : null;
  });

  protected readonly nextChapter = computed<StudyChapter | null>(() => {
    const ch = this.activeChapter();
    if (!ch) return null;
    const list = this.subjectChapters();
    const idx = list.findIndex((c) => c.id === ch.id);
    return idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
  });

  protected readonly modulesWithStats = computed(() => {
    const summaries = this.engine.moduleMastery();
    return STUDY_MODULES.map((meta) => ({
      meta,
      summary: summaries.find((s) => s.subjectId === meta.id)!,
      flashcardCount: FLASHCARDS_BY_SUBJECT[meta.id].length,
    }));
  });

  constructor() {
    effect(() => {
      const ch = this.activeChapter();
      if (ch) {
        untracked(() => {
          const savedIdx = Math.max(
            0,
            Math.min(this.engine.getChapterSection(ch.id), Math.max(0, ch.sections.length - 1)),
          );
          this.sectionIndex.set(savedIdx);
          this.showAllSections.set(false);
          this.engine.setLastRead({
            subjectId: ch.subjectId,
            chapterId: ch.id,
            chapterTitle: ch.title,
            sectionIndex: savedIdx,
          });
        });
      }
    });
  }

  protected goToSection(idx: number): void {
    const ch = this.activeChapter();
    if (!ch) return;
    const clamped = Math.max(0, Math.min(ch.sections.length - 1, idx));
    this.sectionIndex.set(clamped);
    this.engine.setLastRead({
      subjectId: ch.subjectId,
      chapterId: ch.id,
      chapterTitle: ch.title,
      sectionIndex: clamped,
    });
  }

  protected prevSection(): void {
    this.goToSection(this.sectionIndex() - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected nextSection(): void {
    this.goToSection(this.sectionIndex() + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected completeAndContinue(ch: StudyChapter): void {
    this.engine.markChapterRead(ch);
  }

  protected calloutContainerClass(type: CalloutType): string {
    switch (type) {
      case 'figyelem':
        return 'border-amber-500 bg-amber-50/80 dark:bg-amber-950/35';
      case 'izommukodes':
        return 'border-teal-600 bg-teal-50/80 dark:bg-teal-950/35';
      case 'tipp':
        return 'border-emerald-600 bg-emerald-50/80 dark:bg-emerald-950/35';
      case 'pelda':
        return 'border-sky-700 bg-sky-50/80 dark:bg-sky-950/35';
    }
  }

  protected calloutTitleClass(type: CalloutType): string {
    switch (type) {
      case 'figyelem':
        return 'text-amber-800 dark:text-amber-300';
      case 'izommukodes':
        return 'text-teal-800 dark:text-teal-300';
      case 'tipp':
        return 'text-emerald-800 dark:text-emerald-300';
      case 'pelda':
        return 'text-sky-800 dark:text-sky-300';
    }
  }

  protected calloutIcon(type: CalloutType): IconName {
    switch (type) {
      case 'figyelem':
        return 'alert';
      case 'izommukodes':
        return 'activity';
      case 'tipp':
        return 'lightbulb';
      case 'pelda':
        return 'info';
    }
  }
}
