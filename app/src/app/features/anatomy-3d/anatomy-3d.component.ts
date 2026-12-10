import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GameDifficulty } from '../../core/models/study.models';
import { StorageService } from '../../core/services/storage.service';
import { StudyEngineService } from '../../core/services/study-engine.service';
import { ThemeService } from '../../core/services/theme.service';
import {
  ANATOMY_3D_BY_ID,
  ANATOMY_3D_REGIONS,
  ANATOMY_3D_STRUCTURES,
  Anatomy3DGameMode,
  Anatomy3DRegion,
  Anatomy3DStructure,
  AnatomyLayer,
  CameraViewPreset,
  FUNCTIONAL_CHALLENGE_MUSCLES,
  LATIN_MOVEMENT_OPTIONS,
  SPATIAL_COMPASS_QUESTIONS,
  SpatialCompassQuestion,
} from '../../data/anatomy-3d.data';
import { IconComponent, IconName } from '../../shared/components/icon.component';
import { AnatomySceneService } from './anatomy-scene.service';

interface ModeCard {
  id: Anatomy3DGameMode;
  title: string;
  tagline: string;
  icon: IconName;
  accent: string;
}

const MODES: ModeCard[] = [
  {
    id: 'identify',
    title: 'Mi villog?',
    tagline: 'Kiemelt rész → Latin név',
    icon: 'sparkles',
    accent: 'from-amber-500 to-orange-600',
  },
  {
    id: 'find',
    title: 'Bökj rá!',
    tagline: 'Latin név → Keresd a testen',
    icon: 'target',
    accent: 'from-teal-600 to-emerald-600',
  },
  {
    id: 'functional',
    title: 'Eredés – Tapadás',
    tagline: 'Csontok + Latin működés',
    icon: 'activity',
    accent: 'from-sky-800 to-cyan-700',
  },
  {
    id: 'compass',
    title: 'Iránytű 3D',
    tagline: 'Lateralis · Medialis · Profundus',
    icon: 'zap',
    accent: 'from-indigo-700 to-sky-800',
  },
  {
    id: 'explore',
    title: '3D Felfedező',
    tagline: 'Szabad forgatás és rétegbontás',
    icon: 'bone',
    accent: 'from-slate-700 to-slate-900',
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeLatin(s: string): string {
  return s.toLowerCase().replace(/^m\.\s*/, '').replace(/\s+/g, ' ').trim();
}

function levenshtein(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return dp[a.length][b.length];
}

@Component({
  selector: 'app-anatomy-3d',
  standalone: true,
  providers: [AnatomySceneService],
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-4">
      <!-- ================= COMPACT HEADER (LOBBY) ================= -->
      @if (!activeMode()) {
        <header class="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Anatomia 3D · Testtérkép
            </h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              Interaktív 3D csont- és izommodell · {{ totalStructures }} vizsgaképlet
              @if (engine.masteredAnatomy3DCount() > 0) {
                <span class="font-bold text-teal-700 dark:text-teal-400">
                  · {{ engine.masteredAnatomy3DCount() }}/{{ totalStructures }} kipipálva
                </span>
              }
            </p>
          </div>

          <div class="flex items-center gap-2">
            <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1">
              <button
                type="button"
                (click)="difficulty.set('alap')"
                class="rounded-lg px-3 py-1.5 text-xs font-bold transition min-h-[34px]"
                [class]="difficulty() === 'alap' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'"
              >
                Alap
              </button>
              <button
                type="button"
                (click)="difficulty.set('vizsga')"
                class="rounded-lg px-3 py-1.5 text-xs font-bold transition min-h-[34px]"
                [class]="difficulty() === 'vizsga' ? 'bg-sky-800 text-white' : 'text-slate-600 dark:text-slate-300'"
              >
                Vizsga
              </button>
            </div>

            <button
              type="button"
              (click)="showAttribution.set(true)"
              class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-sky-400 min-h-[38px]"
              title="3D Modell források és licenc"
            >
              Licenc
            </button>
          </div>
        </header>

        <!-- Region Filter Chips -->
        <div class="max-w-4xl mx-auto flex flex-wrap items-center gap-2">
          @for (reg of regions; track reg.id) {
            <button
              type="button"
              (click)="selectedRegion.set(reg.id)"
              class="rounded-full px-3.5 py-1.5 text-xs font-bold transition min-h-[36px]"
              [class]="
                selectedRegion() === reg.id
                  ? 'bg-sky-800 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              "
            >
              {{ reg.label }}
            </button>
          }
        </div>

        <!-- 5 Clean Mode Cards -->
        <section class="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          @for (m of modes; track m.id) {
            <button
              type="button"
              (click)="startMode(m.id)"
              class="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-center justify-between gap-3 hover:border-teal-500 transition"
            >
              <div class="flex items-center gap-3.5 min-w-0">
                <div
                  class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-xs"
                  [class]="m.accent"
                >
                  <app-icon [name]="m.icon" sizeClass="w-5 h-5" />
                </div>
                <div class="min-w-0">
                  <div class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 truncate transition">
                    {{ m.title }}
                  </div>
                  <div class="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {{ m.tagline }}
                  </div>
                </div>
              </div>
              <app-icon name="chevron-right" sizeClass="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          }
        </section>
      }

      <!-- ================= ACTIVE 3D STAGE (MOBILE-FIRST + DESKTOP 8/4 SPLIT) ================= -->
      <section
        [class.hidden]="!activeMode()"
        class="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-5 -mx-4 sm:mx-0"
      >
        <!-- LEFT / TOP: 3D VIEWPORT (opaque bg, ZERO backdrop-blur over WebGL!) -->
        <div
          class="lg:col-span-8 relative overflow-hidden sm:rounded-3xl border-y sm:border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 h-[46dvh] min-h-[270px] lg:h-[calc(100dvh-110px)] lg:min-h-[580px]"
        >
          <!-- Three.js Canvas Mount -->
          <div #viewport class="w-full h-full touch-none"></div>

          <!-- Loading Overlay -->
          @if (scene.loading()) {
            <div
              class="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-slate-100/90 dark:bg-slate-950/90 backdrop-blur-xs p-6 text-center"
            >
              <div class="h-10 w-10 rounded-full border-4 border-teal-600 border-t-transparent animate-spin"></div>
              <div class="text-sm font-extrabold text-slate-900 dark:text-white">
                3D modell betöltése… {{ scene.loadProgress() }}%
              </div>
              <div class="text-xs text-slate-500 dark:text-slate-400">
                Első alkalommal letöltődik, utána offline is működik.
              </div>
            </div>
          }

          <!-- WebGL Fallback / Error -->
          @if (scene.errorMessage(); as err) {
            <div
              class="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-white/95 dark:bg-slate-950/95 p-6 text-center"
            >
              <app-icon name="alert" sizeClass="w-8 h-8 text-amber-500" />
              <p class="text-sm font-bold text-slate-800 dark:text-slate-200 max-w-sm">{{ err }}</p>
              <a
                routerLink="/latin-game"
                class="rounded-xl bg-teal-600 text-white px-4 py-2.5 text-xs font-bold"
              >
                Vissza a 2D Anatomia Latina játékhoz
              </a>
            </div>
          }

          <!-- TOP FLOATING BAR (Back + Progress | Camera Presets) -->
          <div
            class="pointer-events-none absolute top-3 inset-x-3 z-10 flex items-center justify-between gap-2"
          >
            <div class="pointer-events-auto flex items-center gap-1.5">
              <button
                type="button"
                (click)="exitToLobby()"
                class="inline-flex items-center gap-1 rounded-full bg-slate-900/90 text-white px-3 py-1.5 text-xs font-bold hover:bg-slate-900 transition min-h-[34px]"
              >
                <app-icon name="arrow-left" sizeClass="w-3.5 h-3.5" />
                <span>Menü</span>
              </button>

              @if (activeMode() !== 'explore' && !roundFinished()) {
                <span
                  class="rounded-full bg-slate-900/90 text-white px-3 py-1.5 text-xs font-bold"
                >
                  {{ questionIndex() + 1 }}/{{ totalQuestions() }}
                </span>
                @if (streak() > 1) {
                  <span
                    class="rounded-full bg-amber-500 text-slate-950 px-2.5 py-1.5 text-xs font-extrabold"
                  >
                    {{ streak() }}×
                  </span>
                }
              }
            </div>

            <!-- Camera View Presets -->
            <div class="pointer-events-auto flex items-center gap-1 rounded-full bg-slate-900/90 p-1 text-[11px] font-bold text-white">
              <button
                type="button"
                (click)="setCamera('anterior')"
                class="rounded-full px-2.5 py-1 hover:bg-white/20 transition"
              >
                Elöl
              </button>
              <button
                type="button"
                (click)="setCamera('posterior')"
                class="rounded-full px-2.5 py-1 hover:bg-white/20 transition"
              >
                Hátul
              </button>
              <button
                type="button"
                (click)="setCamera('lateral_right')"
                class="rounded-full px-2.5 py-1 hover:bg-white/20 transition hidden sm:inline"
              >
                Oldal
              </button>
              <button
                type="button"
                (click)="resetView()"
                class="rounded-full px-2 py-1 hover:bg-white/20 transition"
                title="Alapnézet (R)"
              >
                <app-icon name="rotate" sizeClass="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <!-- RIGHT-EDGE VERTICAL LAYER PEEL PILL (Mobile & Desktop) -->
          <div
            class="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-1 rounded-2xl bg-slate-900/90 p-1.5 text-[11px] font-bold text-white shadow-lg"
          >
            <button
              type="button"
              (click)="setLayer('skeleton')"
              class="rounded-xl px-2.5 py-2 transition text-center"
              [class]="activeLayer() === 'skeleton' ? 'bg-amber-400 text-slate-950' : 'hover:bg-white/15'"
              title="Csak csontváz (1)"
            >
              Csont
            </button>
            <button
              type="button"
              (click)="setLayer('deep')"
              class="rounded-xl px-2.5 py-2 transition text-center"
              [class]="activeLayer() === 'deep' ? 'bg-teal-400 text-slate-950' : 'hover:bg-white/15'"
              title="Mély izmok + csontváz (2)"
            >
              Mély
            </button>
            <button
              type="button"
              (click)="setLayer('superficial')"
              class="rounded-xl px-2.5 py-2 transition text-center"
              [class]="activeLayer() === 'superficial' ? 'bg-rose-400 text-slate-950' : 'hover:bg-white/15'"
              title="Felszíni izmok (3)"
            >
              Felszíni
            </button>
            <div class="h-px bg-white/15 my-0.5"></div>
            <button
              type="button"
              (click)="xrayMode.update((v) => !v)"
              class="rounded-xl px-2.5 py-1.5 transition text-center text-[10px]"
              [class]="xrayMode() ? 'bg-sky-400 text-slate-950' : 'hover:bg-white/15 text-slate-200'"
              title="Átlátszó röntgen nézet"
            >
              Röntgen
            </button>
          </div>

          <!-- Subtle Desktop Shortcut Hint -->
          <div
            class="hidden lg:flex absolute bottom-3 left-3 z-10 items-center gap-2 rounded-full bg-slate-900/85 px-3 py-1 text-[11px] text-slate-200"
          >
            <span>Húzás: forgatás · Görgő: zoom · 1/2/3: réteg · X: röntgen · R: alapnézet</span>
          </div>
        </div>

        <!-- RIGHT / BOTTOM: THUMB-FRIENDLY INTERACTION SHEET -->
        <div
          class="lg:col-span-4 rounded-t-3xl lg:rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl lg:shadow-sm p-3.5 sm:p-5 flex flex-col justify-between gap-3.5 -mt-3 lg:mt-0 relative z-10 lg:h-[calc(100dvh-110px)] lg:overflow-y-auto"
        >
          <!-- ========== ROUND FINISHED SUMMARY ========== -->
          @if (roundFinished()) {
            <div class="my-auto text-center space-y-5 py-4 animate-pop">
              <div
                class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400"
              >
                <app-icon name="trophy" sizeClass="w-7 h-7" />
              </div>
              <div>
                <h2 class="text-xl font-extrabold text-slate-900 dark:text-white">
                  Kör teljesítve!
                </h2>
                <p class="mt-1 text-sm font-bold text-teal-700 dark:text-teal-400">
                  {{ score() }} / {{ totalQuestions() }} helyes ({{ accuracyPercent() }}%)
                </p>
              </div>

              @if (missedList().length > 0) {
                <div class="text-left space-y-1.5">
                  <div class="text-xs font-bold text-slate-500">Gyakorlandó képletek:</div>
                  <div class="flex flex-wrap gap-1.5">
                    @for (m of missedList(); track m.id) {
                      <span
                        class="rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 px-2.5 py-1 text-xs font-semibold italic text-rose-700 dark:text-rose-300"
                      >
                        {{ m.latinName }}
                      </span>
                    }
                  </div>
                </div>
              }

              <div class="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  (click)="startMode(activeMode()!)"
                  class="rounded-2xl bg-teal-600 hover:bg-teal-700 text-white py-3 text-sm font-extrabold min-h-[48px]"
                >
                  Újra
                </button>
                <button
                  type="button"
                  (click)="exitToLobby()"
                  class="rounded-2xl border border-slate-200 dark:border-slate-700 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 min-h-[48px]"
                >
                  Másik mód
                </button>
              </div>
            </div>
          }

          <!-- ========== MODE 5: FREE 3D EXPLORER ========== -->
          @else if (activeMode() === 'explore') {
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  3D Felfedező
                </span>
                <button
                  type="button"
                  (click)="clearExplorerSelection()"
                  class="text-xs font-semibold text-slate-500 hover:text-sky-800"
                >
                  Kijelölés törlése
                </button>
              </div>

              @if (inspectedStructure(); as st) {
                <div class="space-y-3 animate-pop">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <h2 class="latin-term text-xl font-extrabold">{{ st.latinName }}</h2>
                      <p class="text-sm font-bold text-slate-800 dark:text-slate-200">
                        {{ st.hungarianName }}
                      </p>
                    </div>
                    <button
                      type="button"
                      (click)="speakLatin(st.latinName)"
                      class="rounded-xl border border-slate-200 dark:border-slate-700 px-2.5 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-teal-500"
                      title="Latin kiejtés"
                    >
                      🔊
                    </button>
                  </div>

                  <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {{ st.shortDesc }}
                  </p>

                  @if (st.coachNotes; as cn) {
                    <div
                      class="rounded-2xl bg-teal-50/80 dark:bg-teal-950/40 border border-teal-200/80 dark:border-teal-900 p-3.5 text-xs space-y-1.5"
                    >
                      <div>
                        <strong class="text-teal-800 dark:text-teal-300">E (Eredés): </strong>
                        <span class="text-slate-700 dark:text-slate-200">{{ cn.originHu }}</span>
                      </div>
                      <div>
                        <strong class="text-teal-800 dark:text-teal-300">T (Tapadás): </strong>
                        <span class="text-slate-700 dark:text-slate-200">{{ cn.insertionHu }}</span>
                      </div>
                      <div>
                        <strong class="text-teal-800 dark:text-teal-300">M (Működés): </strong>
                        <span class="text-slate-700 dark:text-slate-200">{{ cn.functionHu }}</span>
                      </div>
                    </div>
                  }
                </div>
              } @else {
                <div class="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4 text-center space-y-1.5">
                  <p class="text-sm font-bold text-slate-800 dark:text-slate-200">
                    Koppints bármelyik csontra vagy izomra!
                  </p>
                  <p class="text-xs text-slate-500 dark:text-slate-400">
                    Használd a jobb oldali réteggombokat (Csont · Mély · Felszíni) a mélyizmok
                    felfedezéséhez.
                  </p>
                </div>
              }

              <!-- Quick Jump List -->
              <div class="space-y-1.5">
                <div class="text-xs font-bold text-slate-400">Gyors ugrás képletre:</div>
                <div class="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto">
                  @for (s of regionPool(); track s.id) {
                    <button
                      type="button"
                      (click)="selectExploreStructure(s)"
                      class="rounded-lg border px-2.5 py-1 text-xs font-medium italic transition"
                      [class]="
                        inspectedStructure()?.id === s.id
                          ? 'border-teal-600 bg-teal-600 text-white'
                          : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-teal-400'
                      "
                    >
                      {{ s.latinName }}
                    </button>
                  }
                </div>
              </div>
            </div>
          }

          <!-- ========== MODE A: MI VILLOG? (IDENTIFY) ========== -->
          @else if (activeMode() === 'identify' && currentTarget(); as tgt) {
            <div class="space-y-4">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Mi villog a modellen?
                </span>
                <button
                  type="button"
                  (click)="refocusCurrent()"
                  class="text-xs font-bold text-sky-800 dark:text-teal-400 hover:underline"
                >
                  Ráközelítés
                </button>
              </div>

              @if (!answered()) {
                @if (difficulty() === 'alap') {
                  <div class="grid grid-cols-2 gap-2.5">
                    @for (opt of identifyOptions(); track opt.id) {
                      <button
                        type="button"
                        (click)="submitIdentifyOption(opt)"
                        class="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 hover:border-teal-500 px-3 py-3 text-left transition min-h-[58px] flex flex-col justify-center"
                      >
                        <span class="latin-term text-xs sm:text-sm font-bold leading-snug">
                          {{ opt.latinName }}
                        </span>
                        <span class="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {{ opt.hungarianName }}
                        </span>
                      </button>
                    }
                  </div>
                } @else {
                  <!-- Vizsga Mode: Latin Typing Input -->
                  <div class="space-y-2.5">
                    <input
                      type="text"
                      [value]="typedLatin()"
                      (input)="typedLatin.set($any($event.target).value)"
                      (keydown.enter)="submitIdentifyTyped()"
                      placeholder="Írd be a latin nevet (pl. Scapula, M. trapezius)..."
                      autocomplete="off"
                      autocapitalize="off"
                      spellcheck="false"
                      class="w-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm font-semibold italic text-slate-900 dark:text-white focus:border-teal-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      (click)="submitIdentifyTyped()"
                      class="w-full rounded-2xl bg-sky-800 hover:bg-sky-900 text-white py-3 text-sm font-extrabold min-h-[48px]"
                    >
                      Ellenőrzés
                    </button>
                  </div>
                }
              } @else {
                <!-- Post-Answer Micro-Drawer -->
                <div
                  class="animate-pop rounded-2xl border-l-4 p-3.5 space-y-1.5"
                  [class]="
                    lastCorrect()
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40'
                      : 'border-rose-600 bg-rose-50 dark:bg-rose-950/40'
                  "
                >
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-extrabold uppercase">
                      {{ lastCorrect() ? 'Helyes!' : 'Helyes megoldás:' }}
                    </span>
                    <button
                      type="button"
                      (click)="speakLatin(tgt.latinName)"
                      class="text-xs font-bold text-slate-600 dark:text-slate-300"
                    >
                      🔊
                    </button>
                  </div>
                  <div class="latin-term text-base font-extrabold">{{ tgt.latinName }}</div>
                  <div class="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {{ tgt.hungarianName }}
                  </div>
                  @if (tgt.coachNotes; as cn) {
                    <div class="text-xs text-slate-600 dark:text-slate-300 pt-1 space-y-0.5">
                      <div><strong>E:</strong> {{ cn.originHu }}</div>
                      <div><strong>T:</strong> {{ cn.insertionHu }}</div>
                      <div><strong>M:</strong> {{ cn.functionHu }}</div>
                    </div>
                  } @else {
                    <p class="text-xs text-slate-600 dark:text-slate-300">{{ tgt.shortDesc }}</p>
                  }
                </div>

                <button
                  type="button"
                  (click)="nextQuestion()"
                  class="w-full rounded-2xl bg-sky-800 hover:bg-sky-900 text-white py-3.5 text-sm font-extrabold min-h-[50px]"
                >
                  Következő →
                </button>
              }
            </div>
          }

          <!-- ========== MODE B: BÖKJ RÁ! (FIND ON BODY) ========== -->
          @else if (activeMode() === 'find' && currentTarget(); as tgt) {
            <div class="space-y-4">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    Keresd meg a 3D modellen!
                  </span>
                  <h2 class="mt-0.5 latin-term text-xl sm:text-2xl font-extrabold">
                    {{ tgt.latinName }}
                  </h2>
                  @if (difficulty() === 'alap') {
                    <p class="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300">
                      {{ tgt.hungarianName }}
                    </p>
                  }
                </div>
                <button
                  type="button"
                  (click)="speakLatin(tgt.latinName)"
                  class="rounded-xl border border-slate-200 dark:border-slate-700 px-2.5 py-2 text-xs"
                  title="Kiejtés"
                >
                  🔊
                </button>
              </div>

              @if (!answered()) {
                @if (wrongTapFeedback(); as wt) {
                  <div
                    class="animate-shake rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/50 px-3.5 py-2.5 text-xs font-bold text-rose-800 dark:text-rose-200"
                  >
                    {{ wt }}
                  </div>
                }

                <div class="flex flex-wrap gap-2">
                  @if (tgt.coveredBy?.length) {
                    <button
                      type="button"
                      (click)="peelCoveringLayer(tgt)"
                      class="flex-1 rounded-xl border border-teal-300 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/40 px-3 py-2.5 text-xs font-bold text-teal-800 dark:text-teal-300 min-h-[44px]"
                    >
                      Segítség: fedő réteg halványítása
                    </button>
                  }
                  <button
                    type="button"
                    (click)="revealFindAnswer()"
                    class="rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 min-h-[44px]"
                  >
                    Mutasd meg
                  </button>
                </div>
              } @else {
                <div
                  class="animate-pop rounded-2xl border-l-4 p-3.5 space-y-1"
                  [class]="
                    lastCorrect()
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40'
                      : 'border-amber-500 bg-amber-50 dark:bg-amber-950/40'
                  "
                >
                  <div class="text-xs font-extrabold uppercase">
                    {{ lastCorrect() ? 'Telitalálat!' : 'Itt található:' }}
                  </div>
                  <div class="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {{ tgt.hungarianName }}
                  </div>
                  <p class="text-xs text-slate-600 dark:text-slate-300">{{ tgt.shortDesc }}</p>
                </div>

                <button
                  type="button"
                  (click)="nextQuestion()"
                  class="w-full rounded-2xl bg-sky-800 hover:bg-sky-900 text-white py-3.5 text-sm font-extrabold min-h-[50px]"
                >
                  Következő →
                </button>
              }
            </div>
          }

          <!-- ========== MODE C: EREDÉS – TAPADÁS – MŰKÖDÉS ========== -->
          @else if (activeMode() === 'functional' && currentTarget(); as tgt) {
            <div class="space-y-4">
              <div>
                <div class="flex items-center gap-2 text-xs font-bold text-sky-800 dark:text-teal-400">
                  <span>{{ funcStep() }}/3 lépés</span>
                  <span>·</span>
                  <span>
                    {{
                      funcStep() === 1
                        ? 'Koppints az EREDÉS csontjára!'
                        : funcStep() === 2
                          ? 'Koppints a TAPADÁS csontjára!'
                          : 'Válaszd ki a fő latin MŰKÖDÉST!'
                    }}
                  </span>
                </div>
                <h2 class="mt-1 latin-term text-xl font-extrabold">{{ tgt.latinName }}</h2>
                <p class="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {{ tgt.hungarianName }}
                </p>
              </div>

              @if (wrongTapFeedback(); as wt) {
                <div
                  class="animate-shake rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/50 px-3 py-2 text-xs font-bold text-rose-800 dark:text-rose-200"
                >
                  {{ wt }}
                </div>
              }

              @if (funcStep() === 1 || funcStep() === 2) {
                <div class="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-3 text-xs text-slate-600 dark:text-slate-300">
                  @if (funcStep() === 1) {
                    Koppints a 3D csontvázon arra a csontra, ahol az izom <strong>ered</strong>!
                  } @else {
                    Koppints a 3D csontvázon arra a csontra, ahol az izom <strong>tapad</strong>!
                  }
                </div>
                <button
                  type="button"
                  (click)="skipFuncBoneStep()"
                  class="w-full rounded-xl border border-slate-200 dark:border-slate-700 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 min-h-[42px]"
                >
                  Segítség: mutasd a csontot
                </button>
              } @else if (!answered()) {
                <div class="grid grid-cols-2 gap-2.5">
                  @for (mv of funcMovementOptions(); track mv) {
                    <button
                      type="button"
                      (click)="submitFuncMovement(mv)"
                      class="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 hover:border-teal-500 py-3 px-3 text-sm font-bold italic text-teal-800 dark:text-teal-300 transition min-h-[52px]"
                    >
                      {{ mv }}
                    </button>
                  }
                </div>
              } @else if (tgt.coachNotes; as cn) {
                <div
                  class="animate-pop rounded-2xl border-l-4 border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 p-3.5 text-xs space-y-1"
                >
                  <div><strong>E:</strong> {{ cn.originHu }}</div>
                  <div><strong>T:</strong> {{ cn.insertionHu }}</div>
                  <div><strong>M:</strong> {{ cn.functionHu }}</div>
                </div>
                <button
                  type="button"
                  (click)="nextQuestion()"
                  class="w-full rounded-2xl bg-sky-800 hover:bg-sky-900 text-white py-3.5 text-sm font-extrabold min-h-[50px]"
                >
                  Következő izom →
                </button>
              }
            </div>
          }

          <!-- ========== MODE D: ANATÓMIAI IRÁNYTŰ 3D ========== -->
          @else if (activeMode() === 'compass' && currentCompass(); as cq) {
            <div class="space-y-4">
              <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span class="inline-flex items-center gap-1.5 rounded-full bg-sky-100 dark:bg-sky-950 px-2.5 py-1 text-sky-800 dark:text-sky-300">
                  <span class="h-2.5 w-2.5 rounded-full bg-sky-600"></span>
                  {{ structureLatin(cq.blueId) }}
                </span>
                <span class="text-slate-400">vs</span>
                <span class="inline-flex items-center gap-1.5 rounded-full bg-orange-100 dark:bg-orange-950 px-2.5 py-1 text-orange-800 dark:text-orange-300">
                  <span class="h-2.5 w-2.5 rounded-full bg-orange-500"></span>
                  {{ structureLatin(cq.orangeId) }}
                </span>
              </div>

              <h2 class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                {{ cq.prompt }}
              </h2>

              @if (!answered()) {
                <div class="grid grid-cols-2 gap-2.5">
                  @for (opt of cq.options; track opt) {
                    <button
                      type="button"
                      (click)="submitCompass(opt)"
                      class="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 hover:border-teal-500 py-3 px-3 text-sm font-bold italic text-teal-800 dark:text-teal-300 transition min-h-[52px]"
                    >
                      {{ opt }}
                    </button>
                  }
                </div>
              } @else {
                <div
                  class="animate-pop rounded-2xl border-l-4 p-3.5 text-xs space-y-1"
                  [class]="
                    lastCorrect()
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40'
                      : 'border-rose-600 bg-rose-50 dark:bg-rose-950/40'
                  "
                >
                  <div class="font-extrabold">
                    {{ lastCorrect() ? 'Helyes!' : 'Helyes irány: ' + cq.correctDirection }}
                  </div>
                  <p class="text-slate-700 dark:text-slate-200">{{ cq.explanation }}</p>
                </div>
                <button
                  type="button"
                  (click)="nextQuestion()"
                  class="w-full rounded-2xl bg-sky-800 hover:bg-sky-900 text-white py-3.5 text-sm font-extrabold min-h-[50px]"
                >
                  Következő →
                </button>
              }
            </div>
          }
        </div>
      </section>

      <!-- ================= 3D ATTRIBUTION & LICENSE MODAL ================= -->
      @if (showAttribution()) {
        <div
          class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          (click)="showAttribution.set(false)"
        >
          <div
            class="animate-pop w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-2xl"
            (click)="$event.stopPropagation()"
          >
            <div class="flex items-center justify-between">
              <h2 class="text-base font-extrabold text-slate-900 dark:text-white">
                3D Modell források & Licenc
              </h2>
              <button
                type="button"
                (click)="showAttribution.set(false)"
                class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <app-icon name="x" sizeClass="w-4 h-4" />
              </button>
            </div>
            <div class="text-xs leading-relaxed text-slate-600 dark:text-slate-300 space-y-2.5">
              <p>
                <strong>Anatómiai 3D modellek:</strong> BodyParts3D (v3.0), © The Database Center
                for Life Science (DBCLS), licencelve
                <strong>CC Attribution-ShareAlike 2.1 Japan (CC BY-SA 2.1 JP)</strong> alatt.
              </p>
              <p>
                <strong>Web-optimalizált GLB feldolgozás:</strong> OrganUI
                (<em>skeleton-3d</em> és <em>muscles-3d</em>, MIT kódlicenc, meshoptimizer
                egyszerűsítés).
              </p>
              <p>
                A 3D modellek helyben, az alkalmazással együtt tárolódnak és az első betöltés után
                internetkapcsolat nélkül (PWA offline módban) is működnek.
              </p>
            </div>
            <button
              type="button"
              (click)="showAttribution.set(false)"
              class="w-full rounded-xl bg-sky-800 text-white py-2.5 text-xs font-bold"
            >
              Bezárás
            </button>
          </div>
        </div>
      }
    </div>
  `,
})
export class Anatomy3DComponent implements AfterViewInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly storage = inject(StorageService);
  protected readonly scene = inject(AnatomySceneService);
  protected readonly theme = inject(ThemeService);
  protected readonly engine = inject(StudyEngineService);

  private readonly viewportRef = viewChild<ElementRef<HTMLElement>>('viewport');

  protected readonly modes = MODES;
  protected readonly regions = ANATOMY_3D_REGIONS;
  protected readonly totalStructures = ANATOMY_3D_STRUCTURES.length;

  private readonly savedPrefs = this.storage.readSync<{
    difficulty?: GameDifficulty;
    region?: Anatomy3DRegion | 'all';
  }>('fitcoach_3d_prefs_v1');

  protected readonly activeMode = signal<Anatomy3DGameMode | null>(null);
  protected readonly difficulty = signal<GameDifficulty>(
    this.savedPrefs?.difficulty === 'vizsga' ? 'vizsga' : 'alap',
  );
  protected readonly selectedRegion = signal<Anatomy3DRegion | 'all'>(
    this.savedPrefs?.region ?? 'all',
  );
  protected readonly showAttribution = signal<boolean>(false);

  // 3D Visual Layer State
  protected readonly activeLayer = signal<AnatomyLayer>('superficial');
  protected readonly xrayMode = signal<boolean>(false);
  protected readonly peeledIds = signal<string[]>([]);
  protected readonly correctHighlightId = signal<string | null>(null);
  protected readonly errorHighlightId = signal<string | null>(null);

  // Game Session State
  protected readonly queue = signal<Anatomy3DStructure[]>([]);
  protected readonly compassQueue = signal<SpatialCompassQuestion[]>([]);
  protected readonly questionIndex = signal<number>(0);
  protected readonly score = signal<number>(0);
  protected readonly streak = signal<number>(0);
  protected readonly answered = signal<boolean>(false);
  protected readonly lastCorrect = signal<boolean>(false);
  protected readonly roundFinished = signal<boolean>(false);
  protected readonly missedList = signal<Anatomy3DStructure[]>([]);
  protected readonly wrongTapFeedback = signal<string | null>(null);

  // Mode-specific signals
  protected readonly identifyOptions = signal<Anatomy3DStructure[]>([]);
  protected readonly typedLatin = signal<string>('');
  protected readonly funcStep = signal<1 | 2 | 3>(1);
  protected readonly funcMovementOptions = signal<string[]>([]);
  protected readonly inspectedStructure = signal<Anatomy3DStructure | null>(null);

  private sceneInitialized = false;
  private pendingTimers = new Set<ReturnType<typeof setTimeout>>();

  protected readonly regionPool = computed(() => {
    const reg = this.selectedRegion();
    return reg === 'all'
      ? ANATOMY_3D_STRUCTURES
      : ANATOMY_3D_STRUCTURES.filter((s) => s.region === reg);
  });

  protected readonly currentTarget = computed<Anatomy3DStructure | null>(
    () => this.queue()[this.questionIndex()] ?? null,
  );

  protected readonly currentCompass = computed<SpatialCompassQuestion | null>(
    () => this.compassQueue()[this.questionIndex()] ?? null,
  );

  protected readonly totalQuestions = computed(() =>
    this.activeMode() === 'compass' ? this.compassQueue().length : this.queue().length,
  );

  protected readonly accuracyPercent = computed(() => {
    const tot = this.totalQuestions();
    return tot ? Math.round((this.score() / tot) * 100) : 0;
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.clearTimers();
      this.scene.dispose();
    });

    // Auto-save 3D region & difficulty preferences
    effect(() => {
      this.storage.write('fitcoach_3d_prefs_v1', {
        difficulty: this.difficulty(),
        region: this.selectedRegion(),
      });
    });

    // Reactive Signal -> Three.js bridge (Zoneless!)
    effect(() => {
      const mode = this.activeMode();
      if (!mode) return;

      const target = this.currentTarget();
      const comp = this.currentCompass();
      const insp = this.inspectedStructure();

      let targetId: string | null = null;
      let blueId: string | null = null;
      let orangeId: string | null = null;

      if (mode === 'identify' && target) {
        targetId = target.id;
      } else if (mode === 'find' && target) {
        targetId = this.answered() ? target.id : null;
      } else if (mode === 'functional' && target) {
        targetId = target.id;
      } else if (mode === 'compass' && comp) {
        blueId = comp.blueId;
        orangeId = comp.orangeId;
      } else if (mode === 'explore' && insp) {
        targetId = insp.id;
      }

      this.scene.applyVisualState({
        activeLayer: this.activeLayer(),
        xrayMode: this.xrayMode(),
        targetId,
        secondaryBlueId: blueId,
        secondaryOrangeId: orangeId,
        correctId: this.correctHighlightId(),
        errorId: this.errorHighlightId(),
        peeledIds: this.peeledIds(),
        darkTheme: this.theme.isDark(),
      });
    });
  }

  private schedule(fn: () => void, ms: number): void {
    const id = setTimeout(() => {
      this.pendingTimers.delete(id);
      fn();
    }, ms);
    this.pendingTimers.add(id);
  }

  private clearTimers(): void {
    for (const id of this.pendingTimers) {
      clearTimeout(id);
    }
    this.pendingTimers.clear();
  }

  ngAfterViewInit(): void {
    const initialMode = this.route.snapshot.queryParamMap.get('mode') as Anatomy3DGameMode | null;
    if (
      initialMode &&
      ['identify', 'find', 'functional', 'compass', 'explore'].includes(initialMode)
    ) {
      this.startMode(initialMode);
    }
  }

  private ensureSceneReady(): void {
    if (this.sceneInitialized) {
      this.scene.forceResize();
      this.refocusCurrent();
      return;
    }
    const el = this.viewportRef()?.nativeElement;
    if (!el) return;
    this.sceneInitialized = true;
    void this.scene
      .init(
        el,
        (structId, rawMeshName) => this.handle3DTap(structId, rawMeshName),
        this.theme.isDark(),
      )
      .then(() => {
        if (this.activeMode()) {
          this.scene.forceResize();
          this.refocusCurrent();
        }
      });
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(ev: KeyboardEvent): void {
    if (!this.activeMode() || this.showAttribution()) return;
    const tag = (ev.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (ev.key === '1') this.setLayer('skeleton');
    else if (ev.key === '2') this.setLayer('deep');
    else if (ev.key === '3') this.setLayer('superficial');
    else if (ev.key.toLowerCase() === 'x') this.xrayMode.update((v) => !v);
    else if (ev.key.toLowerCase() === 'r') this.resetView();
    else if (ev.key === 'ArrowLeft') this.scene.nudgeOrbit(-0.22);
    else if (ev.key === 'ArrowRight') this.scene.nudgeOrbit(0.22);
    else if (ev.key === '+' || ev.key === '=') this.scene.nudgeOrbit(0, 0.88);
    else if (ev.key === '-') this.scene.nudgeOrbit(0, 1.14);
    else if (ev.code === 'Space' && this.answered() && !this.roundFinished()) {
      ev.preventDefault();
      this.nextQuestion();
    }
  }

  protected startMode(mode: Anatomy3DGameMode): void {
    this.clearTimers();
    this.activeMode.set(mode);
    this.questionIndex.set(0);
    this.score.set(0);
    this.streak.set(0);
    this.answered.set(false);
    this.roundFinished.set(false);
    this.missedList.set([]);
    this.wrongTapFeedback.set(null);
    this.correctHighlightId.set(null);
    this.errorHighlightId.set(null);
    this.peeledIds.set([]);
    this.xrayMode.set(mode === 'identify' || mode === 'compass');
    this.inspectedStructure.set(null);

    if (mode === 'identify' || mode === 'find') {
      const pool = shuffle(this.regionPool()).slice(0, Math.min(10, this.regionPool().length));
      this.queue.set(pool);
      this.setupCurrentRoundItem();
    } else if (mode === 'functional') {
      const reg = this.selectedRegion();
      const filtered =
        reg === 'all'
          ? FUNCTIONAL_CHALLENGE_MUSCLES
          : FUNCTIONAL_CHALLENGE_MUSCLES.filter((m) => m.region === reg);
      const pool = shuffle(filtered.length >= 3 ? filtered : FUNCTIONAL_CHALLENGE_MUSCLES).slice(0, 6);
      this.queue.set(pool);
      this.setupCurrentRoundItem();
    } else if (mode === 'compass') {
      this.compassQueue.set(shuffle(SPATIAL_COMPASS_QUESTIONS).slice(0, 8));
      this.setupCurrentRoundItem();
    } else {
      this.activeLayer.set('superficial');
    }

    // Initialize Three.js after DOM shows viewport
    this.schedule(() => {
      this.ensureSceneReady();
    }, 20);
  }

  protected exitToLobby(): void {
    this.clearTimers();
    this.activeMode.set(null);
    this.roundFinished.set(false);
  }

  private setupCurrentRoundItem(): void {
    this.answered.set(false);
    this.lastCorrect.set(false);
    this.wrongTapFeedback.set(null);
    this.correctHighlightId.set(null);
    this.errorHighlightId.set(null);
    this.peeledIds.set([]);
    this.typedLatin.set('');

    const mode = this.activeMode();
    if (mode === 'identify') {
      const tgt = this.currentTarget();
      if (!tgt) return;
      this.activeLayer.set(tgt.layer);
      this.xrayMode.set(true);
      const sameGroup = ANATOMY_3D_STRUCTURES.filter(
        (s) => s.id !== tgt.id && (s.region === tgt.region || s.system === tgt.system),
      );
      const distractors = shuffle(sameGroup).slice(0, 3);
      this.identifyOptions.set(shuffle([tgt, ...distractors]));
      this.scene.focusStructures([tgt.id], tgt.bestView);
    } else if (mode === 'find') {
      const tgt = this.currentTarget();
      if (!tgt) return;
      this.xrayMode.set(false);
      // Show skeleton for bone targets, superficial muscles for muscle targets (so deep muscles require peeling!)
      this.activeLayer.set(tgt.system === 'skeleton' ? 'skeleton' : 'superficial');
      this.scene.resetCamera(tgt.bestView, true);
    } else if (mode === 'functional') {
      const tgt = this.currentTarget();
      if (!tgt?.coachNotes) return;
      this.funcStep.set(1);
      this.xrayMode.set(false);
      // Show skeleton + highlighted muscle so user can tap origin/insertion bones
      this.activeLayer.set('skeleton');
      const primary = tgt.coachNotes.movementsLatin[0];
      const others = shuffle(
        LATIN_MOVEMENT_OPTIONS.filter((m) => !tgt.coachNotes!.movementsLatin.includes(m)),
      ).slice(0, 3);
      this.funcMovementOptions.set(shuffle([primary, ...others]));
      this.scene.focusStructures(
        [tgt.id, tgt.coachNotes.originBoneId, tgt.coachNotes.insertionBoneId],
        tgt.bestView,
      );
    } else if (mode === 'compass') {
      const cq = this.currentCompass();
      if (!cq) return;
      this.xrayMode.set(true);
      this.activeLayer.set(cq.requiredLayer);
      this.scene.focusStructures([cq.blueId, cq.orangeId], cq.bestView);
    }
  }

  protected refocusCurrent(): void {
    const mode = this.activeMode();
    if (mode === 'compass' && this.currentCompass()) {
      const cq = this.currentCompass()!;
      this.scene.focusStructures([cq.blueId, cq.orangeId], cq.bestView);
    } else if (mode === 'explore' && this.inspectedStructure()) {
      const s = this.inspectedStructure()!;
      this.scene.focusStructures([s.id], s.bestView);
    } else if (this.currentTarget()) {
      const t = this.currentTarget()!;
      if (mode === 'find' && !this.answered()) {
        this.scene.resetCamera(t.bestView, true);
      } else {
        this.scene.focusStructures([t.id], t.bestView);
      }
    } else {
      this.scene.resetCamera('anterior', true);
    }
  }

  private handle3DTap(structId: string, rawMeshName: string): void {
    const mode = this.activeMode();
    if (!mode || this.roundFinished()) return;

    const tapped = structId ? ANATOMY_3D_BY_ID[structId] : null;

    if (mode === 'explore') {
      if (tapped) {
        this.inspectedStructure.set(tapped);
        this.scene.focusStructures([tapped.id], tapped.bestView);
      }
      return;
    }

    if (mode === 'find' && !this.answered()) {
      const tgt = this.currentTarget();
      if (!tgt) return;

      const isHit = (tapped && tapped.id === tgt.id) || tgt.meshNames.includes(rawMeshName);
      if (isHit) {
        this.recordOutcome(tgt, true);
        this.correctHighlightId.set(tgt.id);
        this.errorHighlightId.set(null);
        this.wrongTapFeedback.set(null);
        this.answered.set(true);
        this.vibrate(25);
        this.scene.focusStructures([tgt.id], tgt.bestView);
      } else {
        this.errorHighlightId.set(tapped?.id ?? null);
        this.vibrate(50);
        const label = tapped
          ? `Ez a(z) ${tapped.latinName} (${tapped.hungarianName}) volt!`
          : rawMeshName.startsWith('_bg_')
            ? 'Ez egy másik kiegészítő képlet volt — próbáld újra!'
            : `Ez egy másik képlet (${rawMeshName.replace(/-/g, ' ')}) volt. Próbáld újra!`;
        this.wrongTapFeedback.set(label);
        this.schedule(() => {
          if (!this.answered()) this.errorHighlightId.set(null);
        }, 700);
      }
      return;
    }

    if (mode === 'functional' && (this.funcStep() === 1 || this.funcStep() === 2)) {
      const tgt = this.currentTarget();
      if (!tgt?.coachNotes || !tapped) return;

      const expectedId =
        this.funcStep() === 1 ? tgt.coachNotes.originBoneId : tgt.coachNotes.insertionBoneId;
      const expectedStruct = ANATOMY_3D_BY_ID[expectedId];
      if (tapped.id === expectedId || expectedStruct?.meshNames.includes(rawMeshName)) {
        this.correctHighlightId.set(expectedId);
        this.wrongTapFeedback.set(null);
        this.vibrate(25);
        this.schedule(() => {
          this.correctHighlightId.set(null);
          this.funcStep.set(this.funcStep() === 1 ? 2 : 3);
        }, 480);
      } else {
        this.errorHighlightId.set(tapped.id);
        this.vibrate(45);
        this.wrongTapFeedback.set(
          `Ez a(z) ${tapped.latinName} (${tapped.hungarianName}) volt — próbáld újra!`,
        );
        this.schedule(() => this.errorHighlightId.set(null), 650);
      }
    }
  }

  protected submitIdentifyOption(opt: Anatomy3DStructure): void {
    const tgt = this.currentTarget();
    if (!tgt || this.answered()) return;
    const ok = opt.id === tgt.id;
    this.recordOutcome(tgt, ok);
    this.correctHighlightId.set(tgt.id);
    if (!ok) this.errorHighlightId.set(opt.id);
    this.answered.set(true);
  }

  protected submitIdentifyTyped(): void {
    const tgt = this.currentTarget();
    if (!tgt || this.answered()) return;
    const guess = normalizeLatin(this.typedLatin());
    const expected = normalizeLatin(tgt.latinName);
    const ok = guess.length >= 3 && levenshtein(guess, expected) <= 2;
    this.recordOutcome(tgt, ok);
    this.correctHighlightId.set(tgt.id);
    this.answered.set(true);
  }

  protected peelCoveringLayer(tgt: Anatomy3DStructure): void {
    if (tgt.coveredBy?.length) {
      this.peeledIds.set([...tgt.coveredBy]);
    }
    this.activeLayer.set('deep');
  }

  protected revealFindAnswer(): void {
    const tgt = this.currentTarget();
    if (!tgt || this.answered()) return;
    this.recordOutcome(tgt, false);
    this.activeLayer.set(tgt.layer);
    this.xrayMode.set(true);
    this.correctHighlightId.set(tgt.id);
    this.answered.set(true);
    this.scene.focusStructures([tgt.id], tgt.bestView);
  }

  protected skipFuncBoneStep(): void {
    const tgt = this.currentTarget();
    if (!tgt?.coachNotes) return;
    const expectedId =
      this.funcStep() === 1 ? tgt.coachNotes.originBoneId : tgt.coachNotes.insertionBoneId;
    this.correctHighlightId.set(expectedId);
    this.scene.focusStructures([tgt.id, expectedId], tgt.bestView);
    this.schedule(() => {
      this.correctHighlightId.set(null);
      this.funcStep.set(this.funcStep() === 1 ? 2 : 3);
    }, 900);
  }

  protected submitFuncMovement(mv: string): void {
    const tgt = this.currentTarget();
    if (!tgt?.coachNotes || this.answered()) return;
    const ok = tgt.coachNotes.movementsLatin.includes(mv);
    this.recordOutcome(tgt, ok);
    this.correctHighlightId.set(tgt.id);
    this.answered.set(true);
  }

  protected submitCompass(opt: string): void {
    const cq = this.currentCompass();
    if (!cq || this.answered()) return;
    const ok = opt === cq.correctDirection;
    this.lastCorrect.set(ok);
    if (ok) {
      this.score.update((s) => s + 1);
      this.streak.update((st) => st + 1);
    } else {
      this.streak.set(0);
    }
    this.answered.set(true);
  }

  protected nextQuestion(): void {
    if (this.questionIndex() + 1 < this.totalQuestions()) {
      this.questionIndex.update((i) => i + 1);
      this.setupCurrentRoundItem();
    } else {
      this.roundFinished.set(true);
      this.engine.recordLatinGameSession(
        'anatomy3d',
        this.difficulty(),
        this.score() * 20,
        this.accuracyPercent(),
      );
    }
  }

  private recordOutcome(tgt: Anatomy3DStructure, ok: boolean): void {
    this.lastCorrect.set(ok);
    if (ok) {
      this.score.update((s) => s + 1);
      this.streak.update((st) => st + 1);
    } else {
      this.streak.set(0);
      this.missedList.update((list) =>
        list.some((x) => x.id === tgt.id) ? list : [...list, tgt],
      );
    }
    this.engine.recordAnatomy3DResult(tgt.id, ok);
    if (tgt.latinTermId) {
      this.engine.recordLatinTermResult(tgt.latinTermId, ok);
    }
  }

  protected selectExploreStructure(s: Anatomy3DStructure): void {
    this.activeLayer.set(s.layer);
    this.inspectedStructure.set(s);
    this.scene.focusStructures([s.id], s.bestView);
  }

  protected clearExplorerSelection(): void {
    this.inspectedStructure.set(null);
    this.scene.resetCamera('anterior', true);
  }

  protected setLayer(layer: AnatomyLayer): void {
    this.activeLayer.set(layer);
  }

  protected setCamera(preset: CameraViewPreset): void {
    this.scene.resetCamera(preset, true);
  }

  protected resetView(): void {
    this.scene.resetCamera('anterior', true);
  }

  protected structureLatin(id: string): string {
    return ANATOMY_3D_BY_ID[id]?.latinName ?? id;
  }

  protected speakLatin(text: string): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const spoken = text.replace(/^M\.\s*/, 'Musculus ');
      const u = new SpeechSynthesisUtterance(spoken);
      u.lang = 'la';
      u.rate = 0.88;
      window.speechSynthesis.speak(u);
    } catch {
      // ignore if speech synthesis unavailable
    }
  }

  private vibrate(ms: number): void {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(ms);
      } catch {
        // ignore
      }
    }
  }
}
