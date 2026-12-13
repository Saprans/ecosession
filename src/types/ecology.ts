export type StudyLang = 'ru' | 'kz';

export type AppSection = 'lectures' | 'simulations' | 'logic' | 'quiz';

export type SimulationId =
  | 'tolerance'
  | 'population'
  | 'pyramid'
  | 'biosphere'
  | 'scrubber';

export interface BilingualText {
  ru: string;
  kz: string;
}

export interface TermPair {
  termRu: string;
  termKz: string;
  meaningRu: string;
  meaningKz: string;
}

export type HistoricalEraId = 'antiquity' | 'foundations' | 'classical' | 'modern';

export interface DeepTerm {
  id: string;
  termKz: string;
  termRu: string;
  tagKz: string;
  tagRu: string;
  originSortYear: number;
  originYearKz: string;
  originYearRu: string;
  originWhoKz: string;
  originWhoRu: string;
  scientistId?: string;
  officialKz: string;
  officialRu: string;
  simpleKz: string;
  simpleRu: string;
  exampleKz: string;
  exampleRu: string;
  examCueKz: string;
  examCueRu: string;
}

export interface ScientistProfile {
  id: string;
  nameKz: string;
  nameRu: string;
  lifespan: string;
  countryRoleKz: string;
  countryRoleRu: string;
  portraitSrc: string;
  chronologyYear: number;
  eraId: HistoricalEraId;
  keyYear: string;
  keyBadgeKz: string;
  keyBadgeRu: string;
  lectureIds: number[];
  bioKz: string;
  bioRu: string;
  contributionKz: string;
  contributionRu: string;
  exampleKz: string;
  exampleRu: string;
  rememberKz: string;
  rememberRu: string;
}

export interface LectureStoryBlock {
  badgeKz: string;
  badgeRu: string;
  titleKz: string;
  titleRu: string;
  bodyKz: string;
  bodyRu: string;
  exampleKz?: string;
  exampleRu?: string;
}

export interface LectureRichStory {
  introTitleKz: string;
  introTitleRu: string;
  contextKz: string;
  contextRu: string;
  scientistIds: string[];
  storyBlocks: LectureStoryBlock[];
}

export interface FactChip {
  labelRu: string;
  labelKz: string;
  value: string;
  valueKz?: string;
}

export interface LectureSummary {
  id: number;
  weekLabelRu: string;
  weekLabelKz: string;
  titleRu: string;
  titleKz: string;
  pdfPages: string;
  coreIdeaRu: string;
  coreIdeaKz: string;
  bulletPointsRu: string[];
  bulletPointsKz: string[];
  keyTerms: TermPair[];
  examFacts: FactChip[];
  exampleRu: string;
  exampleKz: string;
  logicRuleRu: string;
  logicRuleKz: string;
  illustrationSrc: string;
  illustrationCaptionRu: string;
  illustrationCaptionKz: string;
  illustrationCrop?: 'cover' | 'square-center';
  linkedSimulation?: SimulationId;
}

export interface QuizQuestion {
  id: string;
  lectureId: number;
  difficulty: 'base' | 'exam' | 'hard';
  questionRu: string;
  questionKz: string;
  optionsRu: [string, string, string, string];
  optionsKz: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationRu: string;
  explanationKz: string;
  logicTipRu: string;
  logicTipKz: string;
}

export interface RootMorpheme {
  id: string;
  root: string;
  origin: string;
  originKz?: string;
  meaningRu: string;
  meaningKz: string;
  examples: {
    word: string;
    wordKz?: string;
    decodeRu: string;
    decodeKz: string;
  }[];
}

export interface ScientistMilestone {
  year: string;
  name: string;
  nameKz?: string;
  contributionRu: string;
  contributionKz: string;
  mnemonicRu: string;
  mnemonicKz: string;
  lectureId: number;
}

export interface ExamTrapRule {
  id: string;
  titleRu: string;
  titleKz: string;
  trapRu: string;
  trapKz: string;
  truthRu: string;
  truthKz: string;
  lectureId: number;
}

export interface FlashcardItem {
  id: string;
  lectureId: number;
  frontRu: string;
  frontKz: string;
  backRu: string;
  backKz: string;
  hintRu: string;
  hintKz: string;
}

export interface ExamAttemptRecord {
  date: string;
  correct: number;
  total: number;
  percentage: number;
  grade: string;
}

export interface MethodologyStep {
  id: string;
  stepNum: string;
  durationRu: string;
  durationKz: string;
  titleRu: string;
  titleKz: string;
  summaryRu: string;
  summaryKz: string;
  actionLabelRu: string;
  actionLabelKz: string;
  targetSection: AppSection;
  targetSim?: SimulationId;
}

export interface FormulaCheatItem {
  id: string;
  lectureId: number;
  formula: string;
  titleRu: string;
  titleKz: string;
  meaningRu: string;
  meaningKz: string;
  exampleRu: string;
  exampleKz: string;
  linkedSim?: SimulationId;
}

export interface EliminationRule {
  id: string;
  badgeRu: string;
  badgeKz: string;
  patternRu: string;
  patternKz: string;
  answerCueRu: string;
  answerCueKz: string;
  lectureId: number;
}

export interface SavedQuizSession {
  mode: 'practice' | 'exam' | 'mistakes';
  examSize: 15 | 30 | 45;
  lectureFilter: number | 'all';
  questionIds: string[];
  answers: Record<string, number>;
  currentIdx: number;
  submitted: boolean;
  secondsLeft: number;
  updatedAt: number;
}

export type StickerStatKey =
  | 'chibiShown'
  | 'speedShown'
  | 'gratitudeShown'
  | 'gratitudeAccepted'
  | 'gratitudeDeclined'
  | 'happyCatShown'
  | 'puddingShown'
  | 'facepalmShown';

export type StickerStats = Partial<Record<StickerStatKey, number>>;

export interface StudyProgress {
  completedLectures: number[];
  answeredCorrectIds: string[];
  mistakeIds: string[];
  masteredCardIds?: string[];
  answeredTotal?: number;
  correctTotal?: number;
  lectureTimeSec?: Record<number, number>;
  lectureViews?: Record<number, number>;
  simulatorsUsed?: string[];
  stickerStats?: StickerStats;
  bestExamScore: number | null;
  examsTaken: number;
  examHistory?: ExamAttemptRecord[];
  activeQuiz?: SavedQuizSession | null;
  lastSection?: AppSection;
  lastLectureId?: number;
  lastSim?: SimulationId;
  updatedAt?: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  createdAt: number;
  progress: StudyProgress;
}

export interface ProfilesStore {
  version: 2;
  activeProfileId: string;
  profiles: StudentProfile[];
}
