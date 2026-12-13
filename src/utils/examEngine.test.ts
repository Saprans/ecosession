import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { LECTURES } from '../data/lectures';
import { LECTURE_RICH_STORIES } from '../data/lectureStories';
import { QUIZ_QUESTIONS } from '../data/questions';
import { COURSE_SCIENTISTS, SCIENTIST_BY_ID } from '../data/scientists';
import { DEEP_TERMS_BY_LECTURE } from '../data/termDetails';
import { renderTermArtPart1, TERM_ART_PART1_IDS } from '../components/illustrations/TermArtPart1';
import { renderTermArtPart2, TERM_ART_PART2_IDS } from '../components/illustrations/TermArtPart2';
import { renderTermArtPart3, TERM_ART_PART3_IDS } from '../components/illustrations/TermArtPart3';

const ALL_TERM_ILLUSTRATION_IDS: readonly string[] = [
  ...TERM_ART_PART1_IDS,
  ...TERM_ART_PART2_IDS,
  ...TERM_ART_PART3_IDS,
];

function renderTermArtwork(termId: string, lang: 'kz' | 'ru') {
  return (
    renderTermArtPart1(termId, lang) ??
    renderTermArtPart2(termId, lang) ??
    renderTermArtPart3(termId, lang)
  );
}
import {
  ELIMINATION_RULES,
  EXAM_TRAP_RULES,
  FLASHCARDS,
  FORMULA_CHEATSHEET,
  METHODOLOGY_STEPS,
} from '../data/logicVault';
import {
  buildExamQuestions,
  calculateExamSummary,
  computeDustCascade,
  computeLiebigLimitingFactor,
  computePopulationCurve,
  computeToleranceVitality,
  DEFAULT_PROGRESS,
  mergeProgress,
  recordQuestionOutcome,
  resolveInitialLectureId,
  sanitizeProgress,
  toggleCardMastered,
  toggleLectureCompleted,
} from './examEngine';
import {
  createDefaultProfile,
  createDefaultStore,
  createStudentProfile,
  decodeSyncCodeOrJson,
  deleteStudentProfile,
  encodeProfileSyncCode,
} from './storage';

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

test('sanitizeProgress, mergeProgress, and card mastery preserve state safely', () => {
  assert.equal(sanitizeProgress({ randomKey: 123 }), null);

  const s1 = sanitizeProgress({
    completedLectures: [1, 1, 99, -2, 3],
    answeredCorrectIds: ['l1-q1', 'l1-q1'],
    mistakeIds: ['l2-q1'],
    masteredCardIds: ['fc-1'],
    bestExamScore: 120,
    examsTaken: 2,
    stickerStats: {
      chibiShown: 3,
      speedShown: -2,
      gratitudeDeclined: 1,
    },
    activeQuiz: {
      mode: 'exam',
      examSize: 30,
      lectureFilter: 'all',
      questionIds: ['l1-q1', 'l2-q1'],
      answers: { 'l1-q1': 0 },
      currentIdx: 1,
      submitted: false,
      secondsLeft: 950,
    },
  });
  assert.ok(s1);
  assert.deepEqual(s1.completedLectures, [1, 3]);
  assert.deepEqual(s1.answeredCorrectIds, ['l1-q1']);
  assert.equal(s1.bestExamScore, 100);
  assert.equal(s1.activeQuiz?.secondsLeft, 950);
  assert.equal(s1.stickerStats?.chibiShown, 3);
  assert.equal(s1.stickerStats?.speedShown, undefined);
  assert.equal(s1.stickerStats?.gratitudeDeclined, 1);

  let s2 = toggleCardMastered(DEFAULT_PROGRESS, 'fc-2', true);
  s2 = recordQuestionOutcome(s2, 'l2-q1', true);
  s2 = { ...s2, stickerStats: { chibiShown: 1, gratitudeAccepted: 2 } };
  const merged = mergeProgress(s1, s2);
  assert.deepEqual(merged.completedLectures, [1, 3]);
  assert.ok(merged.answeredCorrectIds.includes('l2-q1'));
  assert.equal(merged.mistakeIds.includes('l2-q1'), false);
  assert.deepEqual(merged.masteredCardIds?.sort(), ['fc-1', 'fc-2']);
  assert.equal(merged.stickerStats?.chibiShown, 3);
  assert.equal(merged.stickerStats?.gratitudeAccepted, 2);
  assert.equal(merged.stickerStats?.gratitudeDeclined, 1);
});

