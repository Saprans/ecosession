import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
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
  ChevronDown,
  X,
  AlertCircle,
  GraduationCap,
} from 'lucide-react';
import type {
  AppSection,
  ExamAttemptRecord,
  SavedQuizSession,
  SimulationId,
  StickerStatKey,
  StudyLang,
  StudyProgress,
} from '../types/ecology';
import { LECTURES } from '../data/lectures';
import { QUIZ_QUESTIONS } from '../data/questions';
import {
  DEFAULT_PROGRESS,
  mergeProgress,
  recordQuestionOutcome,
  resolveInitialLectureId,
  sanitizeProgress,
  toggleCardMastered,
  toggleLectureCompleted,
} from '../utils/examEngine';
import {
  apiBeaconSync,
  apiLogout,
  apiSync,
  getScreenSizeString,
  type AuthUser,
  type PresencePayload,
  type TelemetryEvent,
} from '../utils/apiClient';
import { LecturesView, type LectureStepId } from './LecturesView';
import { ErrorReportModal } from './ErrorReportModal';
import { ChibiGreeter } from './ChibiGreeter';
import { GratitudePopup } from './GratitudePopup';
import { AnimatedPillTabs, ShinyButton } from './ui/MotionPrimitives';
import { lazyWithRetry } from '../utils/lazyWithRetry';

const SimulationsHub = lazyWithRetry(() =>
  import('./SimulationsHub').then((m) => ({ default: m.SimulationsHub })),
);
const LogicVaultView = lazyWithRetry(() =>
  import('./LogicVaultView').then((m) => ({ default: m.LogicVaultView })),
);
const QuizEngineView = lazyWithRetry(() =>
  import('./QuizEngineView').then((m) => ({ default: m.QuizEngineView })),
);
const AdminDashboardView = lazyWithRetry(() =>
  import('./AdminDashboardView').then((m) => ({ default: m.AdminDashboardView })),
);

type QuizMode = 'practice' | 'exam' | 'mistakes';
type ViewSection = AppSection | 'admin';
type LangPreference = 'dual' | 'kz' | 'ru';

const LANG_STORAGE_KEY = 'ecosessiya_lang_v3';
const HEARTBEAT_MS = 120_000; // 120s while actively interacting (within 3m admin online window, minimal CPU)
const IDLE_CUTOFF_MS = 3 * 60 * 1000; // Pause heartbeats completely if AFK > 3 min
const GRATITUDE_THRESHOLD_SEC = 15 * 60; // 15 minutes active study for first-time popup
const GRATITUDE_REPEAT_COOLDOWN_MS = 5 * 60 * 60 * 1000; // 5 hours cooldown once user has caught it before

const STEP_LABELS: Record<LectureStepId, string> = {
  1: 'Мәні',
  2: 'Схема',
  3: 'Терминдер',
  4: 'Емтихан',
};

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
    // Ignore storage quota errors
  }
}

interface RestoreSpot {
  section?: ViewSection;
  lectureId?: number;
  lectureStep?: LectureStepId;
  activeSim?: SimulationId;
  scrollY?: number;
}

const VALID_SECTIONS: ReadonlySet<string> = new Set([
  'lectures',
  'simulations',
  'logic',
  'quiz',
  'admin',
]);
const VALID_SIMS: ReadonlySet<string> = new Set([
  'tolerance',
  'population',
  'pyramid',
  'biosphere',
  'scrubber',
]);

