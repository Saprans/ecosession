import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  FlaskConical,
  Brain,
  ClipboardCheck,
  RotateCcw,
  Download,
  Upload,
} from 'lucide-react';
import type {
  AppSection,
  ExamAttemptRecord,
  SimulationId,
  StudyLang,
  StudyProgress,
} from './types/ecology';
import { LECTURES } from './data/lectures';
import { QUIZ_QUESTIONS } from './data/questions';
import {
  DEFAULT_PROGRESS,
  loadProgress,
  recordQuestionOutcome,
  sanitizeProgress,
  saveProgress,
  toggleLectureCompleted,
} from './utils/examEngine';
import { LecturesView } from './components/LecturesView';
import { SimulationsHub } from './components/SimulationsHub';
import { LogicVaultView } from './components/LogicVaultView';
import { QuizEngineView, type QuizMode } from './components/QuizEngineView';

type LangPreference = 'dual' | 'kz' | 'ru';

const LANG_STORAGE_KEY = 'ecosessiya_lang_v3';

const NAV_ITEMS: {
  id: AppSection;
  labelRu: string;
  labelKz: string;
  mobileKz: string;
  mobileRu: string;
  icon: typeof BookOpen;
}[] = [
  { id: 'lectures', labelRu: 'Конспекты', labelKz: 'Дәрістер', mobileKz: 'Дәрістер', mobileRu: 'Лекции', icon: BookOpen },
  { id: 'simulations', labelRu: 'Симуляции', labelKz: 'Симуляциялар', mobileKz: 'Модель', mobileRu: 'Модели', icon: FlaskConical },
  { id: 'logic', labelRu: 'Логика теста', labelKz: 'Тест логикасы', mobileKz: 'Логика', mobileRu: 'Логика', icon: Brain },
  { id: 'quiz', labelRu: 'Тренажёр', labelKz: 'Тесттер', mobileKz: 'Тест', mobileRu: 'Тест', icon: ClipboardCheck },
];

function loadSavedLangPref(): LangPreference {
  if (typeof window === 'undefined') return 'dual';
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'kz' || raw === 'ru' || raw === 'dual') return raw;
    return 'dual';
  } catch {
    return 'dual';
  }
}

