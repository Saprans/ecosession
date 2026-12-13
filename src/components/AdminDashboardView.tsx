import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  Award,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Edit3,
  Globe,
  KeyRound,
  Laptop,
  Loader2,
  Lock,
  Power,
  Radio,
  RefreshCw,
  RotateCcw,
  Shield,
  Smartphone,
  Sparkles,
  Tablet,
  Trash2,
  Unlock,
  UserPlus,
  Users,
  Wifi,
  X,
} from 'lucide-react';
import { LECTURES } from '../data/lectures';
import { QUIZ_QUESTIONS } from '../data/questions';
import type { StickerStats } from '../types/ecology';
import {
  apiAdminAction,
  apiAdminDashboard,
  type AdminDashboardData,
  type AdminUserRow,
} from '../utils/apiClient';
import {
  AnimatedPillTabs,
  BorderBeam,
  NumberTicker,
  ShinyButton,
  SpotlightCard,
} from './ui/MotionPrimitives';

type AdminTab = 'live' | 'students' | 'reactions' | 'accounts' | 'logs';

function readStickerStats(u: AdminUserRow): Required<StickerStats> {
  const s = u.progressJson?.stickerStats;
  return {
    chibiShown: Number(s?.chibiShown) || 0,
    speedShown: Number(s?.speedShown) || 0,
    gratitudeShown: Number(s?.gratitudeShown) || 0,
    gratitudeAccepted: Number(s?.gratitudeAccepted) || 0,
    gratitudeDeclined: Number(s?.gratitudeDeclined) || 0,
    happyCatShown: Number(s?.happyCatShown) || 0,
    puddingShown: Number(s?.puddingShown) || 0,
    facepalmShown: Number(s?.facepalmShown) || 0,
  };
}

function sumStickerStats(s: Required<StickerStats>): number {
  return (
    s.chibiShown +
    s.speedShown +
    s.gratitudeShown +
    s.gratitudeAccepted +
    s.gratitudeDeclined +
    s.happyCatShown +
    s.puddingShown +
    s.facepalmShown
  );
}

interface AdminDashboardViewProps {
  currentUserId: string;
  onPreviewGratitude?: () => void;
}

