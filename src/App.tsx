import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  FlaskConical,
  Brain,
  ClipboardCheck,
  Shield,
  LogOut,
  Bug,
  CloudCheck,
  CloudUpload,
  WifiOff,
  Loader2,
  Sparkles,
} from 'lucide-react';
import type {
  AppSection,
  ExamAttemptRecord,
  SavedQuizSession,
  SimulationId,
  StudyLang,
  StudyProgress,
} from './types/ecology';
import { LECTURES } from './data/lectures';
import { QUIZ_QUESTIONS } from './data/questions';
import {
  DEFAULT_PROGRESS,
  mergeProgress,
  recordQuestionOutcome,
  sanitizeProgress,
  toggleCardMastered,
  toggleLectureCompleted,
} from './utils/examEngine';
import {
  apiBeaconSync,
  apiLogout,
  apiMe,
  apiSync,
  getScreenSizeString,
  type AuthSessionResponse,
  type AuthUser,
  type PresencePayload,
  type TelemetryEvent,
} from './utils/apiClient';
import { LecturesView } from './components/LecturesView';
import { SimulationsHub } from './components/SimulationsHub';
import { LogicVaultView } from './components/LogicVaultView';
import { QuizEngineView, type QuizMode } from './components/QuizEngineView';
import { AccessGateView } from './components/AccessGateView';
import { ErrorReportModal } from './components/ErrorReportModal';
import { AnimatedPillTabs, ShinyButton } from './components/ui/MotionPrimitives';

const AdminDashboardView = React.lazy(() =>
  import('./components/AdminDashboardView').then((m) => ({ default: m.AdminDashboardView })),
);

type ViewSection = AppSection | 'admin';
type LangPreference = 'dual' | 'kz' | 'ru';

const LANG_STORAGE_KEY = 'ecosessiya_lang_v3';

