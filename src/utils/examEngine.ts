import type {
  AppSection,
  ExamAttemptRecord,
  QuizQuestion,
  SavedQuizSession,
  SimulationId,
  StickerStatKey,
  StickerStats,
  StudyProgress,
} from '../types/ecology';

const VALID_STICKER_KEYS: readonly StickerStatKey[] = [
  'chibiShown',
  'speedShown',
  'gratitudeShown',
  'gratitudeAccepted',
  'gratitudeDeclined',
  'happyCatShown',
  'puddingShown',
  'facepalmShown',
];

function sanitizeStickerStats(raw: unknown): StickerStats {
  const out: StickerStats = {};
  if (!raw || typeof raw !== 'object') return out;
  const obj = raw as Record<string, unknown>;
  for (const key of VALID_STICKER_KEYS) {
    const val = obj[key];
    if (typeof val === 'number' && Number.isFinite(val) && val > 0) {
      out[key] = Math.trunc(val);
    }
  }
  return out;
}

export const STORAGE_KEY = 'ecosessiya_study_progress_v1';

export const DEFAULT_PROGRESS: StudyProgress = {
  completedLectures: [],
  answeredCorrectIds: [],
  mistakeIds: [],
  masteredCardIds: [],
  answeredTotal: 0,
  correctTotal: 0,
  lectureTimeSec: {},
  lectureViews: {},
  simulatorsUsed: [],
  bestExamScore: null,
  examsTaken: 0,
  examHistory: [],
  activeQuiz: null,
  lastSection: 'lectures',
  lastLectureId: 1,
  lastSim: 'tolerance',
  updatedAt: 0,
};

function sanitizeLectureNumberMap(raw: unknown): Record<number, number> {
  if (!raw || typeof raw !== 'object') return {};
  const out: Record<number, number> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const id = Number(k);
    if (Number.isInteger(id) && id >= 1 && id <= 15 && typeof v === 'number' && Number.isFinite(v) && v >= 0) {
      out[id] = Math.trunc(v);
    }
  }
  return out;
}

const VALID_SECTIONS = new Set<AppSection>(['lectures', 'simulations', 'logic', 'quiz']);
const VALID_SIMS = new Set<SimulationId>(['tolerance', 'population', 'pyramid', 'biosphere', 'scrubber']);

function uniqueNumbers(arr: unknown[]): number[] {
  const seen = new Set<number>();
  for (const item of arr) {
    if (typeof item === 'number' && Number.isFinite(item) && item >= 1 && item <= 15) {
      seen.add(Math.trunc(item));
    }
  }
  return Array.from(seen).sort((a, b) => a - b);
}

function uniqueStrings(arr: unknown[]): string[] {
  const seen = new Set<string>();
  for (const item of arr) {
    if (typeof item === 'string' && item.trim().length > 0) {
      seen.add(item);
    }
  }
  return Array.from(seen);
}

function sanitizeExamHistory(raw: unknown): ExamAttemptRecord[] {
  if (!Array.isArray(raw)) return [];
  const out: ExamAttemptRecord[] = [];
  for (const item of raw.slice(0, 12)) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Partial<ExamAttemptRecord>;
    if (
      typeof rec.date === 'string' &&
      typeof rec.correct === 'number' &&
      typeof rec.total === 'number' &&
      typeof rec.percentage === 'number' &&
      typeof rec.grade === 'string'
    ) {
      out.push({
        date: rec.date,
        correct: Math.max(0, Math.trunc(rec.correct)),
        total: Math.max(0, Math.trunc(rec.total)),
        percentage: Math.max(0, Math.min(100, Math.trunc(rec.percentage))),
        grade: rec.grade,
      });
    }
  }
  return out;
}

