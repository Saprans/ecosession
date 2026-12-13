import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { StudyProgress } from './types/ecology';
import { apiMe, type AuthSessionResponse, type AuthUser } from './utils/apiClient';
import { AccessGateView } from './components/AccessGateView';
import { lazyWithRetry } from './utils/lazyWithRetry';

// Lazy-load the entire study workspace ONLY after server authentication succeeds.
// Unauthenticated visitors and bots never download lectures/questions JS bundles!
const StudyWorkspace = lazyWithRetry(() =>
  import('./components/StudyWorkspace').then((m) => ({ default: m.StudyWorkspace })),
);

function hasSessionHintCookie(): boolean {
  if (typeof document === 'undefined') return false;
  return document.cookie.split(';').some((part) => part.trim() === 'ecosess_has=1');
}

export default function App() {
  const [authState, setAuthState] = useState<'loading' | 'unauth' | 'auth'>(() =>
    hasSessionHintCookie() ? 'loading' : 'unauth',
  );
  const [authReason, setAuthReason] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [serverProgress, setServerProgress] = useState<
    StudyProgress | Record<string, unknown> | undefined
  >(undefined);
  const [serverTodayStudySeconds, setServerTodayStudySeconds] = useState<number>(0);

  const handleAuthenticated = useCallback((resp: AuthSessionResponse) => {
    if (!resp.ok || !resp.user) return;
    setUser(resp.user);
    setServerProgress(resp.progress);
    setServerTodayStudySeconds(resp.metrics?.todayStudySeconds ?? 0);
    setAuthReason(null);
    setAuthState('auth');
  }, []);

  const handleSignedOut = useCallback((reason?: string | null) => {
    setUser(null);
    setServerProgress(undefined);
    setServerTodayStudySeconds(0);
    setAuthReason(reason ?? null);
    setAuthState('unauth');
  }, []);

  // Only invoke /api/auth/me on boot if the non-sensitive ecosess_has=1 hint cookie exists!
  // Zero Vercel Function invocations for crawlers, bots, and random visitors!
  useEffect(() => {
    if (authState !== 'loading') return;
    let active = true;
    void apiMe().then((resp) => {
      if (!active) return;
      if (resp.ok && resp.user) {
        handleAuthenticated(resp);
      } else {
        setAuthReason(resp.reason ?? null);
        setAuthState('unauth');
      }
    });
    return () => {
      active = false;
    };
  }, [authState, handleAuthenticated]);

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

  if (authState === 'unauth' || !user) {
    return (
      <AccessGateView
        onAuthenticated={handleAuthenticated}
        initialReason={authReason}
      />
    );
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-[100dvh] bg-[#F6F8F7] text-slate-600 flex flex-col items-center justify-center gap-3 px-4">
          <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
          <div className="text-xs font-bold tracking-wide">
            ЭкоСессия жүктелуде...
          </div>
        </div>
      }
    >
      <StudyWorkspace
        user={user}
        initialServerProgress={serverProgress}
        initialTodayStudySeconds={serverTodayStudySeconds}
        onSignedOut={handleSignedOut}
      />
    </Suspense>
  );
}