test('multi-profile store and UTF-8 sync code roundtrip preserve Cyrillic/Kazakh data', () => {
  let store = createDefaultStore();
  store = createStudentProfile(store, 'Жантас Тұрсын');
  assert.equal(store.profiles.length, 2);

  const profile = createDefaultProfile('Айгерим · ҚазҰПУ', {
    ...DEFAULT_PROGRESS,
    completedLectures: [1, 4, 13],
    answeredCorrectIds: ['l1-q1', 'l13-q1'],
    masteredCardIds: ['fc-1', 'fc-25'],
    bestExamScore: 93,
    examsTaken: 1,
  });

  const code = encodeProfileSyncCode(profile);
  assert.ok(code.startsWith('ECO1:'));

  const decoded = decodeSyncCodeOrJson(`https://saprans.github.io/ecosession/#sync=${code.slice(5)}`);
  assert.ok(decoded?.profile);
  assert.equal(decoded.profile.name, 'Айгерим · ҚазҰПУ');
  assert.deepEqual(decoded.profile.progress.completedLectures, [1, 4, 13]);
  assert.equal(decoded.profile.progress.bestExamScore, 93);

  store = deleteStudentProfile(store, store.activeProfileId);
  assert.equal(store.profiles.length, 1);
  // Deleting last remaining profile is prevented
  store = deleteStudentProfile(store, store.activeProfileId);
  assert.equal(store.profiles.length, 1);
});

test('methodology bank items have valid bilingual fields and lecture references', () => {
  assert.equal(METHODOLOGY_STEPS.length, 4);
  assert.ok(FORMULA_CHEATSHEET.length >= 6);
  assert.ok(ELIMINATION_RULES.length >= 5);
  assert.equal(EXAM_TRAP_RULES.length, 13);
  assert.equal(FLASHCARDS.length, 30);

  for (const item of FORMULA_CHEATSHEET) {
    assert.ok(item.lectureId >= 1 && item.lectureId <= 15);
    assert.ok(item.titleRu.length > 3 && item.titleKz.length > 3);
  }
  for (const rule of ELIMINATION_RULES) {
    assert.ok(rule.lectureId >= 1 && rule.lectureId <= 15);
    assert.ok(rule.answerCueRu.length > 5 && rule.answerCueKz.length > 5);
  }
});

test('deep term breakdowns cover all 15 lectures with 5+ bilingual plain-language terms each', () => {
  const seenIds = new Set<string>();
  let totalTerms = 0;
  for (let lecId = 1; lecId <= 15; lecId++) {
    const terms = DEEP_TERMS_BY_LECTURE[lecId];
    assert.ok(Array.isArray(terms) && terms.length >= 5, `Lecture ${lecId} must have at least 5 deep terms`);
    for (const t of terms) {
      assert.ok(!seenIds.has(t.id), `Duplicate deep term id: ${t.id}`);
      seenIds.add(t.id);
      assert.ok(t.termKz.trim().length > 2 && t.termRu.trim().length > 2);
      assert.ok(Number.isFinite(t.originSortYear), `Invalid originSortYear for ${t.id}`);
      assert.ok(t.originYearKz.trim().length >= 4 && t.originYearRu.trim().length >= 4, `Missing origin year for ${t.id}`);
      assert.ok(t.originWhoKz.trim().length > 10 && t.originWhoRu.trim().length > 10, `Missing origin author/source for ${t.id}`);
      if (t.scientistId) {
        assert.ok(SCIENTIST_BY_ID[t.scientistId], `Unknown scientistId ${t.scientistId} in term ${t.id}`);
      }
      assert.ok(t.officialKz.trim().length > 15 && t.officialRu.trim().length > 15);
      assert.ok(t.simpleKz.trim().length > 15 && t.simpleRu.trim().length > 15);
      assert.ok(t.exampleKz.trim().length > 10 && t.exampleRu.trim().length > 10);
      assert.ok(t.examCueKz.trim().length > 10 && t.examCueRu.trim().length > 10);
      totalTerms++;
    }
  }
  assert.ok(totalTerms >= 80, `Expected >= 80 deep terms across 15 lectures, got ${totalTerms}`);
});

test('resolveInitialLectureId starts at Lecture 1 for fresh accounts and advances sequentially after completion', () => {
  assert.equal(resolveInitialLectureId(DEFAULT_PROGRESS), 1);
  assert.equal(resolveInitialLectureId({ ...DEFAULT_PROGRESS, lastLectureId: 3 }), 1);

  // Student completed Lecture 1 -> opens Lecture 2 automatically next time
  assert.equal(
    resolveInitialLectureId({
      ...DEFAULT_PROGRESS,
      completedLectures: [1],
      lastLectureId: 1,
      lectureViews: { 1: 1 },
    }),
    2,
  );

  // Student completed Lectures 1 and 2 -> opens Lecture 3 automatically
  assert.equal(
    resolveInitialLectureId({
      ...DEFAULT_PROGRESS,
      completedLectures: [1, 2],
      lastLectureId: 2,
      lectureViews: { 1: 1, 2: 1 },
    }),
    3,
  );

  // Student is in the middle of reading Lecture 4 (not completed yet) -> resumes Lecture 4
  assert.equal(
    resolveInitialLectureId({
      ...DEFAULT_PROGRESS,
      completedLectures: [1, 2, 3],
      lastLectureId: 4,
      lectureViews: { 4: 1 },
    }),
    4,
  );
});