export function sanitizeSavedQuiz(raw: unknown): SavedQuizSession | null {
  if (!raw || typeof raw !== 'object') return null;
  const q = raw as Partial<SavedQuizSession>;
  const mode = q.mode === 'exam' || q.mode === 'mistakes' || q.mode === 'practice' ? q.mode : null;
  if (!mode) return null;
  const examSize = q.examSize === 15 || q.examSize === 30 || q.examSize === 45 ? q.examSize : 30;
  const lectureFilter =
    q.lectureFilter === 'all' ||
    (typeof q.lectureFilter === 'number' && q.lectureFilter >= 1 && q.lectureFilter <= 15)
      ? q.lectureFilter
      : 'all';
  const questionIds = Array.isArray(q.questionIds)
    ? q.questionIds.filter((s): s is string => typeof s === 'string')
    : [];
  if (questionIds.length === 0) return null;

  const answers: Record<string, number> = {};
  if (q.answers && typeof q.answers === 'object') {
    for (const [k, v] of Object.entries(q.answers)) {
      if (typeof v === 'number' && v >= 0 && v <= 3) {
        answers[k] = Math.trunc(v);
      }
    }
  }

  const currentIdx =
    typeof q.currentIdx === 'number' && Number.isFinite(q.currentIdx)
      ? Math.max(0, Math.min(questionIds.length - 1, Math.trunc(q.currentIdx)))
      : 0;
  const secondsLeft =
    typeof q.secondsLeft === 'number' && Number.isFinite(q.secondsLeft)
      ? Math.max(0, Math.trunc(q.secondsLeft))
      : examSize * 60;

  return {
    mode,
    examSize,
    lectureFilter,
    questionIds,
    answers,
    currentIdx,
    submitted: Boolean(q.submitted),
    secondsLeft,
    updatedAt: typeof q.updatedAt === 'number' && Number.isFinite(q.updatedAt) ? q.updatedAt : Date.now(),
  };
}

export function sanitizeProgress(raw: unknown): StudyProgress | null {
  if (!raw || typeof raw !== 'object') return null;
  const parsed = raw as Partial<StudyProgress>;
  const hasKnownKey =
    'completedLectures' in parsed ||
    'answeredCorrectIds' in parsed ||
    'mistakeIds' in parsed ||
    'masteredCardIds' in parsed ||
    'bestExamScore' in parsed ||
    'examsTaken' in parsed ||
    'examHistory' in parsed ||
    'activeQuiz' in parsed;
  if (!hasKnownKey) return null;

  return {
    completedLectures: Array.isArray(parsed.completedLectures)
      ? uniqueNumbers(parsed.completedLectures)
      : [],
    answeredCorrectIds: Array.isArray(parsed.answeredCorrectIds)
      ? uniqueStrings(parsed.answeredCorrectIds)
      : [],
    mistakeIds: Array.isArray(parsed.mistakeIds)
      ? uniqueStrings(parsed.mistakeIds)
      : [],
    masteredCardIds: Array.isArray(parsed.masteredCardIds)
      ? uniqueStrings(parsed.masteredCardIds)
      : [],
    answeredTotal:
      typeof parsed.answeredTotal === 'number' && Number.isFinite(parsed.answeredTotal)
        ? Math.max(0, Math.trunc(parsed.answeredTotal))
        : 0,
    correctTotal:
      typeof parsed.correctTotal === 'number' && Number.isFinite(parsed.correctTotal)
        ? Math.max(0, Math.trunc(parsed.correctTotal))
        : 0,
    lectureTimeSec: sanitizeLectureNumberMap(parsed.lectureTimeSec),
    lectureViews: sanitizeLectureNumberMap(parsed.lectureViews),
    simulatorsUsed: Array.isArray(parsed.simulatorsUsed) ? uniqueStrings(parsed.simulatorsUsed) : [],
    stickerStats: sanitizeStickerStats(parsed.stickerStats),
    bestExamScore:
      typeof parsed.bestExamScore === 'number' && Number.isFinite(parsed.bestExamScore)
        ? Math.max(0, Math.min(100, Math.trunc(parsed.bestExamScore)))
        : null,
    examsTaken:
      typeof parsed.examsTaken === 'number' && Number.isFinite(parsed.examsTaken)
        ? Math.max(0, Math.trunc(parsed.examsTaken))
        : 0,
    examHistory: sanitizeExamHistory(parsed.examHistory),
    activeQuiz: sanitizeSavedQuiz(parsed.activeQuiz),
    lastSection:
      typeof parsed.lastSection === 'string' && VALID_SECTIONS.has(parsed.lastSection as AppSection)
        ? (parsed.lastSection as AppSection)
        : 'lectures',
    lastLectureId:
      typeof parsed.lastLectureId === 'number' &&
      Number.isFinite(parsed.lastLectureId) &&
      parsed.lastLectureId >= 1 &&
      parsed.lastLectureId <= 15
        ? Math.trunc(parsed.lastLectureId)
        : 1,
    lastSim:
      typeof parsed.lastSim === 'string' && VALID_SIMS.has(parsed.lastSim as SimulationId)
        ? (parsed.lastSim as SimulationId)
        : 'tolerance',
    updatedAt:
      typeof parsed.updatedAt === 'number' && Number.isFinite(parsed.updatedAt)
        ? parsed.updatedAt
        : 0,
  };
}

