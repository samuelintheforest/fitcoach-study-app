import { Injectable, computed, effect, inject, signal } from '@angular/core';
import {
  CardProgress,
  DailyActivity,
  ExportBundle,
  Flashcard,
  GameDifficulty,
  GameHighScore,
  LastReadPosition,
  LatinGameMode,
  LatinTerm,
  ReviewRating,
  StudyChapter,
  StudyPersistedState,
  SubjectId,
} from '../models/study.models';
import {
  ALL_CHAPTERS,
  ALL_FLASHCARDS,
  CHAPTERS_BY_SUBJECT,
  FLASHCARDS_BY_SUBJECT,
  LATIN_TERMS,
} from '../../data/curriculum.data';
import { STUDY_MODULES } from '../../data/modules.data';
import { StorageService } from './storage.service';
import { ThemeService } from './theme.service';

const STATE_KEY = 'fitcoach_state_v1';

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return getLocalDateKey(dt);
}

function createEmptyState(): StudyPersistedState {
  return {
    version: 1,
    cardProgress: {},
    completedChapterIds: [],
    chapterSections: {},
    latinStats: {},
    anatomy3dStats: {},
    gameHighScores: {},
    dailyActivity: {},
    quizHistory: [],
    lastRead: null,
  };
}

export interface ModuleMasterySummary {
  subjectId: SubjectId;
  masteryPercent: number;
  chaptersCompleted: number;
  chaptersTotal: number;
  cardsMastered: number;
  cardsTotal: number;
  cardsDue: number;
  cardsHard: number;
}

export interface GlobalSearchResult {
  type: 'chapter' | 'flashcard' | 'latin';
  id: string;
  subjectId: SubjectId;
  title: string;
  subtitle: string;
  snippet: string;
  route: string[];
  queryParams?: Record<string, string>;
}

@Injectable({ providedIn: 'root' })
export class StudyEngineService {
  private readonly storage = inject(StorageService);
  private readonly themeService = inject(ThemeService);

  private readonly _state = signal<StudyPersistedState>(this.loadInitialState());
  readonly state = this._state.asReadonly();

  readonly todayKey = computed(() => getLocalDateKey());

  readonly todayActivity = computed<DailyActivity>(() => {
    const key = getLocalDateKey();
    return (
      this._state().dailyActivity[key] ?? {
        date: key,
        cardsReviewed: 0,
        gamesPlayed: 0,
        quizzesCompleted: 0,
        chaptersRead: 0,
      }
    );
  });

  readonly dailyGoalProgress = computed(() => {
    const goal = this.themeService.dailyCardGoal();
    const today = this.todayActivity();
    const cardRatio = Math.min(1, today.cardsReviewed / Math.max(1, goal));
    const completed = today.cardsReviewed >= goal || today.gamesPlayed >= 1;
    const percent = completed ? 100 : Math.round(cardRatio * 100);
    return {
      cardsDone: today.cardsReviewed,
      cardsGoal: goal,
      gamesPlayed: today.gamesPlayed,
      completed,
      percent,
      remainingCards: Math.max(0, goal - today.cardsReviewed),
    };
  });

  readonly streakDays = computed(() => {
    const map = this._state().dailyActivity;
    const today = getLocalDateKey();
    const hasActivity = (k: string) => {
      const a = map[k];
      return !!a && (a.cardsReviewed > 0 || a.gamesPlayed > 0 || a.quizzesCompleted > 0 || a.chaptersRead > 0);
    };

    let cursor = hasActivity(today) ? today : addDays(today, -1);
    let streak = 0;
    while (hasActivity(cursor)) {
      streak++;
      cursor = addDays(cursor, -1);
      if (streak > 3650) break;
    }
    return streak;
  });

  readonly totalCardsReviewed = computed(() =>
    Object.values(this._state().dailyActivity).reduce((sum, d) => sum + d.cardsReviewed, 0),
  );

  readonly totalGamesPlayed = computed(() =>
    Object.values(this._state().dailyActivity).reduce((sum, d) => sum + d.gamesPlayed, 0),
  );