test('scientist profiles and rich lecture stories cover all 15 lectures with verified local portraits', () => {
  assert.equal(COURSE_SCIENTISTS.length, 36);
  const seen = new Set<string>();
  let prevYear = -Infinity;
  let portraitCount = 0;
  for (const s of COURSE_SCIENTISTS) {
    assert.ok(!seen.has(s.id), `Duplicate scientist id: ${s.id}`);
    seen.add(s.id);
    assert.ok(
      s.chronologyYear >= prevYear,
      `COURSE_SCIENTISTS not sorted chronologically at ${s.id} (${s.chronologyYear} < ${prevYear})`,
    );
    prevYear = s.chronologyYear;
    assert.ok(s.nameKz.trim().length > 2 && s.nameRu.trim().length > 2);
    assert.ok(s.bioKz.trim().length > 30 && s.bioRu.trim().length > 30);
    assert.ok(s.contributionKz.trim().length > 30 && s.contributionRu.trim().length > 30);
    assert.ok(s.exampleKz.trim().length > 15 && s.exampleRu.trim().length > 15);
    assert.ok(s.rememberKz.trim().length > 15 && s.rememberRu.trim().length > 15);
    assert.ok(s.lectureIds.length >= 1);
    if (s.portraitSrc) {
      const localPath = path.resolve(process.cwd(), s.portraitSrc.replace(/^\.\//, ''));
      assert.ok(fs.existsSync(localPath), `Missing portrait asset on disk: ${localPath}`);
      portraitCount++;
    }
  }
  assert.equal(portraitCount, 34, `Expected 34 verified scientist portraits on disk, got ${portraitCount}`);

  for (let lecId = 1; lecId <= 15; lecId++) {
    const story = LECTURE_RICH_STORIES[lecId];
    assert.ok(story, `Missing rich story for lecture ${lecId}`);
    assert.ok(story.contextKz.trim().length > 40 && story.contextRu.trim().length > 40);
    assert.equal(story.storyBlocks.length, 3, `Lecture ${lecId} should have 3 story chapters`);
    for (const sid of story.scientistIds) {
      assert.ok(SCIENTIST_BY_ID[sid], `Unknown scientist id ${sid} referenced in lecture ${lecId}`);
    }
  }
});

test('every single deep term (84/84) has its own unique bilingual illustration and Kazakh explanations match Russian depth', () => {
  const allTerms = Object.values(DEEP_TERMS_BY_LECTURE).flat();
  assert.equal(allTerms.length, 84);

  const artIdSet = new Set(ALL_TERM_ILLUSTRATION_IDS);
  assert.equal(
    artIdSet.size,
    ALL_TERM_ILLUSTRATION_IDS.length,
    'ALL_TERM_ILLUSTRATION_IDS must not contain duplicates',
  );
  assert.equal(artIdSet.size, allTerms.length, 'Every single DeepTerm must have a unique illustration');

  for (const term of allTerms) {
    assert.ok(artIdSet.has(term.id), `Missing illustration ID for term ${term.id}`);
    assert.ok(renderTermArtwork(term.id, 'kz') !== null, `Null Kazakh SVG for ${term.id}`);
    assert.ok(renderTermArtwork(term.id, 'ru') !== null, `Null Russian SVG for ${term.id}`);
  }

  // Kazakh vs Russian explanatory depth parity guardrails
  for (const lec of LECTURES) {
    assert.ok(
      lec.exampleKz.length >= lec.exampleRu.length * 0.85,
      `Lecture ${lec.id} exampleKz shorter than expected vs exampleRu`,
    );
    assert.ok(
      lec.logicRuleKz.length >= lec.logicRuleRu.length * 0.85,
      `Lecture ${lec.id} logicRuleKz shorter than expected vs logicRuleRu`,
    );
    const kzBulletsLen = lec.bulletPointsKz.join(' ').length;
    const ruBulletsLen = lec.bulletPointsRu.join(' ').length;
    assert.ok(
      kzBulletsLen >= ruBulletsLen * 0.9,
      `Lecture ${lec.id} bulletPointsKz (${kzBulletsLen}) lags behind bulletPointsRu (${ruBulletsLen})`,
    );
  }

  for (const q of QUIZ_QUESTIONS) {
    assert.ok(
      q.explanationKz.length >= q.explanationRu.length * 0.84,
      `Question ${q.id} explanationKz shorter than explanationRu`,
    );
    assert.ok(
      q.logicTipKz.length >= q.logicTipRu.length * 0.82,
      `Question ${q.id} logicTipKz shorter than logicTipRu`,
    );
  }

  for (const trap of EXAM_TRAP_RULES) {
    assert.ok(
      trap.truthKz.length >= trap.truthRu.length * 0.85,
      `Exam trap ${trap.id} truthKz shorter than truthRu`,
    );
  }
});
