import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  XCircle,
  Lightbulb,
  Clock,
  RotateCcw,
  ArrowRight,
  BookOpen,
  Languages,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { LECTURES } from '../data/lectures';
import { QUIZ_QUESTIONS } from '../data/questions';
import type {
  ExamAttemptRecord,
  QuizQuestion,
  SavedQuizSession,
  StickerStatKey,
  StudyLang,
  StudyProgress,
} from '../types/ecology';
import { buildExamQuestions, calculateExamSummary } from '../utils/examEngine';
import { StickerVideo } from './ui/StickerVideo';

export type QuizMode = 'practice' | 'exam' | 'mistakes';
type ExamSize = 15 | 30 | 45;

interface QuizEngineViewProps {
  lang: StudyLang;
  showRuHelper: boolean;
  initialMode: QuizMode;
  initialLectureFilter: number | 'all';
  currentLectureId: number;
  sessionNonce: number;
  progress: StudyProgress;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onFinishMockExam: (record: ExamAttemptRecord) => void;
  onUpdateActiveQuiz: (session: SavedQuizSession | null, syncToCloud?: boolean) => void;
  onOpenLecture: (lectureId: number) => void;
  onToggleLectureCompleted?: (lectureId: number) => void;
  onNextAction?: () => void;
  onStickerEvent?: (key: StickerStatKey, summary: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const QUESTION_MAP = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));