export default function App() {
  const [section, setSection] = useState<AppSection>('lectures');
  const [langPref, setLangPref] = useState<LangPreference>(() => loadSavedLangPref());
  const [selectedLectureId, setSelectedLectureId] = useState<number>(1);
  const [activeSim, setActiveSim] = useState<SimulationId>('tolerance');
  const [quizInitialMode, setQuizInitialMode] = useState<QuizMode>('practice');
  const [quizInitialFilter, setQuizInitialFilter] = useState<number | 'all'>('all');
  const [quizSessionNonce, setQuizSessionNonce] = useState<number>(0);
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const lang: StudyLang = langPref === 'ru' ? 'ru' : 'kz';
  const showRuHelper = langPref === 'dual';
  const totalLectures = LECTURES.length;
  const totalQuestions = QUIZ_QUESTIONS.length;

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleChangeLangPref = (next: LangPreference) => {
    setLangPref(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleLectureCompleted = (lectureId: number) => {
    setProgress((prev) => toggleLectureCompleted(prev, lectureId));
  };

  const handleRecordAnswer = (questionId: string, isCorrect: boolean) => {
    setProgress((prev) => recordQuestionOutcome(prev, questionId, isCorrect));
  };

  const handleFinishMockExam = (record: ExamAttemptRecord) => {
    setProgress((prev) => ({
      ...prev,
      examsTaken: prev.examsTaken + 1,
      bestExamScore:
        prev.bestExamScore === null
          ? record.percentage
          : Math.max(prev.bestExamScore, record.percentage),
      examHistory: [record, ...(prev.examHistory ?? [])].slice(0, 10),
    }));
  };

  const handleOpenSimulation = (simId: SimulationId) => {
    setActiveSim(simId);
    setSection('simulations');
    scrollToTop();
  };

  const handleOpenLecture = (lectureId: number) => {
    setSelectedLectureId(lectureId);
    setSection('lectures');
    scrollToTop();
  };

  const handleStartLectureQuiz = (lectureId: number) => {
    setQuizInitialMode('practice');
    setQuizInitialFilter(lectureId);
    setQuizSessionNonce((n) => n + 1);
    setSection('quiz');
    scrollToTop();
  };

  const handleStartMockExam = () => {
    setQuizInitialMode('exam');
    setQuizInitialFilter('all');
    setQuizSessionNonce((n) => n + 1);
    setSection('quiz');
    scrollToTop();
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    saveProgress(DEFAULT_PROGRESS);
    setConfirmReset(false);
  };

  const handleExportProgress = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ecosessiya-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportProgress = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = sanitizeProgress(JSON.parse(String(reader.result)));
        if (parsed) {
          setProgress(parsed);
          saveProgress(parsed);
          setImportStatus(lang === 'ru' ? 'Прогресс загружен!' : 'Прогресс жүктелді!');
        } else {
          setImportStatus(lang === 'ru' ? 'Неверный файл' : 'Қате файл');
        }
      } catch {
        setImportStatus(lang === 'ru' ? 'Ошибка чтения файла' : 'Файл оқылмады');
      }
      window.setTimeout(() => setImportStatus(null), 3000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F8] text-[#0F241D]">
      {/* Sticky Single-Row 3-Zone Top Bar (compact h-12 on mobile for <=15% sticky height cap) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#DCE5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 md:h-16 flex items-center justify-between gap-4 sm:gap-8">
          <button
            type="button"
            onClick={() => {
              setSection('lectures');
              scrollToTop();
            }}
            className="text-base sm:text-xl font-extrabold tracking-tight text-[#0F241D] hover:text-[#0B7A53] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            ЭкоСессия
          </button>

          <nav
            aria-label={lang === 'ru' ? 'Основная навигация' : 'Негізгі мәзір'}
            className="hidden md:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSection(item.id);
                    scrollToTop();
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#E6F4EE] text-[#0B7A53] font-semibold'
                      : 'text-[#4A5F57] hover:text-[#0F241D] hover:bg-[#EDF2F0]'
                  }`}
                >
                  {lang === 'ru' ? item.labelRu : item.labelKz}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleStartMockExam}
            className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-[#0B7A53] hover:bg-[#096343] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'ru' ? 'Пробный экзамен' : 'Сынақ емтиханы'}
          </button>
        </div>
      </header>

      {/* Non-sticky Workspace Utility Bar: Progress Summary + ҚАЗ+РУС / ҚАЗ / РУС Language Switcher */}
      <div className="border-b border-[#DCE5E0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          {/* Compact Progress Summary */}
          <div className="flex items-center gap-3 text-xs text-[#4A5F57] tabular-nums">
            <span>
              {lang === 'ru' ? 'Лекции:' : 'Дәріс:'}{' '}
              <strong className="text-[#0F241D] font-semibold">
                {progress.completedLectures.length}/{totalLectures}
              </strong>
            </span>
            <span className="text-[#DCE5E0]">|</span>
            <span>
              {lang === 'ru' ? 'Тест:' : 'Тест:'}{' '}
              <strong className="text-[#0B7A53] font-semibold">
                {progress.answeredCorrectIds.length}/{totalQuestions}
              </strong>
            </span>
            {progress.mistakeIds.length > 0 && (
              <>
                <span className="text-[#DCE5E0] hidden sm:inline">|</span>
                <button
                  type="button"
                  onClick={() => {
                    setQuizInitialMode('mistakes');
                    setQuizInitialFilter('all');
                    setQuizSessionNonce((n) => n + 1);
                    setSection('quiz');
                  }}
                  className="hidden sm:inline text-[#C81E1E] font-medium hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  {lang === 'ru'
                    ? `Ошибки: ${progress.mistakeIds.length}`
                    : `Қателер: ${progress.mistakeIds.length}`}
                </button>
              </>
            )}
          </div>

          {/* 3-Way Language Switcher: ҚАЗ + РУС | ҚАЗ | РУС */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs text-[#4A5F57]">
              {lang === 'ru' ? 'Язык:' : 'Тіл:'}
            </span>
            <div
              role="group"
              aria-label={lang === 'ru' ? 'Выбор языка' : 'Тілді таңдау'}
              className="inline-flex rounded-lg bg-[#EDF2F0] p-0.5 border border-[#DCE5E0]"
            >
              <button
                type="button"
                onClick={() => handleChangeLangPref('dual')}
                aria-pressed={langPref === 'dual'}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  langPref === 'dual'
                    ? 'bg-white text-[#0B7A53] shadow-xs'
                    : 'text-[#4A5F57] hover:text-[#0F241D]'
                }`}
              >
                ҚАЗ + РУС
              </button>
              <button
                type="button"
                onClick={() => handleChangeLangPref('kz')}
                aria-pressed={langPref === 'kz'}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  langPref === 'kz'
                    ? 'bg-white text-[#0F241D] shadow-xs'
                    : 'text-[#4A5F57] hover:text-[#0F241D]'
                }`}
              >
                ҚАЗ
              </button>
              <button
                type="button"
                onClick={() => handleChangeLangPref('ru')}
                aria-pressed={langPref === 'ru'}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  langPref === 'ru'
                    ? 'bg-white text-[#0F241D] shadow-xs'
                    : 'text-[#4A5F57] hover:text-[#0F241D]'
                }`}
              >
                РУС
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Study Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        {section === 'lectures' && (
          <LecturesView
            lang={lang}
            showRuHelper={showRuHelper}
            selectedLectureId={selectedLectureId}
            onSelectLecture={setSelectedLectureId}
            progress={progress}
            onToggleCompleted={handleToggleLectureCompleted}
            onOpenSimulation={handleOpenSimulation}
            onStartLectureQuiz={handleStartLectureQuiz}
            onStartMockExam={handleStartMockExam}
          />
        )}

        {section === 'simulations' && (
          <SimulationsHub
            lang={lang}
            activeSim={activeSim}
            onSelectSim={setActiveSim}
            onStartLectureQuiz={handleStartLectureQuiz}
          />
        )}

        {section === 'logic' && (
          <LogicVaultView lang={lang} onOpenLecture={handleOpenLecture} />
        )}

        {section === 'quiz' && (
          <QuizEngineView
            lang={lang}
            showRuHelper={showRuHelper}
            initialMode={quizInitialMode}
            initialLectureFilter={quizInitialFilter}
            sessionNonce={quizSessionNonce}
            progress={progress}
            onRecordAnswer={handleRecordAnswer}
            onFinishMockExam={handleFinishMockExam}
            onOpenLecture={handleOpenLecture}
          />
        )}
      </main>

      {/* Footer with Author Credit (Tursyn Zhantas) + Local Progress Backup/Restore for GitHub Pages */}
      <footer className="border-t border-[#DCE5E0] bg-white mt-10 pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-[#4A5F57]">
          <div className="space-y-1">
            <p className="font-semibold text-[#0F241D]">
              {lang === 'ru'
                ? 'Сделал: Tursyn Zhantas · Экология және тұрақты даму'
                : 'Жасаған: Tursyn Zhantas · Экология және тұрақты даму'}
            </p>
            <p className="text-[#4A5F57]">
              {lang === 'ru'
                ? `${totalLectures} лекций · ${totalQuestions} экзаменационных вопросов · Прогресс каждого студента автоматически сохраняется в браузере`
                : `${totalLectures} дәріс · ${totalQuestions} емтихан сұрағы · Әр қолданушының прогресі өз браузерінде автоматты сақталады`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleExportProgress}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE5E0] bg-[#F7F9F8] px-2.5 py-1.5 text-xs font-medium text-[#0F241D] hover:bg-[#EDF2F0] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-[#0B7A53]" aria-hidden="true" />
              {lang === 'ru' ? 'Скачать прогресс' : 'Прогресті сақтау'}
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE5E0] bg-[#F7F9F8] px-2.5 py-1.5 text-xs font-medium text-[#0F241D] hover:bg-[#EDF2F0] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Upload className="w-3.5 h-3.5 text-[#0369A1]" aria-hidden="true" />
              {lang === 'ru' ? 'Загрузить' : 'Жүктеу'}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportProgress}
              className="hidden"
              aria-label={lang === 'ru' ? 'Загрузить файл прогресса' : 'Прогресс файлын жүктеу'}
            />

            {importStatus && (
              <span className="font-semibold text-[#0B7A53]">{importStatus}</span>
            )}

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-[#4A5F57] hover:text-[#C81E1E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                {lang === 'ru' ? 'Сбросить' : 'Тазалау'}
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-[#C81E1E] font-medium">
                  {lang === 'ru' ? 'Очистить?' : 'Өшіру керек пе?'}
                </span>
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="px-2.5 py-1 rounded bg-[#C81E1E] text-white font-semibold hover:bg-[#9B1C1C] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {lang === 'ru' ? 'Да' : 'Иә'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded border border-[#DCE5E0] text-[#0F241D] hover:bg-[#EDF2F0] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {lang === 'ru' ? 'Отмена' : 'Жоқ'}
                </button>
              </div>
            )}
          </div>
        </div>
      </footer>

      {/* Fixed Bottom Mobile Tab Bar (md:hidden, h-14 = 56px; total sticky 48+56 = 104px < 15% of 844px) */}
      <nav
        aria-label={lang === 'ru' ? 'Мобильная навигация' : 'Мобильді төменгі мәзір'}
        className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-white/95 backdrop-blur-sm border-t border-[#DCE5E0] h-14 px-2 grid grid-cols-4 items-center"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSection(item.id);
                scrollToTop();
              }}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 h-12 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                active ? 'text-[#0B7A53] bg-[#E6F4EE]/70' : 'text-[#4A5F57]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-full">
                {lang === 'ru' ? item.mobileRu : item.mobileKz}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
