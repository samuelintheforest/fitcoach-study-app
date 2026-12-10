export type SubjectId =
  | 'edzeselmelet'
  | 'anatomia'
  | 'pszichologia'
  | 'gimnasztika'
  | 'aerobik';

export type CalloutType = 'figyelem' | 'izommukodes' | 'tipp' | 'pelda';

export interface ChapterCallout {
  type: CalloutType;
  title: string;
  content: string;
}

export interface ChapterSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callouts?: ChapterCallout[];
}

export interface StudyChapter {
  id: string;
  subjectId: SubjectId;
  order: number;
  title: string;
  subtitle: string;
  readMinutes: number;
  sections: ChapterSection[];
}

export interface StudyModuleMeta {
  id: SubjectId;
  title: string;
  shortTitle: string;
  sourceLabel: string;
  description: string;
  focus: string;
  accentColor: string;
  badgeClasses: string;
  icon: 'activity' | 'bone' | 'brain' | 'dumbbell' | 'music';
}

export interface Flashcard {
  id: string;
  subjectId: SubjectId;
  topic: string;
  question: string;
  answer: string;
  latinTerms?: string[];
  tip?: string;
  isExamQuestion?: boolean;
}

export type LatinCategory =
  | 'csont'
  | 'izulet'
  | 'izom'
  | 'tajekozodas'
  | 'szovet'
  | 'szervrendszer';

export type AnatomicalRegion =
  | 'koponya'
  | 'torzs'
  | 'felso-vegtag'
  | 'also-vegtag'
  | 'altalanos';

export interface LatinTerm {
  id: string;
  latin: string;
  hungarian: string;
  category: LatinCategory;
  region: AnatomicalRegion;
  functionDesc: string;
  difficulty: 1 | 2 | 3;
  origin?: string;
  insertion?: string;
}

export type QuizQuestionType = 'multiple-choice' | 'true-false';

export interface QuizQuestion {
  id: string;
  subjectId: SubjectId;
  topic: string;
  type: QuizQuestionType;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/** SM-2 Spaced Repetition progress for a single flashcard */
export interface CardProgress {
  cardId: string;
  easeFactor: number; // Default 2.5
  intervalDays: number;
  repetitions: number;
  nextReviewDate: string; // YYYY-MM-DD (local ISO date)
  lastReviewedAt?: string;
  lastRating?: ReviewRating;
  lapseCount: number;
}

/** Rating buttons from spec: Újra (again) / Bizonytalan (hard) / Tudom (good) */
export type ReviewRating = 'again' | 'hard' | 'good';

export type LatinGameMode =
  | 'match'
  | 'sprint'
  | 'builder'
  | 'function'
  | 'sorter'
  | 'anatomy3d';

export type GameDifficulty = 'alap' | 'vizsga';

export interface LatinTermStats {
  termId: string;
  correctCount: number;
  wrongCount: number;
  needsPractice: boolean;
  lastPlayedAt: string;
}

export interface GameHighScore {
  mode: LatinGameMode;
  difficulty: GameDifficulty;
  bestScore: number;
  bestAccuracy: number;
  bestTimeSec?: number;
  updatedAt: string;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  cardsReviewed: number;
  gamesPlayed: number;
  quizzesCompleted: number;
  chaptersRead: number;
}

export interface UserSettings {
  userName: string;
  theme: 'light' | 'dark';
  fontSize: 'sm' | 'md' | 'lg';
  dailyCardGoal: number; // Default 10 (spec: 8-10 pocket deck, adjustable up to 30)
}

export interface LastReadPosition {
  subjectId: SubjectId;
  chapterId: string;
  chapterTitle: string;
  sectionIndex?: number;
  updatedAt: string;
}

export interface Anatomy3DProgress {
  correctCount: number;
  wrongCount: number;
  lastPlayedAt: string;
}

export interface StudyPersistedState {
  version: number;
  cardProgress: Record<string, CardProgress>;
  completedChapterIds: string[];
  chapterSections?: Record<string, number>;
  latinStats: Record<string, LatinTermStats>;
  anatomy3dStats?: Record<string, Anatomy3DProgress>;
  gameHighScores: Record<string, GameHighScore>;
  dailyActivity: Record<string, DailyActivity>;
  quizHistory: {
    id: string;
    date: string;
    subjectId: SubjectId | 'all';
    score: number;
    total: number;
  }[];
  lastRead: LastReadPosition | null;
}

export interface ExportBundle {
  app: 'FitCoach Study';
  exportedAt: string;
  version: number;
  settings: UserSettings;
  state: StudyPersistedState;
}