export function QuizEngineView({
  lang,
  showRuHelper,
  initialMode,
  initialLectureFilter,
  currentLectureId,
  sessionNonce,
  progress,
  onRecordAnswer,
  onFinishMockExam,
  onUpdateActiveQuiz,
  onOpenLecture,
  onToggleLectureCompleted,
  onNextAction,
  onStickerEvent,
}: QuizEngineViewProps) {
  const safeInitialFilter: number | 'all' =
    initialMode === 'practice' && initialLectureFilter === 'all'
      ? currentLectureId
      : initialLectureFilter;

  const [mode, setMode] = useState<QuizMode>(initialMode);
  const [examSize, setExamSize] = useState<ExamSize>(30);
  const [lectureFilter, setLectureFilter] = useState<number | 'all'>(safeInitialFilter);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(30 * 60);
  const [ruPeekOpen, setRuPeekOpen] = useState<boolean>(false);
  const [mobileMapOpen, setMobileMapOpen] = useState<boolean>(false);
  const [autoSubmittedByTimer, setAutoSubmittedByTimer] = useState<boolean>(false);
  const [questionStareSec, setQuestionStareSec] = useState<number>(0);

  const hydratedRef = useRef<boolean>(false);
  const lastNonceRef = useRef<number>(0);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const totalLectures = LECTURES.length;
  const dualHelper = lang === 'kz' && showRuHelper;

  const buildSessionSnapshot = (
    nextMode: QuizMode,
    nextFilter: number | 'all',
    nextExamSize: ExamSize,
    nextQuestions: QuizQuestion[],
    nextAnswers: Record<string, number>,
    nextIdx: number,
    nextSubmitted: boolean,
    nextSeconds: number
  ): SavedQuizSession | null => {
    if (nextQuestions.length === 0) return null;
    return {
      mode: nextMode,
      examSize: nextExamSize,
      lectureFilter: nextFilter,
      questionIds: nextQuestions.map((q) => q.id),
      answers: nextAnswers,
      currentIdx: nextIdx,
      submitted: nextSubmitted,
      secondsLeft: nextSeconds,
      updatedAt: Date.now(),
    };
  };

  const startSession = (
    nextMode: QuizMode,
    nextFilter: number | 'all',
    nextExamSize: ExamSize = examSize
  ) => {
    const nextSeconds = nextExamSize * 60;
    let built: QuizQuestion[] = [];
    if (nextMode === 'mistakes') {
      built = buildExamQuestions(QUIZ_QUESTIONS, {
        onlyMistakeIds: progress.mistakeIds,
        seed: Date.now(),
      });
    } else if (nextMode === 'exam') {
      built = buildExamQuestions(QUIZ_QUESTIONS, {
        lectureId: 'all',
        count: nextExamSize,
        balanced: true,
        seed: Date.now(),
      });
    } else {
      built = buildExamQuestions(QUIZ_QUESTIONS, {
        lectureId: nextFilter,
        count: nextFilter === 'all' ? totalQuestions : 7,
        balanced: false,
        seed: Date.now(),
      });
    }

    setMode(nextMode);
    setLectureFilter(nextFilter);
    setExamSize(nextExamSize);
    setQuestions(built);
    setAnswers({});
    setCurrentIdx(0);
    setSubmitted(false);
    setRuPeekOpen(false);
    setMobileMapOpen(false);
    setAutoSubmittedByTimer(false);
    setSecondsLeft(nextSeconds);

    onUpdateActiveQuiz(
      buildSessionSnapshot(nextMode, nextFilter, nextExamSize, built, {}, 0, false, nextSeconds)
    );
  };

  useEffect(() => {
    // Explicit launch from Hero / Lecture / Header / Mistakes button
    if (sessionNonce > 0 && sessionNonce !== lastNonceRef.current) {
      lastNonceRef.current = sessionNonce;
      hydratedRef.current = true;
      startSession(initialMode, initialLectureFilter, examSize);
      return;
    }

    if (hydratedRef.current) return;
    hydratedRef.current = true;

    const saved = progress.activeQuiz;
    const isEmptyStaleMarathon =
      saved &&
      saved.mode === 'practice' &&
      saved.lectureFilter === 'all' &&
      Object.keys(saved.answers ?? {}).length === 0;

    if (saved && saved.questionIds.length > 0 && !isEmptyStaleMarathon) {
      const restored = saved.questionIds
        .map((id) => QUESTION_MAP.get(id))
        .filter((q): q is QuizQuestion => Boolean(q));
      if (restored.length > 0) {
        setMode(saved.mode);
        setExamSize(saved.examSize);
        setLectureFilter(saved.lectureFilter);
        setQuestions(restored);
        setAnswers(saved.answers);
        setCurrentIdx(Math.min(saved.currentIdx, restored.length - 1));
        setSubmitted(saved.submitted);
        setSecondsLeft(saved.secondsLeft);
        setAutoSubmittedByTimer(false);
        return;
      }
    }

    startSession(initialMode, safeInitialFilter, examSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode, initialLectureFilter, sessionNonce]);

  // Reset Russian peek when moving to a new question
  useEffect(() => {
    setRuPeekOpen(false);
  }, [currentIdx]);

  // Keep persisted quiz state synced to cloud ONLY when meaningful progress changes (answers/mode/submit)
  useEffect(() => {
    if (!hydratedRef.current || questions.length === 0) return;
    onUpdateActiveQuiz(
      buildSessionSnapshot(
        mode,
        lectureFilter,
        examSize,
        questions,
        answers,
        currentIdx,
        submitted,
        secondsLeft
      ),
      true
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, lectureFilter, examSize, questions, answers, submitted]);

  // Save currentIdx locally only (no serverless invocation on simple Next/Prev clicks)
  useEffect(() => {
    if (!hydratedRef.current || questions.length === 0) return;
    onUpdateActiveQuiz(
      buildSessionSnapshot(
        mode,
        lectureFilter,
        examSize,
        questions,
        answers,
        currentIdx,
        submitted,
        secondsLeft
      ),
      false
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIdx]);

  // Countdown timer strictly for timed mock exam
  useEffect(() => {
    if (mode !== 'exam' || submitted || questions.length === 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, submitted, questions.length]);

  // Periodically cache timer state LOCALLY ONLY (syncToCloud = false -> saves ~95% Vercel calls during exam!)
  useEffect(() => {
    if (!hydratedRef.current || mode !== 'exam' || submitted || questions.length === 0) return;
    if (secondsLeft % 5 === 0 || secondsLeft === 0) {
      onUpdateActiveQuiz(
        buildSessionSnapshot(
          mode,
          lectureFilter,
          examSize,
          questions,
          answers,
          currentIdx,
          submitted,
          secondsLeft
        ),
        false
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  // Auto-submit mock exam if timer reaches 00:00
  useEffect(() => {
    if (mode === 'exam' && !submitted && questions.length > 0 && secondsLeft === 0) {
      setAutoSubmittedByTimer(true);
      handleFinishSession();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, mode, submitted, questions.length]);

  const currentQuestion = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const isCurrentAnswered = currentQuestion ? answers[currentQuestion.id] !== undefined : false;

  // Per-question hesitation counter: triggers IShowSpeed "*watches*" above question after 1 minute (60s)
  useEffect(() => {
    setQuestionStareSec(0);
    if (submitted || !currentQuestion || isCurrentAnswered) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setQuestionStareSec((s) => s + 1);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [currentQuestion?.id, submitted, isCurrentAnswered]);

  const showSpeedStare = !submitted && Boolean(currentQuestion) && !isCurrentAnswered && questionStareSec >= 60;

  // Report Speed hesitation trigger once per question
  const lastSpeedReportedQRef = useRef<string | null>(null);
  useEffect(() => {
    if (showSpeedStare && currentQuestion && lastSpeedReportedQRef.current !== currentQuestion.id) {
      lastSpeedReportedQRef.current = currentQuestion.id;
      onStickerEvent?.(
        'speedShown',
        `Словил(а) смотрящего Спида (>1 мин) на вопросе ${currentQuestion.id} (Дәріс #${currentQuestion.lectureId})`,
      );
    }
  }, [showSpeedStare, currentQuestion, onStickerEvent]);

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || submitted) return;
    if (mode !== 'exam' && answers[currentQuestion.id] !== undefined) return;

    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
    if (mode !== 'exam') {
      onRecordAnswer(currentQuestion.id, optionIndex === currentQuestion.correctIndex);
    }
  };

  const handleFinishSession = () => {
    const finishSummary = calculateExamSummary(questions, answers);
    if (mode === 'exam') {
      for (const q of questions) {
        if (answers[q.id] !== undefined) {
          onRecordAnswer(q.id, answers[q.id] === q.correctIndex);
        }
      }
      const today = new Date().toLocaleDateString('kk-KZ', {
        day: '2-digit',
        month: '2-digit',
      });
      onFinishMockExam({
        date: today,
        correct: finishSummary.correctCount,
        total: finishSummary.totalCount,
        percentage: finishSummary.percentage,
        grade: finishSummary.letterGrade,
      });
    }
    if (finishSummary.percentage >= 80) {
      onStickerEvent?.(
        'happyCatShown',
        `Получил(а) довольного кота на итоге теста (${finishSummary.percentage}%)`,
      );
    } else if (finishSummary.percentage >= 60) {
      onStickerEvent?.(
        'puddingShown',
        `Получил(а) трясущийся пудинг на итоге теста (${finishSummary.percentage}%)`,
      );
    } else {
      onStickerEvent?.(
        'facepalmShown',
        `Получил(а) фейспалм Джона Хилла на итоге теста (${finishSummary.percentage}%)`,
      );
    }
    setSubmitted(true);
  };

  const formatClock = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const summary = submitted ? calculateExamSummary(questions, answers) : null;

  return (
    <section className="space-y-5 sm:space-y-6">
      {/* Header + Mode Switcher */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#4A5F57]">
            {lang === 'ru'
              ? `Банк из ${totalQuestions} реальных вопросов · по 7 на каждую из ${totalLectures} лекций`
              : `${totalQuestions} нағыз емтихан сұрағы · барлық ${totalLectures} дәрістен 7 сұрақтан`}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F241D]">
            {lang === 'ru' ? 'Тестовый тренажёр и экзамен' : 'Тест тренажёрі және нағыз сынақ'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EDF2F0] p-1.5 border border-[#DCE5E0]">
          <button
            type="button"
            onClick={() =>
              startSession(
                'practice',
                typeof lectureFilter === 'number' ? lectureFilter : currentLectureId,
              )
            }
            className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'practice' && lectureFilter !== 'all'
                ? 'bg-white text-[#0B7A53] shadow-xs'
                : 'text-[#4A5F57] hover:text-[#0F241D]'
            }`}
          >
            {lang === 'ru'
              ? `По лекции (7 вопр.)`
              : `Дәріс тесті (7 сұрақ)`}
          </button>
          <button
            type="button"
            onClick={() => startSession('exam', 'all', examSize)}
            className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'exam'
                ? 'bg-white text-[#0B7A53] shadow-xs'
                : 'text-[#4A5F57] hover:text-[#0F241D]'
            }`}
          >
            {lang === 'ru' ? `Пробный экзамен (${examSize})` : `Сынақ емтиханы (${examSize})`}
          </button>
          <button
            type="button"
            onClick={() => startSession('mistakes', 'all')}
            className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'mistakes'
                ? 'bg-white text-[#0B7A53] shadow-xs'
                : 'text-[#4A5F57] hover:text-[#0F241D]'
            }`}
          >
            {lang === 'ru'
              ? `Ошибки (${progress.mistakeIds.length})`
              : `Қателер (${progress.mistakeIds.length})`}
          </button>
          <button
            type="button"
            onClick={() => startSession('practice', 'all')}
            className={`px-3 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'practice' && lectureFilter === 'all'
                ? 'bg-white text-[#0F241D] shadow-xs'
                : 'text-[#64748B] hover:text-[#0F241D]'
            }`}
          >
            {lang === 'ru' ? `Марафон (${totalQuestions})` : `Марафон (${totalQuestions})`}
          </button>
        </div>
      </div>

      {/* Exam Variant Size Picker (Exam mode only) */}
      {mode === 'exam' && !submitted && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE5E0] bg-white p-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#4A5F57]">
              {lang === 'ru' ? 'Формат варианта:' : 'Нұсқа көлемі:'}
            </span>
            {([15, 30, 45] as ExamSize[]).map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => startSession('exam', 'all', size)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  examSize === size
                    ? 'bg-[#0B7A53] text-white'
                    : 'bg-[#F7F9F8] text-[#355246] hover:bg-[#EDF2F0]'
                }`}
              >
                {size === 15
                  ? lang === 'ru'
                    ? 'Блиц · 15'
                    : 'Блиц · 15'
                  : size === 30
                  ? lang === 'ru'
                    ? 'Сессия · 30'
                    : 'Сессия · 30'
                  : lang === 'ru'
                  ? 'Полный · 45'
                  : 'Толық · 45'}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => startSession('exam', 'all', examSize)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE5E0] bg-[#F7F9F8] px-3 py-1.5 text-xs font-semibold text-[#0F241D] hover:bg-[#EDF2F0] cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {lang === 'ru' ? 'Новый случайный вариант' : 'Жаңа кездейсоқ нұсқа'}
          </button>
        </div>
      )}

      {/* Lecture Filter Bar (Practice mode only) — Single Lecture 7-Question Selector First! */}
      {mode === 'practice' && (
        <div className="rounded-xl border border-[#DCE5E0] bg-white p-3.5 space-y-2.5">
          {typeof lectureFilter === 'number' ? (
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EDF2F0]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="rounded-full bg-[#0B7A53] text-white px-2.5 py-0.5 font-mono text-[11px] font-extrabold shrink-0">
                  {lang === 'ru' ? `Лекция ${lectureFilter} · 7 вопр.` : `${lectureFilter}-дәріс · 7 сұрақ`}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0F241D] truncate">
                  {(() => {
                    const lec = LECTURES.find((l) => l.id === lectureFilter);
                    return lec ? (lang === 'ru' ? lec.titleRu : lec.titleKz) : '';
                  })()}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenLecture(lectureFilter)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0369A1] hover:underline shrink-0 cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'ru' ? 'Вернуться к конспекту' : 'Дәріске оралу'}</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EDF2F0]">
              <span className="text-xs font-bold text-[#0F241D]">
                {lang === 'ru'
                  ? `Полный марафон (${totalQuestions} вопросов). Хочешь короткий тест на 7 вопросов? Выбери лекцию ниже:`
                  : `Толық марафон (${totalQuestions} сұрақ). Тек 7 сұрақтық шағын тест керек пе? Төменнен дәрісті таңда:`}
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            {LECTURES.map((lec) => {
              const solvedInLec = QUIZ_QUESTIONS.filter(
                (q) => q.lectureId === lec.id && progress.answeredCorrectIds.includes(q.id),
              ).length;
              const isAllSolved = solvedInLec === 7;
              const isSelected = lectureFilter === lec.id;
              return (
                <button
                  key={lec.id}
                  type="button"
                  onClick={() => startSession('practice', lec.id)}
                  className={`rounded-lg px-2.5 py-1.5 min-h-[34px] text-xs font-mono font-bold transition-colors cursor-pointer inline-flex items-center gap-1 ${
                    isSelected
                      ? 'bg-[#0B7A53] text-white shadow-2xs'
                      : isAllSolved
                        ? 'bg-[#ECFDF5] text-[#065F46] border border-[#0B7A53]/25 hover:bg-[#D1FAE5]'
                        : 'bg-[#F7F9F8] text-[#355246] border border-[#DCE5E0]/70 hover:bg-[#EDF2F0]'
                  }`}
                  title={lang === 'ru' ? lec.titleRu : lec.titleKz}
                >
                  <span>{lang === 'ru' ? `Л${lec.id}` : `Д${lec.id}`}</span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      isSelected ? 'text-emerald-100' : 'opacity-75'
                    }`}
                  >
                    {isAllSolved ? '✓' : `${solvedInLec}/7`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty state for mistakes mode */}
      {questions.length === 0 ? (
        <div className="rounded-2xl border border-[#DCE5E0] bg-white p-8 sm:p-10 text-center space-y-4">
          <div className="flex justify-center">
            <StickerVideo
              id="happy-cat"
              alt="Ошибок нет"
              className="w-24 h-24 border-2 border-[#0B7A53]/30 shadow-sm"
              rounded="rounded-2xl"
            />
          </div>
          <h2 className="text-xl font-bold text-[#0F241D]">
            {lang === 'ru'
              ? 'Список ошибок пуст — отличная работа!'
              : 'Қателер тізімі бос — тамаша нәтиже!'}
          </h2>
          <p className="text-sm text-[#4A5F57] max-w-md mx-auto">
            {lang === 'ru'
              ? `Все вопросы, в которых раньше были ошибки, уже закрыты. Запусти пробный экзамен из 30 случайных вопросов по всем ${totalLectures} лекциям.`
              : `Барлық қате сұрақтар дұрыс шешілді. Барлық ${totalLectures} дәріс бойынша 30 сұрақтық сынақ емтиханын баста.`}
          </p>
          <button
            type="button"
            onClick={() => startSession('exam', 'all', 30)}
            className="rounded-lg bg-[#0B7A53] px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#096444] cursor-pointer"
          >
            {lang === 'ru' ? 'Запустить пробный экзамен' : 'Сынақ емтиханын бастау'}
          </button>
        </div>
      ) : submitted && summary ? (
        /* ================= RESULTS DASHBOARD ================= */
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 space-y-2">
              <div className="text-xs font-semibold text-[#4A5F57]">
                {mode === 'exam'
                  ? lang === 'ru'
                    ? 'Итог пробного экзамена'
                    : 'Сынақ емтиханының қорытындысы'
                  : lang === 'ru'
                  ? 'Итог тренировки'
                  : 'Жаттығу қорытындысы'}
              </div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-mono text-4xl sm:text-5xl font-bold text-[#0F241D] tabular-nums">
                  {summary.percentage}%
                </span>
                <span
                  className={`font-mono text-xl sm:text-2xl font-bold ${
                    summary.passed ? 'text-[#0B7A53]' : 'text-[#C81E1E]'
                  }`}
                >
                  {summary.letterGrade} · GPA {summary.gpa.toFixed(2)}
                </span>
              </div>
              {autoSubmittedByTimer && (
                <p className="text-xs font-semibold text-[#B45309]">
                  {lang === 'ru'
                    ? 'Время вышло — экзамен завершён автоматически.'
                    : 'Уақыт аяқталды — емтихан автоматты түрде аяқталды.'}
                </p>
              )}
              <div className="flex items-center gap-3.5 pt-1">
                <StickerVideo
                  id={
                    summary.percentage >= 80
                      ? 'happy-cat'
                      : summary.percentage >= 60
                        ? 'pudding-shake'
                        : 'facepalm'
                  }
                  alt="Реакция на результат"
                  className="w-20 h-20 shrink-0 border border-[#DCE5E0] shadow-xs"
                  rounded="rounded-2xl"
                />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#0F241D]">
                    {summary.percentage >= 80
                      ? lang === 'ru'
                        ? 'Хороший результат. Тему реально понял.'
                        : 'Жақсы нәтиже. Тақырыпты дұрыс түсінгенсің.'
                      : summary.percentage >= 60
                        ? lang === 'ru'
                          ? 'Нормально, но пару моментов лучше повторить.'
                          : 'Жаман емес, бірақ бір-екі тұсын қайталап ал.'
                        : lang === 'ru'
                          ? 'Пока слабо. Лучше вернуться к конспекту.'
                          : 'Әзірге аз. Конспектіні тағы бір қарап шық.'}
                  </p>
                  <p className="text-xs text-[#355246]">
                    {lang === 'ru'
                      ? `Верных ответов: ${summary.correctCount} из ${summary.totalCount}.`
                      : `Дұрыс жауаптар: ${summary.correctCount} / ${summary.totalCount}.`}
                  </p>
                </div>
              </div>
              <p className="text-[11px] font-medium text-[#64748B]">
                ЭкоСессия · made by Tursyn Zhantas
              </p>

              <div className="pt-3 flex flex-wrap gap-2.5">
                {mode === 'practice' && typeof lectureFilter === 'number' && lectureFilter < totalLectures && (
                  <button
                    type="button"
                    onClick={() => {
                      if (!progress.completedLectures.includes(lectureFilter)) {
                        onToggleLectureCompleted?.(lectureFilter);
                      }
                      onOpenLecture(lectureFilter + 1);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B7A53] px-4 py-2.5 min-h-[42px] text-xs font-extrabold text-white hover:bg-[#096444] cursor-pointer"
                  >
                    <span>
                      {lang === 'ru'
                        ? `Завершить лекцию #${lectureFilter} → к лекции #${lectureFilter + 1}`
                        : `${lectureFilter}-дәрісті аяқтап, ${lectureFilter + 1}-дәріске өту`}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startSession(mode, lectureFilter, examSize)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 min-h-[42px] text-xs font-semibold cursor-pointer ${
                    mode === 'practice' && typeof lectureFilter === 'number' && lectureFilter < totalLectures
                      ? 'border border-[#DCE5E0] bg-white text-[#0F241D] hover:bg-[#F7F9F8]'
                      : 'bg-[#0B7A53] text-white hover:bg-[#096444]'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  {lang === 'ru' ? 'Пройти ещё раз' : 'Қайта тапсыру'}
                </button>
                {progress.mistakeIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startSession('mistakes', 'all')}
                    className="rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] px-4 py-2.5 min-h-[42px] text-xs font-semibold text-[#0F241D] hover:bg-[#EDF2F0] cursor-pointer"
                  >
                    {lang === 'ru'
                      ? `Разобрать ошибки (${progress.mistakeIds.length})`
                      : `Қателермен жұмыс (${progress.mistakeIds.length})`}
                  </button>
                )}
              </div>
            </div>

            <div className="md:col-span-7 space-y-3 border-t md:border-t-0 md:border-l border-[#DCE5E0] pt-5 md:pt-0 md:pl-6">
              <h3 className="text-sm font-bold text-[#0F241D]">
                {summary.weakestLectures.length > 0
                  ? lang === 'ru'
                    ? 'Какие лекции повторить в первую очередь:'
                    : 'Алдымен қай дәрістерді қайталау керек:'
                  : lang === 'ru'
                  ? 'Безупречно по всем лекциям!'
                  : 'Барлық дәрістерден 100% нәтиже!'}
              </h3>
              <div className="space-y-2">
                {(summary.weakestLectures.length > 0
                  ? summary.weakestLectures
                  : summary.byLecture.slice(0, 3)
                ).map((stat) => {
                  const lec = LECTURES.find((l) => l.id === stat.lectureId);
                  return (
                    <div
                      key={stat.lectureId}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#0F241D] truncate">
                          {stat.lectureId}. {lec ? (lang === 'ru' ? lec.titleRu : lec.titleKz) : ''}
                        </div>
                        <div className="text-[11px] font-mono text-[#64748B] tabular-nums">
                          {stat.correct}/{stat.total} ({stat.percent}%)
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenLecture(stat.lectureId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B7A53] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        {lang === 'ru' ? 'Повторить' : 'Қайталау'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Full Question-by-Question Review */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#0F241D]">
              {lang === 'ru' ? 'Подробный разбор всех ответов' : 'Барлық жауаптардың толық талдауы'}
            </h3>
            {questions.map((q, idx) => {
              const userChoice = answers[q.id];
              const isRight = userChoice === q.correctIndex;
              const opts = lang === 'ru' ? q.optionsRu : q.optionsKz;
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 sm:p-5 bg-white ${
                    isRight ? 'border-[#0B7A53]/30' : 'border-[#EF4444]/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-[#0F241D]">
                        {idx + 1}. {lang === 'ru' ? q.questionRu : q.questionKz}
                      </p>
                      {dualHelper && (
                        <p className="text-xs text-[#64748B]">{q.questionRu}</p>
                      )}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0 ${
                        isRight ? 'text-[#0B7A53]' : 'text-[#C81E1E]'
                      }`}
                    >
                      {isRight ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )}
                      {isRight
                        ? lang === 'ru'
                          ? 'Верно'
                          : 'Дұрыс'
                        : lang === 'ru'
                        ? 'Ошибка'
                        : 'Қате'}
                    </span>
                  </div>
                  <div className="mt-2.5 text-xs space-y-1">
                    {!isRight && (
                      <p className="text-[#B91C1C]">
                        <strong>{lang === 'ru' ? 'Ваш ответ:' : 'Сіздің жауабыңыз:'}</strong>{' '}
                        {userChoice !== undefined
                          ? opts[userChoice]
                          : lang === 'ru'
                          ? 'Без ответа'
                          : 'Жауап берілмеді'}
                      </p>
                    )}
                    <p className="text-[#065F46]">
                      <strong>{lang === 'ru' ? 'Правильный ответ:' : 'Дұрыс жауап:'}</strong>{' '}
                      {opts[q.correctIndex]}
                    </p>
                    <p className="text-[#355246] pt-1">
                      {lang === 'ru' ? q.explanationRu : q.explanationKz}
                    </p>
                    {dualHelper && (
                      <p className="text-[#64748B]">{q.explanationRu}</p>
                    )}
                    <p className="text-[#B45309] font-medium">
                      {lang === 'ru' ? 'Логика:' : 'Логика:'}{' '}
                      {lang === 'ru' ? q.logicTipRu : q.logicTipKz}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      ) : (
        /* ================= ACTIVE QUESTION CARD ================= */
        currentQuestion && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8 rounded-2xl border border-[#DCE5E0] bg-white p-5 sm:p-8 space-y-5 sm:space-y-6">
              {/* Top Meta Line + Russian Peek Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5F57] border-b border-[#DCE5E0] pb-4">
                <div className="flex items-center gap-2 font-medium">
                  <span className="font-mono font-bold text-[#0F241D] tabular-nums">
                    {lang === 'ru' ? 'Вопрос' : 'Сұрақ'} {currentIdx + 1} / {questions.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {lang === 'ru'
                      ? `Лекция ${currentQuestion.lectureId}`
                      : `${currentQuestion.lectureId}-дәріс`}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {lang === 'kz' && (
                    <button
                      type="button"
                      onClick={() => setRuPeekOpen((v) => !v)}
                      aria-expanded={ruPeekOpen}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        ruPeekOpen
                          ? 'border-[#0369A1] bg-[#E0F2FE] text-[#075985]'
                          : 'border-[#DCE5E0] bg-[#F7F9F8] text-[#4A5F57] hover:text-[#0F241D]'
                      }`}
                    >
                      <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                      {ruPeekOpen ? 'Орысшасын жасыру' : 'Орысша аударма'}
                    </button>
                  )}

                  {mode === 'exam' && (
                    <div
                      className={`inline-flex items-center gap-1.5 font-mono font-bold tabular-nums ${
                        secondsLeft < 180 ? 'text-[#C81E1E]' : 'text-[#0F241D]'
                      }`}
                    >
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      {formatClock(secondsLeft)}
                    </div>
                  )}
                </div>
              </div>

              {/* Mobile Quick Question Map Bar (< lg) */}
              <div className="lg:hidden rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] p-2.5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#355246]">
                  <span className="tabular-nums">
                    {lang === 'ru'
                      ? `Отвечено: ${answeredCount} из ${questions.length}`
                      : `Жауап берілді: ${answeredCount} / ${questions.length}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMapOpen((v) => !v)}
                    aria-expanded={mobileMapOpen}
                    className="inline-flex items-center gap-1 text-[#0B7A53] font-bold cursor-pointer"
                  >
                    {lang === 'ru' ? 'Карта вопросов' : 'Сұрақ картасы'}
                    {mobileMapOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {mobileMapOpen && (
                  <div className="grid grid-cols-6 gap-1.5 max-h-40 overflow-y-auto pt-1">
                    {questions.map((q, idx) => {
                      const ans = answers[q.id];
                      const isCurrent = idx === currentIdx;
                      let cellClass = 'border-[#DCE5E0] bg-white text-[#4A5F57]';
                      if (ans !== undefined) {
                        if (mode === 'exam') {
                          cellClass = 'border-[#0369A1]/40 bg-[#E0F2FE] text-[#075985]';
                        } else if (ans === q.correctIndex) {
                          cellClass = 'border-[#0B7A53]/40 bg-[#ECFDF5] text-[#065F46]';
                        } else {
                          cellClass = 'border-[#DC2626]/40 bg-[#FEF2F2] text-[#991B1B]';
                        }
                      }
                      if (isCurrent) {
                        cellClass += ' ring-2 ring-[#0F241D]';
                      }
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => {
                            setCurrentIdx(idx);
                            setMobileMapOpen(false);
                          }}
                          className={`h-8 rounded-md border font-mono text-xs font-bold tabular-nums cursor-pointer ${cellClass}`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* IShowSpeed "*watches*" pops in above the question when student hesitates >= 1 minute */}
              <AnimatePresence>
                {showSpeedStare && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    className="rounded-xl border border-amber-300/70 bg-gradient-to-r from-[#FFFBEB] via-white to-[#FEF3C7]/60 p-2.5 sm:p-3 flex items-center gap-3 shadow-xs"
                  >
                    <StickerVideo
                      id="speed-watch"
                      alt="Долгое раздумье над вопросом"
                      className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 border border-amber-300/80 shadow-2xs"
                      rounded="rounded-xl"
                    />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center rounded-full bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 font-mono text-[10px] font-extrabold text-amber-900 tabular-nums">
                          {formatClock(questionStareSec)}
                        </span>
                        <span className="text-[10.5px] font-extrabold uppercase tracking-wide text-amber-800">
                          {questionStareSec >= 100
                            ? lang === 'ru'
                              ? 'Всё ещё думаешь'
                              : 'Әлі ойланып отырсың'
                            : lang === 'ru'
                              ? 'Прошла минута'
                              : 'Бір минут өтті'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13px] font-bold text-[#0F241D] leading-snug">
                        {questionStareSec >= 100
                          ? lang === 'ru'
                            ? 'Уже больше полутора минут на одном вопросе. Выбери вариант и иди дальше.'
                            : 'Бір сұрақта тым көп отырып қалдың. Бір нұсқаны таңдап, әрі қарай кет.'
                          : lang === 'ru'
                            ? 'Минута прошла, жми уже какой-нибудь вариант.'
                            : 'Бір минут өтті, бір нұсқаны таңдай салшы енді.'}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Question Prompt */}
              <div className="space-y-1.5">
                <h2 className="text-base sm:text-xl font-bold text-[#0F241D] leading-snug">
                  {lang === 'ru' ? currentQuestion.questionRu : currentQuestion.questionKz}
                </h2>
                {lang === 'kz' && ruPeekOpen && (
                  <p className="rounded-lg bg-[#F0F9FF] border border-[#0369A1]/20 px-3 py-2 text-xs sm:text-sm text-[#075985]">
                    {currentQuestion.questionRu}
                  </p>
                )}
              </div>

              {/* 4 Options */}
              <div className="space-y-2.5">
                {(lang === 'ru'
                  ? currentQuestion.optionsRu
                  : currentQuestion.optionsKz
                ).map((opt, idx) => {
                  const chosen = answers[currentQuestion.id];
                  const isSelected = chosen === idx;
                  const showFeedback = mode !== 'exam' && chosen !== undefined;
                  const isCorrectOpt = idx === currentQuestion.correctIndex;

                  let style =
                    'border-[#DCE5E0] bg-[#F7F9F8] hover:border-[#0B7A53]/60 hover:bg-white text-[#0F241D]';
                  if (showFeedback) {
                    if (isCorrectOpt) {
                      style = 'border-[#0B7A53] bg-[#ECFDF5] text-[#065F46]';
                    } else if (isSelected && !isCorrectOpt) {
                      style = 'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]';
                    } else {
                      style = 'border-[#DCE5E0] bg-white text-[#64748B] opacity-75';
                    }
                  } else if (isSelected) {
                    style = 'border-[#0B7A53] bg-[#0B7A53]/10 text-[#0F241D]';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full rounded-xl border p-3.5 sm:p-4 min-h-[52px] text-left transition-all flex items-start gap-3 cursor-pointer ${style}`}
                    >
                      <span className="font-mono text-xs font-bold mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 bg-white/80">
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="flex-1 text-sm font-medium leading-relaxed">
                        <span className="block">{opt}</span>
                        {lang === 'kz' && ruPeekOpen && (
                          <span className="block text-xs font-normal text-[#0369A1] mt-1">
                            {currentQuestion.optionsRu[idx]}
                          </span>
                        )}
                      </span>
                      {showFeedback && isCorrectOpt && (
                        <CheckCircle2
                          className="h-5 w-5 text-[#0B7A53] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      {showFeedback && isSelected && !isCorrectOpt && (
                        <XCircle
                          className="h-5 w-5 text-[#DC2626] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation + Logic Tip in Practice / Mistakes Mode */}
              {mode !== 'exam' && answers[currentQuestion.id] !== undefined && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3 pt-1"
                >
                  <div className="rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] p-4 text-xs sm:text-sm text-[#1E3A31] leading-relaxed space-y-1.5">
                    <div>
                      <strong className="text-[#0F241D]">
                        {lang === 'ru' ? 'Почему так:' : 'Түсіндірме:'}
                      </strong>{' '}
                      {lang === 'ru'
                        ? currentQuestion.explanationRu
                        : currentQuestion.explanationKz}
                    </div>
                    {dualHelper && (
                      <div className="text-xs text-[#64748B] border-t border-[#DCE5E0] pt-1.5">
                        {currentQuestion.explanationRu}
                      </div>
                    )}
                  </div>
                  <div className="rounded-xl border border-[#F59E0B]/35 bg-[#FFFBEB] p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#78350F] leading-relaxed">
                    <Lightbulb className="h-4 w-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <div>
                        <strong className="text-[#92400E]">
                          {lang === 'ru' ? 'Как догадаться по логике:' : 'Логикалық көмек:'}
                        </strong>{' '}
                        {lang === 'ru' ? currentQuestion.logicTipRu : currentQuestion.logicTipKz}
                      </div>
                      {dualHelper && (
                        <div className="text-xs text-[#92400E]/80">
                          {currentQuestion.logicTipRu}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Bottom Navigation Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE5E0] pt-5">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="rounded-lg border border-[#DCE5E0] px-4 py-2.5 min-h-[42px] text-xs font-semibold text-[#355246] hover:bg-[#F7F9F8] disabled:opacity-40 cursor-pointer"
                >
                  {lang === 'ru' ? '← Назад' : '← Артқа'}
                </button>

                <div className="flex items-center gap-2.5">
                  {currentIdx < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
                        onNextAction?.();
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B7A53] px-5 py-2.5 min-h-[42px] text-xs font-semibold text-white hover:bg-[#096444] cursor-pointer"
                    >
                      {lang === 'ru' ? 'Следующий' : 'Келесі сұрақ'}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={handleFinishSession}
                    className={`rounded-lg px-4 py-2.5 min-h-[42px] text-xs font-semibold transition-colors cursor-pointer ${
                      currentIdx === questions.length - 1
                        ? 'bg-[#0F241D] text-white hover:bg-[#1C3D31]'
                        : 'border border-[#DCE5E0] bg-white text-[#0F241D] hover:bg-[#F7F9F8]'
                    }`}
                  >
                    {lang === 'ru' ? 'Завершить' : 'Аяқтау'}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Sidebar: Question Navigator Grid + Recent Saved History */}
            <aside className="lg:col-span-4 rounded-xl border border-[#DCE5E0] bg-white p-5 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#0F241D]">
                <span>{lang === 'ru' ? 'Карта вопросов' : 'Сұрақтар картасы'}</span>
                <span className="font-mono text-[#4A5F57] tabular-nums">
                  {answeredCount} / {questions.length}
                </span>
              </div>

              <div className="grid grid-cols-6 gap-1.5 max-h-[260px] overflow-y-auto pr-0.5">
                {questions.map((q, idx) => {
                  const ans = answers[q.id];
                  const isCurrent = idx === currentIdx;
                  let cellClass = 'border-[#DCE5E0] bg-[#F7F9F8] text-[#4A5F57]';
                  if (ans !== undefined) {
                    if (mode === 'exam') {
                      cellClass = 'border-[#0369A1]/40 bg-[#E0F2FE] text-[#075985]';
                    } else if (ans === q.correctIndex) {
                      cellClass = 'border-[#0B7A53]/40 bg-[#ECFDF5] text-[#065F46]';
                    } else {
                      cellClass = 'border-[#DC2626]/40 bg-[#FEF2F2] text-[#991B1B]';
                    }
                  }
                  if (isCurrent) {
                    cellClass += ' ring-2 ring-[#0F241D]';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      aria-label={`${lang === 'ru' ? 'Вопрос' : 'Сұрақ'} ${idx + 1}`}
                      className={`h-9 rounded-lg border font-mono text-xs font-bold transition-all cursor-pointer tabular-nums ${cellClass}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-[#DCE5E0] pt-3.5 text-xs text-[#4A5F57] space-y-2">
                <p>
                  {mode === 'exam'
                    ? lang === 'ru'
                      ? 'В экзамене подсказки скрыты до конца — как на настоящей сессии. При желании можно подсмотреть русский перевод.'
                      : 'Емтиханда жауаптар соңында тексеріледі — нағыз сессия сияқты. Қиын сөз кездессе, «Орысша аударма» түймесін бас.'
                    : lang === 'ru'
                    ? 'В режиме обучения сразу после ответа открывается простое объяснение и логика.'
                    : 'Оқу режимінде әр жауаптан кейін бірден қарапайым түсіндірме мен логика ашылады.'}
                </p>

                {progress.examHistory && progress.examHistory.length > 0 && (
                  <div className="pt-2 border-t border-[#DCE5E0] space-y-1.5">
                    <div className="font-semibold text-[#0F241D]">
                      {lang === 'ru' ? 'Ваши последние попытки:' : 'Соңғы сынақ нәтижелеріңіз:'}
                    </div>
                    <div className="space-y-1">
                      {progress.examHistory.slice(0, 4).map((rec, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between text-[11px] font-mono text-[#355246] bg-[#F7F9F8] rounded px-2.5 py-1 tabular-nums"
                        >
                          <span>{rec.date}</span>
                          <span>
                            {rec.correct}/{rec.total} · <strong>{rec.percentage}%</strong> ({rec.grade})
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        )
      )}
    </section>
  );
}