function formatDuration(seconds: number): string {
  if (!seconds || seconds < 60) return `${Math.max(0, Math.round(seconds || 0))}с`;
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins} мин`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return `${hrs}ч ${rem}м`;
}

function formatRelativeTime(iso: string | null | undefined): string {
  if (!iso) return 'никогда';
  const diffSec = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 45) return 'только что';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} мин назад`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} ч назад`;
  return `${Math.floor(diffSec / 86400)} дн назад`;
}

function computeReadiness(u: AdminUserRow): number {
  const lecPct = Math.min(1, u.completedLecturesCount / 15) * 40;
  const qPct = Math.min(1, u.uniqueMasteredCount / 105) * 45;
  const cardPct = Math.min(1, u.masteredCardsCount / 30) * 15;
  return Math.round(lecPct + qPct + cardPct);
}

const SECTION_LABELS: Record<string, string> = {
  lectures: 'Дәрістер (Лекции)',
  logic: 'Методика',
  simulations: 'Симулятор',
  quiz: 'Тест / Экзамен',
  admin: 'Админ-панель',
};

const QUESTION_TO_LECTURE = new Map<string, number>(QUIZ_QUESTIONS.map((q) => [q.id, q.lectureId]));

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  currentUserId,
  onPreviewGratitude,
}) => {
  const [tab, setTab] = useState<AdminTab>('live');
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [expandedUserId, setExpandedUserId] = useState<string | null>(null);

  // Create user form
  const [newUsername, setNewUsername] = useState('');
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState<'student' | 'admin'>('student');
  const [creating, setCreating] = useState(false);
  const [createdCreds, setCreatedCreds] = useState<{
    username: string;
    displayName: string;
    password: string;
  } | null>(null);
  const [copiedCreds, setCopiedCreds] = useState(false);

  // Edit user modal state
  const [editingUser, setEditingUser] = useState<AdminUserRow | null>(null);
  const [editUsername, setEditUsername] = useState('');
  const [editDisplayName, setEditDisplayName] = useState('');
  const [editPassword, setEditPassword] = useState('');
  const [editIsActive, setEditIsActive] = useState(true);
  const [editRevokeSessions, setEditRevokeSessions] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);

  const showToast = useCallback((type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 3200);
  }, []);

  const fetchDashboard = useCallback(async (silent = false) => {
    if (!silent) setRefreshing(true);
    const resp = await apiAdminDashboard();
    if (resp && resp.ok) {
      setData(resp);
    } else if (!silent) {
      showToast('err', 'Не удалось загрузить данные панели');
    }
    setLoading(false);
    setRefreshing(false);
  }, [showToast]);

  useEffect(() => {
    void fetchDashboard(false);
  }, [fetchDashboard]);

  // Vercel-friendly optional auto-refresh (30s ONLY while tab is visible AND toggled ON)
  useEffect(() => {
    if (!autoRefresh) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void fetchDashboard(true);
      }
    }, 30000);
    return () => window.clearInterval(id);
  }, [autoRefresh, fetchDashboard]);

  const lectureMap = useMemo(() => new Map(LECTURES.map((l) => [l.id, l])), []);

  const generateEasyPassword = () => {
    const base = (newUsername.trim() || 'eco').replace(/[^a-z0-9]/gi, '').toLowerCase().slice(0, 4) || 'eco';
    const num = Math.floor(100 + Math.random() * 900);
    setNewPassword(`${base}${num}`);
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    const res = await apiAdminAction('create_user', {
      username: newUsername.trim().toLowerCase(),
      displayName: newDisplayName.trim(),
      password: newPassword,
      role: newRole,
    });
    setCreating(false);
    if (!res.ok) {
      showToast('err', res.reason || 'Ошибка создания аккаунта');
      return;
    }
    setCreatedCreds({
      username: newUsername.trim().toLowerCase(),
      displayName: newDisplayName.trim(),
      password: newPassword,
    });
    setNewUsername('');
    setNewDisplayName('');
    setNewPassword('');
    setNewRole('student');
    showToast('ok', 'Аккаунт создан!');
    void fetchDashboard(true);
  };

  const copyCredentialsShare = async (u: string, name: string, pwd: string) => {
    const url = typeof window !== 'undefined' ? window.location.origin : '';
    const text = `EcoSession — доступ для ${name}\nСайт: ${url}\nЛогин: ${u}\nПароль: ${pwd}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCreds(true);
      window.setTimeout(() => setCopiedCreds(false), 2400);
    } catch {
      showToast('err', 'Не удалось скопировать');
    }
  };

  const openEditUser = (u: AdminUserRow) => {
    setEditingUser(u);
    setEditUsername(u.username);
    setEditDisplayName(u.displayName);
    setEditPassword('');
    setEditIsActive(u.isActive);
    setEditRevokeSessions(false);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    setSavingEdit(true);
    const res = await apiAdminAction('update_user', {
      userId: editingUser.id,
      username: editUsername.trim().toLowerCase(),
      displayName: editDisplayName.trim(),
      password: editPassword.trim() || undefined,
      isActive: editIsActive,
      revokeSessions: editRevokeSessions,
    });
    setSavingEdit(false);
    if (!res.ok) {
      showToast('err', res.reason || 'Ошибка сохранения');
      return;
    }
    setEditingUser(null);
    showToast('ok', 'Аккаунт обновлён');
    void fetchDashboard(true);
  };

  const handleDeleteUser = async (u: AdminUserRow) => {
    if (!window.confirm(`Удалить аккаунт @${u.username} (${u.displayName}) и весь его прогресс?`)) {
      return;
    }
    const res = await apiAdminAction('delete_user', { userId: u.id });
    if (!res.ok) {
      showToast('err', res.reason || 'Не удалось удалить');
      return;
    }
    showToast('ok', `Удалён @${u.username}`);
    void fetchDashboard(true);
  };

  const handleResetProgress = async (u: AdminUserRow) => {
    if (!window.confirm(`Сбросить весь учебный прогресс @${u.username} (${u.displayName})?`)) {
      return;
    }
    const res = await apiAdminAction('reset_progress', { userId: u.id });
    if (!res.ok) {
      showToast('err', res.reason || 'Ошибка сброса');
      return;
    }
    showToast('ok', `Прогресс @${u.username} сброшен`);
    void fetchDashboard(true);
  };

  const handleRevokeSession = async (sessionId: string) => {
    const res = await apiAdminAction('revoke_session', { sessionId });
    if (!res.ok) {
      showToast('err', 'Не удалось завершить сессию');
      return;
    }
    showToast('ok', 'Устройство отключено');
    void fetchDashboard(true);
  };

  const handleToggleResolveError = async (errorId: number, resolved: boolean) => {
    const res = await apiAdminAction('resolve_error', { errorId, resolved });
    if (!res.ok) {
      showToast('err', 'Не удалось обновить статус ошибки');
      return;
    }
    void fetchDashboard(true);
  };

  const getWeakLectures = (u: AdminUserRow): Array<{ lectureId: number; count: number }> => {
    const mistakes = Array.isArray(u.progressJson?.mistakeIds) ? u.progressJson.mistakeIds : [];
    const counts = new Map<number, number>();
    for (const qId of mistakes) {
      const lecId = QUESTION_TO_LECTURE.get(qId);
      if (lecId) counts.set(lecId, (counts.get(lecId) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([lectureId, count]) => ({ lectureId, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);
  };

  const DeviceIcon = ({ type }: { type: string }) => {
    if (type === 'mobile') return <Smartphone className="w-4 h-4 text-emerald-500" />;
    if (type === 'tablet') return <Tablet className="w-4 h-4 text-amber-500" />;
    return <Laptop className="w-4 h-4 text-sky-500" />;
  };

  if (loading && !data) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-500">
        <Loader2 className="w-7 h-7 animate-spin text-emerald-600" />
        <p className="text-sm font-semibold">Загружаем телеметрию и устройства...</p>
      </div>
    );
  }

  const summary = data?.summary ?? {
    onlineDevices: 0,
    onlineUsers: 0,
    totalUsers: 0,
    studentUsers: 0,
    openErrors: 0,
    totalStudySecondsAll: 0,
    totalAnsweredAll: 0,
  };

  const users = data?.users ?? [];
  const sessions = data?.sessions ?? [];
  const events = data?.events ?? [];
  const errors = data?.errors ?? [];

  const stickerOverview = (() => {
    const totals: Required<StickerStats> = {
      chibiShown: 0,
      speedShown: 0,
      gratitudeShown: 0,
      gratitudeAccepted: 0,
      gratitudeDeclined: 0,
      happyCatShown: 0,
      puddingShown: 0,
      facepalmShown: 0,
    };
    const perUser = users.map((u) => {
      const stats = readStickerStats(u);
      totals.chibiShown += stats.chibiShown;
      totals.speedShown += stats.speedShown;
      totals.gratitudeShown += stats.gratitudeShown;
      totals.gratitudeAccepted += stats.gratitudeAccepted;
      totals.gratitudeDeclined += stats.gratitudeDeclined;
      totals.happyCatShown += stats.happyCatShown;
      totals.puddingShown += stats.puddingShown;
      totals.facepalmShown += stats.facepalmShown;
      return { user: u, stats, total: sumStickerStats(stats) };
    });
    perUser.sort((a, b) => {
      if (b.total !== a.total) return b.total - a.total;
      if (a.user.role !== b.user.role) return a.user.role === 'student' ? -1 : 1;
      return a.user.displayName.localeCompare(b.user.displayName);
    });
    const reactionEvents = events.filter(
      (ev) => ev.eventType === 'sticker_event' || ev.eventType.startsWith('gratitude_'),
    );
    return {
      totals,
      totalAll: sumStickerStats(totals),
      perUser,
      reactionEvents,
    };
  })();

  return (
    <div className="space-y-5">
      {/* Toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className={`fixed top-16 right-4 z-50 rounded-2xl border px-4 py-2.5 text-xs font-bold shadow-xl backdrop-blur-md ${
              toast.type === 'ok'
                ? 'border-emerald-300 bg-emerald-950/90 text-emerald-200'
                : 'border-rose-300 bg-rose-950/90 text-rose-200'
            }`}
          >
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dark sleek Admin Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0b1210] p-5 sm:p-6 text-white shadow-xl">
        <BorderBeam colorFrom="#10b981" colorTo="#f59e0b" durationSec={10} />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-extrabold text-emerald-300">
              <Shield className="w-3.5 h-3.5" />
              <span>ADMIN CONTROL · ONLY FOR ZHANTAS</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
              Мониторинг EcoSession
            </h1>
            <p className="text-xs text-slate-400">
              Онлайн-устройства, IP, живые лекции, успеваемость и управление доступами ·{' '}
              <span className="text-emerald-400 font-semibold">made by Tursyn Zhantas</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onPreviewGratitude && (
              <button
                type="button"
                onClick={onPreviewGratitude}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 hover:bg-emerald-500/25 px-3 py-2 text-xs font-bold text-emerald-200 transition-colors cursor-pointer"
                title="Посмотреть, как выглядит 15-минутная плашка благодарности на текущем языке"
              >
                <span>💚 Тест плашки (15 мин)</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setAutoRefresh((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                autoRefresh
                  ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                  : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
              title="Экономит лимиты Vercel: опрос раз в 30 сек только при открытой вкладке"
            >
              <Radio className={`w-3.5 h-3.5 ${autoRefresh ? 'animate-pulse text-emerald-400' : ''}`} />
              <span>Авто 30с: {autoRefresh ? 'ВКЛ' : 'ВЫКЛ'}</span>
            </button>
            <button
              type="button"
              onClick={() => void fetchDashboard(false)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>Обновить</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="relative z-10 mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
              <span>Онлайн сейчас</span>
              <span className="flex h-2.5 w-2.5 relative">
                {summary.onlineDevices > 0 && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                    summary.onlineDevices > 0 ? 'bg-emerald-400' : 'bg-slate-600'
                  }`}
                />
              </span>
            </div>
            <div className="mt-1.5 text-2xl font-black text-white flex items-baseline gap-1.5">
              <NumberTicker value={summary.onlineDevices} />
              <span className="text-xs font-semibold text-emerald-400">
                устр. ({summary.onlineUsers} чел.)
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
              <span>Аккаунты</span>
              <Users className="w-3.5 h-3.5 text-sky-400" />
            </div>
            <div className="mt-1.5 text-2xl font-black text-white flex items-baseline gap-1.5">
              <NumberTicker value={summary.totalUsers} />
              <span className="text-xs font-semibold text-slate-400">
                ({summary.studentUsers} студ.)
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
              <span>Время учёбы</span>
              <Clock className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="mt-1.5 text-2xl font-black text-white flex items-baseline gap-1.5">
              <span>{formatDuration(summary.totalStudySecondsAll)}</span>
              <span className="text-xs font-semibold text-slate-400">
                · {summary.totalAnsweredAll} отв.
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
              <span>Ошибки / Коды</span>
              <AlertTriangle
                className={`w-3.5 h-3.5 ${summary.openErrors > 0 ? 'text-rose-400' : 'text-emerald-400'}`}
              />
            </div>
            <div className="mt-1.5 text-2xl font-black text-white flex items-baseline gap-1.5">
              <NumberTicker value={summary.openErrors} />
              <span className="text-xs font-semibold text-slate-400">открытых</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="overflow-x-auto no-scrollbar pb-1">
        <AnimatedPillTabs<AdminTab>
          layoutId="admin-tabs"
          activeId={tab}
          onChange={setTab}
          items={[
            {
              id: 'live',
              label: 'Онлайн и IP',
              icon: <Wifi className="w-3.5 h-3.5" />,
              badge: summary.onlineDevices,
            },
            {
              id: 'students',
              label: 'Успеваемость',
              icon: <BarChart3 className="w-3.5 h-3.5" />,
              badge: users.length,
            },
            {
              id: 'reactions',
              label: 'Плашки и мемы',
              icon: <Sparkles className="w-3.5 h-3.5" />,
              badge: stickerOverview.totalAll || undefined,
            },
            {
              id: 'accounts',
              label: 'Аккаунты',
              icon: <KeyRound className="w-3.5 h-3.5" />,
            },
            {
              id: 'logs',
              label: 'Ошибки и логи',
              icon: <Activity className="w-3.5 h-3.5" />,
              badge: summary.openErrors || undefined,
            },
          ]}
        />
      </div>

      {/* TAB 1: LIVE ONLINE & DEVICES */}
      {tab === 'live' && (
        <div className="space-y-3">
          {sessions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Пока нет активных сессий.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {sessions.map((s) => {
                const lec = s.currentLectureId ? lectureMap.get(s.currentLectureId) : null;
                const isRevoked = Boolean(s.revokedAt);
                return (
                  <SpotlightCard
                    key={s.id}
                    className={`p-4 ${
                      s.isOnline
                        ? 'border-emerald-300/90 ring-1 ring-emerald-500/20'
                        : isRevoked
                          ? 'opacity-60 border-slate-200'
                          : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                            s.isOnline
                              ? 'bg-emerald-50 border-emerald-200'
                              : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <DeviceIcon type={s.deviceType} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-extrabold text-sm text-slate-900 truncate">
                              {s.displayName}
                            </span>
                            <span className="text-[11px] font-mono text-slate-400">@{s.username}</span>
                            {s.isOnline ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-extrabold">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                ONLINE
                              </span>
                            ) : isRevoked ? (
                              <span className="rounded-full bg-slate-200 text-slate-600 px-2 py-0.5 text-[10px] font-bold">
                                ОТКЛЮЧЁН
                              </span>
                            ) : (
                              <span className="rounded-full bg-slate-100 text-slate-600 px-2 py-0.5 text-[10px] font-semibold">
                                {formatRelativeTime(s.lastSeenAt)}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-500 truncate mt-0.5">
                            {s.deviceLabel} {s.screenSize ? `· ${s.screenSize}` : ''}
                          </div>
                        </div>
                      </div>

                      {!isRevoked && (
                        <button
                          type="button"
                          onClick={() => void handleRevokeSession(s.id)}
                          title="Завершить сессию (кикнуть устройство)"
                          className="shrink-0 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 p-1.5 text-rose-600 transition-colors cursor-pointer"
                        >
                          <Power className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Current Activity Box */}
                    <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200/80 p-2.5 space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-bold text-slate-700">
                          {SECTION_LABELS[s.currentSection] || s.currentSection}
                        </span>
                        {s.isInQuiz && (
                          <span className="rounded-md bg-amber-100 text-amber-800 border border-amber-200 px-1.5 py-0.5 text-[10px] font-extrabold">
                            СЕЙЧАС В ТЕСТЕ
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-slate-900">
                        {s.currentActivity || (lec ? `Дәріс ${lec.id}: ${lec.titleKz}` : 'Просмотр сайта')}
                      </div>
                      {lec && (
                        <div className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                          <BookOpen className="w-3 h-3 shrink-0" />
                          <span className="truncate">
                            Дәріс #{lec.id} — {lec.titleKz}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* IP & Geo */}
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                      <div className="inline-flex items-center gap-1.5 font-mono">
                        <Globe className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-semibold text-slate-700">
                          {s.ipAddress || '—'}
                        </span>
                        {(s.geoCity || s.geoCountry) && (
                          <span className="font-sans text-slate-500">
                            ({[s.geoCity, s.geoCountry].filter(Boolean).join(', ')})
                          </span>
                        )}
                      </div>
                      <span>Вход: {formatRelativeTime(s.createdAt)}</span>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: STUDENT PERFORMANCE & MAX METRICS */}
      {tab === 'students' && (
        <div className="space-y-3.5">
          {users.map((u) => {
            const readiness = computeReadiness(u);
            const accuracy =
              u.answeredTotal > 0 ? Math.round((u.correctTotal / u.answeredTotal) * 100) : 0;
            const completedSet = new Set(u.progressJson?.completedLectures ?? []);
            const lectureTime = u.progressJson?.lectureTimeSec ?? {};
            const lectureViews = u.progressJson?.lectureViews ?? {};
            const weakLectures = getWeakLectures(u);
            const examHistory = u.progressJson?.examHistory ?? [];
            const simsUsed = u.progressJson?.simulatorsUsed ?? [];
            const isExpanded = expandedUserId === u.id;

            return (
              <SpotlightCard
                key={u.id}
                className={`p-4 sm:p-5 ${u.isOnline ? 'border-emerald-300' : 'border-slate-200'}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-black text-base ${
                        u.role === 'admin'
                          ? 'bg-slate-900 text-amber-300'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {u.displayName.slice(0, 1).toUpperCase()}
                      {u.isOnline && (
                        <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-black text-base text-slate-900">{u.displayName}</span>
                        <span className="font-mono text-xs text-slate-400">@{u.username}</span>
                        {u.role === 'admin' && (
                          <span className="rounded-md bg-slate-900 text-amber-300 px-1.5 py-0.5 text-[10px] font-bold">
                            ADMIN
                          </span>
                        )}
                        {!u.isActive && (
                          <span className="rounded-md bg-rose-100 text-rose-700 px-1.5 py-0.5 text-[10px] font-bold">
                            БЛОК
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 truncate">
                        {u.latestSession?.currentActivity
                          ? `Сейчас: ${u.latestSession.currentActivity}`
                          : u.lastLoginAt
                            ? `Последний вход: ${formatRelativeTime(u.lastLoginAt)}`
                            : 'Ещё не заходил(а)'}
                      </div>
                    </div>
                  </div>

                  {/* Readiness pill + expand toggle */}
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                        Готовность
                      </div>
                      <div className="text-lg font-black text-emerald-700 tabular-nums">
                        {readiness}%
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpandedUserId(isExpanded ? null : u.id)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Свернуть' : 'Детали'}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-3.5 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                    style={{ width: `${readiness}%` }}
                  />
                </div>

                {/* Compact Metrics Strip */}
                <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                    <div className="text-[10px] font-bold text-slate-400">Лекции</div>
                    <div className="text-sm font-black text-slate-900">
                      {u.completedLecturesCount} / 15
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                    <div className="text-[10px] font-bold text-slate-400">Освоено тестов</div>
                    <div className="text-sm font-black text-slate-900">
                      {u.uniqueMasteredCount} / 105
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                    <div className="text-[10px] font-bold text-slate-400">Точность</div>
                    <div className="text-sm font-black text-emerald-700">
                      {accuracy}%{' '}
                      <span className="text-[10px] font-semibold text-slate-400">
                        ({u.answeredTotal})
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                    <div className="text-[10px] font-bold text-slate-400">Ошибки</div>
                    <div className={`text-sm font-black ${u.wrongCount > 0 ? 'text-rose-600' : 'text-slate-900'}`}>
                      {u.wrongCount}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                    <div className="text-[10px] font-bold text-slate-400">Карточки / Экзамен</div>
                    <div className="text-sm font-black text-slate-900">
                      {u.masteredCardsCount}/30 · {u.bestExamScore || 0}%
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                    <div className="text-[10px] font-bold text-slate-400">Время (сегодня)</div>
                    <div className="text-sm font-black text-slate-900">
                      {formatDuration(u.totalStudySeconds)}{' '}
                      <span className="text-[10px] font-semibold text-emerald-600">
                        ({formatDuration(u.todayStudySeconds)})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expanded deep dive */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 pt-4 border-t border-slate-200 space-y-4">
                        {/* 15 Lectures Matrix */}
                        <div>
                          <div className="text-xs font-extrabold text-slate-700 mb-2">
                            Карта 15 лекций (зелёная — пройдена, янтарная — читает сейчас, синяя — открывала)
                          </div>
                          <div className="grid grid-cols-5 lg:grid-cols-[repeat(15,minmax(0,1fr))] gap-1.5">
                            {LECTURES.map((lec) => {
                              const done = completedSet.has(lec.id);
                              const isCurrent = u.latestSession?.currentLectureId === lec.id;
                              const secs = Number((lectureTime as Record<string, number>)[lec.id] || 0);
                              const views = Number((lectureViews as Record<string, number>)[lec.id] || 0);
                              return (
                                <div
                                  key={lec.id}
                                  title={`Дәріс ${lec.id}: ${lec.titleKz} · Просмотров: ${views} · Время: ${formatDuration(secs)}`}
                                  className={`rounded-xl p-1.5 text-center border text-[11px] font-extrabold ${
                                    done
                                      ? 'bg-emerald-500 text-white border-emerald-600'
                                      : isCurrent
                                        ? 'bg-amber-100 text-amber-900 border-amber-400 ring-2 ring-amber-300/60'
                                        : views > 0
                                          ? 'bg-sky-50 text-sky-800 border-sky-200'
                                          : 'bg-slate-50 text-slate-400 border-slate-200'
                                  }`}
                                >
                                  <div>{lec.id}</div>
                                  {secs > 0 && (
                                    <div className="text-[9px] font-semibold opacity-80">
                                      {Math.max(1, Math.round(secs / 60))}м
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {/* Weak topics */}
                          <div className="rounded-2xl bg-rose-50/60 border border-rose-200/70 p-3.5">
                            <div className="text-xs font-extrabold text-rose-900 mb-2">
                              Слабые темы (где сейчас ошибки)
                            </div>
                            {weakLectures.length === 0 ? (
                              <p className="text-xs text-slate-500">Ошибок пока нет — всё чисто!</p>
                            ) : (
                              <div className="space-y-1.5">
                                {weakLectures.map((w) => {
                                  const l = lectureMap.get(w.lectureId);
                                  return (
                                    <div
                                      key={w.lectureId}
                                      className="flex items-center justify-between text-xs bg-white rounded-xl px-2.5 py-1.5 border border-rose-100"
                                    >
                                      <span className="font-semibold text-slate-800 truncate">
                                        Дәріс {w.lectureId}: {l?.titleKz}
                                      </span>
                                      <span className="font-extrabold text-rose-600 shrink-0 ml-2">
                                        {w.count} ош.
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>

                          {/* Recent exams & simulators */}
                          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2.5">
                            <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                              <Award className="w-3.5 h-3.5 text-amber-500" />
                              <span>Последние экзамены ({examHistory.length})</span>
                            </div>
                            {examHistory.length === 0 ? (
                              <p className="text-xs text-slate-500">Пробный экзамен ещё не сдан.</p>
                            ) : (
                              <div className="space-y-1">
                                {examHistory.slice(0, 4).map((h, i) => (
                                  <div
                                    key={`${h.date}-${i}`}
                                    className="flex items-center justify-between text-xs bg-white rounded-xl px-2.5 py-1.5 border border-slate-200/70"
                                  >
                                    <span className="text-slate-500">{h.date}</span>
                                    <span className="font-extrabold text-slate-900">
                                      {h.correct}/{h.total} ({h.percentage}% · {h.grade})
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                            {simsUsed.length > 0 && (
                              <div className="pt-1 flex flex-wrap gap-1">
                                {simsUsed.map((sim) => (
                                  <span
                                    key={sim}
                                    className="rounded-lg bg-emerald-100/80 text-emerald-800 px-2 py-0.5 text-[10px] font-bold"
                                  >
                                    Симулятор: {sim}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Quick actions */}
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => openEditUser(u)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Изменить логин / пароль</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleResetProgress(u)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-800 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Сбросить прогресс</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            );
          })}
        </div>
      )}

      {/* TAB 3: ACCOUNT MANAGEMENT CRUD */}
      {tab === 'accounts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Create Account Form */}
          <SpotlightCard className="lg:col-span-5 p-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <UserPlus className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">Создать новый аккаунт</h2>
                <p className="text-[11px] text-slate-500">Выдаётся только админом</p>
              </div>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  Имя (как будет видно на сайте)
                </label>
                <input
                  type="text"
                  required
                  value={newDisplayName}
                  onChange={(e) => setNewDisplayName(e.target.value)}
                  placeholder="Например: Аружан"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  Логин (латиницей)
                </label>
                <input
                  type="text"
                  required
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="aruzhan"
                  autoCapitalize="none"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-mono font-semibold focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-bold text-slate-500">Пароль</label>
                  <button
                    type="button"
                    onClick={generateEasyPassword}
                    className="text-[11px] font-bold text-emerald-600 hover:text-emerald-700 cursor-pointer"
                  >
                    Сгенерировать лёгкий
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="aru123"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-mono font-semibold focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Роль</label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as 'student' | 'admin')}
                  className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold focus:border-emerald-500 focus:bg-white focus:outline-none"
                >
                  <option value="student">Студент (обычный доступ)</option>
                  <option value="admin">Администратор</option>
                </select>
              </div>

              <ShinyButton type="submit" disabled={creating} className="w-full h-11">
                {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
                <span>Создать аккаунт</span>
              </ShinyButton>
            </form>

            {createdCreds && (
              <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 space-y-2">
                <div className="text-xs font-extrabold text-emerald-900">
                  Готово! Перешли данные {createdCreds.displayName}:
                </div>
                <div className="font-mono text-xs text-slate-800 bg-white rounded-xl p-2.5 border border-emerald-100">
                  Логин: <strong>{createdCreds.username}</strong>
                  <br />
                  Пароль: <strong>{createdCreds.password}</strong>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    void copyCredentialsShare(
                      createdCreds.username,
                      createdCreds.displayName,
                      createdCreds.password,
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  {copiedCreds ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCreds ? 'Скопировано!' : 'Скопировать приглашение'}</span>
                </button>
              </div>
            )}
          </SpotlightCard>

          {/* Existing Users List */}
          <div className="lg:col-span-7 space-y-2.5">
            {users.map((u) => (
              <div
                key={u.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-extrabold text-sm text-slate-900">{u.displayName}</span>
                    <span className="font-mono text-xs text-slate-500">@{u.username}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${
                        u.role === 'admin'
                          ? 'bg-slate-900 text-amber-300'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {u.role === 'admin' ? 'ADMIN' : 'STUDENT'}
                    </span>
                    {!u.isActive && (
                      <span className="rounded-md bg-rose-100 text-rose-700 px-1.5 py-0.5 text-[10px] font-bold">
                        ЗАБЛОКИРОВАН
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Входов: {u.loginCount} · Активных устройств: {u.activeSessionsCount} · Лекций: {u.completedLecturesCount}/15
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditUser(u)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Изменить</span>
                  </button>
                  {u.id !== currentUserId && (
                    <button
                      type="button"
                      onClick={() => void handleDeleteUser(u)}
                      className="inline-flex items-center justify-center rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 p-2 text-rose-600 cursor-pointer"
                      title="Удалить аккаунт"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ERROR CODES & ACTIVITY LOGS */}
      {tab === 'logs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Error reports inbox */}
          <div className="lg:col-span-6 space-y-2.5">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span>Коды ошибок ({errors.length})</span>
            </h3>
            {errors.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-500">
                Ошибок нет — всё работает чисто!
              </div>
            ) : (
              errors.map((err) => (
                <div
                  key={err.id}
                  className={`rounded-2xl border p-3.5 space-y-1.5 ${
                    err.resolved
                      ? 'border-slate-200 bg-slate-50/70 opacity-70'
                      : 'border-amber-200 bg-white shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-xs font-black text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-2 py-0.5">
                        {err.errorCode}
                      </span>
                      <span className="text-[10px] font-bold uppercase text-slate-400">
                        {err.category}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleToggleResolveError(err.id, !err.resolved)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold cursor-pointer ${
                        err.resolved
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-800'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{err.resolved ? 'Решено' : 'Отметить'}</span>
                    </button>
                  </div>
                  <div className="text-xs font-bold text-slate-900">{err.message}</div>
                  <div className="text-[11px] text-slate-500 flex flex-wrap gap-x-3 gap-y-0.5">
                    <span>Кто: {err.displayName || err.username || 'Гость'}</span>
                    <span>IP: {err.ipAddress || '—'}</span>
                    <span>{formatRelativeTime(err.createdAt)}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Live Activity Feed */}
          <div className="lg:col-span-6 space-y-2.5">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-600" />
              <span>Лента действий ({events.length})</span>
            </h3>
            <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 max-h-[540px] overflow-y-auto">
              {events.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500">Пока нет событий.</div>
              ) : (
                events.map((ev) => (
                  <div key={ev.id} className="p-3 flex items-start justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900">
                        {ev.displayName || ev.username || 'Система'}{' '}
                        <span className="font-normal text-slate-600">— {ev.summary}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5 font-mono">
                        {ev.eventType} {ev.ipAddress ? `· ${ev.ipAddress}` : ''}
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-400 shrink-0">
                      {formatRelativeTime(ev.createdAt)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB: STICKERS, POPUPS & GRATITUDE REACTIONS */}
      {tab === 'reactions' && (
        <div className="space-y-4">
          {/* Top KPI Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3">
              <div className="text-[11px] font-bold text-emerald-800">WhatsApp 💚</div>
              <div className="mt-1 text-2xl font-black text-emerald-950">
                <NumberTicker value={stickerOverview.totals.gratitudeAccepted} />
              </div>
              <div className="text-[10px] font-semibold text-emerald-700/80">Нажали написать</div>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-3">
              <div className="text-[11px] font-bold text-rose-800">Ок бауырым 😼</div>
              <div className="mt-1 text-2xl font-black text-rose-950">
                <NumberTicker value={stickerOverview.totals.gratitudeDeclined} />
              </div>
              <div className="text-[10px] font-semibold text-rose-700/80">Отказались от письма</div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3">
              <div className="text-[11px] font-bold text-amber-800">Спид &gt;20с 👀</div>
              <div className="mt-1 text-2xl font-black text-amber-950">
                <NumberTicker value={stickerOverview.totals.speedShown} />
              </div>
              <div className="text-[10px] font-semibold text-amber-700/80">Зависли на тесте</div>
            </div>

            <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-3">
              <div className="text-[11px] font-bold text-teal-800">Чиби 👋</div>
              <div className="mt-1 text-2xl font-black text-teal-950">
                <NumberTicker value={stickerOverview.totals.chibiShown} />
              </div>
              <div className="text-[10px] font-semibold text-teal-700/80">Приветствий на экране</div>
            </div>

            <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-3">
              <div className="text-[11px] font-bold text-orange-800">Пудинг 🍮</div>
              <div className="mt-1 text-2xl font-black text-orange-950">
                <NumberTicker value={stickerOverview.totals.puddingShown} />
              </div>
              <div className="text-[10px] font-semibold text-orange-700/80">60–79% / шок в сим.</div>
            </div>

            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-3">
              <div className="text-[11px] font-bold text-indigo-800">Фейспалм 🤦‍♂️</div>
              <div className="mt-1 text-2xl font-black text-indigo-950">
                <NumberTicker value={stickerOverview.totals.facepalmShown} />
              </div>
              <div className="text-[10px] font-semibold text-indigo-700/80">&lt;60% / ШРС = 0</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>
                💌 15-мин плашка показана:{' '}
                <strong className="text-slate-900">{stickerOverview.totals.gratitudeShown}</strong>
              </span>
              <span>
                😻 Довольный кот (≥80%):{' '}
                <strong className="text-slate-900">{stickerOverview.totals.happyCatShown}</strong>
              </span>
              <span>
                ✨ Всего реакций:{' '}
                <strong className="text-slate-900">{stickerOverview.totalAll}</strong>
              </span>
            </div>
            <span className="text-[11px] text-slate-400">
              Счётчики копятся навсегда у каждого аккаунта
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Per-student breakdown */}
            <div className="lg:col-span-7 space-y-2.5">
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Кто что поймал и что нажал ({stickerOverview.perUser.length})</span>
              </h2>

              {stickerOverview.perUser.map(({ user: u, stats, total }) => {
                const badges: Array<{
                  key: string;
                  label: string;
                  count: number;
                  activeCls: string;
                }> = [
                  {
                    key: 'chibi',
                    label: '👋 Чиби',
                    count: stats.chibiShown,
                    activeCls: 'border-teal-200 bg-teal-50 text-teal-900',
                  },
                  {
                    key: 'speed',
                    label: '👀 Спид >20с',
                    count: stats.speedShown,
                    activeCls: 'border-amber-200 bg-amber-50 text-amber-900',
                  },
                  {
                    key: 'gratShown',
                    label: '💌 Плашка 15м',
                    count: stats.gratitudeShown,
                    activeCls: 'border-sky-200 bg-sky-50 text-sky-900',
                  },
                  {
                    key: 'gratAcc',
                    label: '💚 WhatsApp',
                    count: stats.gratitudeAccepted,
                    activeCls: 'border-emerald-300 bg-emerald-50 text-emerald-900',
                  },
                  {
                    key: 'gratDec',
                    label: '😼 Ок бауырым',
                    count: stats.gratitudeDeclined,
                    activeCls: 'border-rose-300 bg-rose-50 text-rose-900',
                  },
                  {
                    key: 'happyCat',
                    label: '😻 Кот ≥80%',
                    count: stats.happyCatShown,
                    activeCls: 'border-emerald-200 bg-emerald-50/70 text-emerald-900',
                  },
                  {
                    key: 'pudding',
                    label: '🍮 Пудинг',
                    count: stats.puddingShown,
                    activeCls: 'border-orange-200 bg-orange-50 text-orange-900',
                  },
                  {
                    key: 'facepalm',
                    label: '🤦‍♂️ Фейспалм',
                    count: stats.facepalmShown,
                    activeCls: 'border-indigo-200 bg-indigo-50 text-indigo-900',
                  },
                ];

                return (
                  <SpotlightCard key={u.id} className="p-3.5 sm:p-4 border-slate-200">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-extrabold text-sm text-slate-900">
                            {u.displayName}
                          </span>
                          <span className="text-[11px] font-mono text-slate-400">
                            @{u.username}
                          </span>
                          {u.role === 'admin' && (
                            <span className="rounded-full bg-amber-100 text-amber-800 px-2 py-0.5 text-[10px] font-extrabold">
                              ADMIN
                            </span>
                          )}
                          <span className="rounded-full bg-slate-100 text-slate-600 px-2 py-0.5 text-[10px] font-bold">
                            Всего: {total}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {stats.gratitudeAccepted > 0 && (
                          <span className="rounded-full border border-emerald-300 bg-emerald-100 text-emerald-900 px-2.5 py-0.5 text-[11px] font-extrabold">
                            💚 Написал(а) в WhatsApp ({stats.gratitudeAccepted})
                          </span>
                        )}
                        {stats.gratitudeDeclined > 0 && (
                          <span className="rounded-full border border-rose-300 bg-rose-100 text-rose-900 px-2.5 py-0.5 text-[11px] font-extrabold">
                            😼 Ок бауырым ({stats.gratitudeDeclined})
                          </span>
                        )}
                        {stats.gratitudeAccepted === 0 &&
                          stats.gratitudeDeclined === 0 &&
                          stats.gratitudeShown > 0 && (
                            <span className="rounded-full border border-amber-300 bg-amber-50 text-amber-900 px-2.5 py-0.5 text-[11px] font-bold">
                              💌 Видел(а) плашку ({stats.gratitudeShown})
                            </span>
                          )}
                        {stats.gratitudeAccepted === 0 &&
                          stats.gratitudeDeclined === 0 &&
                          stats.gratitudeShown === 0 && (
                            <span className="rounded-full bg-slate-100 text-slate-500 px-2.5 py-0.5 text-[11px] font-semibold">
                              ⏳ 15-мин плашка ещё не вышла
                            </span>
                          )}
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                      {badges.map((b) => (
                        <div
                          key={b.key}
                          className={`flex items-center justify-between rounded-xl border px-2.5 py-1.5 text-[11px] ${
                            b.count > 0
                              ? `${b.activeCls} font-bold`
                              : 'border-slate-100 bg-slate-50/70 text-slate-400 font-medium'
                          }`}
                        >
                          <span className="truncate">{b.label}</span>
                          <span className="ml-1.5 font-mono font-extrabold tabular-nums">
                            {b.count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>

            {/* Live Reactions & Clicks Feed */}
            <div className="lg:col-span-5 space-y-2.5">
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-600" />
                <span>Лента плашек и нажатий ({stickerOverview.reactionEvents.length})</span>
              </h2>

              <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 max-h-[680px] overflow-y-auto">
                {stickerOverview.reactionEvents.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500 space-y-1.5">
                    <p className="font-bold text-slate-700">Пока нет свежих событий</p>
                    <p>
                      Как только кому-то выпадет Чиби, Спид, Пудинг, Фейспалм или кто-то нажмёт
                      кнопку на 15-минутной плашке благодарности — всё сразу появится здесь.
                    </p>
                  </div>
                ) : (
                  stickerOverview.reactionEvents.map((ev) => {
                    const pill =
                      ev.eventType === 'gratitude_click'
                        ? { text: 'WHATSAPP 💚', cls: 'bg-emerald-100 text-emerald-800' }
                        : ev.eventType === 'gratitude_decline'
                          ? { text: 'ОТКАЗ 😼', cls: 'bg-rose-100 text-rose-800' }
                          : ev.eventType === 'gratitude_shown'
                            ? { text: '15 МИН 💌', cls: 'bg-amber-100 text-amber-800' }
                            : { text: 'СТИКЕР ✨', cls: 'bg-sky-100 text-sky-800' };

                    return (
                      <div key={ev.id} className="px-3.5 py-2.5 flex items-start justify-between gap-2">
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${pill.cls}`}
                            >
                              {pill.text}
                            </span>
                            <span className="text-xs font-extrabold text-slate-900">
                              {ev.displayName || ev.username || 'Гость'}
                            </span>
                          </div>
                          <div className="text-xs text-slate-700 leading-snug">{ev.summary}</div>
                        </div>
                        <span className="text-[10px] font-semibold text-slate-400 shrink-0 pt-0.5">
                          {formatRelativeTime(ev.createdAt)}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Account Modal */}
      <AnimatePresence>
        {editingUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-sm p-3 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setEditingUser(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-extrabold text-slate-900">
                  Редактировать @{editingUser.username}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-3.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Имя</label>
                  <input
                    type="text"
                    required
                    value={editDisplayName}
                    onChange={(e) => setEditDisplayName(e.target.value)}
                    className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Логин</label>
                  <input
                    type="text"
                    required
                    value={editUsername}
                    onChange={(e) => setEditUsername(e.target.value)}
                    className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-mono font-semibold focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    Новый пароль (оставь пустым, если не меняешь)
                  </label>
                  <input
                    type="text"
                    value={editPassword}
                    onChange={(e) => setEditPassword(e.target.value)}
                    placeholder="Новый пароль..."
                    className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-mono font-semibold focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                </div>

                {editingUser.id !== currentUserId && (
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                      {editIsActive ? (
                        <Unlock className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Lock className="w-4 h-4 text-rose-600" />
                      )}
                      <span>{editIsActive ? 'Доступ разрешён' : 'Доступ заблокирован (503)'}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditIsActive((v) => !v)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                        editIsActive
                          ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                          : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                      }`}
                    >
                      {editIsActive ? 'Заблокировать' : 'Разблокировать'}
                    </button>
                  </div>
                )}

                <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editRevokeSessions}
                    onChange={(e) => setEditRevokeSessions(e.target.checked)}
                    className="rounded border-slate-300 text-emerald-600"
                  />
                  <span>Выкинуть со всех устройств после сохранения</span>
                </label>

                <div className="flex gap-2 pt-2">
                  <ShinyButton type="submit" disabled={savingEdit} className="flex-1 h-11">
                    {savingEdit ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                    <span>Сохранить</span>
                  </ShinyButton>
                  <button
                    type="button"
                    onClick={() => setEditingUser(null)}
                    className="rounded-xl border border-slate-200 px-4 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    Отмена
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