export function loadProgress(): StudyProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return sanitizeProgress(JSON.parse(raw)) ?? DEFAULT_PROGRESS;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudyProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function recordQuestionOutcome(
  progress: StudyProgress,
  questionId: string,
  isCorrect: boolean
): StudyProgress {
  const correctSet = new Set(progress.answeredCorrectIds);
  const mistakeSet = new Set(progress.mistakeIds);

  if (isCorrect) {
    correctSet.add(questionId);
    mistakeSet.delete(questionId);
  } else {
    mistakeSet.add(questionId);
  }

  return {
    ...progress,
    answeredCorrectIds: Array.from(correctSet),
    mistakeIds: Array.from(mistakeSet),
    answeredTotal: (progress.answeredTotal ?? 0) + 1,
    correctTotal: (progress.correctTotal ?? 0) + (isCorrect ? 1 : 0),
    updatedAt: Date.now(),
  };
}

export function resolveInitialLectureId(progress: StudyProgress, totalLectures = 15): number {
  const hasProgress =
    progress.completedLectures.length > 0 ||
    Object.keys(progress.lectureViews ?? {}).length > 0 ||
    Object.keys(progress.lectureTimeSec ?? {}).length > 0;

  if (!hasProgress) {
    return 1;
  }

  const lastId =
    typeof progress.lastLectureId === 'number' &&
    Number.isInteger(progress.lastLectureId) &&
    progress.lastLectureId >= 1 &&
    progress.lastLectureId <= totalLectures
      ? progress.lastLectureId
      : 1;

  // If the student finished their last lecture, advance automatically to the next uncompleted one in sequence
  if (progress.completedLectures.includes(lastId)) {
    for (let id = 1; id <= totalLectures; id++) {
      if (!progress.completedLectures.includes(id)) {
        return id;
      }
    }
  }

  return lastId;
}

export function toggleLectureCompleted(
  progress: StudyProgress,
  lectureId: number
): StudyProgress {
  const exists = progress.completedLectures.includes(lectureId);
  const completedLectures = exists
    ? progress.completedLectures.filter((id) => id !== lectureId)
    : [...progress.completedLectures, lectureId].sort((a, b) => a - b);
  return { ...progress, completedLectures, updatedAt: Date.now() };
}

export function toggleCardMastered(
  progress: StudyProgress,
  cardId: string,
  mastered: boolean
): StudyProgress {
  const set = new Set(progress.masteredCardIds ?? []);
  if (mastered) set.add(cardId);
  else set.delete(cardId);
  return { ...progress, masteredCardIds: Array.from(set), updatedAt: Date.now() };
}

