import type { StudyProgress } from '../types/ecology';

export interface AuthUser {
  id: string;
  username: string;
  displayName: string;
  role: 'admin' | 'student';
  loginCount: number;
}

export interface UserStudyMetrics {
  totalStudySeconds: number;
  todayStudySeconds: number;
}

export interface PresencePayload {
  section: string;
  lectureId?: number;
  sim?: string;
  activity: string;
  isInQuiz: boolean;
  screenSize: string;
}

export interface TelemetryEvent {
  type: string;
  summary: string;
  meta?: Record<string, unknown>;
}

export interface AuthSessionResponse {
  ok: boolean;
  reason?: string;
  errorCode?: string;
  sessionId?: string;
  user?: AuthUser;
  progress?: StudyProgress | Record<string, unknown>;
  metrics?: UserStudyMetrics;
  buildVersion?: string;
}

export interface AdminSessionRow {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  role: 'admin' | 'student';
  deviceType: 'mobile' | 'tablet' | 'desktop';
  deviceLabel: string;
  osName: string;
  browserName: string;
  screenSize: string | null;
  ipAddress: string | null;
  geoCity: string | null;
  geoCountry: string | null;
  currentSection: string;
  currentLectureId: number | null;
  currentSim: string | null;
  currentActivity: string | null;
  isInQuiz: boolean;
  createdAt: string;
  lastSeenAt: string;
  revokedAt: string | null;
  isOnline: boolean;
}

export interface AdminUserRow {
  id: string;
  username: string;
  displayName: string;
  role: 'admin' | 'student';
  isActive: boolean;
  createdAt: string;
  lastLoginAt: string | null;
  loginCount: number;
  totalStudySeconds: number;
  todayStudySeconds: number;
  completedLecturesCount: number;
  answeredTotal: number;
  correctTotal: number;
  uniqueMasteredCount: number;
  wrongCount: number;
  masteredCardsCount: number;
  bestExamScore: number;
  progressUpdatedAt: string | null;
  progressJson: Partial<StudyProgress>;
  activeSessionsCount: number;
  isOnline: boolean;
  latestSession: {
    id: string;
    deviceType: string;
    deviceLabel: string;
    osName: string;
    browserName: string;
    screenSize: string | null;
    ipAddress: string | null;
    geoCity: string | null;
    geoCountry: string | null;
    currentSection: string;
    currentLectureId: number | null;
    currentSim: string | null;
    currentActivity: string | null;
    isInQuiz: boolean;
    lastSeenAt: string;
  } | null;
}

export interface AdminEventRow {
  id: number;
  userId: string | null;
  username: string | null;
  displayName: string | null;
  eventType: string;
  summary: string;
  meta: Record<string, unknown>;
  ipAddress: string | null;
  createdAt: string;
}

export interface AdminErrorRow {
  id: number;
  errorCode: string;
  userId: string | null;
  username: string | null;
  displayName: string | null;
  category: string;
  message: string;
  details: Record<string, unknown>;
  ipAddress: string | null;
  userAgent: string | null;
  resolved: boolean;
  createdAt: string;
}

export interface AdminDashboardData {
  ok: boolean;
  reason?: string;
  serverTime: string;
  summary: {
    onlineDevices: number;
    onlineUsers: number;
    totalUsers: number;
    studentUsers: number;
    openErrors: number;
    totalStudySecondsAll: number;
    totalAnsweredAll: number;
  };
  users: AdminUserRow[];
  sessions: AdminSessionRow[];
  events: AdminEventRow[];
  errors: AdminErrorRow[];
}

export function generateClientErrorCode(prefix = 'UI'): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, 'X');
  return `ECO-${prefix}-${rand}`;
}

export function getScreenSizeString(): string {
  if (typeof window === 'undefined') return 'unknown';
  return `${window.innerWidth}x${window.innerHeight}`;
}

