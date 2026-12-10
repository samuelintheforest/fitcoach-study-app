import {
  AnatomicalRegion,
  Flashcard,
  LatinCategory,
  LatinTerm,
  QuizQuestion,
  StudyChapter,
  SubjectId,
} from '../core/models/study.models';
import { AEROBIK_CHAPTERS, AEROBIK_FLASHCARDS, AEROBIK_QUIZ_QUESTIONS } from './aerobik.data';
import {
  ANATOMIA_CHAPTERS,
  ANATOMIA_FLASHCARDS,
  ANATOMIA_QUIZ_QUESTIONS,
  LATIN_TERMS,
} from './anatomia-latin.data';
import {
  EDZESELMELET_CHAPTERS,
  EDZESELMELET_FLASHCARDS,
  EDZESELMELET_QUIZ_QUESTIONS,
} from './edzeselmelet.data';
import {
  GIMNASZTIKA_CHAPTERS,
  GIMNASZTIKA_FLASHCARDS,
  GIMNASZTIKA_QUIZ_QUESTIONS,
} from './gimnasztika.data';
import {
  PSZICHOLOGIA_CHAPTERS,
  PSZICHOLOGIA_FLASHCARDS,
  PSZICHOLOGIA_QUIZ_QUESTIONS,
} from './pszichologia.data';

export { LATIN_TERMS };

export const ALL_CHAPTERS: StudyChapter[] = [
  ...EDZESELMELET_CHAPTERS,
  ...ANATOMIA_CHAPTERS,
  ...PSZICHOLOGIA_CHAPTERS,
  ...GIMNASZTIKA_CHAPTERS,
  ...AEROBIK_CHAPTERS,
];

export const ALL_FLASHCARDS: Flashcard[] = [
  ...EDZESELMELET_FLASHCARDS,
  ...ANATOMIA_FLASHCARDS,
  ...PSZICHOLOGIA_FLASHCARDS,
  ...GIMNASZTIKA_FLASHCARDS,
  ...AEROBIK_FLASHCARDS,
];

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = [
  ...EDZESELMELET_QUIZ_QUESTIONS,
  ...ANATOMIA_QUIZ_QUESTIONS,
  ...PSZICHOLOGIA_QUIZ_QUESTIONS,
  ...GIMNASZTIKA_QUIZ_QUESTIONS,
  ...AEROBIK_QUIZ_QUESTIONS,
];

export const CHAPTERS_BY_SUBJECT: Record<SubjectId, StudyChapter[]> = {
  edzeselmelet: EDZESELMELET_CHAPTERS,
  anatomia: ANATOMIA_CHAPTERS,
  pszichologia: PSZICHOLOGIA_CHAPTERS,
  gimnasztika: GIMNASZTIKA_CHAPTERS,
  aerobik: AEROBIK_CHAPTERS,
};

export const FLASHCARDS_BY_SUBJECT: Record<SubjectId, Flashcard[]> = {
  edzeselmelet: EDZESELMELET_FLASHCARDS,
  anatomia: ANATOMIA_FLASHCARDS,
  pszichologia: PSZICHOLOGIA_FLASHCARDS,
  gimnasztika: GIMNASZTIKA_FLASHCARDS,
  aerobik: AEROBIK_FLASHCARDS,
};

export const QUIZZES_BY_SUBJECT: Record<SubjectId, QuizQuestion[]> = {
  edzeselmelet: EDZESELMELET_QUIZ_QUESTIONS,
  anatomia: ANATOMIA_QUIZ_QUESTIONS,
  pszichologia: PSZICHOLOGIA_QUIZ_QUESTIONS,
  gimnasztika: GIMNASZTIKA_QUIZ_QUESTIONS,
  aerobik: AEROBIK_QUIZ_QUESTIONS,
};

export const LATIN_TERM_BY_ID: Record<string, LatinTerm> = LATIN_TERMS.reduce(
  (acc, term) => {
    acc[term.id] = term;
    return acc;
  },
  {} as Record<string, LatinTerm>,
);

export const LATIN_CATEGORY_LABELS: Record<LatinCategory, string> = {
  csont: 'Csontrendszer',
  izulet: 'Csontösszeköttetés / Ízület',
  izom: 'Izomrendszer',
  tajekozodas: 'Tájékozódás & Mozgások',
  szovet: 'Szövet- és sejttan',
  szervrendszer: 'Szervrendszerek',
};

export const ANATOMICAL_REGION_LABELS: Record<AnatomicalRegion, string> = {
  koponya: 'Koponya',
  torzs: 'Törzs',
  'felso-vegtag': 'Felső végtag',
  'also-vegtag': 'Alsó végtag',
  altalanos: 'Általános / Szövetek',
};