export function mergeProgress(base: StudyProgress, incoming: StudyProgress): StudyProgress {
  const completedSet = new Set([...base.completedLectures, ...incoming.completedLectures]);
  const correctSet = new Set([...base.answeredCorrectIds, ...incoming.answeredCorrectIds]);
  const mistakeSet = new Set([...base.mistakeIds, ...incoming.mistakeIds]);
  for (const id of correctSet) {
    mistakeSet.delete(id);
  }
  const masteredSet = new Set([
    ...(base.masteredCardIds ?? []),
    ...(incoming.masteredCardIds ?? []),
  ]);

  const historyMap = new Map<string, ExamAttemptRecord>();
  for (const rec of [...(incoming.examHistory ?? []), ...(base.examHistory ?? [])]) {
    const key = `${rec.date}|${rec.correct}|${rec.total}|${rec.percentage}|${rec.grade}`;
    if (!historyMap.has(key)) historyMap.set(key, rec);
  }

  const bestExamScore =
    base.bestExamScore === null
      ? incoming.bestExamScore
      : incoming.bestExamScore === null
      ? base.bestExamScore
      : Math.max(base.bestExamScore, incoming.bestExamScore);

  const pickNewerQuiz =
    (incoming.activeQuiz?.updatedAt ?? 0) > (base.activeQuiz?.updatedAt ?? 0)
      ? incoming.activeQuiz
      : base.activeQuiz;

  const mergedTimeSec: Record<number, number> = { ...(base.lectureTimeSec ?? {}) };
  for (const [k, v] of Object.entries(incoming.lectureTimeSec ?? {})) {
    const id = Number(k);
    mergedTimeSec[id] = Math.max(mergedTimeSec[id] ?? 0, v);
  }
  const mergedViews: Record<number, number> = { ...(base.lectureViews ?? {}) };
  for (const [k, v] of Object.entries(incoming.lectureViews ?? {})) {
    const id = Number(k);
    mergedViews[id] = Math.max(mergedViews[id] ?? 0, v);
  }
  const mergedSims = Array.from(
    new Set([...(base.simulatorsUsed ?? []), ...(incoming.simulatorsUsed ?? [])]),
  );
  const mergedStickers: StickerStats = { ...(base.stickerStats ?? {}) };
  for (const key of VALID_STICKER_KEYS) {
    const bv = base.stickerStats?.[key] ?? 0;
    const iv = incoming.stickerStats?.[key] ?? 0;
    const mv = Math.max(bv, iv);
    if (mv > 0) mergedStickers[key] = mv;
  }

  return {
    ...base,
    completedLectures: Array.from(completedSet).sort((a, b) => a - b),
    answeredCorrectIds: Array.from(correctSet),
    mistakeIds: Array.from(mistakeSet),
    masteredCardIds: Array.from(masteredSet),
    answeredTotal: Math.max(base.answeredTotal ?? 0, incoming.answeredTotal ?? 0),
    correctTotal: Math.max(base.correctTotal ?? 0, incoming.correctTotal ?? 0),
    lectureTimeSec: mergedTimeSec,
    lectureViews: mergedViews,
    simulatorsUsed: mergedSims,
    stickerStats: mergedStickers,
    bestExamScore,
    examsTaken: Math.max(base.examsTaken, incoming.examsTaken),
    examHistory: Array.from(historyMap.values()).slice(0, 10),
    activeQuiz: pickNewerQuiz ?? null,
    updatedAt: Math.max(base.updatedAt ?? 0, incoming.updatedAt ?? 0, Date.now()),
  };
}

