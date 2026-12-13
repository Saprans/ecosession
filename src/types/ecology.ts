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

export interface StudyProgress {
  completedLectures: number[];
  answeredCorrectIds: string[];
  mistakeIds: string[];
  bestExamScore: number | null;
  examsTaken: number;
  examHistory?: ExamAttemptRecord[];
}
