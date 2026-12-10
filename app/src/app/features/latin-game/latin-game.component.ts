import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs/operators';
import {
  AnatomicalRegion,
  GameDifficulty,
  LatinCategory,
  LatinGameMode,
  LatinTerm,
} from '../../core/models/study.models';
import { StudyEngineService } from '../../core/services/study-engine.service';
import {
  ANATOMICAL_REGION_LABELS,
  LATIN_CATEGORY_LABELS,
  LATIN_TERMS,
  LATIN_TERM_BY_ID,
} from '../../data/curriculum.data';
import { IconComponent, IconName } from '../../shared/components/icon.component';
import { LatinTooltipComponent } from '../../shared/components/latin-tooltip.component';
import { ProgressBarComponent } from '../../shared/components/progress-bar.component';

interface GameModeMeta {
  id: LatinGameMode;
  title: string;
  subtitle: string;
  skill: string;
  icon: IconName;
  accent: string;
}

interface MatchItem {
  key: string;
  termId: string;
  text: string;
  side: 'latin' | 'hu';
  matched: boolean;
}

interface BuilderChunk {
  id: number;
  text: string;
  used: boolean;
}

interface RoundSummary {
  mode: LatinGameMode;
  difficulty: GameDifficulty;
  score: number;
  correct: number;
  total: number;
  accuracy: number;
  timeSec?: number;
  missedTerms: LatinTerm[];
}

const GAME_MODES: GameModeMeta[] = [
  {
    id: 'match',
    title: 'Villám-párosító',
    subtitle: 'Latin–magyar párok időre',
    skill: 'Gyors felismerés',
    icon: 'zap',
    accent: 'from-teal-600 to-emerald-600',
  },
  {
    id: 'sprint',
    title: 'Anatómiai Sprint',
    subtitle: '60 mp · 2× / 3× / 5× Combo',
    skill: 'Gyors felidézés',
    icon: 'flame',
    accent: 'from-sky-800 to-indigo-700',
  },
  {
    id: 'builder',
    title: 'Betűépítő Mester',
    subtitle: 'Pontos latin helyesírás',
    skill: 'Latin írásmód',
    icon: 'keyboard',
    accent: 'from-amber-600 to-orange-600',
  },
  {
    id: 'function',
    title: 'Funkció-összekötő',
    subtitle: 'Mi a feladata?',
    skill: 'Funkcionális anatómia',
    icon: 'activity',
    accent: 'from-cyan-700 to-teal-700',
  },
  {
    id: 'sorter',
    title: 'Rendszerező',
    subtitle: 'Anatómiai régiókba sorolás',
    skill: 'Tájékozódás',
    icon: 'target',
    accent: 'from-indigo-700 to-sky-800',
  },
];

const SORTER_REGIONS: { id: Exclude<AnatomicalRegion, 'altalanos'>; label: string; hint: string }[] =
  [
    { id: 'koponya', label: 'Koponya', hint: 'Agy- és arckoponya, állkapocs' },
    { id: 'torzs', label: 'Törzs', hint: 'Gerincoszlop, mellkas, törzsizmok' },
    { id: 'felso-vegtag', label: 'Felső végtag', hint: 'Vállöv, felkar, alkar, kéz' },
    { id: 'also-vegtag', label: 'Alsó végtag', hint: 'Medence, comb, lábszár, lábfej' },
  ];