  readonly hardCards = computed<Flashcard[]>(() => {
    const progress = this._state().cardProgress;
    return ALL_FLASHCARDS.filter((c) => {
      const p = progress[c.id];
      return !!p && (p.lastRating === 'again' || p.lastRating === 'hard' || p.lapseCount > 0);
    });
  });

  readonly dueCards = computed<Flashcard[]>(() => {
    const today = getLocalDateKey();
    const progress = this._state().cardProgress;
    return ALL_FLASHCARDS.filter((c) => {
      const p = progress[c.id];
      return !!p && p.nextReviewDate <= today;
    });
  });

  readonly practiceLatinTerms = computed<LatinTerm[]>(() => {
    const stats = this._state().latinStats;
    return LATIN_TERMS.filter((t) => stats[t.id]?.needsPractice);
  });

  readonly masteredLatinCount = computed(() => {
    const stats = this._state().latinStats;
    return LATIN_TERMS.filter((t) => {
      const s = stats[t.id];
      return !!s && s.correctCount >= 2 && !s.needsPractice;
    }).length;
  });

  readonly moduleMastery = computed<ModuleMasterySummary[]>(() => {
    const s = this._state();
    const today = getLocalDateKey();
    const completedSet = new Set(s.completedChapterIds);

    return STUDY_MODULES.map((mod) => {
      const chapters = CHAPTERS_BY_SUBJECT[mod.id];
      const cards = FLASHCARDS_BY_SUBJECT[mod.id];

      const chaptersCompleted = chapters.filter((ch) => completedSet.has(ch.id)).length;
      let cardsMastered = 0;
      let cardsDue = 0;
      let cardsHard = 0;

      for (const c of cards) {
        const p = s.cardProgress[c.id];
        if (!p) continue;
        if (p.repetitions >= 1 && p.lastRating === 'good') cardsMastered++;
        if (p.nextReviewDate <= today) cardsDue++;
        if (p.lastRating === 'again' || p.lastRating === 'hard' || p.lapseCount > 0) cardsHard++;
      }

      const chapterScore = chapters.length ? chaptersCompleted / chapters.length : 0;
      const cardScore = cards.length ? cardsMastered / cards.length : 0;

      let masteryPercent: number;
      if (mod.id === 'anatomia') {
        const latinScore = LATIN_TERMS.length ? this.masteredLatinCount() / LATIN_TERMS.length : 0;
        masteryPercent = Math.round((chapterScore * 0.35 + cardScore * 0.4 + latinScore * 0.25) * 100);
      } else {
        masteryPercent = Math.round((chapterScore * 0.4 + cardScore * 0.6) * 100);
      }

      return {
        subjectId: mod.id,
        masteryPercent,
        chaptersCompleted,
        chaptersTotal: chapters.length,
        cardsMastered,
        cardsTotal: cards.length,
        cardsDue,
        cardsHard,
      };
    });
  });

  readonly overallMastery = computed(() => {
    const list = this.moduleMastery();
    if (!list.length) return 0;
    return Math.round(list.reduce((sum, m) => sum + m.masteryPercent, 0) / list.length);
  });

  readonly lastRead = computed(() => this._state().lastRead);
  readonly lastSavedAt = this.storage.lastSavedAt;
  readonly persistentStorageGranted = this.storage.persistentStorageGranted;

  readonly masteredAnatomy3DCount = computed(() => {
    const stats = this._state().anatomy3dStats ?? {};
    return Object.values(stats).filter((s) => s.correctCount >= 1).length;
  });

