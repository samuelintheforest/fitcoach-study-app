import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs/operators';
import {
  Flashcard,
  LatinTerm,
  QuizQuestion,
  ReviewRating,
  SubjectId,
} from '../../core/models/study.models';
import { StudyEngineService } from '../../core/services/study-engine.service';
import { ThemeService } from '../../core/services/theme.service';
import {
  ALL_FLASHCARDS,
  ALL_QUIZ_QUESTIONS,
  FLASHCARDS_BY_SUBJECT,
  LATIN_TERM_BY_ID,
  QUIZZES_BY_SUBJECT,
} from '../../data/curriculum.data';
import { MODULE_MAP, STUDY_MODULES } from '../../data/modules.data';
import { IconComponent } from '../../shared/components/icon.component';
import { LatinTooltipComponent } from '../../shared/components/latin-tooltip.component';
import { ProgressBarComponent } from '../../shared/components/progress-bar.component';
import { RichTextComponent } from '../../shared/components/rich-text.component';

type StudioTab = 'cards' | 'quiz';
type DeckMode = 'daily' | 'due' | 'hard' | 'all' | 'subject';

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

@Component({
  selector: 'app-flashcards',
  standalone: true,
  imports: [IconComponent, ProgressBarComponent, RichTextComponent, LatinTooltipComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-full max-w-3xl mx-auto min-w-0 space-y-4 sm:space-y-5">
      <!-- Lean Header + Mode Switch -->
      <header class="flex flex-wrap items-center justify-between gap-2.5">
        <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {{ activeTab() === 'cards' ? 'Zsebkártyák' : 'Vizsgateszt' }}
        </h1>

        <div
          class="inline-flex shrink-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="activeTab() === 'cards'"
            (click)="activeTab.set('cards')"
            class="rounded-lg px-3 py-1.5 text-xs font-bold transition min-h-[36px]"
            [class]="
              activeTab() === 'cards'
                ? 'bg-sky-800 text-white'
                : 'text-slate-600 dark:text-slate-300'
            "
          >
            Kártyák
          </button>
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="activeTab() === 'quiz'"
            (click)="activeTab.set('quiz')"
            class="rounded-lg px-3 py-1.5 text-xs font-bold transition min-h-[36px]"
            [class]="
              activeTab() === 'quiz'
                ? 'bg-sky-800 text-white'
                : 'text-slate-600 dark:text-slate-300'
            "
          >
            Vizsgateszt
          </button>
        </div>
      </header>

      <!-- ================= TAB 1: FLASHCARDS ================= -->
      @if (activeTab() === 'cards') {
        <!-- Single Compact Filter Bar -->
        <section class="flex flex-wrap items-center gap-2 min-w-0">
          <button
            type="button"
            (click)="startMode('daily')"
            class="rounded-full px-3 py-1.5 text-xs font-bold transition min-h-[36px]"
            [class]="chipClass(deckMode() === 'daily')"
          >
            Napi ({{ theme.dailyCardGoal() }})
          </button>
          <button
            type="button"
            (click)="startMode('due')"
            class="rounded-full px-3 py-1.5 text-xs font-bold transition min-h-[36px]"
            [class]="chipClass(deckMode() === 'due')"
          >
            Esedékes ({{ engine.dueCards().length }})
          </button>
          <button
            type="button"
            (click)="startMode('hard')"
            class="rounded-full px-3 py-1.5 text-xs font-bold transition min-h-[36px]"
            [class]="chipClass(deckMode() === 'hard')"
          >
            Gyakorlandó ({{ engine.hardCards().length }})
          </button>

          <select
            [value]="deckMode() === 'subject' ? selectedSubject() : 'all'"
            (change)="onSubjectSelect($event)"
            aria-label="Tantárgy választása"
            class="w-full sm:w-auto max-w-full min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 min-h-[38px]"
          >
            <option value="all" [selected]="deckMode() !== 'subject'">Összes tantárgy ({{ totalFlashcards }})</option>
            @for (m of modules; track m.id) {
              <option [value]="m.id" [selected]="deckMode() === 'subject' && selectedSubject() === m.id">
                {{ m.shortTitle }} ({{ subjectCardCount(m.id) }})
              </option>
            }
          </select>

          @if (deckMode() === 'subject' && availableTopics().length > 1) {
            <select
              [value]="selectedTopic()"
              (change)="onTopicChange($event)"
              aria-label="Témakör szűrése"
              class="w-full sm:w-auto max-w-full sm:max-w-[220px] min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 min-h-[38px]"
            >
              <option value="">Minden téma</option>
              @for (t of availableTopics(); track t) {
                <option [value]="t">{{ t }}</option>
              }
            </select>
          }
        </section>

        <!-- Empty Deck -->
        @if (sessionQueue().length === 0 && !sessionCompleted()) {
          <div
            class="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-3"
          >
            <h2 class="text-lg font-extrabold text-slate-900 dark:text-white">
              {{ emptyStateTitle() }}
            </h2>
            <button
              type="button"
              (click)="startMode('daily')"
              class="inline-flex items-center gap-2 rounded-2xl bg-sky-800 hover:bg-sky-900 text-white px-5 py-3 text-sm font-bold min-h-[46px]"
            >
              <app-icon name="play" sizeClass="w-4 h-4" />
              <span>Napi Zsebpakli indítása</span>
            </button>
          </div>
        }

        <!-- Session Completed -->
        @else if (sessionCompleted()) {
          <div
            class="animate-pop rounded-3xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-7 text-center space-y-5"
          >
            <div
              class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400"
            >
              <app-icon name="trophy" sizeClass="w-7 h-7" />
            </div>
            <h2 class="text-xl font-extrabold text-slate-900 dark:text-white">Pakli teljesítve!</h2>
            <div class="grid grid-cols-3 gap-2.5 max-w-sm mx-auto">
              <div class="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 p-3">
                <div class="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  {{ sessionStats().good }}
                </div>
                <div class="text-[11px] font-semibold text-slate-500">Tudtam</div>
              </div>
              <div class="rounded-xl bg-amber-50 dark:bg-amber-950/50 p-3">
                <div class="text-xl font-extrabold text-amber-600 dark:text-amber-400">
                  {{ sessionStats().hard }}
                </div>
                <div class="text-[11px] font-semibold text-slate-500">Bizonytalan</div>
              </div>
              <div class="rounded-xl bg-rose-50 dark:bg-rose-950/50 p-3">
                <div class="text-xl font-extrabold text-rose-600 dark:text-rose-400">
                  {{ sessionStats().again }}
                </div>
                <div class="text-[11px] font-semibold text-slate-500">Újra</div>
              </div>
            </div>
            <div class="flex justify-center gap-2.5">
              <button
                type="button"
                (click)="startMode('daily')"
                class="rounded-2xl bg-sky-800 hover:bg-sky-900 text-white px-5 py-3 text-sm font-bold min-h-[46px]"
              >
                Új pakli
              </button>
              <button
                type="button"
                (click)="activeTab.set('quiz')"
                class="rounded-2xl border border-slate-200 dark:border-slate-700 px-5 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 min-h-[46px]"
              >
                Vizsgateszt
              </button>
            </div>
          </div>
        }

        <!-- Active Card -->
        @else if (currentCard(); as card) {
          <div class="space-y-4">
            <div class="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span>{{ sessionCompletedCount() }} / {{ sessionInitialTotal() }} kész</span>
              <span class="hidden sm:inline text-slate-400">Space · 1 / 2 / 3</span>
            </div>
            <app-progress-bar
              [value]="sessionProgressPercent()"
              colorClass="bg-teal-600 dark:bg-teal-500"
              heightClass="h-1.5"
              ariaLabel="Pakli haladás"
            />

            <div
              class="perspective-1200 w-full max-w-full select-none"
              (touchstart)="onTouchStart($event)"
              (touchend)="onTouchEnd($event)"
            >
              <div
                class="flip-card-inner grid grid-cols-1 w-full max-w-full cursor-pointer"
                [class.is-flipped]="isFlipped()"
                (click)="toggleFlip()"
                role="button"
                tabindex="0"
                [attr.aria-label]="isFlipped() ? 'Kártya hátlapja' : 'Kártya előlapja'"
              >
                <!-- FRONT -->
                <div
                  class="flip-card-face col-start-1 row-start-1 w-full min-w-0 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-4 sm:p-9 min-h-[250px] sm:min-h-[320px] flex flex-col justify-between gap-4"
                  [class.invisible]="isFlipped()"
                >
                  <div class="flex items-center justify-between gap-2 text-xs min-w-0">
                    <span class="shrink-0 rounded-full px-2.5 py-1 font-bold" [class]="moduleBadge(card.subjectId)">
                      {{ moduleShort(card.subjectId) }}
                    </span>
                    <span class="min-w-0 text-slate-400 truncate">{{ card.topic }}</span>
                  </div>

                  <div class="py-4 sm:py-8 text-center min-w-0">
                    <h2 class="text-lg sm:text-2xl font-extrabold leading-snug text-slate-900 dark:text-white break-words [overflow-wrap:anywhere]">
                      <app-rich-text [text]="card.question" (latinSelect)="selectedLatinTerm.set($event)" />
                    </h2>
                  </div>

                  <div class="text-center text-xs font-semibold text-teal-700 dark:text-teal-400">
                    Koppints a válaszhoz
                  </div>
                </div>

                <!-- BACK -->
                <div
                  class="flip-card-face flip-card-back col-start-1 row-start-1 w-full min-w-0 overflow-hidden rounded-3xl border-2 border-teal-500/40 dark:border-teal-600/50 bg-white dark:bg-slate-900 shadow-md p-4 sm:p-8 flex flex-col justify-between"
                  [class.invisible]="!isFlipped()"
                >
                  <div class="space-y-3.5 min-w-0">
                    <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                      Válasz
                    </div>
                    <p class="text-sm sm:text-lg leading-relaxed text-slate-800 dark:text-slate-100 break-words [overflow-wrap:anywhere]">
                      <app-rich-text [text]="card.answer" (latinSelect)="selectedLatinTerm.set($event)" />
                    </p>

                    @if (card.tip) {
                      <div
                        class="rounded-xl border-l-4 border-amber-500 bg-amber-50/80 dark:bg-amber-950/40 p-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200 break-words [overflow-wrap:anywhere]"
                        (click)="$event.stopPropagation()"
                      >
                        <app-rich-text [text]="card.tip" (latinSelect)="selectedLatinTerm.set($event)" />
                      </div>
                    }

                    @if (relatedLatinTerms(card).length > 0) {
                      <div class="flex flex-wrap gap-1.5 min-w-0" (click)="$event.stopPropagation()">
                        @for (lt of relatedLatinTerms(card); track lt.id) {
                          <button
                            type="button"
                            (click)="selectedLatinTerm.set(lt)"
                            class="max-w-full rounded-full border border-teal-300 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/60 px-2.5 py-1 text-xs font-medium italic text-teal-800 dark:text-teal-300 truncate"
                          >
                            {{ lt.latin }}
                          </button>
                        }
                      </div>
                    }
                  </div>
                </div>
              </div>
            </div>

            @if (!isFlipped()) {
              <button
                type="button"
                (click)="toggleFlip()"
                class="w-full rounded-2xl bg-sky-800 hover:bg-sky-900 text-white py-3.5 sm:py-4 text-sm sm:text-base font-extrabold transition min-h-[50px]"
              >
                Válasz megmutatása
              </button>
            } @else {
              <div class="grid grid-cols-3 gap-2 sm:gap-2.5 animate-pop">
                <button
                  type="button"
                  (click)="rate('again')"
                  class="flex flex-col items-center justify-center rounded-2xl bg-rose-600 hover:bg-rose-700 text-white px-1.5 py-3 transition min-h-[58px]"
                >
                  <span class="text-xs sm:text-sm font-extrabold">Újra</span>
                  <span class="text-[10px] sm:text-[11px] text-rose-100">{{ intervalPreview().again }}</span>
                </button>
                <button
                  type="button"
                  (click)="rate('hard')"
                  class="flex flex-col items-center justify-center rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 px-1.5 py-3 transition min-h-[58px]"
                >
                  <span class="text-xs sm:text-sm font-extrabold">Bizonytalan</span>
                  <span class="text-[10px] sm:text-[11px] text-amber-950/80">{{ intervalPreview().hard }}</span>
                </button>
                <button
                  type="button"
                  (click)="rate('good')"
                  class="flex flex-col items-center justify-center rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white px-1.5 py-3 transition min-h-[58px]"
                >
                  <span class="text-xs sm:text-sm font-extrabold">Tudom</span>
                  <span class="text-[10px] sm:text-[11px] text-emerald-100">{{ intervalPreview().good }}</span>
                </button>
              </div>
            }
          </div>
        }
      }

      <!-- ================= TAB 2: EXAM SIMULATOR ================= -->
      @else {
        @if (!quizRunning() && !quizFinished()) {
          <section
            class="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5"
          >
            <div class="space-y-2.5">
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Tantárgy
              </label>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  (click)="quizSubject.set('all')"
                  class="rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-bold text-left transition min-h-[44px]"
                  [class]="
                    quizSubject() === 'all'
                      ? 'border-sky-800 bg-sky-800 text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                  "
                >
                  Vegyes ({{ totalQuizQuestions }})
                </button>
                @for (m of modules; track m.id) {
                  <button
                    type="button"
                    (click)="quizSubject.set(m.id)"
                    class="rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-bold text-left transition min-h-[44px] truncate"
                    [class]="
                      quizSubject() === m.id
                        ? 'border-sky-800 bg-sky-800 text-white'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                    "
                  >
                    {{ m.shortTitle }}
                  </button>
                }
              </div>
            </div>

            <div class="space-y-2.5">
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Kérdések száma
              </label>
              <div class="flex gap-2">
                @for (cnt of [10, 15, 25]; track cnt) {
                  <button
                    type="button"
                    (click)="quizLength.set(cnt)"
                    class="flex-1 rounded-xl border py-2.5 text-sm font-bold transition min-h-[44px]"
                    [class]="
                      quizLength() === cnt
                        ? 'border-teal-600 bg-teal-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    "
                  >
                    {{ cnt }}
                  </button>
                }
              </div>
            </div>

            <button
              type="button"
              (click)="startQuiz()"
              class="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-800 hover:bg-sky-900 text-white py-3.5 text-sm sm:text-base font-extrabold min-h-[52px]"
            >
              <app-icon name="play" sizeClass="w-4 h-4" />
              <span>Teszt indítása</span>
            </button>
          </section>
        }

        @else if (quizRunning() && currentQuizQuestion(); as q) {
          <section class="space-y-4">
            <div class="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>{{ quizIndex() + 1 }} / {{ quizItems().length }}</span>
              <span class="text-emerald-600 dark:text-emerald-400">{{ quizScore() }} helyes</span>
            </div>
            <app-progress-bar
              [value]="((quizIndex() + (quizAnswered() ? 1 : 0)) / quizItems().length) * 100"
              colorClass="bg-sky-800 dark:bg-teal-500"
              heightClass="h-1.5"
            />

            <div class="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-7 space-y-4 sm:space-y-5 min-w-0 overflow-hidden">
              <h2 class="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug break-words [overflow-wrap:anywhere]">
                <app-rich-text [text]="q.question" (latinSelect)="selectedLatinTerm.set($event)" />
              </h2>

              <div class="space-y-2.5">
                @for (opt of q.options; track $index) {
                  <button
                    type="button"
                    [disabled]="quizAnswered()"
                    (click)="answerQuiz($index)"
                    class="w-full text-left rounded-2xl border-2 px-3.5 sm:px-4 py-3 sm:py-3.5 text-sm sm:text-base font-medium transition flex items-start gap-2.5 sm:gap-3 min-h-[48px] min-w-0"
                    [class]="quizOptionClass($index, q)"
                  >
                    <span class="shrink-0 font-bold text-xs mt-0.5">{{ ['A', 'B', 'C', 'D'][$index] }}.</span>
                    <span class="flex-1 min-w-0 break-words [overflow-wrap:anywhere]">{{ opt }}</span>
                  </button>
                }
              </div>

              @if (quizAnswered()) {
                <div
                  class="animate-pop rounded-xl border-l-4 p-3.5 text-sm text-slate-700 dark:text-slate-200 break-words [overflow-wrap:anywhere]"
                  [class]="
                    quizSelectedIndex() === q.correctIndex
                      ? 'border-emerald-600 bg-emerald-50/80 dark:bg-emerald-950/40'
                      : 'border-rose-600 bg-rose-50/80 dark:bg-rose-950/40'
                  "
                >
                  <app-rich-text [text]="q.explanation" (latinSelect)="selectedLatinTerm.set($event)" />
                </div>

                <button
                  type="button"
                  (click)="nextQuizQuestion()"
                  class="w-full rounded-2xl bg-sky-800 hover:bg-sky-900 text-white py-3.5 text-sm font-extrabold min-h-[50px]"
                >
                  {{ quizIndex() + 1 < quizItems().length ? 'Következő →' : 'Eredmény' }}
                </button>
              }
            </div>
          </section>
        }

        @else if (quizFinished()) {
          <section class="space-y-5 animate-pop">
            <div class="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 text-center space-y-4">
              <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white">
                {{ quizScore() }} / {{ quizItems().length }} ({{ quizPercent() }}%)
              </h2>
              <div class="flex justify-center gap-2.5">
                <button
                  type="button"
                  (click)="startQuiz()"
                  class="rounded-2xl bg-sky-800 hover:bg-sky-900 text-white px-5 py-3 text-sm font-bold min-h-[46px]"
                >
                  Újra
                </button>
                <button
                  type="button"
                  (click)="resetQuizSetup()"
                  class="rounded-2xl border border-slate-200 dark:border-slate-700 px-5 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 min-h-[46px]"
                >
                  Másik modul
                </button>
              </div>
            </div>

            @if (quizMistakes().length > 0) {
              <div class="space-y-2.5">
                <h3 class="text-sm font-extrabold text-slate-900 dark:text-white">
                  Hibázott kérdések ({{ quizMistakes().length }})
                </h3>
                @for (m of quizMistakes(); track m.question.id) {
                  <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1.5 text-sm">
                    <div class="font-bold text-slate-900 dark:text-white">
                      <app-rich-text [text]="m.question.question" (latinSelect)="selectedLatinTerm.set($event)" />
                    </div>
                    <div class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Helyes: {{ m.question.options[m.question.correctIndex] }}
                    </div>
                    <p class="text-xs text-slate-600 dark:text-slate-300">
                      <app-rich-text [text]="m.question.explanation" (latinSelect)="selectedLatinTerm.set($event)" />
                    </p>
                  </div>
                }
              </div>
            }
          </section>
        }
      }

      <app-latin-tooltip [term]="selectedLatinTerm()" (closed)="selectedLatinTerm.set(null)" />
    </div>
  `,
})
export class FlashcardsComponent {
  private readonly route = inject(ActivatedRoute);
  protected readonly engine = inject(StudyEngineService);
  protected readonly theme = inject(ThemeService);

  protected readonly modules = STUDY_MODULES;
  protected readonly totalFlashcards = ALL_FLASHCARDS.length;
  protected readonly totalQuizQuestions = ALL_QUIZ_QUESTIONS.length;

  protected readonly activeTab = signal<StudioTab>('cards');
  protected readonly deckMode = signal<DeckMode>('daily');
  protected readonly selectedSubject = signal<SubjectId>('edzeselmelet');
  protected readonly selectedTopic = signal<string>('');
  protected readonly selectedLatinTerm = signal<LatinTerm | null>(null);

  protected readonly sessionQueue = signal<Flashcard[]>([]);
  protected readonly sessionInitialTotal = signal<number>(0);
  protected readonly sessionCompletedCount = signal<number>(0);
  protected readonly isFlipped = signal<boolean>(false);
  protected readonly sessionCompleted = signal<boolean>(false);
  protected readonly sessionStats = signal({ again: 0, hard: 0, good: 0 });

  private touchStartX = 0;

  protected readonly currentCard = computed<Flashcard | null>(
    () => this.sessionQueue()[0] ?? null,
  );

  protected readonly availableTopics = computed<string[]>(() => {
    const cards = FLASHCARDS_BY_SUBJECT[this.selectedSubject()];
    return [...new Set(cards.map((c) => c.topic))];
  });

  protected readonly intervalPreview = computed(() => {
    const c = this.currentCard();
    if (!c) return { again: '1 nap', hard: '2 nap', good: '4 nap' };
    return this.engine.getNextIntervalPreview(c.id);
  });

  protected readonly sessionProgressPercent = computed(() => {
    const total = this.sessionInitialTotal();
    if (!total) return 0;
    return Math.min(100, Math.round((this.sessionCompletedCount() / total) * 100));
  });

  protected readonly quizSubject = signal<SubjectId | 'all'>('all');
  protected readonly quizLength = signal<number>(10);
  protected readonly quizRunning = signal<boolean>(false);
  protected readonly quizFinished = signal<boolean>(false);
  protected readonly quizItems = signal<QuizQuestion[]>([]);
  protected readonly quizIndex = signal<number>(0);
  protected readonly quizScore = signal<number>(0);
  protected readonly quizAnswered = signal<boolean>(false);
  protected readonly quizSelectedIndex = signal<number | null>(null);
  protected readonly quizMistakes = signal<{ question: QuizQuestion; picked: number }[]>([]);

  protected readonly currentQuizQuestion = computed<QuizQuestion | null>(
    () => this.quizItems()[this.quizIndex()] ?? null,
  );

  protected readonly quizPercent = computed(() => {
    const len = this.quizItems().length;
    return len ? Math.round((this.quizScore() / len) * 100) : 0;
  });

  private readonly queryParams = toSignal(
    this.route.queryParamMap.pipe(
      map((q) => ({
        tab: q.get('tab'),
        mode: q.get('mode'),
        subject: q.get('subject') as SubjectId | null,
        card: q.get('card'),
      })),
    ),
    { initialValue: { tab: null, mode: null, subject: null, card: null } },
  );

  constructor() {
    effect(() => {
      const qp = this.queryParams();
      if (qp.tab === 'quiz') {
        this.activeTab.set('quiz');
        if (qp.subject && MODULE_MAP[qp.subject]) {
          this.quizSubject.set(qp.subject);
        }
        return;
      }

      this.activeTab.set('cards');

      if (qp.card) {
        const specific = ALL_FLASHCARDS.find((c) => c.id === qp.card);
        if (specific) {
          const rest = FLASHCARDS_BY_SUBJECT[specific.subjectId].filter((c) => c.id !== specific.id);
          this.deckMode.set('subject');
          this.selectedSubject.set(specific.subjectId);
          this.selectedTopic.set('');
          this.loadDeck([specific, ...rest.slice(0, 14)]);
          return;
        }
      }

      if (qp.subject && MODULE_MAP[qp.subject]) {
        this.startSubject(qp.subject);
      } else if (qp.mode === 'hard') {
        this.startMode('hard');
      } else if (qp.mode === 'due') {
        this.startMode('due');
      } else {
        this.startMode('daily');
      }
    });
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(ev: KeyboardEvent): void {
    if (this.activeTab() !== 'cards' || this.selectedLatinTerm()) return;
    const tag = (ev.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!this.currentCard() || this.sessionCompleted()) return;

    if (ev.code === 'Space' || ev.key === 'Enter') {
      ev.preventDefault();
      this.toggleFlip();
    } else if (this.isFlipped()) {
      if (ev.key === '1') {
        ev.preventDefault();
        this.rate('again');
      } else if (ev.key === '2') {
        ev.preventDefault();
        this.rate('hard');
      } else if (ev.key === '3') {
        ev.preventDefault();
        this.rate('good');
      }
    }
  }

  protected onTouchStart(ev: TouchEvent): void {
    this.touchStartX = ev.changedTouches[0]?.clientX ?? 0;
  }

  protected onTouchEnd(ev: TouchEvent): void {
    if (!this.isFlipped()) return;
    const dx = (ev.changedTouches[0]?.clientX ?? 0) - this.touchStartX;
    if (Math.abs(dx) > 70) {
      this.rate(dx > 0 ? 'good' : 'again');
    }
  }

  protected onSubjectSelect(ev: Event): void {
    const val = (ev.target as HTMLSelectElement).value;
    if (val === 'all') {
      this.startMode('all');
    } else if (MODULE_MAP[val as SubjectId]) {
      this.startSubject(val as SubjectId);
    }
  }

  protected startMode(mode: Exclude<DeckMode, 'subject'>): void {
    this.deckMode.set(mode);
    this.selectedTopic.set('');
    if (mode === 'daily') {
      this.loadDeck(this.engine.buildDailyPocketDeck(this.theme.dailyCardGoal()));
    } else if (mode === 'due') {
      this.loadDeck(this.engine.dueCards());
    } else if (mode === 'hard') {
      this.loadDeck(this.engine.hardCards());
    } else {
      this.loadDeck(shuffle(ALL_FLASHCARDS).slice(0, 30));
    }
  }

  protected startSubject(subjectId: SubjectId): void {
    this.deckMode.set('subject');
    this.selectedSubject.set(subjectId);
    this.selectedTopic.set('');
    this.loadDeck(FLASHCARDS_BY_SUBJECT[subjectId]);
  }

  protected onTopicChange(ev: Event): void {
    const topic = (ev.target as HTMLSelectElement).value;
    this.selectedTopic.set(topic);
    const list = FLASHCARDS_BY_SUBJECT[this.selectedSubject()];
    this.loadDeck(topic ? list.filter((c) => c.topic === topic) : list);
  }

  private loadDeck(cards: Flashcard[]): void {
    this.sessionQueue.set([...cards]);
    this.sessionInitialTotal.set(cards.length);
    this.sessionCompletedCount.set(0);
    this.sessionCompleted.set(false);
    this.isFlipped.set(false);
    this.sessionStats.set({ again: 0, hard: 0, good: 0 });
  }

  protected toggleFlip(): void {
    this.isFlipped.update((v) => !v);
  }

  protected rate(rating: ReviewRating): void {
    const card = this.currentCard();
    if (!card) return;

    this.engine.rateFlashcard(card.id, rating);
    this.sessionStats.update((s) => ({ ...s, [rating]: s[rating] + 1 }));

    const queue = this.sessionQueue().slice(1);
    if (rating === 'again') {
      const reinsertAt = Math.min(2, queue.length);
      queue.splice(reinsertAt, 0, card);
    } else {
      this.sessionCompletedCount.update((c) => c + 1);
    }

    this.isFlipped.set(false);
    this.sessionQueue.set(queue);
    if (queue.length === 0) {
      this.sessionCompleted.set(true);
    }
  }

  protected subjectCardCount(id: SubjectId): number {
    return FLASHCARDS_BY_SUBJECT[id].length;
  }

  protected relatedLatinTerms(card: Flashcard): LatinTerm[] {
    if (!card.latinTerms?.length) return [];
    return card.latinTerms
      .map((id) => LATIN_TERM_BY_ID[id])
      .filter((t): t is LatinTerm => !!t);
  }

  protected moduleBadge(id: SubjectId): string {
    return MODULE_MAP[id]?.badgeClasses ?? '';
  }

  protected moduleShort(id: SubjectId): string {
    return MODULE_MAP[id]?.shortTitle ?? id;
  }

  protected chipClass(active: boolean): string {
    return active
      ? 'bg-sky-800 text-white'
      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300';
  }

  protected emptyStateTitle(): string {
    if (this.deckMode() === 'due') return 'Nincs ma esedékes ismétlésed!';
    if (this.deckMode() === 'hard') return 'Nincs gyakorlandó kártyád!';
    return 'Nincs megjeleníthető kártya.';
  }

  protected startQuiz(): void {
    const subj = this.quizSubject();
    const pool = subj === 'all' ? ALL_QUIZ_QUESTIONS : QUIZZES_BY_SUBJECT[subj];
    const picked = shuffle(pool).slice(0, Math.min(this.quizLength(), pool.length));
    this.quizItems.set(picked);
    this.quizIndex.set(0);
    this.quizScore.set(0);
    this.quizAnswered.set(false);
    this.quizSelectedIndex.set(null);
    this.quizMistakes.set([]);
    this.quizFinished.set(false);
    this.quizRunning.set(true);
  }

  protected answerQuiz(idx: number): void {
    if (this.quizAnswered()) return;
    const q = this.currentQuizQuestion();
    if (!q) return;

    this.quizSelectedIndex.set(idx);
    this.quizAnswered.set(true);
    if (idx === q.correctIndex) {
      this.quizScore.update((s) => s + 1);
    } else {
      this.quizMistakes.update((list) => [...list, { question: q, picked: idx }]);
    }
  }

  protected nextQuizQuestion(): void {
    const next = this.quizIndex() + 1;
    if (next >= this.quizItems().length) {
      this.quizRunning.set(false);
      this.quizFinished.set(true);
      this.engine.recordQuizCompletion(this.quizSubject(), this.quizScore(), this.quizItems().length);
    } else {
      this.quizIndex.set(next);
      this.quizAnswered.set(false);
      this.quizSelectedIndex.set(null);
    }
  }

  protected resetQuizSetup(): void {
    this.quizRunning.set(false);
    this.quizFinished.set(false);
  }

  protected quizOptionClass(idx: number, q: QuizQuestion): string {
    if (!this.quizAnswered()) {
      return 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 hover:border-sky-500 text-slate-800 dark:text-slate-100';
    }
    if (idx === q.correctIndex) {
      return 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200';
    }
    if (idx === this.quizSelectedIndex()) {
      return 'border-rose-600 bg-rose-50 dark:bg-rose-950/60 text-rose-950 dark:text-rose-200';
    }
    return 'border-slate-200/60 dark:border-slate-800 opacity-50';
  }
}