function shuffle<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeLatin(s: string): string {
  return s
    .toLowerCase()
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function splitLatinIntoChunks(latin: string): string[] {
  const clean = latin.trim();
  const words = clean.split(' ');
  if (words.length >= 3) {
    return words;
  }
  const chunks: string[] = [];
  for (const w of words) {
    if (w.length <= 4) {
      chunks.push(w);
    } else {
      const step = w.length > 9 ? 3 : 2;
      for (let i = 0; i < w.length; i += step) {
        const piece = w.slice(i, i + step);
        if (piece.length === 1 && chunks.length > 0) {
          chunks[chunks.length - 1] += piece;
        } else {
          chunks.push(piece);
        }
      }
    }
  }
  return chunks;
}

@Component({
  selector: 'app-latin-game',
  standalone: true,
  imports: [IconComponent, ProgressBarComponent, LatinTooltipComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <!-- ================= LOBBY & DICTIONARY (2 CLEAN TABS) ================= -->
      @if (!activeMode() && !summary()) {
        <header class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Anatomia Latina
            </h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              {{ totalTerms }} eredeti latin szakkifejezés
            </p>
          </div>

          <div class="flex items-center gap-2">
            <!-- View Tab Switcher: Játékok | Szótár -->
            <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1">
              <button
                type="button"
                (click)="lobbyTab.set('games')"
                class="rounded-lg px-3 py-1.5 text-xs font-bold transition min-h-[34px]"
                [class]="
                  lobbyTab() === 'games'
                    ? 'bg-sky-800 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                "
              >
                Játékok
              </button>
              <button
                type="button"
                (click)="lobbyTab.set('dictionary')"
                class="rounded-lg px-3 py-1.5 text-xs font-bold transition min-h-[34px]"
                [class]="
                  lobbyTab() === 'dictionary'
                    ? 'bg-sky-800 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                "
              >
                Szótár
              </button>
            </div>

            @if (lobbyTab() === 'games') {
              <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1">
                <button
                  type="button"
                  (click)="difficulty.set('alap')"
                  class="rounded-lg px-2.5 py-1.5 text-xs font-bold transition min-h-[34px]"
                  [class]="
                    difficulty() === 'alap'
                      ? 'bg-teal-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  "
                >
                  Alap
                </button>
                <button
                  type="button"
                  (click)="difficulty.set('vizsga')"
                  class="rounded-lg px-2.5 py-1.5 text-xs font-bold transition min-h-[34px]"
                  [class]="
                    difficulty() === 'vizsga'
                      ? 'bg-sky-800 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  "
                >
                  Vizsga
                </button>
              </div>
            }
          </div>
        </header>

        @if (lobbyTab() === 'games') {
          @if (engine.practiceLatinTerms().length >= 4) {
            <label
              class="flex items-center justify-between gap-3 rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 px-4 py-3 text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-300 cursor-pointer"
            >
              <span>Csak a {{ engine.practiceLatinTerms().length }} gyakorlandó szóval</span>
              <input
                type="checkbox"
                [checked]="practiceOnly()"
                (change)="practiceOnly.set($any($event.target).checked)"
                class="h-4 w-4 rounded accent-teal-600"
              />
            </label>
          }

          <!-- 5 Lean Game Mode Tiles -->
          <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            @for (gm of gameModes; track gm.id) {
              <button
                type="button"
                (click)="startGame(gm.id)"
                class="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-center justify-between gap-3 hover:border-teal-500 transition"
              >
                <div class="flex items-center gap-3.5 min-w-0">
                  <div
                    class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white"
                    [class]="gm.accent"
                  >
                    <app-icon [name]="gm.icon" sizeClass="w-5 h-5" />
                  </div>
                  <div class="min-w-0">
                    <div class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 truncate transition">
                      {{ gm.title }}
                    </div>
                    <div class="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {{ gm.subtitle }}
                    </div>
                  </div>
                </div>
                @if (highScoreFor(gm.id); as hs) {
                  <span class="rounded-full bg-amber-100 dark:bg-amber-950/70 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300 shrink-0">
                    {{ hs.bestScore }}
                  </span>
                } @else {
                  <app-icon name="chevron-right" sizeClass="w-4 h-4 text-slate-400 shrink-0" />
                }
              </button>
            }
          </section>
        } @else {
          <!-- Dedicated Searchable Dictionary Tab -->
          <section class="space-y-3.5">
            <div class="flex flex-wrap gap-2">
              <input
                type="search"
                [value]="dictSearch()"
                (input)="dictSearch.set($any($event.target).value)"
                placeholder="Keresés (pl. Cranium, izom)..."
                aria-label="Keresés a latin szótárban"
                class="flex-1 min-w-[200px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 min-h-[42px]"
              />
              <select
                [value]="dictCategory()"
                (change)="dictCategory.set($any($event.target).value)"
                aria-label="Kategória szűrése"
                class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 min-h-[42px]"
              >
                <option value="all">Minden ({{ totalTerms }})</option>
                @for (cat of categories; track cat.id) {
                  <option [value]="cat.id">{{ cat.label }}</option>
                }
              </select>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              @for (term of filteredDictionary(); track term.id) {
                <button
                  type="button"
                  (click)="inspectTerm.set(term)"
                  class="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-500 p-3.5 transition"
                >
                  <div class="flex items-start justify-between gap-2">
                    <span class="latin-term text-sm font-semibold">{{ term.latin }}</span>
                    @if (termNeedsPractice(term.id)) {
                      <span class="h-2 w-2 rounded-full bg-amber-500 shrink-0 mt-1.5"></span>
                    }
                  </div>
                  <div class="text-xs font-bold text-slate-700 dark:text-slate-300 mt-0.5">
                    {{ term.hungarian }}
                  </div>
                </button>
              }
            </div>
          </section>
        }
      }

      <!-- ================= ACTIVE GAME HEADER ================= -->
      @else if (activeMode(); as mode) {
        <div class="max-w-3xl mx-auto space-y-5">
          <div class="flex items-center justify-between gap-3">
            <button
              type="button"
              (click)="exitGame()"
              class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[42px]"
            >
              <app-icon name="arrow-left" sizeClass="w-4 h-4" />
              <span>Aréna</span>
            </button>

            <div class="flex items-center gap-2.5">
              @if (mode === 'sprint') {
                <span
                  class="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-extrabold"
                  [class]="
                    sprintTimeLeft() <= 10
                      ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      : 'bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-300'
                  "
                >
                  <app-icon name="clock" sizeClass="w-4 h-4" />
                  {{ sprintTimeLeft() }} mp
                </span>
                @if (sprintMultiplier() > 1) {
                  <span
                    class="animate-pop inline-flex items-center gap-1 rounded-xl bg-amber-500 text-slate-950 px-2.5 py-1.5 text-xs font-extrabold"
                  >
                    <app-icon name="flame" sizeClass="w-3.5 h-3.5" />
                    {{ sprintMultiplier() }}× Combo
                  </span>
                }
              } @else if (mode === 'match') {
                <span
                  class="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  <app-icon name="clock" sizeClass="w-4 h-4" />
                  {{ matchElapsedSec() }} mp
                </span>
              }

              <span
                class="inline-flex items-center gap-1.5 rounded-xl bg-teal-100 dark:bg-teal-950 px-3 py-1.5 text-xs sm:text-sm font-extrabold text-teal-800 dark:text-teal-300"
              >
                <app-icon name="trophy" sizeClass="w-4 h-4" />
                {{ currentScore() }} pt
              </span>
            </div>
          </div>

          <!-- ========== MODE 1: VILLÁM-PÁROSÍTÓ (MATCH ARENA) ========== -->
          @if (mode === 'match') {
            <div class="space-y-4">
              <div class="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Kör: {{ matchRound() }} / {{ matchTotalRounds }} · Párosítsd a latin és magyar kártyákat!</span>
                <span>Párok: {{ matchMatchedPairs() }}/{{ matchPairsPerRound() }}</span>
              </div>
              <app-progress-bar
                [value]="((matchRound() - 1 + matchMatchedPairs() / matchPairsPerRound()) / matchTotalRounds) * 100"
                colorClass="bg-teal-600 dark:bg-teal-500"
                heightClass="h-2"
              />

              <div class="grid grid-cols-2 gap-3 sm:gap-4">
                <!-- Left Column: Latin -->
                <div class="space-y-2.5">
                  <div class="text-center text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    Latin kifejezés
                  </div>
                  @for (item of matchLeft(); track item.key) {
                    <button
                      type="button"
                      [disabled]="item.matched"
                      (click)="selectMatchItem(item)"
                      class="w-full rounded-2xl border-2 px-3 py-3.5 sm:px-4 sm:py-4 text-center text-xs sm:text-sm font-semibold italic transition min-h-[60px] flex items-center justify-center"
                      [class]="matchCardClass(item)"
                    >
                      {{ item.text }}
                    </button>
                  }
                </div>

                <!-- Right Column: Hungarian -->
                <div class="space-y-2.5">
                  <div class="text-center text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                    Magyar megfelelő
                  </div>
                  @for (item of matchRight(); track item.key) {
                    <button
                      type="button"
                      [disabled]="item.matched"
                      (click)="selectMatchItem(item)"
                      class="w-full rounded-2xl border-2 px-3 py-3.5 sm:px-4 sm:py-4 text-center text-xs sm:text-sm font-semibold transition min-h-[60px] flex items-center justify-center"
                      [class]="matchCardClass(item)"
                    >
                      {{ item.text }}
                    </button>
                  }
                </div>
              </div>
            </div>
          }

          <!-- ========== MODE 2: ANATÓMIAI SPRINT (60 MP) ========== -->
          @if (mode === 'sprint' && sprintCurrent(); as sp) {
            <div class="space-y-4">
              <app-progress-bar
                [value]="(sprintTimeLeft() / 60) * 100"
                [colorClass]="sprintTimeLeft() <= 10 ? 'bg-rose-600' : 'bg-sky-800 dark:bg-teal-500'"
                heightClass="h-2"
              />

              <div
                class="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-6 shadow-sm"
                [class.animate-shake]="sprintFeedback() === 'wrong'"
              >
                <div class="space-y-1.5">
                  <span class="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {{
                      sp.askLatin
                        ? 'Válaszd ki a megfelelő latin kifejezést!'
                        : 'Mit jelent ez a latin kifejezés magyarul?'
                    }}
                  </span>
                  <h2
                    class="text-2xl sm:text-3xl font-extrabold"
                    [class]="sp.askLatin ? 'text-slate-900 dark:text-white' : 'latin-term'"
                  >
                    {{ sp.askLatin ? sp.term.hungarian : sp.term.latin }}
                  </h2>
                  @if (sprintStreak() > 1) {
                    <div class="text-xs font-bold text-amber-600 dark:text-amber-400">
                      {{ sprintStreak() }} sorozatban helyes!
                    </div>
                  }
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  @for (opt of sp.options; track opt.id) {
                    <button
                      type="button"
                      (click)="answerSprint(opt)"
                      class="rounded-2xl border-2 px-4 py-4 text-sm sm:text-base font-bold transition min-h-[60px]"
                      [class]="sprintOptionClass(opt, sp)"
                    >
                      <span [class.italic]="sp.askLatin">
                        {{ sp.askLatin ? opt.latin : opt.hungarian }}
                      </span>
                    </button>
                  }
                </div>
              </div>
            </div>
          }

          <!-- ========== MODE 3: BETŰÉPÍTŐ / HELYESÍRÁSI MESTER ========== -->
          @if (mode === 'builder' && builderCurrent(); as bt) {
            <div class="space-y-4">
              <div class="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>{{ builderIndex() + 1 }}. / {{ builderQueue().length }} kifejezés</span>
                <span>{{ difficulty() === 'alap' ? 'Szótagcsempe mód' : 'Billentyűzetes helyesírás mód' }}</span>
              </div>
              <app-progress-bar
                [value]="((builderIndex() + (builderChecked() ? 1 : 0)) / builderQueue().length) * 100"
                colorClass="bg-amber-500"
                heightClass="h-2"
              />

              <div
                class="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6 shadow-sm"
              >
                <div class="text-center space-y-1.5">
                  <span
                    class="inline-flex rounded-full bg-teal-100 dark:bg-teal-950 px-3 py-1 text-xs font-bold text-teal-800 dark:text-teal-300"
                  >
                    {{ categoryLabel(bt.category) }}
                  </span>
                  <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {{ bt.hungarian }}
                  </h2>
                  <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    {{ bt.functionDesc }}
                  </p>
                </div>

                @if (difficulty() === 'alap') {
                  <!-- Tile Assembly Zone -->
                  <div
                    class="min-h-[68px] rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-3 flex flex-wrap items-center justify-center gap-2"
                  >
                    @if (builderSelected().length === 0) {
                      <span class="text-xs sm:text-sm text-slate-400">
                        Koppints az alábbi csempékre a latin szó kirakásához…
                      </span>
                    } @else {
                      @for (ch of builderSelected(); track ch.id) {
                        <button
                          type="button"
                          [disabled]="builderChecked()"
                          (click)="removeBuilderChunk(ch)"
                          class="rounded-xl bg-sky-800 text-white px-3.5 py-2 text-sm sm:text-base font-bold italic shadow-xs hover:bg-sky-900 transition"
                        >
                          {{ ch.text }}
                        </button>
                      }
                    }
                  </div>

                  <!-- Scrambled Tile Pool -->
                  <div class="flex flex-wrap items-center justify-center gap-2">
                    @for (ch of builderPool(); track ch.id) {
                      <button
                        type="button"
                        [disabled]="ch.used || builderChecked()"
                        (click)="pickBuilderChunk(ch)"
                        class="rounded-xl border-2 px-3.5 py-2.5 text-sm sm:text-base font-bold italic transition min-h-[44px]"
                        [class]="
                          ch.used
                            ? 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/40 text-slate-300 dark:text-slate-600'
                            : 'border-teal-300 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200 hover:bg-teal-100 dark:hover:bg-teal-900/70'
                        "
                      >
                        {{ ch.text }}
                      </button>
                    }
                  </div>
                } @else {
                  <!-- Advanced Keyboard Mode -->
                  <div class="space-y-2">
                    <label class="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Írd be pontosan az eredeti latin kifejezést (elírás-toleráns ellenőrzés):
                    </label>
                    <input
                      type="text"
                      [disabled]="builderChecked()"
                      [value]="builderTyped()"
                      (input)="builderTyped.set($any($event.target).value)"
                      (keydown.enter)="!builderChecked() ? checkBuilder() : nextBuilder()"
                      placeholder="pl. Syndesmosis, Cranium, M. trapezius..."
                      autocomplete="off"
                      autocapitalize="off"
                      spellcheck="false"
                      class="w-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3.5 text-base font-semibold italic text-slate-900 dark:text-white focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                }

                @if (builderFeedback(); as fb) {
                  <div
                    class="animate-pop rounded-2xl border-l-4 p-4 space-y-1"
                    [class]="
                      fb.status === 'exact'
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40'
                        : fb.status === 'close'
                          ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40'
                          : 'border-rose-600 bg-rose-50 dark:bg-rose-950/40'
                    "
                  >
                    <div class="text-xs font-extrabold uppercase tracking-wider">
                      {{ fb.title }}
                    </div>
                    <div class="text-sm text-slate-700 dark:text-slate-200">
                      Helyes latin alak:
                      <strong class="latin-term text-base">{{ bt.latin }}</strong>
                    </div>
                  </div>
                }

                <div class="flex flex-wrap items-center justify-between gap-3">
                  @if (!builderChecked()) {
                    @if (difficulty() === 'alap') {
                      <button
                        type="button"
                        (click)="hintBuilder()"
                        class="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[44px]"
                      >
                        Segítség (következő rész)
                      </button>
                    } @else {
                      <span class="text-xs text-slate-400">Enterrel is ellenőrizheted</span>
                    }
                    <button
                      type="button"
                      (click)="checkBuilder()"
                      class="rounded-2xl bg-sky-800 hover:bg-sky-900 text-white px-6 py-3 text-sm font-extrabold transition min-h-[48px]"
                    >
                      Ellenőrzés
                    </button>
                  } @else {
                    <button
                      type="button"
                      (click)="nextBuilder()"
                      class="w-full rounded-2xl bg-sky-800 hover:bg-sky-900 text-white py-3.5 text-sm sm:text-base font-extrabold transition min-h-[50px]"
                    >
                      {{ builderIndex() + 1 < builderQueue().length ? 'Következő szó →' : 'Összegzés' }}
                    </button>
                  }
                </div>
              </div>
            </div>
          }

          <!-- ========== MODE 4: FUNKCIÓ-ÖSSZEKÖTŐ (MI A FELADATA?) ========== -->
          @if (mode === 'function' && funcCurrent(); as fq) {
            <div class="space-y-4">
              <div class="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>{{ funcIndex() + 1 }}. / {{ funcQueue().length }} kérdés</span>
                <span>Funkcionális anatómia</span>
              </div>
              <app-progress-bar
                [value]="((funcIndex() + (funcAnswered() ? 1 : 0)) / funcQueue().length) * 100"
                colorClass="bg-cyan-700 dark:bg-teal-500"
                heightClass="h-2"
              />

              <div
                class="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5 shadow-sm"
              >
                <div class="space-y-1.5">
                  <span
                    class="inline-flex rounded-full bg-teal-100 dark:bg-teal-950 px-3 py-1 text-xs font-bold text-teal-800 dark:text-teal-300"
                  >
                    {{ categoryLabel(fq.term.category) }}
                  </span>
                  <h2 class="latin-term text-2xl sm:text-3xl font-extrabold">
                    {{ fq.term.latin }}
                  </h2>
                  @if (difficulty() === 'alap') {
                    <p class="text-sm font-semibold text-slate-500 dark:text-slate-400">
                      ({{ fq.term.hungarian }})
                    </p>
                  }
                  <p class="text-sm font-bold text-slate-800 dark:text-slate-200 pt-1">
                    Melyik állítás írja le pontosan a funkcióját / jellemzőjét?
                  </p>
                </div>

                <div class="space-y-2.5">
                  @for (opt of fq.options; track opt.id) {
                    <button
                      type="button"
                      [disabled]="funcAnswered()"
                      (click)="answerFunction(opt)"
                      class="w-full text-left rounded-2xl border-2 p-4 text-sm leading-relaxed font-medium transition min-h-[56px]"
                      [class]="funcOptionClass(opt, fq)"
                    >
                      {{ opt.functionDesc }}
                    </button>
                  }
                </div>

                @if (funcAnswered()) {
                  <div
                    class="animate-pop rounded-2xl border border-teal-200 dark:border-teal-900 bg-teal-50/70 dark:bg-teal-950/40 p-4 text-sm space-y-1"
                  >
                    <div>
                      <strong class="latin-term">{{ fq.term.latin }}</strong> —
                      <strong>{{ fq.term.hungarian }}</strong>
                    </div>
                    @if (fq.term.origin || fq.term.insertion) {
                      <div class="text-xs text-slate-600 dark:text-slate-300">
                        @if (fq.term.origin) {
                          <span><strong>E:</strong> {{ fq.term.origin }} </span>
                        }
                        @if (fq.term.insertion) {
                          <span><strong>T:</strong> {{ fq.term.insertion }}</span>
                        }
                      </div>
                    }
                  </div>
                  <button
                    type="button"
                    (click)="nextFunction()"
                    class="w-full rounded-2xl bg-sky-800 hover:bg-sky-900 text-white py-3.5 text-sm sm:text-base font-extrabold transition min-h-[50px]"
                  >
                    {{ funcIndex() + 1 < funcQueue().length ? 'Következő →' : 'Összegzés' }}
                  </button>
                }
              </div>
            </div>
          }

          <!-- ========== MODE 5: RENDSZEREZŐ (TÁJÉKOZÓDÁS) ========== -->
          @if (mode === 'sorter' && sorterCurrent(); as st) {
            <div class="space-y-4">
              <div class="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>{{ sorterIndex() + 1 }}. / {{ sorterQueue().length }} képlet</span>
                <span>Sorold be a megfelelő anatómiai régióba!</span>
              </div>
              <app-progress-bar
                [value]="((sorterIndex() + (sorterFeedback() ? 1 : 0)) / sorterQueue().length) * 100"
                colorClass="bg-indigo-600 dark:bg-teal-500"
                heightClass="h-2"
              />

              <!-- Draggable / Top Term Card -->
              <div
                draggable="true"
                (dragstart)="onSorterDragStart($event)"
                class="rounded-3xl border-2 border-sky-200 dark:border-sky-900 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-2 shadow-sm cursor-grab active:cursor-grabbing"
                [class.animate-shake]="sorterFeedback()?.correct === false"
              >
                <span
                  class="inline-flex rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-bold text-slate-600 dark:text-slate-300"
                >
                  {{ categoryLabel(st.category) }}
                </span>
                <h2 class="latin-term text-2xl sm:text-3xl font-extrabold">
                  {{ st.latin }}
                </h2>
                @if (difficulty() === 'alap') {
                  <p class="text-base font-bold text-slate-800 dark:text-slate-200">
                    {{ st.hungarian }}
                  </p>
                }
                <p class="text-xs text-slate-400 pt-1">
                  Húzd a lenti zónák egyikébe vagy koppints a régió gombjára!
                </p>
              </div>

              @if (sorterFeedback(); as sfb) {
                <div
                  class="animate-pop rounded-2xl border-l-4 p-4 text-sm"
                  [class]="
                    sfb.correct
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                      : 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                  "
                >
                  <strong>
                    {{
                      sfb.correct
                        ? 'Helyes besorolás!'
                        : 'A helyes régió: ' + regionLabel(st.region) + '.'
                    }}
                  </strong>
                  <span class="block text-xs mt-0.5 opacity-90">
                    {{ st.hungarian }} — {{ st.functionDesc }}
                  </span>
                </div>
              }

              <!-- 4 Anatomical Region Drop Zones / Buttons -->
              <div class="grid grid-cols-2 gap-3">
                @for (reg of sorterRegions; track reg.id) {
                  <button
                    type="button"
                    [disabled]="!!sorterFeedback()"
                    (click)="pickSorterRegion(reg.id)"
                    (dragover)="onSorterDragOver($event, reg.id)"
                    (dragleave)="dragOverRegion.set(null)"
                    (drop)="onSorterDrop($event, reg.id)"
                    class="rounded-2xl border-2 p-4 sm:p-5 text-left transition min-h-[88px] flex flex-col justify-center"
                    [class]="sorterZoneClass(reg.id, st)"
                  >
                    <div class="text-base font-extrabold text-slate-900 dark:text-white">
                      {{ reg.label }}
                    </div>
                    <div class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {{ reg.hint }}
                    </div>
                  </button>
                }
              </div>
            </div>
          }
        </div>
      }

      <!-- ================= END-OF-ROUND SUMMARY ================= -->
      @else if (summary(); as sum) {
        <section class="max-w-2xl mx-auto space-y-6 animate-pop">
          <div
            class="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 sm:p-9 text-center space-y-5 shadow-sm"
          >
            <div
              class="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400"
            >
              <app-icon name="trophy" sizeClass="w-8 h-8" />
            </div>

            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                {{ modeTitle(sum.mode) }} · {{ sum.difficulty === 'alap' ? 'Alap' : 'Vizsga' }} szint
              </span>
              <h2 class="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {{ sum.score }} pont · {{ sum.accuracy }}% pontosság
              </h2>
              <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {{ sum.correct }} / {{ sum.total }} helyes válasz
                @if (sum.timeSec !== undefined) {
                  · Idő: {{ sum.timeSec }} mp
                }
              </p>
            </div>

            <div class="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              <button
                type="button"
                (click)="startGame(sum.mode)"
                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 text-sm font-extrabold transition min-h-[48px]"
              >
                <app-icon name="refresh" sizeClass="w-4 h-4" />
                <span>Újrajátszás</span>
              </button>
              <button
                type="button"
                (click)="exitGame()"
                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-700 px-6 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition min-h-[48px]"
              >
                <span>Másik játékmód</span>
              </button>
            </div>
          </div>

          @if (sum.missedTerms.length > 0) {
            <div class="space-y-3">
              <h3 class="text-base font-extrabold text-slate-900 dark:text-white">
                Hibázott / gyakorlandó szavak ({{ sum.missedTerms.length }})
              </h3>
              <p class="text-xs text-slate-500 dark:text-slate-400">
                Ezeket automatikusan elmentettük a „Gyakorlandó fogalmak” közé. Koppints rájuk a
                részletekért!
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                @for (mt of sum.missedTerms; track mt.id) {
                  <button
                    type="button"
                    (click)="inspectTerm.set(mt)"
                    class="text-left rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 p-4 hover:border-teal-500 transition"
                  >
                    <div class="latin-term text-base font-bold">{{ mt.latin }}</div>
                    <div class="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {{ mt.hungarian }}
                    </div>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {{ mt.functionDesc }}
                    </p>
                  </button>
                }
              </div>
            </div>
          }
        </section>
      }

      <app-latin-tooltip [term]="inspectTerm()" (closed)="inspectTerm.set(null)" />
    </div>
  `,
})
export class LatinGameComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly engine = inject(StudyEngineService);

  protected readonly gameModes = GAME_MODES;
  protected readonly sorterRegions = SORTER_REGIONS;
  protected readonly totalTerms = LATIN_TERMS.length;
  protected readonly categories: { id: LatinCategory; label: string }[] = (
    Object.keys(LATIN_CATEGORY_LABELS) as LatinCategory[]
  ).map((id) => ({ id, label: LATIN_CATEGORY_LABELS[id] }));

  protected readonly lobbyTab = signal<'games' | 'dictionary'>('games');
  protected readonly difficulty = signal<GameDifficulty>('alap');
  protected readonly practiceOnly = signal<boolean>(false);
  protected readonly activeMode = signal<LatinGameMode | null>(null);
  protected readonly summary = signal<RoundSummary | null>(null);
  protected readonly inspectTerm = signal<LatinTerm | null>(null);
  protected readonly currentScore = signal<number>(0);

  // Dictionary filters
  protected readonly dictSearch = signal('');
  protected readonly dictCategory = signal<string>('all');

  protected readonly filteredDictionary = computed(() => {
    const q = this.dictSearch().trim().toLowerCase();
    const cat = this.dictCategory();
    return LATIN_TERMS.filter((t) => {
      if (cat !== 'all' && t.category !== cat) return false;
      if (!q) return true;
      return (
        t.latin.toLowerCase().includes(q) ||
        t.hungarian.toLowerCase().includes(q) ||
        t.functionDesc.toLowerCase().includes(q)
      );
    });
  });

  // Shared round tracking
  private roundCorrect = 0;
  private roundTotal = 0;
  private roundMissedMap = new Map<string, LatinTerm>();
  private intervalHandle: ReturnType<typeof setInterval> | null = null;

  // Mode 1: Match Arena
  protected readonly matchTotalRounds = 3;
  protected readonly matchRound = signal(1);
  protected readonly matchLeft = signal<MatchItem[]>([]);
  protected readonly matchRight = signal<MatchItem[]>([]);
  protected readonly matchSelectedLeft = signal<string | null>(null);
  protected readonly matchSelectedRight = signal<string | null>(null);
  protected readonly matchErrorKeys = signal<string[]>([]);
  protected readonly matchElapsedSec = signal(0);
  protected readonly matchPairsPerRound = computed(() => (this.difficulty() === 'alap' ? 4 : 6));
  protected readonly matchMatchedPairs = computed(
    () => this.matchLeft().filter((i) => i.matched).length,
  );

  // Mode 2: Sprint (60s)
  protected readonly sprintTimeLeft = signal(60);
  protected readonly sprintStreak = signal(0);
  protected readonly sprintFeedback = signal<'correct' | 'wrong' | null>(null);
  protected readonly sprintPickedId = signal<string | null>(null);
  protected readonly sprintCurrent = signal<{
    term: LatinTerm;
    options: LatinTerm[];
    askLatin: boolean;
  } | null>(null);
  protected readonly sprintMultiplier = computed(() => {
    const s = this.sprintStreak();
    if (s >= 10) return 5;
    if (s >= 6) return 3;
    if (s >= 3) return 2;
    return 1;
  });

  // Mode 3: Builder (Spelling Master)
  protected readonly builderQueue = signal<LatinTerm[]>([]);
  protected readonly builderIndex = signal(0);
  protected readonly builderPool = signal<BuilderChunk[]>([]);
  protected readonly builderSelected = signal<BuilderChunk[]>([]);
  protected readonly builderTyped = signal('');
  protected readonly builderChecked = signal(false);
  protected readonly builderFeedback = signal<{
    status: 'exact' | 'close' | 'wrong';
    title: string;
  } | null>(null);
  protected readonly builderCurrent = computed(
    () => this.builderQueue()[this.builderIndex()] ?? null,
  );

  // Mode 4: Function Connector
  protected readonly funcQueue = signal<{ term: LatinTerm; options: LatinTerm[] }[]>([]);
  protected readonly funcIndex = signal(0);
  protected readonly funcAnswered = signal(false);
  protected readonly funcPickedId = signal<string | null>(null);
  protected readonly funcCurrent = computed(() => this.funcQueue()[this.funcIndex()] ?? null);

  // Mode 5: Region Sorter
  protected readonly sorterQueue = signal<LatinTerm[]>([]);
  protected readonly sorterIndex = signal(0);
  protected readonly sorterFeedback = signal<{ correct: boolean; picked: AnatomicalRegion } | null>(
    null,
  );
  protected readonly dragOverRegion = signal<AnatomicalRegion | null>(null);
  protected readonly sorterCurrent = computed(
    () => this.sorterQueue()[this.sorterIndex()] ?? null,
  );

  private readonly termQueryParam = toSignal(
    this.route.queryParamMap.pipe(map((q) => q.get('term'))),
    { initialValue: null },
  );

  constructor() {
    this.destroyRef.onDestroy(() => this.clearTimers());

    effect(() => {
      const tid = this.termQueryParam();
      if (tid && LATIN_TERM_BY_ID[tid]) {
        this.inspectTerm.set(LATIN_TERM_BY_ID[tid]);
      }
    });
  }

  private clearTimers(): void {
    if (this.intervalHandle) {
      clearInterval(this.intervalHandle);
      this.intervalHandle = null;
    }
  }

  private getPool(filterFn?: (t: LatinTerm) => boolean): LatinTerm[] {
    let base =
      this.practiceOnly() && this.engine.practiceLatinTerms().length >= 4
        ? this.engine.practiceLatinTerms()
        : LATIN_TERMS;

    if (this.difficulty() === 'alap' && !this.practiceOnly()) {
      const easier = base.filter((t) => t.difficulty <= 2);
      if (easier.length >= 16) base = easier;
    }

    if (filterFn) {
      const filtered = base.filter(filterFn);
      if (filtered.length >= 8) return filtered;
      return LATIN_TERMS.filter(filterFn);
    }
    return base;
  }

  protected startGame(mode: LatinGameMode): void {
    this.clearTimers();
    this.activeMode.set(mode);
    this.summary.set(null);
    this.currentScore.set(0);
    this.roundCorrect = 0;
    this.roundTotal = 0;
    this.roundMissedMap.clear();

    switch (mode) {
      case 'match':
        this.initMatchGame();
        break;
      case 'sprint':
        this.initSprintGame();
        break;
      case 'builder':
        this.initBuilderGame();
        break;
      case 'function':
        this.initFunctionGame();
        break;
      case 'sorter':
        this.initSorterGame();
        break;
    }
  }

  protected exitGame(): void {
    this.clearTimers();
    this.activeMode.set(null);
    this.summary.set(null);
  }

  private finishGame(mode: LatinGameMode, timeSec?: number): void {
    this.clearTimers();
    const total = Math.max(1, this.roundTotal);
    const accuracy = Math.round((this.roundCorrect / total) * 100);
    const score = this.currentScore();

    this.engine.recordLatinGameSession(mode, this.difficulty(), score, accuracy, timeSec);
    this.activeMode.set(null);
    this.summary.set({
      mode,
      difficulty: this.difficulty(),
      score,
      correct: this.roundCorrect,
      total: this.roundTotal,
      accuracy,
      timeSec,
      missedTerms: [...this.roundMissedMap.values()],
    });
  }

  private recordTermOutcome(term: LatinTerm, correct: boolean): void {
    this.roundTotal += 1;
    if (correct) {
      this.roundCorrect += 1;
    } else {
      this.roundMissedMap.set(term.id, term);
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate(45);
        } catch {
          // ignore
        }
      }
    }
    this.engine.recordLatinTermResult(term.id, correct);
  }

  // ==================== MODE 1: MATCH ARENA ====================
  private initMatchGame(): void {
    this.matchRound.set(1);
    this.matchElapsedSec.set(0);
    this.setupMatchRound();
    this.intervalHandle = setInterval(() => {
      this.matchElapsedSec.update((v) => v + 1);
    }, 1000);
  }

  private setupMatchRound(): void {
    const count = this.matchPairsPerRound();
    const picked = shuffle(this.getPool()).slice(0, count);
    this.matchLeft.set(
      shuffle(picked).map((t) => ({
        key: `L-${t.id}`,
        termId: t.id,
        text: t.latin,
        side: 'latin',
        matched: false,
      })),
    );
    this.matchRight.set(
      shuffle(picked).map((t) => ({
        key: `R-${t.id}`,
        termId: t.id,
        text: t.hungarian,
        side: 'hu',
        matched: false,
      })),
    );
    this.matchSelectedLeft.set(null);
    this.matchSelectedRight.set(null);
    this.matchErrorKeys.set([]);
  }

  protected selectMatchItem(item: MatchItem): void {
    if (item.matched) return;
    if (item.side === 'latin') {
      this.matchSelectedLeft.set(this.matchSelectedLeft() === item.key ? null : item.key);
    } else {
      this.matchSelectedRight.set(this.matchSelectedRight() === item.key ? null : item.key);
    }

    const lKey = this.matchSelectedLeft();
    const rKey = this.matchSelectedRight();
    if (!lKey || !rKey) return;

    const leftItem = this.matchLeft().find((x) => x.key === lKey);
    const rightItem = this.matchRight().find((x) => x.key === rKey);
    if (!leftItem || !rightItem) return;

    const term = LATIN_TERM_BY_ID[leftItem.termId];
    if (leftItem.termId === rightItem.termId) {
      if (term) this.recordTermOutcome(term, true);
      this.currentScore.update((s) => s + 20);
      this.matchLeft.update((list) =>
        list.map((x) => (x.key === lKey ? { ...x, matched: true } : x)),
      );
      this.matchRight.update((list) =>
        list.map((x) => (x.key === rKey ? { ...x, matched: true } : x)),
      );
      this.matchSelectedLeft.set(null);
      this.matchSelectedRight.set(null);

      // Check round completion
      if (this.matchLeft().every((x) => x.matched)) {
        setTimeout(() => {
          if (this.activeMode() !== 'match') return;
          if (this.matchRound() < this.matchTotalRounds) {
            this.matchRound.update((r) => r + 1);
            this.setupMatchRound();
          } else {
            this.finishGame('match', this.matchElapsedSec());
          }
        }, 420);
      }
    } else {
      if (term) this.recordTermOutcome(term, false);
      this.matchErrorKeys.set([lKey, rKey]);
      this.matchSelectedLeft.set(null);
      this.matchSelectedRight.set(null);
      setTimeout(() => this.matchErrorKeys.set([]), 450);
    }
  }

  protected matchCardClass(item: MatchItem): string {
    if (item.matched) {
      return 'animate-match border-emerald-500 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300';
    }
    if (this.matchErrorKeys().includes(item.key)) {
      return 'animate-shake border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300';
    }
    const isSel =
      item.key === this.matchSelectedLeft() || item.key === this.matchSelectedRight();
    if (isSel) {
      return 'border-sky-700 bg-sky-50 dark:bg-sky-950/70 text-sky-900 dark:text-sky-200 shadow-sm scale-[1.02]';
    }
    return 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-teal-400';
  }

  // ==================== MODE 2: SPRINT (60s) ====================
  private initSprintGame(): void {
    this.sprintTimeLeft.set(60);
    this.sprintStreak.set(0);
    this.nextSprintQuestion();
    this.intervalHandle = setInterval(() => {
      const next = this.sprintTimeLeft() - 1;
      this.sprintTimeLeft.set(Math.max(0, next));
      if (next <= 0) {
        this.finishGame('sprint', 60);
      }
    }, 1000);
  }

  private nextSprintQuestion(): void {
    const pool = this.getPool();
    const term = pool[Math.floor(Math.random() * pool.length)];
    const distractors = shuffle(LATIN_TERMS.filter((t) => t.id !== term.id)).slice(0, 3);
    const askLatin = this.difficulty() === 'vizsga' ? Math.random() > 0.45 : true;
    this.sprintFeedback.set(null);
    this.sprintPickedId.set(null);
    this.sprintCurrent.set({
      term,
      options: shuffle([term, ...distractors]),
      askLatin,
    });
  }

  protected answerSprint(opt: LatinTerm): void {
    const cur = this.sprintCurrent();
    if (!cur || this.sprintFeedback()) return;

    this.sprintPickedId.set(opt.id);
    const correct = opt.id === cur.term.id;
    this.recordTermOutcome(cur.term, correct);

    if (correct) {
      this.sprintStreak.update((s) => s + 1);
      this.currentScore.update((sc) => sc + 10 * this.sprintMultiplier());
      this.sprintFeedback.set('correct');
    } else {
      this.sprintStreak.set(0);
      this.sprintFeedback.set('wrong');
    }

    setTimeout(() => {
      if (this.activeMode() === 'sprint' && this.sprintTimeLeft() > 0) {
        this.nextSprintQuestion();
      }
    }, correct ? 320 : 650);
  }

  protected sprintOptionClass(
    opt: LatinTerm,
    sp: { term: LatinTerm; options: LatinTerm[]; askLatin: boolean },
  ): string {
    if (!this.sprintFeedback()) {
      return 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 hover:border-teal-500 text-slate-900 dark:text-slate-100';
    }
    if (opt.id === sp.term.id) {
      return 'border-emerald-600 bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200';
    }
    if (opt.id === this.sprintPickedId()) {
      return 'border-rose-600 bg-rose-100 dark:bg-rose-950/70 text-rose-900 dark:text-rose-200';
    }
    return 'border-slate-200/60 dark:border-slate-800 opacity-50';
  }

  // ==================== MODE 3: BUILDER (SPELLING) ====================
  private initBuilderGame(): void {
    const picked = shuffle(this.getPool()).slice(0, 8);
    this.builderQueue.set(picked);
    this.builderIndex.set(0);
    this.setupBuilderWord();
  }

  private setupBuilderWord(): void {
    const term = this.builderCurrent();
    if (!term) return;
    const chunks = splitLatinIntoChunks(term.latin).map((text, idx) => ({
      id: idx,
      text,
      used: false,
    }));
    this.builderPool.set(shuffle(chunks));
    this.builderSelected.set([]);
    this.builderTyped.set('');
    this.builderChecked.set(false);
    this.builderFeedback.set(null);
  }

  protected pickBuilderChunk(chunk: BuilderChunk): void {
    if (chunk.used || this.builderChecked()) return;
    this.builderPool.update((list) =>
      list.map((c) => (c.id === chunk.id ? { ...c, used: true } : c)),
    );
    this.builderSelected.update((list) => [...list, chunk]);
  }

  protected removeBuilderChunk(chunk: BuilderChunk): void {
    if (this.builderChecked()) return;
    this.builderSelected.update((list) => list.filter((c) => c.id !== chunk.id));
    this.builderPool.update((list) =>
      list.map((c) => (c.id === chunk.id ? { ...c, used: false } : c)),
    );
  }

  protected hintBuilder(): void {
    const term = this.builderCurrent();
    if (!term || this.builderChecked()) return;
    const expectedChunks = splitLatinIntoChunks(term.latin);
    const nextIdx = this.builderSelected().length;
    if (nextIdx >= expectedChunks.length) return;

    const neededText = expectedChunks[nextIdx];
    const match = this.builderPool().find((c) => !c.used && c.text === neededText);
    if (match) {
      this.pickBuilderChunk(match);
    }
  }

  protected checkBuilder(): void {
    const term = this.builderCurrent();
    if (!term || this.builderChecked()) return;

    const target = normalizeLatin(term.latin);
    let candidate: string;
    if (this.difficulty() === 'alap') {
      const joined = this.builderSelected()
        .map((c) => c.text)
        .join(term.latin.split(' ').length >= 3 ? ' ' : '');
      candidate = normalizeLatin(joined);
      // Compare spaceless too because chunking multi-word 2-word terms joins cleanly
      const exactNoSpace = candidate.replace(/\s+/g, '') === target.replace(/\s+/g, '');
      this.builderChecked.set(true);
      if (exactNoSpace) {
        this.recordTermOutcome(term, true);
        this.currentScore.update((s) => s + 25);
        this.builderFeedback.set({ status: 'exact', title: 'Tökéletes helyesírás! (+25 pt)' });
      } else {
        this.recordTermOutcome(term, false);
        this.builderFeedback.set({
          status: 'wrong',
          title: 'Nem egészen — nézd meg a helyes sorrendet!',
        });
      }
    } else {
      candidate = normalizeLatin(this.builderTyped());
      const dist = levenshtein(candidate, target);
      this.builderChecked.set(true);
      if (dist === 0) {
        this.recordTermOutcome(term, true);
        this.currentScore.update((s) => s + 35);
        this.builderFeedback.set({ status: 'exact', title: 'Hibátlan latin írásmód! (+35 pt)' });
      } else if (dist <= 2 && candidate.length >= 4) {
        this.recordTermOutcome(term, true);
        this.currentScore.update((s) => s + 20);
        this.builderFeedback.set({
          status: 'close',
          title: `Majdnem tökéletes! (${dist} apró betűeltérés, +20 pt)`,
        });
      } else {
        this.recordTermOutcome(term, false);
        this.builderFeedback.set({
          status: 'wrong',
          title: 'Ezt még érdemes gyakorolni — elmentve a gyakorlólistába!',
        });
      }
    }
  }

  protected nextBuilder(): void {
    if (this.builderIndex() + 1 < this.builderQueue().length) {
      this.builderIndex.update((i) => i + 1);
      this.setupBuilderWord();
    } else {
      this.finishGame('builder');
    }
  }

  // ==================== MODE 4: FUNCTION CONNECTOR ====================
  private initFunctionGame(): void {
    const picked = shuffle(this.getPool()).slice(0, 10);
    const items = picked.map((term) => {
      const others = shuffle(
        LATIN_TERMS.filter((t) => t.id !== term.id && t.functionDesc !== term.functionDesc),
      ).slice(0, 3);
      return { term, options: shuffle([term, ...others]) };
    });
    this.funcQueue.set(items);
    this.funcIndex.set(0);
    this.funcAnswered.set(false);
    this.funcPickedId.set(null);
  }

  protected answerFunction(opt: LatinTerm): void {
    const cur = this.funcCurrent();
    if (!cur || this.funcAnswered()) return;
    this.funcAnswered.set(true);
    this.funcPickedId.set(opt.id);
    const correct = opt.id === cur.term.id;
    this.recordTermOutcome(cur.term, correct);
    if (correct) {
      this.currentScore.update((s) => s + 20);
    }
  }

  protected nextFunction(): void {
    if (this.funcIndex() + 1 < this.funcQueue().length) {
      this.funcIndex.update((i) => i + 1);
      this.funcAnswered.set(false);
      this.funcPickedId.set(null);
    } else {
      this.finishGame('function');
    }
  }

  protected funcOptionClass(
    opt: LatinTerm,
    fq: { term: LatinTerm; options: LatinTerm[] },
  ): string {
    if (!this.funcAnswered()) {
      return 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 hover:border-teal-500 text-slate-800 dark:text-slate-100';
    }
    if (opt.id === fq.term.id) {
      return 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200';
    }
    if (opt.id === this.funcPickedId()) {
      return 'border-rose-600 bg-rose-50 dark:bg-rose-950/60 text-rose-950 dark:text-rose-200';
    }
    return 'border-slate-200/60 dark:border-slate-800 opacity-55';
  }

  // ==================== MODE 5: REGION SORTER ====================
  private initSorterGame(): void {
    const regional = this.getPool((t) => t.region !== 'altalanos');
    this.sorterQueue.set(shuffle(regional).slice(0, 12));
    this.sorterIndex.set(0);
    this.sorterFeedback.set(null);
    this.dragOverRegion.set(null);
  }

  protected onSorterDragStart(ev: DragEvent): void {
    const cur = this.sorterCurrent();
    if (cur && ev.dataTransfer) {
      ev.dataTransfer.setData('text/plain', cur.id);
      ev.dataTransfer.effectAllowed = 'move';
    }
  }

  protected onSorterDragOver(ev: DragEvent, region: AnatomicalRegion): void {
    ev.preventDefault();
    this.dragOverRegion.set(region);
  }

  protected onSorterDrop(ev: DragEvent, region: AnatomicalRegion): void {
    ev.preventDefault();
    this.dragOverRegion.set(null);
    this.pickSorterRegion(region);
  }

  protected pickSorterRegion(region: AnatomicalRegion): void {
    const cur = this.sorterCurrent();
    if (!cur || this.sorterFeedback()) return;

    const correct = cur.region === region;
    this.recordTermOutcome(cur, correct);
    if (correct) {
      this.currentScore.update((s) => s + 15);
    }
    this.sorterFeedback.set({ correct, picked: region });

    setTimeout(() => {
      if (this.activeMode() !== 'sorter') return;
      if (this.sorterIndex() + 1 < this.sorterQueue().length) {
        this.sorterIndex.update((i) => i + 1);
        this.sorterFeedback.set(null);
      } else {
        this.finishGame('sorter');
      }
    }, correct ? 650 : 1400);
  }

  protected sorterZoneClass(region: AnatomicalRegion, st: LatinTerm): string {
    const fb = this.sorterFeedback();
    if (fb) {
      if (region === st.region) {
        return 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60';
      }
      if (region === fb.picked && !fb.correct) {
        return 'border-rose-600 bg-rose-50 dark:bg-rose-950/60';
      }
      return 'border-slate-200 dark:border-slate-800 opacity-50';
    }
    if (this.dragOverRegion() === region) {
      return 'border-teal-500 bg-teal-50 dark:bg-teal-950/60 scale-[1.02]';
    }
    return 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-500 hover:bg-sky-50/40 dark:hover:bg-slate-800';
  }

  // Helpers
  protected highScoreFor(mode: LatinGameMode) {
    return this.engine.state().gameHighScores[`${mode}_${this.difficulty()}`] ?? null;
  }

  protected termNeedsPractice(termId: string): boolean {
    return !!this.engine.state().latinStats[termId]?.needsPractice;
  }

  protected categoryLabel(cat: LatinCategory): string {
    return LATIN_CATEGORY_LABELS[cat];
  }

  protected regionLabel(reg: AnatomicalRegion): string {
    return ANATOMICAL_REGION_LABELS[reg];
  }

  protected modeTitle(mode: LatinGameMode): string {
    return GAME_MODES.find((g) => g.id === mode)?.title ?? mode;
  }
}