export function formatErrorTicket(code: string, message: string, context?: string): string {
  const lines = [
    `EcoSession · Қате коды: ${code}`,
    `Себебі / Ошибка: ${message}`,
    `Экран: ${getScreenSizeString()} · ${new Date().toLocaleString('ru-RU')}`,
  ];
  if (context) lines.push(`Контекст: ${context}`);
  return lines.join('\n');
}

export async function apiMe(): Promise<AuthSessionResponse> {
  try {
    const res = await fetch('/api/auth/me', {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
    });
    return (await res.json()) as AuthSessionResponse;
  } catch {
    return { ok: false, reason: 'network_error', errorCode: generateClientErrorCode('NET') };
  }
}

export async function apiLogin(username: string, password: string): Promise<AuthSessionResponse> {
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username,
        password,
        screenSize: getScreenSizeString(),
      }),
    });
    return (await res.json()) as AuthSessionResponse;
  } catch {
    return { ok: false, reason: 'network_error', errorCode: generateClientErrorCode('NET') };
  }
}

export async function apiLogout(): Promise<void> {
  try {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'same-origin',
    });
  } catch {
    // Ignore logout network issues
  }
}

export async function apiSync(payload: {
  progress?: StudyProgress | null;
  presence: PresencePayload;
  studyDeltaSec: number;
  events: TelemetryEvent[];
}): Promise<{
  ok: boolean;
  reason?: string;
  totalStudySeconds?: number;
  todayStudySeconds?: number;
  buildVersion?: string;
}> {
  try {
    const res = await fetch('/api/sync', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return (await res.json()) as {
      ok: boolean;
      reason?: string;
      totalStudySeconds?: number;
      todayStudySeconds?: number;
      buildVersion?: string;
    };
  } catch {
    return { ok: false, reason: 'network_error' };
  }
}

export function apiBeaconSync(payload: {
  progress?: StudyProgress | null;
  presence: PresencePayload;
  studyDeltaSec: number;
  events: TelemetryEvent[];
}): void {
  if (typeof navigator === 'undefined' || typeof navigator.sendBeacon !== 'function') return;
  try {
    const blob = new Blob([JSON.stringify(payload)], { type: 'text/plain;charset=UTF-8' });
    navigator.sendBeacon('/api/sync', blob);
  } catch {
    // Ignore beacon failures
  }
}

export async function apiReportError(
  category: 'auth' | 'network' | 'runtime' | 'manual',
  message: string,
  details: Record<string, unknown> = {},
  existingCode?: string,
): Promise<{ ok: boolean; errorCode: string }> {
  const code = existingCode || generateClientErrorCode(category.slice(0, 3).toUpperCase());
  try {
    const res = await fetch('/api/error-report', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        errorCode: code,
        category,
        message,
        details: {
          ...details,
          screen: getScreenSizeString(),
          url: typeof window !== 'undefined' ? window.location.pathname : '',
        },
      }),
    });
    const data = (await res.json()) as { ok?: boolean; errorCode?: string };
    return { ok: Boolean(data.ok), errorCode: data.errorCode || code };
  } catch {
    return { ok: false, errorCode: code };
  }
}

export async function apiAdminDashboard(): Promise<AdminDashboardData | null> {
  try {
    const res = await fetch('/api/admin/dashboard', {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return (await res.json()) as AdminDashboardData;
  } catch {
    return null;
  }
}

export async function apiAdminAction(
  action:
    | 'create_user'
    | 'update_user'
    | 'delete_user'
    | 'reset_progress'
    | 'revoke_session'
    | 'revoke_user_sessions'
    | 'resolve_error',
  payload: Record<string, unknown>,
): Promise<{ ok: boolean; reason?: string; userId?: string }> {
  try {
    const res = await fetch('/api/admin/action', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, payload }),
    });
    return (await res.json()) as { ok: boolean; reason?: string; userId?: string };
  } catch {
    return { ok: false, reason: 'Ошибка сети при обращении к серверу' };
  }
}