  constructor() {
    effect(() => {
      this.storage.write(STATE_KEY, this._state());
    });

    // Guarantee zero lost progress when switching apps or closing mobile browser tabs
    if (typeof window !== 'undefined') {
      const flush = () => this.storage.write(STATE_KEY, this._state());
      window.addEventListener('pagehide', flush);
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'hidden') {
            flush();
          }
        });
      }
    }

    // Hydrate from IndexedDB asynchronously if localStorage was empty (e.g. cleared cache)
    void this.storage.readAsync<StudyPersistedState>(STATE_KEY).then((idbState) => {
      const current = this._state();
      const hasLocalData =
        Object.keys(current.cardProgress).length > 0 ||
        current.completedChapterIds.length > 0 ||
        Object.keys(current.dailyActivity).length > 0 ||
        Object.keys(current.anatomy3dStats ?? {}).length > 0;
      if (!hasLocalData && idbState && idbState.version === 1) {
        this._state.set({ ...createEmptyState(), ...idbState });
      }
    });
  }

  private loadInitialState(): StudyPersistedState {
    const saved = this.storage.readSync<StudyPersistedState>(STATE_KEY);
    if (!saved || typeof saved !== 'object') return createEmptyState();
    return {
      ...createEmptyState(),
      ...saved,
    };
  }

  /**
   * Builds the Daily Pocket Deck ("Napi Zsebpakli", 8-10 cards by default):
   * 1. Due SM-2 cards (most overdue first)
   * 2. Weak/hard cards
   * 3. Balanced new unseen exam cards across all 5 modules
   */
  buildDailyPocketDeck(size = this.themeService.dailyCardGoal()): Flashcard[] {
    const s = this._state();
    const today = getLocalDateKey();
    const picked: Flashcard[] = [];
    const pickedIds = new Set<string>();

    const due = ALL_FLASHCARDS.filter((c) => {
      const p = s.cardProgress[c.id];
      return !!p && p.nextReviewDate <= today;
    }).sort((a, b) => {
      const pa = s.cardProgress[a.id];
      const pb = s.cardProgress[b.id];
      return pa.nextReviewDate.localeCompare(pb.nextReviewDate);
    });

    for (const c of due) {
      if (picked.length >= size) break;
      picked.push(c);
      pickedIds.add(c.id);
    }

    if (picked.length < size) {
      const hard = ALL_FLASHCARDS.filter((c) => {
        if (pickedIds.has(c.id)) return false;
        const p = s.cardProgress[c.id];
        return !!p && (p.lastRating === 'again' || p.lastRating === 'hard');
      });
      for (const c of hard) {
        if (picked.length >= size) break;
        picked.push(c);
        pickedIds.add(c.id);
      }
    }

    if (picked.length < size) {
      // Interleave unseen cards evenly across all 5 subjects
      const buckets: Flashcard[][] = STUDY_MODULES.map((m) =>
        FLASHCARDS_BY_SUBJECT[m.id].filter((c) => !pickedIds.has(c.id) && !s.cardProgress[c.id]),
      );
      let idx = 0;
      let added = true;
      while (picked.length < size && added) {
        added = false;
        for (const bucket of buckets) {
          if (idx < bucket.length && picked.length < size) {
            picked.push(bucket[idx]);
            pickedIds.add(bucket[idx].id);
            added = true;
          }
        }
        idx++;
      }
    }

    // If student already reviewed every single card, fill with oldest reviewed cards
    if (picked.length < size) {
      const rest = ALL_FLASHCARDS.filter((c) => !pickedIds.has(c.id)).sort((a, b) => {
        const pa = s.cardProgress[a.id]?.nextReviewDate ?? '9999-12-31';
        const pb = s.cardProgress[b.id]?.nextReviewDate ?? '9999-12-31';
        return pa.localeCompare(pb);
      });
      for (const c of rest) {
        if (picked.length >= size) break;
        picked.push(c);
      }
    }

    return picked;
  }

  /**
   * SM-2 Spaced Repetition rating handler (spec Section 3.2):
   * - again (Újra): returns in current session, scheduled for tomorrow, lapseCount++
   * - hard (Bizonytalan): shorter interval (2 days initially, then 1.2x)
   * - good (Tudom): exponential interval (4d -> 9d -> round(interval * EF))
   */
  rateFlashcard(cardId: string, rating: ReviewRating): CardProgress {
    const today = getLocalDateKey();
    const prev = this._state().cardProgress[cardId];

    let easeFactor = prev?.easeFactor ?? 2.5;
    let repetitions = prev?.repetitions ?? 0;
    let intervalDays = prev?.intervalDays ?? 0;
    let lapseCount = prev?.lapseCount ?? 0;

    if (rating === 'again') {
      repetitions = 0;
      intervalDays = 1;
      easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
      lapseCount += 1;
    } else if (rating === 'hard') {
      repetitions = Math.max(1, repetitions);
      intervalDays = prev && prev.intervalDays >= 2 ? Math.max(2, Math.round(prev.intervalDays * 1.2)) : 2;
      easeFactor = Math.max(1.3, Number((easeFactor - 0.15).toFixed(2)));
    } else {
      // 'good' (Tudom)
      if (repetitions === 0) {
        intervalDays = 4;
      } else if (repetitions === 1) {
        intervalDays = 9;
      } else {
        intervalDays = Math.max(10, Math.round(intervalDays * easeFactor));
      }
      repetitions += 1;
      easeFactor = Math.min(2.8, Number((easeFactor + 0.08).toFixed(2)));
      if (lapseCount > 0 && repetitions >= 2) {
        lapseCount = Math.max(0, lapseCount - 1);
      }
    }

    const updated: CardProgress = {
      cardId,
      easeFactor,
      intervalDays,
      repetitions,
      nextReviewDate: addDays(today, intervalDays),
      lastReviewedAt: new Date().toISOString(),
      lastRating: rating,
      lapseCount,
    };

    this._state.update((st) => {
      const todayAct = st.dailyActivity[today] ?? {
        date: today,
        cardsReviewed: 0,
        gamesPlayed: 0,
        quizzesCompleted: 0,
        chaptersRead: 0,
      };

      return {
        ...st,
        cardProgress: {
          ...st.cardProgress,
          [cardId]: updated,
        },
        dailyActivity: {
          ...st.dailyActivity,
          [today]: {
            ...todayAct,
            cardsReviewed: todayAct.cardsReviewed + 1,
          },
        },
      };
    });

    return updated;
  }

  getNextIntervalPreview(cardId: string): { again: string; hard: string; good: string } {
    const prev = this._state().cardProgress[cardId];
    const ef = prev?.easeFactor ?? 2.5;
    const reps = prev?.repetitions ?? 0;
    const ivl = prev?.intervalDays ?? 0;

    const hardDays = prev && prev.intervalDays >= 2 ? Math.max(2, Math.round(prev.intervalDays * 1.2)) : 2;
    const goodDays = reps === 0 ? 4 : reps === 1 ? 9 : Math.max(10, Math.round(ivl * ef));

    return {
      again: 'Újra most + 1 nap',
      hard: `${hardDays} nap`,
      good: `${goodDays} nap`,
    };
  }

  markChapterRead(chapter: StudyChapter): void {
    const today = getLocalDateKey();
    this._state.update((st) => {
      const alreadyDone = st.completedChapterIds.includes(chapter.id);
      const completedChapterIds = alreadyDone
        ? st.completedChapterIds
        : [...st.completedChapterIds, chapter.id];
      const todayAct = st.dailyActivity[today] ?? {
        date: today,
        cardsReviewed: 0,
        gamesPlayed: 0,
        quizzesCompleted: 0,
        chaptersRead: 0,
      };
      return {
        ...st,
        completedChapterIds,
        dailyActivity: alreadyDone
          ? st.dailyActivity
          : {
              ...st.dailyActivity,
              [today]: {
                ...todayAct,
                chaptersRead: todayAct.chaptersRead + 1,
              },
            },
      };
    });
  }

  toggleChapterCompleted(chapter: StudyChapter): void {
    const isDone = this._state().completedChapterIds.includes(chapter.id);
    if (!isDone) {
      this.markChapterRead(chapter);
      return;
    }
    this._state.update((st) => ({
      ...st,
      completedChapterIds: st.completedChapterIds.filter((id) => id !== chapter.id),
    }));
  }

  isChapterCompleted(chapterId: string): boolean {
    return this._state().completedChapterIds.includes(chapterId);
  }

  setLastRead(pos: Omit<LastReadPosition, 'updatedAt'>): void {
    this._state.update((st) => ({
      ...st,
      lastRead: {
        ...pos,
        updatedAt: new Date().toISOString(),
      },
      chapterSections:
        pos.sectionIndex !== undefined
          ? { ...(st.chapterSections ?? {}), [pos.chapterId]: pos.sectionIndex }
          : st.chapterSections,
    }));
  }

  getChapterSection(chapterId: string): number {
    return this._state().chapterSections?.[chapterId] ?? 0;
  }

  recordAnatomy3DResult(structureId: string, correct: boolean): void {
    this._state.update((st) => {
      const prevMap = st.anatomy3dStats ?? {};
      const prev = prevMap[structureId] ?? {
        correctCount: 0,
        wrongCount: 0,
        lastPlayedAt: new Date().toISOString(),
      };
      return {
        ...st,
        anatomy3dStats: {
          ...prevMap,
          [structureId]: {
            correctCount: prev.correctCount + (correct ? 1 : 0),
            wrongCount: prev.wrongCount + (correct ? 0 : 1),
            lastPlayedAt: new Date().toISOString(),
          },
        },
      };
    });
  }

  recordLatinTermResult(termId: string, correct: boolean): void {
    this._state.update((st) => {
      const prev = st.latinStats[termId] ?? {
        termId,
        correctCount: 0,
        wrongCount: 0,
        needsPractice: false,
        lastPlayedAt: new Date().toISOString(),
      };
      return {
        ...st,
        latinStats: {
          ...st.latinStats,
          [termId]: {
            termId,
            correctCount: prev.correctCount + (correct ? 1 : 0),
            wrongCount: prev.wrongCount + (correct ? 0 : 1),
            needsPractice: correct ? false : true,
            lastPlayedAt: new Date().toISOString(),
          },
        },
      };
    });
  }

  recordLatinGameSession(
    mode: LatinGameMode,
    difficulty: GameDifficulty,
    score: number,
    accuracy: number,
    timeSec?: number,
  ): void {
    const today = getLocalDateKey();
    const key = `${mode}_${difficulty}`;

    this._state.update((st) => {
      const prev = st.gameHighScores[key];
      const isBetter =
        !prev ||
        score > prev.bestScore ||
        (score === prev.bestScore && accuracy > prev.bestAccuracy) ||
        (mode === 'match' &&
          timeSec !== undefined &&
          (prev.bestTimeSec === undefined || timeSec < prev.bestTimeSec));

      const nextScore: GameHighScore = isBetter
        ? {
            mode,
            difficulty,
            bestScore: Math.max(score, prev?.bestScore ?? 0),
            bestAccuracy: Math.max(accuracy, prev?.bestAccuracy ?? 0),
            bestTimeSec:
              timeSec !== undefined
                ? prev?.bestTimeSec !== undefined
                  ? Math.min(timeSec, prev.bestTimeSec)
                  : timeSec
                : prev?.bestTimeSec,
            updatedAt: new Date().toISOString(),
          }
        : prev;

      const todayAct = st.dailyActivity[today] ?? {
        date: today,
        cardsReviewed: 0,
        gamesPlayed: 0,
        quizzesCompleted: 0,
        chaptersRead: 0,
      };

      return {
        ...st,
        gameHighScores: {
          ...st.gameHighScores,
          [key]: nextScore,
        },
        dailyActivity: {
          ...st.dailyActivity,
          [today]: {
            ...todayAct,
            gamesPlayed: todayAct.gamesPlayed + 1,
          },
        },
      };
    });
  }

  recordQuizCompletion(subjectId: SubjectId | 'all', score: number, total: number): void {
    const today = getLocalDateKey();
    this._state.update((st) => {
      const todayAct = st.dailyActivity[today] ?? {
        date: today,
        cardsReviewed: 0,
        gamesPlayed: 0,
        quizzesCompleted: 0,
        chaptersRead: 0,
      };
      const entry = {
        id: `quiz-${Date.now()}`,
        date: new Date().toISOString(),
        subjectId,
        score,
        total,
      };
      return {
        ...st,
        quizHistory: [entry, ...st.quizHistory].slice(0, 50),
        dailyActivity: {
          ...st.dailyActivity,
          [today]: {
            ...todayAct,
            quizzesCompleted: todayAct.quizzesCompleted + 1,
          },
        },
      };
    });
  }

  /** Last 7 days activity array for Stats chart */
  getRecentDaysActivity(days = 7): { date: string; label: string; cards: number; games: number; active: boolean }[] {
    const map = this._state().dailyActivity;
    const today = getLocalDateKey();
    const dayNames = ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'];
    const result = [];

    for (let i = days - 1; i >= 0; i--) {
      const key = addDays(today, -i);
      const [y, m, d] = key.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      const act = map[key];
      const cards = act?.cardsReviewed ?? 0;
      const games = act?.gamesPlayed ?? 0;
      result.push({
        date: key,
        label: dayNames[dt.getDay()],
        cards,
        games,
        active: cards > 0 || games > 0 || (act?.quizzesCompleted ?? 0) > 0 || (act?.chaptersRead ?? 0) > 0,
      });
    }
    return result;
  }

  /** Fast client-side global search (Ctrl+K) across chapters, flashcards, and Latin terms */
  searchAll(query: string): GlobalSearchResult[] {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];

    const results: GlobalSearchResult[] = [];

    for (const term of LATIN_TERMS) {
      if (
        term.latin.toLowerCase().includes(q) ||
        term.hungarian.toLowerCase().includes(q) ||
        term.functionDesc.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'latin',
          id: term.id,
          subjectId: 'anatomia',
          title: `${term.latin} — ${term.hungarian}`,
          subtitle: 'Latin szótár',
          snippet: term.functionDesc,
          route: ['/latin-game'],
          queryParams: { term: term.id },
        });
      }
      if (results.length >= 8) break;
    }

    let chCount = 0;
    for (const ch of ALL_CHAPTERS) {
      const hitTitle = ch.title.toLowerCase().includes(q) || ch.subtitle.toLowerCase().includes(q);
      const hitSec = ch.sections.find(
        (s) =>
          s.heading.toLowerCase().includes(q) ||
          s.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
          (s.bullets?.some((b) => b.toLowerCase().includes(q)) ?? false),
      );
      if (hitTitle || hitSec) {
        results.push({
          type: 'chapter',
          id: ch.id,
          subjectId: ch.subjectId,
          title: ch.title,
          subtitle: 'Tananyag fejezet',
          snippet: hitSec ? hitSec.heading : ch.subtitle,
          route: ['/library', ch.subjectId, ch.id],
        });
        chCount++;
        if (chCount >= 8) break;
      }
    }

    let fcCount = 0;
    for (const fc of ALL_FLASHCARDS) {
      if (
        fc.question.toLowerCase().includes(q) ||
        fc.answer.toLowerCase().includes(q) ||
        fc.topic.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'flashcard',
          id: fc.id,
          subjectId: fc.subjectId,
          title: fc.question,
          subtitle: `Zsebkártya · ${fc.topic}`,
          snippet: fc.answer.replace(/\*\*/g, '').slice(0, 120) + '…',
          route: ['/flashcards'],
          queryParams: { subject: fc.subjectId, card: fc.id },
        });
        fcCount++;
        if (fcCount >= 8) break;
      }
    }

    return results;
  }

  exportData(): ExportBundle {
    return {
      app: 'FitCoach Study',
      exportedAt: new Date().toISOString(),
      version: 1,
      settings: this.themeService.settings(),
      state: this._state(),
    };
  }

  importData(rawJson: string): { ok: boolean; message: string } {
    try {
      const parsed = JSON.parse(rawJson) as Partial<ExportBundle>;
      if (!parsed || parsed.app !== 'FitCoach Study' || !parsed.state) {
        return {
          ok: false,
          message: 'Érvénytelen fájlformátum. Kérjük, egy FitCoach Study JSON biztonsági mentést válassz ki.',
        };
      }
      if (parsed.settings) {
        this.themeService.importSettings(parsed.settings);
      }
      this._state.set({
        ...createEmptyState(),
        ...parsed.state,
        version: 1,
      });
      return {
        ok: true,
        message: 'A tanulási haladás és a beállítások sikeresen betöltve!',
      };
    } catch {
      return {
        ok: false,
        message: 'A fájl nem olvasható érvényes JSON formátumként.',
      };
    }
  }

  resetAllProgress(): void {
    this._state.set(createEmptyState());
  }
}
