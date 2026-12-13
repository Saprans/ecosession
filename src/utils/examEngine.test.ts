import test from 'node:test';
import assert from 'node:assert/strict';
import { LECTURES } from '../data/lectures';
import { QUIZ_QUESTIONS } from '../data/questions';
import {
  buildExamQuestions,
  calculateExamSummary,
  computeDustCascade,
  computeLiebigLimitingFactor,
  computePopulationCurve,
  computeToleranceVitality,
  DEFAULT_PROGRESS,
  recordQuestionOutcome,
  toggleLectureCompleted,
} from './examEngine';

test('content bank covers all 15 lectures with 7 bilingual questions each', () => {
  assert.equal(LECTURES.length, 15);
  assert.equal(QUIZ_QUESTIONS.length, 105);

  const ids = new Set<string>();
  const perLecture = new Map<number, number>();

  for (const q of QUIZ_QUESTIONS) {
    assert.ok(!ids.has(q.id), `Duplicate question ID: ${q.id}`);
    ids.add(q.id);
    assert.ok(q.questionRu.trim().length > 10);
    assert.ok(q.questionKz.trim().length > 10);
    assert.equal(q.optionsRu.length, 4);
    assert.equal(q.optionsKz.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
    assert.ok(q.logicTipRu.trim().length > 10);
    assert.ok(q.logicTipKz.trim().length > 10);
    perLecture.set(q.lectureId, (perLecture.get(q.lectureId) ?? 0) + 1);
  }

  for (let i = 1; i <= 15; i++) {
    assert.equal(perLecture.get(i), 7, `Lecture ${i} should have 7 questions`);
  }
});

test('buildExamQuestions samples evenly across all 15 lectures in balanced mode', () => {
  const exam = buildExamQuestions(QUIZ_QUESTIONS, {
    lectureId: 'all',
    count: 30,
    balanced: true,
    seed: 42,
  });
  assert.equal(exam.length, 30);

  const counts = new Map<number, number>();
  for (const q of exam) {
    counts.set(q.lectureId, (counts.get(q.lectureId) ?? 0) + 1);
  }
  for (let i = 1; i <= 15; i++) {
    assert.equal(counts.get(i), 2, `Balanced 30-question exam must draw 2 questions from lecture ${i}`);
  }
});

test('buildExamQuestions filters by single lecture or mistakes bucket', () => {
  const l13 = buildExamQuestions(QUIZ_QUESTIONS, { lectureId: 13, seed: 7 });
  assert.equal(l13.length, 7);
  assert.ok(l13.every((q) => q.lectureId === 13));

  const mistakes = buildExamQuestions(QUIZ_QUESTIONS, {
    onlyMistakeIds: ['l1-q1', 'l15-q1'],
    seed: 9,
  });
  assert.equal(mistakes.length, 2);
  assert.deepEqual(
    mistakes.map((q) => q.id).sort(),
    ['l1-q1', 'l15-q1']
  );
});

test('calculateExamSummary computes percentage, letter grade, GPA, and weakest lectures', () => {
  const sample = QUIZ_QUESTIONS.slice(0, 12); // 6 from lecture 1, 6 from lecture 2
  const answers: Record<string, number> = {};
  for (const q of sample) {
    // Get lecture 1 100% right, lecture 2 only 2/6 right
    if (q.lectureId === 1) {
      answers[q.id] = q.correctIndex;
    } else {
      answers[q.id] = q.id === 'l2-q1' || q.id === 'l2-q2' ? q.correctIndex : (q.correctIndex + 1) % 4;
    }
  }

  const summary = calculateExamSummary(sample, answers);
  assert.equal(summary.correctCount, 8);
  assert.equal(summary.totalCount, 12);
  assert.equal(summary.percentage, 67);
  assert.equal(summary.letterGrade, 'C+');
  assert.equal(summary.passed, true);
  assert.equal(summary.weakestLectures[0].lectureId, 2);
  assert.equal(summary.weakestLectures[0].percent, 33);
});

test('progress helpers toggle lectures and move mistakes to mastered on correct answer', () => {
  let state = toggleLectureCompleted(DEFAULT_PROGRESS, 3);
  assert.deepEqual(state.completedLectures, [3]);

  state = recordQuestionOutcome(state, 'l3-q1', false);
  assert.deepEqual(state.mistakeIds, ['l3-q1']);

  state = recordQuestionOutcome(state, 'l3-q1', true);
  assert.deepEqual(state.mistakeIds, []);
  assert.deepEqual(state.answeredCorrectIds, ['l3-q1']);
});

test('Shelford tolerance curve distinguishes optimum, stress, and lethal zones + Liebig barrel minimum', () => {
  assert.equal(computeToleranceVitality(18, 'eurybiont').zone, 'optimum');
  assert.equal(computeToleranceVitality(-15, 'eurybiont').zone, 'lethal_low');
  assert.equal(computeToleranceVitality(46, 'eurybiont').zone, 'lethal_high');

  // Stenobiont (trout) dies at 25C where eurybiont (wolf) is still in optimum!
  assert.equal(computeToleranceVitality(25, 'eurybiont').zone, 'optimum');
  assert.equal(computeToleranceVitality(25, 'stenobiont').zone, 'lethal_high');

  const barrel = computeLiebigLimitingFactor({ water: 80, light: 90, nitrogen: 25, heat: 70 });
  assert.equal(barrel.limitingKey, 'nitrogen');
  assert.equal(barrel.maxYieldPercent, 25);
});

test('Lotka vs Logistic population curve caps logistic growth at carrying capacity K', () => {
  const curve = computePopulationCurve(20, 0.8, 200, 20);
  const last = curve[curve.length - 1];
  assert.ok(last.exponentialN > last.logisticN);
  assert.ok(last.logisticN <= 200);
  assert.ok(last.logisticN > 150);
});

test('Dust collector cascade efficiency and SHRS match Lecture 9 formulas', () => {
  // Cyclone 80% + Venturi 96% => 1 - (0.2 * 0.04) = 0.992 (99.2%)
  const res = computeDustCascade(1000, [0.8, 0.96], 10, 0.5, 0.1);
  assert.equal(res.combinedEfficiency, 0.992);
  assert.equal(res.outletConcentration, 8);
  assert.equal(res.penetrationFactorK, 125);
  assert.equal(res.shrsLimit, 4); // 10 * (0.5 - 0.1)
});