const BASE_NAV_ITEMS: {
  id: AppSection;
  labelRu: string;
  labelKz: string;
  mobileKz: string;
  mobileRu: string;
  icon: typeof BookOpen;
}[] = [
  { id: 'lectures', labelRu: 'Конспекты', labelKz: 'Дәрістер', mobileKz: 'Дәріс', mobileRu: 'Лекции', icon: BookOpen },
  { id: 'simulations', labelRu: 'Симуляции', labelKz: 'Симуляция', mobileKz: 'Модель', mobileRu: 'Модели', icon: FlaskConical },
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

function getUserCacheKey(userId: string): string {
  return `ecosessiya_cloud_cache_${userId}`;
}

function loadUserCache(userId: string): StudyProgress | null {
  try {
    const raw = window.localStorage.getItem(getUserCacheKey(userId));
    if (!raw) return null;
    return sanitizeProgress(JSON.parse(raw));
  } catch {
    return null;
  }
}

function saveUserCache(userId: string, progress: StudyProgress): void {
  try {
    window.localStorage.setItem(getUserCacheKey(userId), JSON.stringify(progress));
  } catch {
    // Ignore private browsing quota errors
  }
}

export default function App() {
  const [authState, setAuthState] = useState<'loading' | 'unauth' | 'auth'>('loading');
  const [authReason, setAuthReason] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [progress, setProgress] = useState<StudyProgress>(DEFAULT_PROGRESS);
  const [syncState, setSyncState] = useState<'saved' | 'syncing' | 'offline'>('saved');

  const [section, setSection] = useState<ViewSection>('lectures');
  const [langPref, setLangPref] = useState<LangPreference>(() => loadSavedLangPref());
  const [selectedLectureId, setSelectedLectureId] = useState<number>(1);
  const [activeSim, setActiveSim] = useState<SimulationId>('tolerance');
  const [quizInitialMode, setQuizInitialMode] = useState<QuizMode>('practice');
  const [quizInitialFilter, setQuizInitialFilter] = useState<number | 'all'>('all');
  const [quizSessionNonce, setQuizSessionNonce] = useState<number>(0);
  const [errorModalOpen, setErrorModalOpen] = useState<boolean>(false);

  // Refs for low-overhead batched Vercel syncing
  const progressRef = useRef<StudyProgress>(progress);
  const progressDirtyRef = useRef<boolean>(false);
  const pendingEventsRef = useRef<TelemetryEvent[]>([]);
  const lastStudyTickRef = useRef<number>(Date.now());
  const studySecondsAccumRef = useRef<number>(0);
  const syncTimerRef = useRef<number | null>(null);
  const userRef = useRef<AuthUser | null>(user);
  const presenceRef = useRef<PresencePayload>({
    section: 'lectures',
    lectureId: 1,
    sim: 'tolerance',
    activity: 'Дәрістер',
    isInQuiz: false,
    screenSize: getScreenSizeString(),
  });

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  const lang: StudyLang = langPref === 'ru' ? 'ru' : 'kz';
  const showRuHelper = langPref === 'dual';
  const totalLectures = LECTURES.length;
  const totalQuestions = QUIZ_QUESTIONS.length;
  const isAdmin = user?.role === 'admin';

  const currentLectureObj = useMemo(
    () => LECTURES.find((l) => l.id === selectedLectureId) ?? LECTURES[0],
    [selectedLectureId],
  );

  // Compute rich human-readable live presence for Admin Panel
  const currentPresence = useMemo<PresencePayload>(() => {
    let activity = 'Платформада';
    let isInQuiz = false;

    if (section === 'admin') {
      activity = 'Админ-панель мониторинга';
    } else if (section === 'lectures') {
      activity = `Читает: Дәріс #${selectedLectureId} — ${currentLectureObj.titleKz}`;
    } else if (section === 'simulations') {
      activity = `Симулятор: ${activeSim}`;
    } else if (section === 'logic') {
      activity = 'Методология, формулы и флеш-карточки';
    } else if (section === 'quiz') {
      const aq = progress.activeQuiz;
      if (aq && !aq.submitted) {
        isInQuiz = true;
        const answered = Object.keys(aq.answers).length;
        const scope = aq.lectureFilter === 'all' ? 'Все лекции' : `Дәріс #${aq.lectureFilter}`;
        activity = `Проходит тест (${aq.mode}, ${scope}): ${answered}/${aq.questionIds.length}`;
      } else {
        activity = 'Раздел тестов и экзаменов';
      }
    }

    return {
      section,
      lectureId: section === 'lectures' ? selectedLectureId : progress.lastLectureId ?? selectedLectureId,
      sim: activeSim,
      activity,
      isInQuiz,
      screenSize: getScreenSizeString(),
    };
  }, [section, selectedLectureId, currentLectureObj, activeSim, progress.activeQuiz, progress.lastLectureId]);

  useEffect(() => {
    presenceRef.current = currentPresence;
  }, [currentPresence]);

  const queueEvent = useCallback((type: string, summary: string, meta?: Record<string, unknown>) => {
    pendingEventsRef.current.push({ type, summary, meta });
    if (pendingEventsRef.current.length > 20) {
      pendingEventsRef.current = pendingEventsRef.current.slice(-20);
    }
  }, []);

  const flushSync = useCallback(async (useBeacon = false) => {
    const activeUser = userRef.current;
    if (!activeUser) return;

    const now = Date.now();
    if (document.visibilityState === 'visible') {
      const elapsed = Math.min(120, Math.max(0, Math.round((now - lastStudyTickRef.current) / 1000)));
      studySecondsAccumRef.current += elapsed;
    }
    lastStudyTickRef.current = now;

    const deltaSec = Math.min(300, Math.max(0, studySecondsAccumRef.current));
    studySecondsAccumRef.current = 0;

    // Also credit reading time to current lecture if currently reading
    let payloadProgress: StudyProgress | null = progressDirtyRef.current ? progressRef.current : null;
    if (deltaSec >= 5 && presenceRef.current.section === 'lectures' && presenceRef.current.lectureId) {
      const lecId = presenceRef.current.lectureId;
      const cur = progressRef.current;
      const nextTimeMap = {
        ...(cur.lectureTimeSec ?? {}),
        [lecId]: ((cur.lectureTimeSec ?? {})[lecId] ?? 0) + deltaSec,
      };
      const updated = { ...cur, lectureTimeSec: nextTimeMap, updatedAt: Date.now() };
      progressRef.current = updated;
      setProgress(updated);
      saveUserCache(activeUser.id, updated);
      payloadProgress = updated;
    }

    const events = pendingEventsRef.current.splice(0, 20);
    progressDirtyRef.current = false;

    const body = {
      progress: payloadProgress,
      presence: presenceRef.current,
      studyDeltaSec: deltaSec,
      events,
    };

    if (useBeacon) {
      apiBeaconSync(body);
      return;
    }

    setSyncState('syncing');
    const res = await apiSync(body);
    if (!res.ok) {
      if (res.reason === 'session_invalid' || res.reason === 'account_disabled') {
        setAuthReason(res.reason);
        setUser(null);
        setAuthState('unauth');
        return;
      }
      // Restore dirty flag so next heartbeat retries seamlessly
      if (payloadProgress) progressDirtyRef.current = true;
      setSyncState('offline');
      return;
    }
    setSyncState('saved');
  }, []);

  const scheduleSync = useCallback(
    (delayMs = 3000) => {
      if (syncTimerRef.current) {
        window.clearTimeout(syncTimerRef.current);
      }
      syncTimerRef.current = window.setTimeout(() => {
        syncTimerRef.current = null;
        void flushSync(false);
      }, delayMs);
    },
    [flushSync],
  );

  const hydrateAuthenticatedSession = useCallback((resp: AuthSessionResponse) => {
    if (!resp.ok || !resp.user) return;
    const serverProg = sanitizeProgress(resp.progress) ?? { ...DEFAULT_PROGRESS };
    const cachedProg = loadUserCache(resp.user.id);
    const merged = cachedProg ? mergeProgress(serverProg, cachedProg) : serverProg;

    setUser(resp.user);
    setProgress(merged);
    progressRef.current = merged;
    saveUserCache(resp.user.id, merged);

    setSelectedLectureId(merged.lastLectureId ?? 1);
    setActiveSim(merged.lastSim ?? 'tolerance');
    setSection(merged.lastSection ?? 'lectures');
    if (merged.activeQuiz) {
      setQuizInitialMode(merged.activeQuiz.mode);
      setQuizInitialFilter(merged.activeQuiz.lectureFilter);
    }

    lastStudyTickRef.current = Date.now();
    studySecondsAccumRef.current = 0;
    setAuthReason(null);
    setAuthState('auth');
  }, []);

  // Boot: restore persistent 90-day server session automatically
  useEffect(() => {
    let active = true;
    void apiMe().then((resp) => {
      if (!active) return;
      if (resp.ok && resp.user) {
        hydrateAuthenticatedSession(resp);
      } else {
        setAuthReason(resp.reason ?? null);
        setAuthState('unauth');
      }
    });
    return () => {
      active = false;
    };
  }, [hydrateAuthenticatedSession]);

  // Smart Vercel-friendly heartbeat (55s ONLY when tab visible) + pagehide beacon
  useEffect(() => {
    if (authState !== 'auth') return;

    // Initial presence ping shortly after login/mount
    scheduleSync(1500);

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void flushSync(false);
      }
    }, 55000);

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        void flushSync(true);
      } else {
        lastStudyTickRef.current = Date.now();
      }
    };

    const onPageHide = () => {
      void flushSync(true);
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', onPageHide);
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [authState, flushSync, scheduleSync]);

  const updateProgress = useCallback(
    (updater: (prev: StudyProgress) => StudyProgress, syncDelayMs = 3000) => {
      setProgress((prev) => {
        const next = updater(prev);
        progressRef.current = next;
        progressDirtyRef.current = true;
        if (userRef.current) {
          saveUserCache(userRef.current.id, next);
        }
        return next;
      });
      scheduleSync(syncDelayMs);
    },
    [scheduleSync],
  );

  const handleChangeLangPref = (next: LangPreference) => {
    setLangPref(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateSection = (nextSection: ViewSection, simId?: SimulationId) => {
    if (nextSection === 'admin' && !isAdmin) return;
    if (simId) setActiveSim(simId);
    setSection(nextSection);
    if (nextSection !== 'admin') {
      updateProgress((prev) => ({
        ...prev,
        lastSection: nextSection,
        lastSim: simId ?? prev.lastSim,
        simulatorsUsed:
          nextSection === 'simulations'
            ? Array.from(new Set([...(prev.simulatorsUsed ?? []), simId ?? activeSim]))
            : prev.simulatorsUsed,
      }), 2200);
      if (nextSection === 'logic') {
        queueEvent('methodology_tab', 'Открыл(а) раздел Методология');
      } else if (nextSection === 'simulations') {
        queueEvent('sim_open', `Открыл(а) симулятор: ${simId ?? activeSim}`);
      }
    }
    scrollToTop();
  };

  const handleSelectLecture = (lectureId: number) => {
    setSelectedLectureId(lectureId);
    const lec = LECTURES.find((l) => l.id === lectureId);
    queueEvent('lecture_view', `Открыл(а) Дәріс #${lectureId}: ${lec?.titleKz ?? ''}`, {
      lectureId,
    });
    updateProgress((prev) => ({
      ...prev,
      lastLectureId: lectureId,
      lectureViews: {
        ...(prev.lectureViews ?? {}),
        [lectureId]: ((prev.lectureViews ?? {})[lectureId] ?? 0) + 1,
      },
    }), 2200);
  };

  const handleToggleLectureCompleted = (lectureId: number) => {
    const wasDone = progress.completedLectures.includes(lectureId);
    const lec = LECTURES.find((l) => l.id === lectureId);
    queueEvent(
      'lecture_complete',
      wasDone
        ? `Снял(а) отметку с Дәріс #${lectureId}`
        : `Завершил(а) Дәріс #${lectureId}: ${lec?.titleKz ?? ''}`,
      { lectureId, completed: !wasDone },
    );
    updateProgress((prev) => toggleLectureCompleted(prev, lectureId), 1500);
  };

  const handleRecordAnswer = (questionId: string, isCorrect: boolean) => {
    updateProgress((prev) => recordQuestionOutcome(prev, questionId, isCorrect), 3500);
  };

  const handleToggleCardMastered = (cardId: string, mastered: boolean) => {
    if (mastered) {
      queueEvent('card_mastered', `Выучил(а) флеш-карточку ${cardId}`, { cardId });
    }
    updateProgress((prev) => toggleCardMastered(prev, cardId, mastered), 3000);
  };

  const handleUpdateActiveQuiz = (sessionData: SavedQuizSession | null) => {
    updateProgress((prev) => ({ ...prev, activeQuiz: sessionData }), 4000);
  };

  const handleFinishMockExam = (record: ExamAttemptRecord) => {
    queueEvent(
      'quiz_finish',
      `Сдал(а) экзамен: ${record.correct}/${record.total} (${record.percentage}% · ${record.grade})`,
      { ...record },
    );
    updateProgress(
      (prev) => ({
        ...prev,
        examsTaken: prev.examsTaken + 1,
        bestExamScore:
          prev.bestExamScore === null
            ? record.percentage
            : Math.max(prev.bestExamScore, record.percentage),
        examHistory: [record, ...(prev.examHistory ?? [])].slice(0, 10),
      }),
      800,
    );
  };

  const handleOpenSimulation = (simId: SimulationId) => {
    navigateSection('simulations', simId);
  };

  const handleOpenLecture = (lectureId: number) => {
    setSelectedLectureId(lectureId);
    setSection('lectures');
    const lec = LECTURES.find((l) => l.id === lectureId);
    queueEvent('lecture_view', `Перешёл(ла) к Дәріс #${lectureId}: ${lec?.titleKz ?? ''}`, {
      lectureId,
    });
    updateProgress((prev) => ({
      ...prev,
      lastSection: 'lectures',
      lastLectureId: lectureId,
      lectureViews: {
        ...(prev.lectureViews ?? {}),
        [lectureId]: ((prev.lectureViews ?? {})[lectureId] ?? 0) + 1,
      },
    }), 2000);
    scrollToTop();
  };

  const handleStartLectureQuiz = (lectureId: number) => {
    setQuizInitialMode('practice');
    setQuizInitialFilter(lectureId);
    setQuizSessionNonce((n) => n + 1);
    setSection('quiz');
    queueEvent('quiz_start', `Начал(а) тест по Дәріс #${lectureId}`, { lectureId, mode: 'practice' });
    updateProgress((prev) => ({ ...prev, lastSection: 'quiz' }), 2000);
    scrollToTop();
  };

  const handleStartMockExam = () => {
    setQuizInitialMode('exam');
    setQuizInitialFilter('all');
    setQuizSessionNonce((n) => n + 1);
    setSection('quiz');
    queueEvent('quiz_start', 'Запустил(а) пробный экзамен', { mode: 'exam' });
    updateProgress((prev) => ({ ...prev, lastSection: 'quiz' }), 1500);
    scrollToTop();
  };

  const handleLogout = async () => {
    await flushSync(false);
    await apiLogout();
    setUser(null);
    setAuthReason(null);
    setAuthState('unauth');
  };

  // Loading gate splash
  if (authState === 'loading') {
    return (
      <div className="min-h-[100dvh] bg-[#080d0c] text-slate-200 flex flex-col items-center justify-center gap-3 px-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-400/30">
          <Loader2 className="w-6 h-6 animate-spin text-emerald-400" />
        </div>
        <div className="text-xs font-bold tracking-wide text-slate-400">
          EcoSession · made by Tursyn Zhantas
        </div>
      </div>
    );
  }

  // Unauthenticated gate -> 503 technical error decoy + staring cat login window
  if (authState === 'unauth' || !user) {
    return (
      <AccessGateView
        onAuthenticated={hydrateAuthenticatedSession}
        initialReason={authReason}
      />
    );
  }

  const desktopTabItems: Array<{ id: ViewSection; label: string; icon: React.ReactNode }> = [
    ...BASE_NAV_ITEMS.map((item) => {
      const Icon = item.icon;
      return {
        id: item.id as ViewSection,
        label: lang === 'ru' ? item.labelRu : item.labelKz,
        icon: <Icon className="w-3.5 h-3.5" />,
      };
    }),
    ...(isAdmin
      ? [
          {
            id: 'admin' as ViewSection,
            label: 'Админ',
            icon: <Shield className="w-3.5 h-3.5 text-amber-600" />,
          },
        ]
      : []),
  ];

  const mobileNavItems = [
    ...BASE_NAV_ITEMS,
    ...(isAdmin
      ? [
          {
            id: 'admin' as ViewSection,
            labelRu: 'Админ',
            labelKz: 'Админ',
            mobileKz: 'Админ',
            mobileRu: 'Админ',
            icon: Shield,
          },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F7] text-[#0F241D]">
      {/* Sticky Modern Glass Header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#DCE5E0]/90">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => navigateSection('lectures')}
            className="flex items-center gap-2 text-left group whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-sm shadow-emerald-600/25">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-base sm:text-lg font-black tracking-tight text-[#0F241D] group-hover:text-[#0B7A53] transition-colors">
                ЭкоСессия
              </span>
              <span className="text-[10px] font-semibold text-slate-400 mt-0.5">
                made by Tursyn Zhantas
              </span>
            </span>
          </button>

          {/* Desktop Animate UI sliding pill nav */}
          <div className="hidden md:block">
            <AnimatedPillTabs<ViewSection>
              layoutId="main-header-tabs"
              activeId={section}
              onChange={(next) => navigateSection(next)}
              items={desktopTabItems}
            />
          </div>

          {/* Right CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <ShinyButton
              type="button"
              variant="emerald"
              onClick={handleStartMockExam}
              className="px-3 sm:px-4 py-2 text-xs font-extrabold rounded-xl"
            >
              {lang === 'ru' ? 'Экзамен' : 'Сынақ'}
            </ShinyButton>
          </div>
        </div>
      </header>

      {/* Utility Strip: Cloud Sync Status + User + Quick Mistakes + Language + SOS Error Code */}
      <div className="border-b border-[#DCE5E0] bg-white/85">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          {/* Progress + Mistakes */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4A5F57] tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#0F241D]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{user.displayName}</span>
            </span>
            <span className="text-[#DCE5E0]">|</span>
            <span>
              {lang === 'ru' ? 'Лекции:' : 'Дәріс:'}{' '}
              <strong className="text-[#0F241D] font-bold">
                {progress.completedLectures.length}/{totalLectures}
              </strong>
            </span>
            <span className="text-[#DCE5E0]">|</span>
            <span>
              Тест:{' '}
              <strong className="text-[#0B7A53] font-bold">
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
                  className="text-[#C81E1E] font-bold hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  {lang === 'ru'
                    ? `Ошибки: ${progress.mistakeIds.length}`
                    : `Қателер: ${progress.mistakeIds.length}`}
                </button>
              </>
            )}
          </div>

          {/* Right tools: Cloud status, SOS error button, Language, Logout */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span
              className={`hidden sm:inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold border ${
                syncState === 'saved'
                  ? 'bg-emerald-50/70 text-emerald-700 border-emerald-200/70'
                  : syncState === 'syncing'
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200'
              }`}
              title="Автосохранение на сервере"
            >
              {syncState === 'saved' && <CloudCheck className="w-3.5 h-3.5" />}
              {syncState === 'syncing' && <CloudUpload className="w-3.5 h-3.5 animate-pulse" />}
              {syncState === 'offline' && <WifiOff className="w-3.5 h-3.5" />}
              <span>
                {syncState === 'saved'
                  ? 'Сақталды'
                  : syncState === 'syncing'
                    ? 'Сақталуда...'
                    : 'Офлайн'}
              </span>
            </span>

            <button
              type="button"
              onClick={() => setErrorModalOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 px-2 py-1 text-[11px] font-bold text-amber-800 transition-colors cursor-pointer"
              title="Қате болса — Жантасқа код жіберу"
            >
              <Bug className="w-3.5 h-3.5" />
              <span className="hidden xs:inline sm:inline">Қате / SOS</span>
            </button>

            <div
              role="group"
              aria-label={lang === 'ru' ? 'Выбор языка' : 'Тілді таңдау'}
              className="inline-flex rounded-lg bg-[#EDF2F0] p-0.5 border border-[#DCE5E0]"
            >
              {(['dual', 'kz', 'ru'] as const).map((pref) => (
                <button
                  key={pref}
                  type="button"
                  onClick={() => handleChangeLangPref(pref)}
                  aria-pressed={langPref === pref}
                  className={`px-2 py-1 rounded-md text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    langPref === pref
                      ? 'bg-white text-[#0B7A53] shadow-xs'
                      : 'text-[#4A5F57] hover:text-[#0F241D]'
                  }`}
                >
                  {pref === 'dual' ? 'ҚАЗ+РУС' : pref === 'kz' ? 'ҚАЗ' : 'РУС'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 px-2 py-1 text-[11px] font-bold text-slate-600 transition-colors cursor-pointer"
              title="Выйти из аккаунта"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Шығу</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace with crisp entrance transition */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-7">
        <motion.div
          key={section}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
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
                queueEvent('sim_open', `Переключил(а) симулятор: ${simId}`);
                updateProgress((prev) => ({
                  ...prev,
                  lastSim: simId,
                  simulatorsUsed: Array.from(new Set([...(prev.simulatorsUsed ?? []), simId])),
                }));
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
              onNavigateSection={(next, sim) => navigateSection(next, sim)}
            />
          )}

          {section === 'quiz' && (
            <QuizEngineView
              key={user.id}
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

          {section === 'admin' && isAdmin && (
            <Suspense
              fallback={
                <div className="flex items-center justify-center py-16 text-slate-500 gap-2 text-sm font-semibold">
                  <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
                  <span>Загрузка админ-панели...</span>
                </div>
              }
            >
              <AdminDashboardView currentUserId={user.id} />
            </Suspense>
          )}
        </motion.div>
      </main>

      {/* Footer with credits + quick error code button */}
      <footer className="border-t border-[#DCE5E0] bg-white mt-8 pb-24 md:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4A5F57]">
          <div className="space-y-1">
            <p className="font-extrabold text-[#0F241D]">
              made by Tursyn Zhantas · ЭкоСессия · Экология және тұрақты даму
            </p>
            <p className="text-[#4A5F57]">
              {lang === 'ru'
                ? `${totalLectures} лекций · ${totalQuestions} вопросов · Облачное автосохранение прогресса (${user.displayName})`
                : `${totalLectures} дәріс · ${totalQuestions} сұрақ · Прогресс серверде автоматты сақталады (${user.displayName})`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setErrorModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 px-3 py-2 text-xs font-bold text-amber-900 cursor-pointer shrink-0"
          >
            <Bug className="w-3.5 h-3.5" />
            <span>Қате шықты ма? Код жіберу</span>
          </button>
        </div>
      </footer>

      {/* Fixed Bottom Mobile Tab Bar (safe-area aware, 4 cols for students, 5 cols for admin) */}
      <nav
        aria-label={lang === 'ru' ? 'Мобильная навигация' : 'Мобильді төменгі мәзір'}
        className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-white/95 backdrop-blur-md border-t border-[#DCE5E0] pb-[env(safe-area-inset-bottom)]"
      >
        <div
          className={`h-15 px-1.5 grid ${
            isAdmin ? 'grid-cols-5' : 'grid-cols-4'
          } items-center gap-1`}
        >
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateSection(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 h-12 rounded-xl text-[10px] font-bold transition-colors cursor-pointer ${
                  active
                    ? item.id === 'admin'
                      ? 'text-amber-700 bg-amber-50'
                      : 'text-[#0B7A53] bg-[#E6F4EE]/80'
                    : 'text-[#4A5F57]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-full px-0.5">
                  {lang === 'ru' ? item.mobileRu : item.mobileKz}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Instant Error Code Reporter Modal */}
      <ErrorReportModal
        open={errorModalOpen}
        onClose={() => setErrorModalOpen(false)}
        contextSummary={currentPresence.activity}
        username={user.username}
      />
    </div>
  );
}
