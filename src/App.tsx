import { useEffect, useState } from 'react';
import {
  BookOpen,
  FlaskConical,
  Brain,
  ClipboardCheck,
  UserCheck,
  ShieldCheck,
} from 'lucide-react';
import type {
  AppSection,
  ExamAttemptRecord,
  ProfilesStore,
  SavedQuizSession,
  SimulationId,
  StudyLang,
  StudyProgress,
} from './types/ecology';
import { LECTURES } from './data/lectures';
import { QUIZ_QUESTIONS } from './data/questions';
import {
  DEFAULT_PROGRESS,
  recordQuestionOutcome,
  toggleCardMastered,
  toggleLectureCompleted,
} from './utils/examEngine';
import {
  applyMergedImport,
  createStudentProfile,
  decodeSyncCodeOrJson,
  deleteStudentProfile,
  getActiveProfile,
  loadProfilesStore,
  recoverStoreIfNewer,
  renameStudentProfile,
  saveProfilesStore,
  updateActiveProfileProgress,
} from './utils/storage';
import { LecturesView } from './components/LecturesView';
import { SimulationsHub } from './components/SimulationsHub';
import { LogicVaultView } from './components/LogicVaultView';
import { QuizEngineView, type QuizMode } from './components/QuizEngineView';
import { ProfileSyncModal } from './components/ProfileSyncModal';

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
  { id: 'logic', labelRu: 'Методология', labelKz: 'Әдістеме', mobileKz: 'Әдістеме', mobileRu: 'Методика', icon: Brain },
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
  const [store, setStore] = useState<ProfilesStore>(() => loadProfilesStore());
  const activeProfile = getActiveProfile(store);
  const progress = activeProfile.progress;

  const [section, setSection] = useState<AppSection>(() => progress.lastSection ?? 'lectures');
  const [langPref, setLangPref] = useState<LangPreference>(() => loadSavedLangPref());
  const [selectedLectureId, setSelectedLectureId] = useState<number>(
    () => progress.lastLectureId ?? 1
  );
  const [activeSim, setActiveSim] = useState<SimulationId>(
    () => progress.lastSim ?? 'tolerance'
  );
  const [quizInitialMode, setQuizInitialMode] = useState<QuizMode>(
    () => progress.activeQuiz?.mode ?? 'practice'
  );
  const [quizInitialFilter, setQuizInitialFilter] = useState<number | 'all'>(
    () => progress.activeQuiz?.lectureFilter ?? 'all'
  );
  const [quizSessionNonce, setQuizSessionNonce] = useState<number>(0);
  const [profileModalOpen, setProfileModalOpen] = useState<boolean>(false);
  const [bannerStatus, setBannerStatus] = useState<string | null>(null);

  const lang: StudyLang = langPref === 'ru' ? 'ru' : 'kz';
  const showRuHelper = langPref === 'dual';
  const totalLectures = LECTURES.length;
  const totalQuestions = QUIZ_QUESTIONS.length;

  // Persist profiles store on any change (LocalStorage + IndexedDB)
  useEffect(() => {
    saveProfilesStore(store);
  }, [store]);

  // Recover from IndexedDB if LocalStorage was wiped & handle #sync= links on load
  useEffect(() => {
    let active = true;

    const hash = window.location.hash;
    if (hash.includes('sync=')) {
      const decoded = decodeSyncCodeOrJson(hash);
      if (decoded) {
        setStore((prev) => {
          if (decoded.store) return decoded.store;
          if (decoded.profile) return applyMergedImport(prev, decoded.profile);
          return prev;
        });
        setBannerStatus(
          lang === 'ru'
            ? 'Прогресс успешно перенесён по ссылке и сохранён!'
            : 'Прогресс сілтеме арқылы сәтті жүктеліп, сақталды!'
        );
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search
        );
        window.setTimeout(() => setBannerStatus(null), 5000);
        return;
      }
    }

    void recoverStoreIfNewer(store).then((recovered) => {
      if (!active || !recovered) return;
      setStore(recovered);
      const prof = getActiveProfile(recovered);
      setSelectedLectureId(prof.progress.lastLectureId ?? 1);
      setActiveSim(prof.progress.lastSim ?? 'tolerance');
      setBannerStatus(
        lang === 'ru'
          ? 'Прогресс автоматически восстановлен из резервного хранилища'
          : 'Прогресс резервтік жадтан автоматты түрде қалпына келтірілді'
      );
      window.setTimeout(() => setBannerStatus(null), 4500);
    });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateProgress = (updater: (prev: StudyProgress) => StudyProgress) => {
    setStore((prev) => updateActiveProfileProgress(prev, updater));
  };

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

  const navigateSection = (nextSection: AppSection, simId?: SimulationId) => {
    if (simId) setActiveSim(simId);
    setSection(nextSection);
    updateProgress((prev) => ({
      ...prev,
      lastSection: nextSection,
      lastSim: simId ?? prev.lastSim,
    }));
    scrollToTop();
  };

  const handleSelectLecture = (lectureId: number) => {
    setSelectedLectureId(lectureId);
    updateProgress((prev) => ({ ...prev, lastLectureId: lectureId }));
  };

  const handleToggleLectureCompleted = (lectureId: number) => {
    updateProgress((prev) => toggleLectureCompleted(prev, lectureId));
  };

  const handleRecordAnswer = (questionId: string, isCorrect: boolean) => {
    updateProgress((prev) => recordQuestionOutcome(prev, questionId, isCorrect));
  };

  const handleToggleCardMastered = (cardId: string, mastered: boolean) => {
    updateProgress((prev) => toggleCardMastered(prev, cardId, mastered));
  };

  const handleUpdateActiveQuiz = (session: SavedQuizSession | null) => {
    updateProgress((prev) => ({ ...prev, activeQuiz: session }));
  };

  const handleFinishMockExam = (record: ExamAttemptRecord) => {
    updateProgress((prev) => ({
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
    updateProgress((prev) => ({ ...prev, lastSection: 'simulations', lastSim: simId }));
    scrollToTop();
  };

  const handleOpenLecture = (lectureId: number) => {
    setSelectedLectureId(lectureId);
    setSection('lectures');
    updateProgress((prev) => ({
      ...prev,
      lastSection: 'lectures',
      lastLectureId: lectureId,
    }));
    scrollToTop();
  };

  const handleStartLectureQuiz = (lectureId: number) => {
    setQuizInitialMode('practice');
    setQuizInitialFilter(lectureId);
    setQuizSessionNonce((n) => n + 1);
    setSection('quiz');
    updateProgress((prev) => ({ ...prev, lastSection: 'quiz' }));
    scrollToTop();
  };

  const handleStartMockExam = () => {
    setQuizInitialMode('exam');
    setQuizInitialFilter('all');
    setQuizSessionNonce((n) => n + 1);
    setSection('quiz');
    updateProgress((prev) => ({ ...prev, lastSection: 'quiz' }));
    scrollToTop();
  };

  const handleSwitchProfile = (profileId: string) => {
    const nextStore = { ...store, activeProfileId: profileId };
    const nextProf = getActiveProfile(nextStore);
    setStore(nextStore);
    setSelectedLectureId(nextProf.progress.lastLectureId ?? 1);
    setActiveSim(nextProf.progress.lastSim ?? 'tolerance');
    setSection(nextProf.progress.lastSection ?? 'lectures');
  };

  const handleImportDecoded = (decoded: NonNullable<ReturnType<typeof decodeSyncCodeOrJson>>) => {
    setStore((prev) => {
      if (decoded.store) return decoded.store;
      if (decoded.profile) return applyMergedImport(prev, decoded.profile);
      return prev;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F8] text-[#0F241D]">
      {/* Sticky Single-Row 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#DCE5E0]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-12 md:h-16 flex items-center justify-between gap-3 sm:gap-6">
          <button
            type="button"
            onClick={() => navigateSection('lectures')}
            className="flex items-baseline gap-2 text-left hover:text-[#0B7A53] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="text-base sm:text-xl font-extrabold tracking-tight text-[#0F241D]">
              ЭкоСессия
            </span>
            <span className="hidden lg:inline text-[11px] font-medium text-[#64748B]">
              made by Tursyn Zhantas
            </span>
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
                  onClick={() => navigateSection(item.id)}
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

      {/* Non-sticky Workspace Utility Bar: Progress + Profile Sync + Language Switcher */}
      <div className="border-b border-[#DCE5E0] bg-white">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          {/* Progress Summary + Mistakes Shortcut (visible on mobile & desktop) */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4A5F57] tabular-nums">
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
                <span className="text-[#DCE5E0]">|</span>
                <button
                  type="button"
                  onClick={() => {
                    setQuizInitialMode('mistakes');
                    setQuizInitialFilter('all');
                    setQuizSessionNonce((n) => n + 1);
                    setSection('quiz');
                    updateProgress((prev) => ({ ...prev, lastSection: 'quiz' }));
                  }}
                  className="text-[#C81E1E] font-semibold hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  {lang === 'ru'
                    ? `Ошибки: ${progress.mistakeIds.length}`
                    : `Қателер: ${progress.mistakeIds.length}`}
                </button>
              </>
            )}
          </div>

          {/* Right side: Profile/Save chip + Language Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setProfileModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] hover:bg-[#EDF2F0] px-2.5 py-1 text-xs font-semibold text-[#0F241D] cursor-pointer whitespace-nowrap shrink-0"
              title={lang === 'ru' ? 'Профиль и сохранение прогресса' : 'Профиль және прогресті сақтау'}
            >
              <span className="h-2 w-2 rounded-full bg-[#0B7A53]" aria-hidden="true" />
              <UserCheck className="h-3.5 w-3.5 text-[#0B7A53]" aria-hidden="true" />
              <span className="max-w-[96px] sm:max-w-[140px] truncate">{activeProfile.name}</span>
            </button>

            <div
              role="group"
              aria-label={lang === 'ru' ? 'Выбор языка' : 'Тілді таңдау'}
              className="inline-flex rounded-lg bg-[#EDF2F0] p-0.5 border border-[#DCE5E0]"
            >
              <button
                type="button"
                onClick={() => handleChangeLangPref('dual')}
                aria-pressed={langPref === 'dual'}
                className={`px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                className={`px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                className={`px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

      {/* Recovery / Sync Toast Banner */}
      {bannerStatus && (
        <div className="bg-[#ECFDF5] border-b border-[#0B7A53]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-2 text-xs font-semibold text-[#065F46]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#0B7A53]" aria-hidden="true" />
            <span>{bannerStatus}</span>
          </div>
        </div>
      )}

      {/* Main Study Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-8">
        {section === 'lectures' && (
          <LecturesView
            lang={lang}
            showRuHelper={showRuHelper}
            selectedLectureId={selectedLectureId}
            onSelectLecture={handleSelectLecture}
            progress={progress}
            onToggleCompleted={handleToggleLectureCompleted}
            onOpenSimulation={handleOpenSimulation}
            onStartLectureQuiz={handleStartLectureQuiz}
            onStartMockExam={handleStartMockExam}
            onOpenMethodology={() => navigateSection('logic')}
          />
        )}

        {section === 'simulations' && (
          <SimulationsHub
            lang={lang}
            activeSim={activeSim}
            onSelectSim={(simId) => {
              setActiveSim(simId);
              updateProgress((prev) => ({ ...prev, lastSim: simId }));
            }}
            onStartLectureQuiz={handleStartLectureQuiz}
          />
        )}

        {section === 'logic' && (
          <LogicVaultView
            lang={lang}
            showRuHelper={showRuHelper}
            masteredCardIds={progress.masteredCardIds ?? []}
            onToggleCardMastered={handleToggleCardMastered}
            onOpenLecture={handleOpenLecture}
            onNavigateSection={navigateSection}
          />
        )}

        {section === 'quiz' && (
          <QuizEngineView
            key={activeProfile.id}
            lang={lang}
            showRuHelper={showRuHelper}
            initialMode={quizInitialMode}
            initialLectureFilter={quizInitialFilter}
            sessionNonce={quizSessionNonce}
            progress={progress}
            onRecordAnswer={handleRecordAnswer}
            onFinishMockExam={handleFinishMockExam}
            onUpdateActiveQuiz={handleUpdateActiveQuiz}
            onOpenLecture={handleOpenLecture}
          />
        )}
      </main>

      {/* Footer with explicit Credit + Profile/Sync access */}
      <footer className="border-t border-[#DCE5E0] bg-white mt-8 pb-24 md:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-[#4A5F57]">
          <div className="space-y-1">
            <p className="font-semibold text-[#0F241D]">
              made by Tursyn Zhantas · ЭкоСессия · Экология және тұрақты даму
            </p>
            <p className="text-[#4A5F57]">
              {lang === 'ru'
                ? `${totalLectures} лекций · ${totalQuestions} экзаменационных вопросов · Прогресс каждого студента автоматически сохраняется (LocalStorage + IndexedDB)`
                : `${totalLectures} дәріс · ${totalQuestions} емтихан сұрағы · Әр студенттің прогресі өз құрылғысында автоматты сақталады (LocalStorage + IndexedDB)`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setProfileModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] hover:bg-[#EDF2F0] px-3.5 py-2 text-xs font-semibold text-[#0F241D] cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShieldCheck className="h-4 w-4 text-[#0B7A53]" aria-hidden="true" />
            {lang === 'ru'
              ? `Профиль (${activeProfile.name}) · Перенос / JSON`
              : `Профиль (${activeProfile.name}) · Сақтау / Көшіру`}
          </button>
        </div>
      </footer>

      {/* Fixed Bottom Mobile Tab Bar (md:hidden with safe-area padding) */}
      <nav
        aria-label={lang === 'ru' ? 'Мобильная навигация' : 'Мобильді төменгі мәзір'}
        className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-white/95 backdrop-blur-sm border-t border-[#DCE5E0] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="h-14 px-2 grid grid-cols-4 items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateSection(item.id)}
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
        </div>
      </nav>

      {/* Profile Switcher & Cross-Device Progress Sync Modal */}
      <ProfileSyncModal
        open={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        lang={lang}
        store={store}
        totalLectures={totalLectures}
        totalQuestions={totalQuestions}
        onSwitchProfile={handleSwitchProfile}
        onCreateProfile={(name) => setStore((prev) => createStudentProfile(prev, name))}
        onRenameProfile={(id, name) => setStore((prev) => renameStudentProfile(prev, id, name))}
        onDeleteProfile={(id) => setStore((prev) => deleteStudentProfile(prev, id))}
        onImportDecoded={handleImportDecoded}
        onResetActiveProfile={() =>
          updateProgress(() => ({ ...DEFAULT_PROGRESS, updatedAt: Date.now() }))
        }
      />
    </div>
  );
}