/** Deterministic PRNG (Mulberry32) for testable shuffles */
export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  let state = seed >>> 0;
  for (let i = arr.length - 1; i > 0; i--) {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    const rand = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    const j = Math.floor(rand * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export interface BuildExamOptions {
  lectureId?: number | 'all';
  onlyMistakeIds?: string[];
  count?: number;
  balanced?: boolean;
  seed?: number;
}

/**
 * Selects questions either for a single lecture, mistake review, or a balanced
 * mock exam sampling evenly across all 12 lectures.
 */
export function buildExamQuestions(
  allQuestions: readonly QuizQuestion[],
  options: BuildExamOptions = {}
): QuizQuestion[] {
  const {
    lectureId = 'all',
    onlyMistakeIds,
    count = 24,
    balanced = true,
    seed = Date.now(),
  } = options;

  let pool = [...allQuestions];
  if (onlyMistakeIds) {
    const idSet = new Set(onlyMistakeIds);
    pool = pool.filter((q) => idSet.has(q.id));
    return seededShuffle(pool, seed);
  }

  if (lectureId !== 'all') {
    pool = pool.filter((q) => q.lectureId === lectureId);
    return seededShuffle(pool, seed);
  }

  if (!balanced || pool.length <= count) {
    return seededShuffle(pool, seed).slice(0, count);
  }

  // Group by lecture and draw evenly round-robin
  const byLecture = new Map<number, QuizQuestion[]>();
  for (const q of pool) {
    const list = byLecture.get(q.lectureId) ?? [];
    list.push(q);
    byLecture.set(q.lectureId, list);
  }

  const lectureIds = Array.from(byLecture.keys()).sort((a, b) => a - b);
  const shuffledBuckets = lectureIds.map((id, idx) =>
    seededShuffle(byLecture.get(id) ?? [], seed + idx * 31)
  );

  const selected: QuizQuestion[] = [];
  let cursor = 0;
  while (selected.length < count) {
    let addedInPass = false;
    for (const bucket of shuffledBuckets) {
      if (selected.length >= count) break;
      if (cursor < bucket.length) {
        selected.push(bucket[cursor]);
        addedInPass = true;
      }
    }
    if (!addedInPass) break;
    cursor++;
  }

  return seededShuffle(selected, seed + 997);
}

export interface LectureStat {
  lectureId: number;
  correct: number;
  total: number;
  percent: number;
}

export interface ExamSummary {
  correctCount: number;
  totalCount: number;
  percentage: number;
  letterGrade: 'A' | 'A-' | 'B+' | 'B' | 'C+' | 'C' | 'D' | 'F';
  gpa: number;
  passed: boolean;
  byLecture: LectureStat[];
  weakestLectures: LectureStat[];
}

export function calculateExamSummary(
  questions: readonly QuizQuestion[],
  answers: Record<string, number>
): ExamSummary {
  const totalCount = questions.length;
  let correctCount = 0;
  const map = new Map<number, { correct: number; total: number }>();

  for (const q of questions) {
    const entry = map.get(q.lectureId) ?? { correct: 0, total: 0 };
    entry.total += 1;
    if (answers[q.id] === q.correctIndex) {
      correctCount += 1;
      entry.correct += 1;
    }
    map.set(q.lectureId, entry);
  }

  const percentage = totalCount === 0 ? 0 : Math.round((correctCount / totalCount) * 100);

  let letterGrade: ExamSummary['letterGrade'] = 'F';
  let gpa = 0;
  if (percentage >= 95) {
    letterGrade = 'A';
    gpa = 4.0;
  } else if (percentage >= 90) {
    letterGrade = 'A-';
    gpa = 3.67;
  } else if (percentage >= 85) {
    letterGrade = 'B+';
    gpa = 3.33;
  } else if (percentage >= 75) {
    letterGrade = 'B';
    gpa = 3.0;
  } else if (percentage >= 65) {
    letterGrade = 'C+';
    gpa = 2.33;
  } else if (percentage >= 55) {
    letterGrade = 'C';
    gpa = 2.0;
  } else if (percentage >= 50) {
    letterGrade = 'D';
    gpa = 1.0;
  }

  const byLecture: LectureStat[] = Array.from(map.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([lectureId, stat]) => ({
      lectureId,
      correct: stat.correct,
      total: stat.total,
      percent: Math.round((stat.correct / stat.total) * 100),
    }));

  const weakestLectures = [...byLecture]
    .filter((item) => item.percent < 100)
    .sort((a, b) => a.percent - b.percent)
    .slice(0, 3);

  return {
    correctCount,
    totalCount,
    percentage,
    letterGrade,
    gpa,
    passed: percentage >= 50,
    byLecture,
    weakestLectures,
  };
}

// ============================================================================
// Scientific Simulation Pure Math Functions
// ============================================================================

export type ToleranceZone = 'lethal_low' | 'stress_low' | 'optimum' | 'stress_high' | 'lethal_high';

export interface ToleranceResult {
  vitality: number; // 0..100
  zone: ToleranceZone;
  minLimit: number;
  maxLimit: number;
  optMin: number;
  optMax: number;
}

/**
 * Computes Shelford tolerance bell curve vitality (0..100) for either a
 * eurybiont (wide curve, e.g. wolf/hardy plant) or stenobiont (narrow curve, e.g. trout).
 */
export function computeToleranceVitality(
  temperatureC: number,
  organismType: 'eurybiont' | 'stenobiont'
): ToleranceResult {
  const isEury = organismType === 'eurybiont';
  const center = isEury ? 18 : 12;
  const sigma = isEury ? 13 : 4.2;
  const minLimit = isEury ? -12 : 2;
  const maxLimit = isEury ? 44 : 22;
  const optMin = isEury ? 8 : 9;
  const optMax = isEury ? 28 : 15;

  if (temperatureC <= minLimit) {
    return { vitality: 0, zone: 'lethal_low', minLimit, maxLimit, optMin, optMax };
  }
  if (temperatureC >= maxLimit) {
    return { vitality: 0, zone: 'lethal_high', minLimit, maxLimit, optMin, optMax };
  }

  const raw = Math.exp(-0.5 * Math.pow((temperatureC - center) / sigma, 2)) * 100;
  const vitality = Math.max(4, Math.min(100, Math.round(raw)));

  let zone: ToleranceZone = 'optimum';
  if (temperatureC < optMin) zone = 'stress_low';
  else if (temperatureC > optMax) zone = 'stress_high';

  return { vitality, zone, minLimit, maxLimit, optMin, optMax };
}

export interface LiebigBarrelResult {
  limitingKey: string;
  maxYieldPercent: number;
}

export function computeLiebigLimitingFactor(factors: Record<string, number>): LiebigBarrelResult {
  let limitingKey = '';
  let minVal = Infinity;
  for (const [key, val] of Object.entries(factors)) {
    if (val < minVal) {
      minVal = val;
      limitingKey = key;
    }
  }
  return {
    limitingKey,
    maxYieldPercent: Math.max(0, Math.min(100, Math.round(minVal))),
  };
}

export interface PopulationPoint {
  t: number;
  exponentialN: number;
  logisticN: number;
}

/**
 * Generates discrete time points for A. Lotka exponential growth dN/dT = eta * N
 * vs logistic capped growth dN/dT = eta * N * (K - N) / K.
 */
export function computePopulationCurve(
  n0: number,
  eta: number,
  carryingCapacityK: number,
  steps = 20
): PopulationPoint[] {
  const points: PopulationPoint[] = [];
  let expN = n0;
  let logN = n0;
  const dt = 0.35;

  for (let i = 0; i <= steps; i++) {
    points.push({
      t: i,
      exponentialN: Math.min(carryingCapacityK * 2.2, Math.round(expN)),
      logisticN: Math.min(carryingCapacityK, Math.round(logN)),
    });
    expN = expN + eta * expN * dt;
    logN = logN + eta * logN * ((carryingCapacityK - logN) / carryingCapacityK) * dt;
    if (logN < 0) logN = 0;
  }
  return points;
}

export interface DustCascadeResult {
  combinedEfficiency: number; // 0..1
  outletConcentration: number; // mg/m3
  penetrationFactorK: number; // C_in / C_out
  shrsLimit: number; // Kp * (SHRK - C_bg)
}

/**
 * Computes industrial dust collector cascade formulas from Lecture 9 (p. 34 & 37):
 * PK_total = 1 - prod(1 - PK_i)
 * C_out = C_in * (1 - PK_total)
 * K = C_in / C_out
 * SHRS = Kp * (SHRK - C_bg)
 */
export function computeDustCascade(
  inletConcentration: number,
  stageEfficiencies: readonly number[],
  kp = 12,
  shrk = 0.5,
  cBackground = 0.1
): DustCascadeResult {
  const residualFraction = stageEfficiencies.reduce(
    (acc, eff) => acc * (1 - Math.max(0, Math.min(0.9999, eff))),
    1
  );
  const combinedEfficiency = Number((1 - residualFraction).toFixed(4));
  const outletConcentration = Number((inletConcentration * residualFraction).toFixed(2));
  const penetrationFactorK =
    outletConcentration <= 0 ? 9999 : Number((inletConcentration / outletConcentration).toFixed(1));
  const shrsLimit = Number((kp * Math.max(0, shrk - cBackground)).toFixed(2));

  return {
    combinedEfficiency,
    outletConcentration,
    penetrationFactorK,
    shrsLimit,
  };
}
