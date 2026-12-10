import { TestBed } from '@angular/core/testing';
import { StudyEngineService } from './study-engine.service';
import { ALL_CHAPTERS, ALL_FLASHCARDS, ALL_QUIZ_QUESTIONS, LATIN_TERMS } from '../../data/curriculum.data';
import {
  ANATOMY_3D_BY_ID,
  ANATOMY_3D_STRUCTURES,
  FUNCTIONAL_CHALLENGE_MUSCLES,
  MESH_TO_STRUCTURE,
  SPATIAL_COMPASS_QUESTIONS,
} from '../../data/anatomy-3d.data';

describe('StudyEngineService', () => {
  let engine: StudyEngineService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    engine = TestBed.inject(StudyEngineService);
  });

  it('loads the complete 5-module Fitness Company knowledge base with verbatim exam questions', () => {
    expect(ALL_CHAPTERS.length).toBe(40);
    expect(ALL_FLASHCARDS.length).toBe(501);
    expect(ALL_FLASHCARDS.filter((c) => c.subjectId === 'edzeselmelet').length).toBe(298);
    expect(ALL_FLASHCARDS.filter((c) => c.subjectId === 'pszichologia').length).toBe(31);
    expect(ALL_QUIZ_QUESTIONS.length).toBe(177);
    expect(LATIN_TERMS.length).toBe(118);
  });

  it('builds a balanced Daily Pocket Deck of requested size', () => {
    const deck = engine.buildDailyPocketDeck(10);
    expect(deck.length).toBe(10);
    const subjects = new Set(deck.map((c) => c.subjectId));
    expect(subjects.size).toBe(5);
  });

  it('schedules SM-2 intervals accurately for good, hard, and again ratings', () => {
    const cardId = ALL_FLASHCARDS[0].id;
    const first = engine.rateFlashcard(cardId, 'good');
    expect(first.intervalDays).toBe(4);
    expect(first.repetitions).toBe(1);

    const second = engine.rateFlashcard(cardId, 'good');
    expect(second.intervalDays).toBe(9);
    expect(second.repetitions).toBe(2);

    const third = engine.rateFlashcard(cardId, 'good');
    expect(third.intervalDays).toBeGreaterThanOrEqual(21);

    const lapsed = engine.rateFlashcard(cardId, 'again');
    expect(lapsed.intervalDays).toBe(1);
    expect(lapsed.repetitions).toBe(0);
    expect(lapsed.lapseCount).toBe(1);
  });

  it('exports and imports JSON backups cleanly', () => {
    const cardId = ALL_FLASHCARDS[0].id;
    engine.rateFlashcard(cardId, 'good');
    const json = JSON.stringify(engine.exportData());

    engine.resetAllProgress();
    expect(engine.totalCardsReviewed()).toBe(0);

    const res = engine.importData(json);
    expect(res.ok).toBe(true);
    expect(engine.totalCardsReviewed()).toBe(1);
  });

  it('searches across chapters, flashcards, and Latin terms', () => {
    const craniumHits = engine.searchAll('Cranium');
    expect(craniumHits.some((r) => r.type === 'latin')).toBe(true);

    const maslowHits = engine.searchAll('Maslow');
    expect(maslowHits.length).toBeGreaterThan(0);
  });

  it('contains zero broken PDF PUA glyphs or unbalanced markdown markers across all study data', () => {
    const puaRe = /[\uE000-\uF8FF\uFFFD]/;
    for (const ch of ALL_CHAPTERS) {
      for (const sec of ch.sections) {
        for (const p of sec.paragraphs) {
          expect(puaRe.test(p)).toBe(false);
        }
        for (const b of sec.bullets ?? []) {
          expect(puaRe.test(b)).toBe(false);
        }
      }
    }
    for (const fc of ALL_FLASHCARDS) {
      expect(puaRe.test(fc.question)).toBe(false);
      expect(puaRe.test(fc.answer)).toBe(false);
      expect((fc.answer.match(/\*\*/g)?.length ?? 0) % 2).toBe(0);
    }
  });

  it('covers 100% of locomotor syllabus in Anatomia 3D with valid references and mesh precedence', () => {
    expect(ANATOMY_3D_STRUCTURES.length).toBe(80);
    expect(ANATOMY_3D_STRUCTURES.filter((s) => s.system === 'skeleton').length).toBe(31);
    expect(ANATOMY_3D_STRUCTURES.filter((s) => s.system === 'muscle').length).toBe(49);

    // Specific single bones must not be shadowed by parent region groups in MESH_TO_STRUCTURE
    expect(MESH_TO_STRUCTURE['atlas-c1']?.id).toBe('atlas-c1');
    expect(MESH_TO_STRUCTURE['axis-c2']?.id).toBe('axis-c2');
    expect(MESH_TO_STRUCTURE['talus']?.id).toBe('talus');
    expect(MESH_TO_STRUCTURE['calcaneus']?.id).toBe('calcaneus');

    for (const m of FUNCTIONAL_CHALLENGE_MUSCLES) {
      expect(ANATOMY_3D_BY_ID[m.coachNotes!.originBoneId]).toBeTruthy();
      expect(ANATOMY_3D_BY_ID[m.coachNotes!.insertionBoneId]).toBeTruthy();
    }
    for (const q of SPATIAL_COMPASS_QUESTIONS) {
      expect(ANATOMY_3D_BY_ID[q.blueId]).toBeTruthy();
      expect(ANATOMY_3D_BY_ID[q.orangeId]).toBeTruthy();
    }
  });

  it('auto-saves chapter section positions and Anatomia 3D structure mastery', () => {
    engine.setLastRead({
      subjectId: 'anatomia',
      chapterId: 'anat-ch-1',
      chapterTitle: 'Teszt',
      sectionIndex: 3,
    });
    expect(engine.getChapterSection('anat-ch-1')).toBe(3);

    engine.recordAnatomy3DResult('m-teres-minor', true);
    engine.recordAnatomy3DResult('talus', false);
    expect(engine.masteredAnatomy3DCount()).toBe(1);

    TestBed.flushEffects();
    const raw = localStorage.getItem('fitcoach_state_v1');
    expect(raw).toBeTruthy();
    const parsed = JSON.parse(raw!);
    expect(parsed.chapterSections['anat-ch-1']).toBe(3);
    expect(parsed.anatomy3dStats['m-teres-minor'].correctCount).toBe(1);
    expect(parsed.anatomy3dStats['talus'].wrongCount).toBe(1);
  });
});