function readRestoreSpot(userId: string): RestoreSpot | null {
  try {
    const raw = window.sessionStorage.getItem(`ecosess_restore_spot_${userId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RestoreSpot;
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

interface StudyWorkspaceProps {
  user: AuthUser;
  initialServerProgress?: StudyProgress | Record<string, unknown>;
  initialTodayStudySeconds?: number;
  onSignedOut: (reason?: string | null) => void;
}

const TabFallback: React.FC = () => (
  <div className="flex items-center justify-center py-16 text-slate-500 gap-2 text-sm font-semibold">
    <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
    <span>Жүктелуде...</span>
  </div>
);

export const StudyWorkspace: React.FC<StudyWorkspaceProps> = ({
  user,
  initialServerProgress,
  initialTodayStudySeconds = 0,
  onSignedOut,
}) => {
  const initialMerged = useMemo(() => {
    const serverProg = sanitizeProgress(initialServerProgress);
    if (!serverProg) {
      // Fresh user or admin-reset account -> start cleanly at Lecture 1, do not resurrect stale cache
      const fresh = { ...DEFAULT_PROGRESS, lastSection: 'lectures' as AppSection, lastLectureId: 1 };
      saveUserCache(user.id, fresh);
      return fresh;
    }
    const cachedProg = loadUserCache(user.id);
    const merged = cachedProg ? mergeProgress(serverProg, cachedProg) : serverProg;
    saveUserCache(user.id, merged);
    return merged;
  }, [user.id, initialServerProgress]);

  const restoreSpot = useMemo(() => readRestoreSpot(user.id), [user.id]);

  const [progress, setProgress] = useState<StudyProgress>(initialMerged);
  const [syncState, setSyncState] = useState<'saved' | 'syncing' | 'offline'>('saved');
  const [updatingNotice, setUpdatingNotice] = useState<boolean>(false);

  const [section, setSection] = useState<ViewSection>(() => {
    if (restoreSpot?.section && VALID_SECTIONS.has(restoreSpot.section)) {
      if (restoreSpot.section === 'admin' && user.role !== 'admin') return 'lectures';
      return restoreSpot.section;
    }
    return initialMerged.lastSection ?? 'lectures';
  });
  const [langPref, setLangPref] = useState<LangPreference>(() => loadSavedLangPref());
  const [selectedLectureId, setSelectedLectureId] = useState<number>(() => {
    if (
      typeof restoreSpot?.lectureId === 'number' &&
      restoreSpot.lectureId >= 1 &&
      restoreSpot.lectureId <= LECTURES.length
    ) {
      return restoreSpot.lectureId;
    }
    return resolveInitialLectureId(initialMerged, LECTURES.length);
  });
  const [lectureStep, setLectureStep] = useState<LectureStepId>(() => {
    const step = restoreSpot?.lectureStep;
    return step === 1 || step === 2 || step === 3 || step === 4 ? step : 1;
  });
  const [activeSim, setActiveSim] = useState<SimulationId>(() => {
    if (restoreSpot?.activeSim && VALID_SIMS.has(restoreSpot.activeSim)) {
      return restoreSpot.activeSim;
    }
    return initialMerged.lastSim ?? 'tolerance';
  });
  const [quizInitialMode, setQuizInitialMode] = useState<QuizMode>(
    initialMerged.activeQuiz?.mode ?? 'practice',
  );
  const [quizInitialFilter, setQuizInitialFilter] = useState<number | 'all'>(() =>
    initialMerged.activeQuiz?.lectureFilter ??
    resolveInitialLectureId(initialMerged, LECTURES.length),
  );
  const [quizSessionNonce, setQuizSessionNonce] = useState<number>(0);
  const [errorModalOpen, setErrorModalOpen] = useState<boolean>(false);
  const [gratitudeOpen, setGratitudeOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Refs for low-invocation batched Vercel syncing
  const progressRef = useRef<StudyProgress>(progress);
  const progressDirtyRef = useRef<boolean>(false);
  const pendingEventsRef = useRef<TelemetryEvent[]>([]);
  const lastStudyTickRef = useRef<number>(Date.now());
  const lastInteractionRef = useRef<number>(Date.now());
  const studySecondsAccumRef = useRef<number>(0);
  const syncTimerRef = useRef<number | null>(null);
  const syncInFlightRef = useRef<boolean>(false);
  const lastBeaconAtRef = useRef<number>(0);
  const seenBuildVersionRef = useRef<string | null>(
    typeof __APP_BUILD_ID__ === 'string' && __APP_BUILD_ID__ !== 'local-dev'
      ? __APP_BUILD_ID__
      : null,
  );
  const autoReloadTriggeredRef = useRef<boolean>(false);
  const uiSpotRef = useRef<{
    section: ViewSection;
    lectureId: number;
    lectureStep: LectureStepId;
    activeSim: SimulationId;
  }>({
    section,
    lectureId: selectedLectureId,
    lectureStep,
    activeSim,
  });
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
    uiSpotRef.current = {
      section,
      lectureId: selectedLectureId,
      lectureStep,
      activeSim,
    };
  }, [section, selectedLectureId, lectureStep, activeSim]);

  // Restore scroll position seamlessly after a zero-loss auto-update reload, then clear one-shot key
  useEffect(() => {
    if (!restoreSpot) return;
    try {
      window.sessionStorage.removeItem(`ecosess_restore_spot_${user.id}`);
    } catch {
      // ignore
    }
    if (typeof restoreSpot.scrollY === 'number' && restoreSpot.scrollY > 40) {
      const targetY = restoreSpot.scrollY;
      const timer = window.setTimeout(() => {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [restoreSpot, user.id]);

  const lang: StudyLang = langPref === 'ru' ? 'ru' : 'kz';
  const showRuHelper = langPref === 'dual';
  const totalLectures = LECTURES.length;
  const totalQuestions = QUIZ_QUESTIONS.length;
  const isAdmin = user.role === 'admin';

  const currentLectureObj = useMemo(
    () => LECTURES.find((l) => l.id === selectedLectureId) ?? LECTURES[0],
    [selectedLectureId],
  );

  const currentPresence = useMemo<PresencePayload>(() => {
    let activity = 'Платформада';
    let isInQuiz = false;

    if (section === 'admin') {
      activity = 'Админ-панель мониторинга';
    } else if (section === 'lectures') {
      activity = `Читает: Дәріс #${selectedLectureId} · Қадам ${lectureStep}/4 (${STEP_LABELS[lectureStep]}) — ${currentLectureObj.titleKz}`;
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
  }, [section, selectedLectureId, lectureStep, currentLectureObj, activeSim, progress.activeQuiz, progress.lastLectureId]);

  useEffect(() => {
    presenceRef.current = currentPresence;
  }, [currentPresence]);

  const queueEvent = useCallback((type: string, summary: string, meta?: Record<string, unknown>) => {
    pendingEventsRef.current.push({ type, summary, meta });
    if (pendingEventsRef.current.length > 20) {
      pendingEventsRef.current = pendingEventsRef.current.slice(-20);
    }
  }, []);

  const flushSync = useCallback(
    async (useBeacon = false) => {
      const now = Date.now();
      if (useBeacon && now - lastBeaconAtRef.current < 2000) {
        return;
      }
      if (!useBeacon && syncInFlightRef.current) {
        return;
      }

      if (document.visibilityState === 'visible') {
        const elapsed = Math.min(120, Math.max(0, Math.round((now - lastStudyTickRef.current) / 1000)));
        studySecondsAccumRef.current += elapsed;
      }
      lastStudyTickRef.current = now;

      const deltaSec = Math.min(300, Math.max(0, studySecondsAccumRef.current));
      studySecondsAccumRef.current = 0;

      let payloadProgress: StudyProgress | null = progressDirtyRef.current ? progressRef.current : null;
      if (deltaSec >= 15 && presenceRef.current.section === 'lectures' && presenceRef.current.lectureId) {
        const lecId = presenceRef.current.lectureId;
        const cur = progressRef.current;
        const nextTimeMap = {
          ...(cur.lectureTimeSec ?? {}),
          [lecId]: ((cur.lectureTimeSec ?? {})[lecId] ?? 0) + deltaSec,
        };
        const updated = { ...cur, lectureTimeSec: nextTimeMap, updatedAt: now };
        progressRef.current = updated;
        saveUserCache(user.id, updated);
        if (payloadProgress || deltaSec >= 45) {
          payloadProgress = updated;
        }
      }

      const events = pendingEventsRef.current.splice(0, 20);
      progressDirtyRef.current = false;

      if (useBeacon && !payloadProgress && events.length === 0 && deltaSec < 5) {
        return;
      }

      const body = {
        progress: payloadProgress,
        presence: presenceRef.current,
        studyDeltaSec: deltaSec,
        events,
      };

      if (useBeacon) {
        lastBeaconAtRef.current = now;
        apiBeaconSync(body);
        return;
      }

      syncInFlightRef.current = true;
      setSyncState('syncing');
      const res = await apiSync(body);
      syncInFlightRef.current = false;

      if (!res.ok) {
        if (res.reason === 'session_invalid' || res.reason === 'account_disabled') {
          onSignedOut(res.reason);
          return;
        }
        if (payloadProgress) progressDirtyRef.current = true;
        setSyncState('offline');
        return;
      }
      setSyncState('saved');

      // Zero-loss automatic reload when a newer production build is deployed on Vercel!
      const serverVer = res.buildVersion;
      if (serverVer && serverVer !== 'local-dev') {
        if (!seenBuildVersionRef.current) {
          seenBuildVersionRef.current = serverVer;
        } else if (serverVer !== seenBuildVersionRef.current && !autoReloadTriggeredRef.current) {
          let alreadyReloaded = false;
          try {
            alreadyReloaded =
              window.sessionStorage.getItem('ecosess_reloaded_build') === serverVer;
          } catch {
            // ignore
          }
          if (!alreadyReloaded) {
            autoReloadTriggeredRef.current = true;
            try {
              window.sessionStorage.setItem('ecosess_reloaded_build', serverVer);
              window.sessionStorage.setItem(
                `ecosess_restore_spot_${user.id}`,
                JSON.stringify({
                  ...uiSpotRef.current,
                  scrollY: Math.round(window.scrollY || 0),
                }),
              );
            } catch {
              // ignore
            }
            // Persist full current progress locally AND remotely before reloading so zero progress is ever lost
            saveUserCache(user.id, progressRef.current);
            if (!payloadProgress || progressDirtyRef.current) {
              try {
                await apiSync({
                  progress: progressRef.current,
                  presence: presenceRef.current,
                  studyDeltaSec: 0,
                  events: pendingEventsRef.current.splice(0, 20),
                });
                progressDirtyRef.current = false;
              } catch {
                // Local cache is already saved and will merge on reload
              }
            }
            setUpdatingNotice(true);
            window.setTimeout(() => {
              window.location.reload();
            }, 1600);
          }
        }
      }
    },
    [user.id, onSignedOut],
  );

  const scheduleSync = useCallback(
    (delayMs = 5000) => {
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

  useEffect(() => {
    const markActive = () => {
      lastInteractionRef.current = Date.now();
    };

    const opts: AddEventListenerOptions = { passive: true };
    window.addEventListener('pointerdown', markActive, opts);
    window.addEventListener('keydown', markActive, opts);
    window.addEventListener('scroll', markActive, opts);
    window.addEventListener('touchstart', markActive, opts);

    const intervalId = window.setInterval(() => {
      const now = Date.now();
      const isActiveUser = now - lastInteractionRef.current <= IDLE_CUTOFF_MS;
      if (document.visibilityState === 'visible' && isActiveUser) {
        void flushSync(false);
      } else {
        lastStudyTickRef.current = now;
      }
    }, HEARTBEAT_MS);

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        void flushSync(true);
      } else {
        lastStudyTickRef.current = Date.now();
        lastInteractionRef.current = Date.now();
      }
    };

    const onPageHide = () => {
      void flushSync(true);
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      window.removeEventListener('pointerdown', markActive);
      window.removeEventListener('keydown', markActive);
      window.removeEventListener('scroll', markActive);
      window.removeEventListener('touchstart', markActive);
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', onPageHide);
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [flushSync]);

  const updateProgress = useCallback(
    (updater: (prev: StudyProgress) => StudyProgress, syncDelayMs = 8000, localOnly = false) => {
      lastInteractionRef.current = Date.now();
      setProgress((prev) => {
        const next = updater(prev);
        progressRef.current = next;
        if (!localOnly) {
          progressDirtyRef.current = true;
        }
        saveUserCache(user.id, next);
        return next;
      });
      if (!localOnly) {
        scheduleSync(syncDelayMs);
      }
    },
    [user.id, scheduleSync],
  );

  const handleChangeLangPref = (next: LangPreference) => {
    setLangPref(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  const cycleLangPref = () => {
    const order: LangPreference[] = ['dual', 'kz', 'ru'];
    const next = order[(order.indexOf(langPref) + 1) % order.length];
    handleChangeLangPref(next);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateSection = (nextSection: ViewSection, simId?: SimulationId) => {
    if (nextSection === 'admin' && !isAdmin) return;
    setMobileMenuOpen(false);
    if (simId) setActiveSim(simId);
    setSection(nextSection);
    if (nextSection !== 'admin') {
      updateProgress(
        (prev) => ({
          ...prev,
          lastSection: nextSection,
          lastSim: simId ?? prev.lastSim,
          simulatorsUsed:
            nextSection === 'simulations'
              ? Array.from(new Set([...(prev.simulatorsUsed ?? []), simId ?? activeSim]))
              : prev.simulatorsUsed,
        }),
        12000,
      );
      if (nextSection === 'logic') {
        queueEvent('methodology_tab', 'Открыл(а) раздел Методология');
      } else if (nextSection === 'simulations') {
        queueEvent('sim_open', `Открыл(а) симулятор: ${simId ?? activeSim}`);
      }
      triggerGratitudeRef.current();
    }
    scrollToTop();
  };

  const handleSelectLecture = (lectureId: number) => {
    setSelectedLectureId(lectureId);
    setLectureStep(1);
    const lec = LECTURES.find((l) => l.id === lectureId);
    queueEvent('lecture_view', `Открыл(а) Дәріс #${lectureId}: ${lec?.titleKz ?? ''}`, {
      lectureId,
    });
    updateProgress(
      (prev) => ({
        ...prev,
        lastLectureId: lectureId,
        lectureViews: {
          ...(prev.lectureViews ?? {}),
          [lectureId]: ((prev.lectureViews ?? {})[lectureId] ?? 0) + 1,
        },
      }),
      12000,
    );
    triggerGratitudeRef.current();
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
    updateProgress((prev) => toggleLectureCompleted(prev, lectureId), 2000);
    if (!wasDone) {
      triggerGratitudeRef.current();
    }
  };

  const handleRecordAnswer = (questionId: string, isCorrect: boolean) => {
    updateProgress((prev) => recordQuestionOutcome(prev, questionId, isCorrect), 5000);
  };

  const handleToggleCardMastered = (cardId: string, mastered: boolean) => {
    if (mastered) {
      queueEvent('card_mastered', `Выучил(а) флеш-карточку ${cardId}`, { cardId });
      triggerGratitudeRef.current();
    }
    updateProgress((prev) => toggleCardMastered(prev, cardId, mastered), 4500);
  };

  const handleUpdateActiveQuiz = (sessionData: SavedQuizSession | null, syncToCloud = true) => {
    updateProgress((prev) => ({ ...prev, activeQuiz: sessionData }), 9000, !syncToCloud);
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
      1000,
    );
  };

  const handleOpenSimulation = (simId: SimulationId) => {
    navigateSection('simulations', simId);
  };

  const handleOpenLecture = (lectureId: number) => {
    setSelectedLectureId(lectureId);
    setLectureStep(1);
    setSection('lectures');
    const lec = LECTURES.find((l) => l.id === lectureId);
    queueEvent('lecture_view', `Перешёл(ла) к Дәріс #${lectureId}: ${lec?.titleKz ?? ''}`, {
      lectureId,
    });
    updateProgress(
      (prev) => ({
        ...prev,
        lastSection: 'lectures',
        lastLectureId: lectureId,
        lectureViews: {
          ...(prev.lectureViews ?? {}),
          [lectureId]: ((prev.lectureViews ?? {})[lectureId] ?? 0) + 1,
        },
      }),
      12000,
    );
    triggerGratitudeRef.current();
    scrollToTop();
  };

  const handleStartLectureQuiz = (lectureId: number) => {
    setMobileMenuOpen(false);
    setQuizInitialMode('practice');
    setQuizInitialFilter(lectureId);
    setQuizSessionNonce((n) => n + 1);
    setSection('quiz');
    queueEvent('quiz_start', `Начал(а) тест по Дәріс #${lectureId}`, { lectureId, mode: 'practice' });
    updateProgress((prev) => ({ ...prev, lastSection: 'quiz' }), 3500);
    scrollToTop();
  };

  const handleStartMockExam = () => {
    setMobileMenuOpen(false);
    setQuizInitialMode('exam');
    setQuizInitialFilter('all');
    setQuizSessionNonce((n) => n + 1);
    setSection('quiz');
    queueEvent('quiz_start', 'Запустил(а) пробный экзамен', { mode: 'exam' });
    updateProgress((prev) => ({ ...prev, lastSection: 'quiz' }), 2500);
    scrollToTop();
  };

  const handleOpenMistakes = () => {
    setMobileMenuOpen(false);
    setQuizInitialMode('mistakes');
    setQuizInitialFilter('all');
    setQuizSessionNonce((n) => n + 1);
    setSection('quiz');
    updateProgress((prev) => ({ ...prev, lastSection: 'quiz' }));
    scrollToTop();
  };

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    if (progressDirtyRef.current || pendingEventsRef.current.length > 0) {
      await flushSync(false);
    }
    await apiLogout();
    onSignedOut(null);
  };

  // WhatsApp gratitude popup tracker (0 extra server calls!):
  // - Never caught before: appears after 15 min of active study (seeded with server todayStudySeconds).
  // - Caught at least once (accepted or declined): cooldown expands to 5 hours!
  const gratitudeReadyRef = useRef<boolean>(false);
  const gratitudeLastShownRef = useRef<number>(0);
  const gratitudeIsPreviewRef = useRef<boolean>(false);
  const triggerGratitudeRef = useRef<() => void>(() => {});

  const recordStickerEvent = useCallback(
    (
      key: StickerStatKey,
      summary: string,
      eventType: string = 'sticker_event',
      immediateSync = false,
    ) => {
      queueEvent(eventType, summary, { stickerKey: key });
      updateProgress(
        (prev) => ({
          ...prev,
          stickerStats: {
            ...(prev.stickerStats ?? {}),
            [key]: ((prev.stickerStats ?? {})[key] ?? 0) + 1,
          },
        }),
        immediateSync ? 2000 : 12000,
      );
    },
    [queueEvent, updateProgress],
  );

  useEffect(() => {
    const activeKey = `ecosess_active_sec_${user.id}`;
    const lastKey = `ecosess_gratitude_last_${user.id}`;
    const legacyStatusKey = `ecosess_gratitude_status_${user.id}`;

    const readLastCaughtMs = (): number | null => {
      try {
        const direct = Number(window.localStorage.getItem(lastKey) || '0');
        if (Number.isFinite(direct) && direct > 0) return direct;

        const legacy = window.localStorage.getItem(legacyStatusKey);
        if (legacy && legacy.startsWith('dismissed:')) {
          const ts = Number(legacy.slice('dismissed:'.length));
          if (Number.isFinite(ts) && ts > 0) {
            window.localStorage.setItem(lastKey, String(ts));
            return ts;
          }
        }
        if (legacy === 'sent') {
          const now = Date.now();
          window.localStorage.setItem(lastKey, String(now));
          return now;
        }
      } catch {
        // ignore
      }

      const s = progressRef.current.stickerStats;
      const caughtOnServer =
        (s?.gratitudeShown ?? 0) > 0 ||
        (s?.gratitudeAccepted ?? 0) > 0 ||
        (s?.gratitudeDeclined ?? 0) > 0;
      if (caughtOnServer) {
        const now = Date.now();
        try {
          window.localStorage.setItem(lastKey, String(now));
        } catch {
          // ignore
        }
        return now;
      }
      return null;
    };

    const existingLastMs = readLastCaughtMs();
    if (existingLastMs) {
      gratitudeLastShownRef.current = existingLastMs;
    }

    let elapsed = Math.max(0, Math.round(initialTodayStudySeconds || 0));
    try {
      const saved = Number(window.localStorage.getItem(activeKey) || '0');
      if (Number.isFinite(saved) && saved > elapsed) elapsed = saved;
    } catch {
      // ignore
    }

    const checkEligibility = () => {
      if (gratitudeReadyRef.current) return;
      const lastMs = gratitudeLastShownRef.current || readLastCaughtMs();
      if (lastMs) {
        gratitudeLastShownRef.current = lastMs;
        if (Date.now() - lastMs >= GRATITUDE_REPEAT_COOLDOWN_MS) {
          gratitudeReadyRef.current = true;
        }
      } else if (elapsed >= GRATITUDE_THRESHOLD_SEC) {
        gratitudeReadyRef.current = true;
      }
    };

    checkEligibility();

    const tickId = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      if (Date.now() - lastInteractionRef.current > IDLE_CUTOFF_MS) return;

      if (!gratitudeLastShownRef.current) {
        elapsed += 5;
        try {
          window.localStorage.setItem(activeKey, String(elapsed));
        } catch {
          // ignore
        }
      }
      checkEligibility();
    }, 5000);

    return () => window.clearInterval(tickId);
  }, [user.id, initialTodayStudySeconds]);

  const handleUserNextAction = useCallback(() => {
    if (gratitudeReadyRef.current) {
      const now = Date.now();
      gratitudeReadyRef.current = false;
      gratitudeLastShownRef.current = now;
      gratitudeIsPreviewRef.current = false;
      try {
        window.localStorage.setItem(`ecosess_gratitude_last_${user.id}`, String(now));
      } catch {
        // ignore
      }
      setGratitudeOpen(true);
      recordStickerEvent(
        'gratitudeShown',
        'Появилась плашка благодарности Жантасу',
        'gratitude_shown',
        false,
      );
    }
  }, [recordStickerEvent, user.id]);

  useEffect(() => {
    triggerGratitudeRef.current = handleUserNextAction;
  }, [handleUserNextAction]);

  const handleGratitudeAccept = () => {
    setGratitudeOpen(false);
    if (gratitudeIsPreviewRef.current) {
      gratitudeIsPreviewRef.current = false;
      return;
    }
    const now = Date.now();
    gratitudeLastShownRef.current = now;
    try {
      window.localStorage.setItem(`ecosess_gratitude_last_${user.id}`, String(now));
      window.localStorage.removeItem(`ecosess_gratitude_status_${user.id}`);
    } catch {
      // ignore
    }
    recordStickerEvent(
      'gratitudeAccepted',
      `Нажал(а) «Написать Жантасу в WhatsApp» (${lang.toUpperCase()})`,
      'gratitude_click',
      true,
    );
  };

  const handleGratitudeDismiss = () => {
    setGratitudeOpen(false);
    if (gratitudeIsPreviewRef.current) {
      gratitudeIsPreviewRef.current = false;
      return;
    }
    const now = Date.now();
    gratitudeLastShownRef.current = now;
    try {
      window.localStorage.setItem(`ecosess_gratitude_last_${user.id}`, String(now));
      window.localStorage.removeItem(`ecosess_gratitude_status_${user.id}`);
    } catch {
      // ignore
    }
    recordStickerEvent(
      'gratitudeDeclined',
      'Отказался(ась) от благодарности → словил(а) кота «Ок бауырым»',
      'gratitude_decline',
      true,
    );
  };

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

  const shortFirstName = user.displayName.split(' ')[0] || user.username;
  const langChipLabel = langPref === 'dual' ? 'ҚАЗ+РУС' : langPref === 'kz' ? 'ҚАЗ' : 'РУС';

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F7] text-[#0F241D]">
      {/* Zero-loss auto-update banner shown for 1.6s right before soft reload */}
      {updatingNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md rounded-2xl border border-emerald-400/50 bg-[#0F241D]/95 text-emerald-100 px-4 py-3 shadow-2xl backdrop-blur-md flex items-center gap-2.5 text-xs font-bold"
        >
          <Loader2 className="w-4 h-4 animate-spin text-emerald-400 shrink-0" />
          <span>
            {lang === 'ru'
              ? 'Платформа обновилась. Прогресс сохранён, перезагружаем страницу...'
              : 'Платформа жаңартылды. Прогресің сақталды, бет жаңаруда...'}
          </span>
        </div>
      )}

      {/* Slim Single-Row Sticky Header (Uncluttered on Mobile!) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#DCE5E0]/90">
        <div className="max-w-[1480px] mx-auto px-3.5 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => navigateSection('lectures')}
            className="flex items-center gap-2 text-left group whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-sm shadow-emerald-600/25">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[15px] sm:text-lg font-black tracking-tight text-[#0F241D] group-hover:text-[#0B7A53] transition-colors">
                ЭкоСессия
              </span>
              <span className="text-[9.5px] sm:text-[10px] font-semibold text-slate-400 mt-0.5">
                made by Tursyn Zhantas
              </span>
            </span>
          </button>

          {/* Desktop Center Nav Pills */}
          <div className="hidden md:block">
            <AnimatedPillTabs<ViewSection>
              layoutId="main-header-tabs"
              activeId={section}
              onChange={(next) => navigateSection(next)}
              items={desktopTabItems}
            />
          </div>

          {/* Desktop Right Action */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <ShinyButton
              type="button"
              variant="emerald"
              onClick={handleStartMockExam}
              className="px-4 py-2 text-xs font-extrabold rounded-xl"
            >
              {lang === 'ru' ? 'Экзамен' : 'Сынақ'}
            </ShinyButton>
          </div>

          {/* Mobile Compact Controls (only 2 clean pills — zero clutter!) */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={cycleLangPref}
              aria-label={lang === 'ru' ? 'Сменить язык' : 'Тілді ауыстыру'}
              className="h-9 px-2.5 rounded-xl border border-[#DCE5E0] bg-[#F4F7F6] text-[11px] font-extrabold text-[#0B7A53] active:scale-95 transition-transform cursor-pointer"
            >
              {langChipLabel}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label="Профиль және мәзір"
              className={`h-9 pl-2.5 pr-2 rounded-xl border inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                mobileMenuOpen
                  ? 'border-[#0B7A53] bg-[#ECFDF5] text-[#065F46]'
                  : 'border-[#DCE5E0] bg-white text-[#0F241D]'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full shrink-0 ${
                  syncState === 'saved'
                    ? 'bg-emerald-500'
                    : syncState === 'syncing'
                      ? 'bg-amber-400 animate-pulse'
                      : 'bg-rose-500'
                }`}
              />
              <span className="max-w-[78px] truncate">{shortFirstName}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                  mobileMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Clean Slide-Down Profile & Quick Actions Sheet */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18 }}
              className="md:hidden overflow-hidden border-t border-[#DCE5E0] bg-white shadow-lg"
            >
              <div className="px-4 py-3.5 space-y-3">
                {/* User + Cloud Sync Row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#0F241D] truncate">
                      {user.displayName}
                    </div>
                    <div className="text-[11px] text-[#4A5F57]">@{user.username}</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold border ${
                        syncState === 'saved'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : syncState === 'syncing'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}
                    >
                      {syncState === 'saved' && <CloudCheck className="w-3.5 h-3.5" />}
                      {syncState === 'syncing' && <CloudUpload className="w-3.5 h-3.5 animate-pulse" />}
                      {syncState === 'offline' && <WifiOff className="w-3.5 h-3.5" />}
                      <span>
                        {syncState === 'saved'
                          ? lang === 'ru'
                            ? 'Сохранено'
                            : 'Сақталды'
                          : syncState === 'syncing'
                            ? lang === 'ru'
                              ? 'Сохраняем'
                              : 'Сақталуда'
                            : lang === 'ru'
                              ? 'Офлайн'
                              : 'Офлайн'}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setMobileMenuOpen(false)}
                      aria-label="Жабу"
                      className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Compact 3-pill Stats */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-[#F6F8F7] border border-[#DCE5E0] py-2 px-1">
                    <div className="text-[10px] text-[#4A5F57]">
                      {lang === 'ru' ? 'Лекции' : 'Дәріс'}
                    </div>
                    <div className="font-mono text-sm font-black text-[#0F241D] tabular-nums">
                      {progress.completedLectures.length}/{totalLectures}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F6F8F7] border border-[#DCE5E0] py-2 px-1">
                    <div className="text-[10px] text-[#4A5F57]">Тест</div>
                    <div className="font-mono text-sm font-black text-[#0B7A53] tabular-nums">
                      {progress.answeredCorrectIds.length}/{totalQuestions}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      progress.mistakeIds.length > 0 ? handleOpenMistakes() : handleStartMockExam()
                    }
                    className="rounded-xl bg-[#F6F8F7] border border-[#DCE5E0] py-2 px-1 cursor-pointer"
                  >
                    <div className="text-[10px] text-[#4A5F57]">
                      {progress.mistakeIds.length > 0
                        ? lang === 'ru'
                          ? 'Ошибки'
                          : 'Қателер'
                        : lang === 'ru'
                          ? 'Экзамен'
                          : 'Үздік'}
                    </div>
                    <div
                      className={`font-mono text-sm font-black tabular-nums ${
                        progress.mistakeIds.length > 0 ? 'text-rose-600' : 'text-[#0369A1]'
                      }`}
                    >
                      {progress.mistakeIds.length > 0
                        ? progress.mistakeIds.length
                        : progress.bestExamScore !== null
                          ? `${progress.bestExamScore}%`
                          : '—'}
                    </div>
                  </button>
                </div>

                {/* Language Selector */}
                <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#EDF2F0] p-1 border border-[#DCE5E0]">
                  {(['dual', 'kz', 'ru'] as const).map((pref) => (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => handleChangeLangPref(pref)}
                      className={`py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        langPref === pref
                          ? 'bg-white text-[#0B7A53] shadow-xs'
                          : 'text-[#4A5F57]'
                      }`}
                    >
                      {pref === 'dual' ? 'ҚАЗ + РУС' : pref === 'kz' ? 'Тек ҚАЗ' : 'Только РУС'}
                    </button>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleStartMockExam}
                    className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-[#0B7A53] text-white py-2.5 text-xs font-extrabold cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>
                      {lang === 'ru' ? 'Начать пробный экзамен' : 'Сынақ емтиханын бастау'}
                    </span>
                  </button>

                  {progress.mistakeIds.length > 0 && (
                    <button
                      type="button"
                      onClick={handleOpenMistakes}
                      className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 py-2 text-xs font-bold cursor-pointer"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'ru'
                          ? `Разобрать ошибки (${progress.mistakeIds.length})`
                          : `Қателерді қайталау (${progress.mistakeIds.length})`}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setErrorModalOpen(true);
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 text-amber-800 py-2.5 text-xs font-bold cursor-pointer"
                  >
                    <Bug className="w-3.5 h-3.5" />
                    <span>{lang === 'ru' ? 'Ошибка / SOS' : 'Қате / SOS'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 py-2.5 text-xs font-bold cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{lang === 'ru' ? 'Выйти' : 'Шығу'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Desktop-Only Slim Utility Strip (Hidden on phones to keep top uncluttered!) */}
      <div className="hidden md:block border-b border-[#DCE5E0] bg-white/85">
        <div className="max-w-[1480px] mx-auto px-6 lg:px-8 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-x-2.5 text-xs text-[#4A5F57] tabular-nums">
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
                  onClick={handleOpenMistakes}
                  className="text-[#C81E1E] font-bold hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  {lang === 'ru'
                    ? `Ошибки: ${progress.mistakeIds.length}`
                    : `Қателер: ${progress.mistakeIds.length}`}
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold border ${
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
                  ? lang === 'ru'
                    ? 'Сохранено'
                    : 'Сақталды'
                  : syncState === 'syncing'
                    ? lang === 'ru'
                      ? 'Сохраняем...'
                      : 'Сақталуда...'
                    : lang === 'ru'
                      ? 'Офлайн'
                      : 'Офлайн'}
              </span>
            </span>

            <button
              type="button"
              onClick={() => setErrorModalOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800 transition-colors cursor-pointer"
              title={lang === 'ru' ? 'Нашли ошибку? Отправить код Жантасу' : 'Қате болса — Жантасқа код жіберу'}
            >
              <Bug className="w-3.5 h-3.5" />
              <span>{lang === 'ru' ? 'Ошибка / SOS' : 'Қате / SOS'}</span>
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
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 px-2.5 py-1 text-[11px] font-bold text-slate-600 transition-colors cursor-pointer"
              title="Выйти из аккаунта"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{lang === 'ru' ? 'Выйти' : 'Шығу'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Study Workspace */}
      <main className="flex-1 max-w-[1480px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-3.5 sm:py-6">
        <motion.div
          key={section}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          {section === 'lectures' && (
            <LecturesView
              lang={lang}
              showRuHelper={showRuHelper}
              selectedLectureId={selectedLectureId}
              onSelectLecture={handleSelectLecture}
              progress={progress}
              onToggleCompleted={handleToggleLectureCompleted}
              onRecordAnswer={handleRecordAnswer}
              onOpenSimulation={handleOpenSimulation}
              onStartLectureQuiz={handleStartLectureQuiz}
              onStartMockExam={handleStartMockExam}
              onOpenMethodology={() => navigateSection('logic')}
              onStepChange={setLectureStep}
              onNextAction={handleUserNextAction}
            />
          )}

          {section === 'simulations' && (
            <Suspense fallback={<TabFallback />}>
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
                onStickerEvent={(k, s) => recordStickerEvent(k, s)}
              />
            </Suspense>
          )}

          {section === 'logic' && (
            <Suspense fallback={<TabFallback />}>
              <LogicVaultView
                lang={lang}
                showRuHelper={showRuHelper}
                masteredCardIds={progress.masteredCardIds ?? []}
                onToggleCardMastered={handleToggleCardMastered}
                onOpenLecture={handleOpenLecture}
                onNavigateSection={(next, sim) => navigateSection(next, sim)}
              />
            </Suspense>
          )}

          {section === 'quiz' && (
            <Suspense fallback={<TabFallback />}>
              <QuizEngineView
                key={user.id}
                lang={lang}
                showRuHelper={showRuHelper}
                initialMode={quizInitialMode}
                initialLectureFilter={quizInitialFilter}
                currentLectureId={selectedLectureId}
                sessionNonce={quizSessionNonce}
                progress={progress}
                onRecordAnswer={handleRecordAnswer}
                onFinishMockExam={handleFinishMockExam}
                onUpdateActiveQuiz={handleUpdateActiveQuiz}
                onOpenLecture={handleOpenLecture}
                onToggleLectureCompleted={handleToggleLectureCompleted}
                onNextAction={handleUserNextAction}
                onStickerEvent={(k, s) => recordStickerEvent(k, s)}
              />
            </Suspense>
          )}

          {section === 'admin' && isAdmin && (
            <Suspense fallback={<TabFallback />}>
              <AdminDashboardView
                currentUserId={user.id}
                onPreviewGratitude={() => {
                  gratitudeIsPreviewRef.current = true;
                  setGratitudeOpen(true);
                }}
              />
            </Suspense>
          )}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#DCE5E0] bg-white mt-8 pb-24 md:pb-6">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4A5F57]">
          <div className="space-y-1">
            <p className="font-extrabold text-[#0F241D]">
              made by Tursyn Zhantas · ЭкоСессия · Экология және тұрақты даму
            </p>
            <p className="text-[#4A5F57]">
              {lang === 'ru'
                ? `${totalLectures} лекций · ${totalQuestions} вопросов · Облачное автосохранение (${user.displayName})`
                : `${totalLectures} дәріс · ${totalQuestions} сұрақ · Серверде автоматты сақталады (${user.displayName})`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setErrorModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 px-3 py-2 text-xs font-bold text-amber-900 cursor-pointer shrink-0"
          >
            <Bug className="w-3.5 h-3.5" />
            <span>{lang === 'ru' ? 'Нашли ошибку? Отправить код' : 'Қате шықты ма? Код жіберу'}</span>
          </button>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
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

      <ChibiGreeter
        userId={user.id}
        displayName={user.displayName}
        lang={lang}
        onShown={(isFirst) =>
          recordStickerEvent(
            'chibiShown',
            isFirst
              ? 'Увидел(а) приветствие Чиби (1-й вход 100%)'
              : 'Выпало случайное приветствие Чиби (25% шанс)',
          )
        }
      />

      <GratitudePopup
        open={gratitudeOpen}
        lang={lang}
        onAcceptWhatsApp={handleGratitudeAccept}
        onDismiss={handleGratitudeDismiss}
      />

      <ErrorReportModal
        open={errorModalOpen}
        onClose={() => setErrorModalOpen(false)}
        contextSummary={currentPresence.activity}
        username={user.username}
      />
    </div>
  );
};
