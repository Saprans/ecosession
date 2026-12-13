import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Copy,
  Eye,
  EyeOff,
  HelpCircle,
  KeyRound,
  Loader2,
  Lock,
  ShieldAlert,
  Sparkles,
  User,
} from 'lucide-react';
import {
  apiLogin,
  apiReportError,
  formatErrorTicket,
  generateClientErrorCode,
  type AuthSessionResponse,
} from '../utils/apiClient';
import { BorderBeam, ShinyButton } from './ui/MotionPrimitives';

interface AccessGateViewProps {
  onAuthenticated: (resp: AuthSessionResponse) => void;
  initialReason?: string | null;
}

type GateScreen = 'login' | 'denied';

export const AccessGateView: React.FC<AccessGateViewProps> = ({
  onAuthenticated,
  initialReason,
}) => {
  const [screen, setScreen] = useState<GateScreen>(
    initialReason === 'account_disabled' ? 'denied' : 'login',
  );
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [inlineError, setInlineError] = useState<string | null>(null);
  const [deniedReason, setDeniedReason] = useState<string>(
    initialReason === 'account_disabled'
      ? 'Аккаунт уақытша бұғатталған. Доступ отключён администратором.'
      : 'Жүйеде техникалық қателіктер немесе логин-пароль табылмады. Бет тек жеке доступ берілген қатысушыларға ғана ашылады.',
  );
  const [errorCode, setErrorCode] = useState<string>(() => generateClientErrorCode('503'));
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [videoFallback, setVideoFallback] = useState(false);
  const [shakeTick, setShakeTick] = useState(0);
  const reportedCodesRef = React.useRef<Set<string>>(new Set());

  const copyDiagnosticCode = async (code: string, reason: string) => {
    const ticket = formatErrorTicket(code, reason, 'Access Gate / Login');
    try {
      await navigator.clipboard.writeText(ticket);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = ticket;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
    }
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2600);
    if (!reportedCodesRef.current.has(code)) {
      reportedCodesRef.current.add(code);
      void apiReportError('manual', reason, { source: 'access_gate' }, code);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = username.trim();
    if (!cleanUser || !password) {
      setInlineError('Логин мен парольді толтыр!');
      setShakeTick((t) => t + 1);
      return;
    }

    setSubmitting(true);
    setInlineError(null);

    const resp = await apiLogin(cleanUser, password);
    setSubmitting(false);

    if (resp.ok && resp.user) {
      onAuthenticated(resp);
      return;
    }

    const code = resp.errorCode || generateClientErrorCode('AUTH');
    setErrorCode(code);

    if (resp.reason === 'rate_limited') {
      setShakeTick((t) => t + 1);
      setInlineError('Көп рет қате жаздың — 5 минуттан кейін қайталап көр.');
      return;
    }

    if (resp.reason === 'network_error') {
      setShakeTick((t) => t + 1);
      setInlineError('Серверге қосылу мүмкін болмады. Интернетті тексер немесе кодты Жантасқа жібер.');
      return;
    }

    if (resp.reason === 'account_disabled') {
      setDeniedReason(
        'Аккаунт уақытша өшірілген · Доступ приостановлен администратором.',
      );
      setScreen('denied');
      return;
    }

    // Wrong / non-existent account -> show the "Сорри, страница увы не робит" 503 screen
    setDeniedReason(
      'Мұндай логин-пароль табылмады немесе саған доступ ашылмаған. Егер қате теріп қойсаң — қайта кіріп көр.',
    );
    setScreen('denied');
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden bg-[#080d0c] text-slate-100 flex flex-col justify-between selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Subtle botanical-slate ambient grid & spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(148,163,184,0.28) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-36 left-1/2 -translate-x-1/2 h-[380px] w-[580px] rounded-full bg-emerald-500/14 blur-[115px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-32 right-0 h-[300px] w-[380px] rounded-full bg-amber-500/10 blur-[105px]"
      />

      {/* Minimal top status pill */}
      <header className="relative z-10 w-full max-w-4xl mx-auto px-4 pt-4 sm:pt-6 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md">
          <span
            className={`h-2 w-2 rounded-full animate-pulse ${
              screen === 'login' ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />
          <span className="text-[11px] font-bold tracking-wide text-slate-300">
            {screen === 'login' ? 'ECOSESSION · PRIVATE' : 'STATUS 503 · ACCESS CLOSED'}
          </span>
        </div>

        {screen === 'denied' && (
          <button
            type="button"
            onClick={() => {
              setInlineError(null);
              setScreen('login');
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/20 transition-colors cursor-pointer backdrop-blur-md"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Кіру</span>
          </button>
        )}
      </header>

      {/* Main Centered Stage */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-6">
        <AnimatePresence mode="wait">
          {screen === 'login' ? (
            <motion.div
              key={`login-${shakeTick}`}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={
                shakeTick > 0
                  ? { opacity: 1, y: 0, scale: 1, x: [0, -8, 8, -5, 5, 0] }
                  : { opacity: 1, y: 0, scale: 1, x: 0 }
              }
              exit={{ opacity: 0, y: -14, scale: 0.97 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[390px] rounded-3xl border border-white/12 bg-[#0c1412]/90 p-5 sm:p-7 shadow-[0_28px_85px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            >
              <BorderBeam colorFrom="#10b981" colorTo="#34d399" durationSec={7} />

              {/* Staring Kitten Video — dual MP4 + WebM + staring-cat.jpg poster/fallback (never 503 anime girl!) */}
              <div className="relative mx-auto w-36 h-36 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border-2 border-emerald-400/40 shadow-[0_0_40px_-8px_rgba(16,185,129,0.45)] bg-slate-900">
                {!videoFallback ? (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    poster="/media/staring-cat.jpg"
                    onError={() => setVideoFallback(true)}
                    className="h-full w-full object-cover"
                  >
                    <source src="/media/staring-cat.mp4" type="video/mp4" />
                    <source
                      src="/media/staring-cat.webm"
                      type="video/webm"
                      onError={() => setVideoFallback(true)}
                    />
                  </video>
                ) : (
                  <img
                    src="/media/staring-cat.jpg"
                    alt="Кот смотрит"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="mt-4 text-center">
                <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-300 mb-2">
                  <Sparkles className="w-3 h-3" />
                  <span>PRIVATE ACCESS</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-tight">
                  Пароль логин жазып кір тез
                </h1>
                <p className="mt-1.5 text-xs text-slate-400">
                  Бір рет кірсең — құрылғың 90 күнге есте сақталады
                </p>
              </div>

              {/* Login Form — NO registration, NO guest mode */}
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label
                    htmlFor="eco-login-username"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Логин
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      id="eco-login-username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Логиніңді жаз..."
                      autoComplete="username"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      autoFocus
                      className="w-full h-12 rounded-xl border border-white/15 bg-white/[0.05] pl-10 pr-4 text-sm font-semibold text-white placeholder:text-slate-500 focus:border-emerald-400 focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-emerald-400/25 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="eco-login-password"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Пароль
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      id="eco-login-password"
                      type={showPwd ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Пароль..."
                      autoComplete="current-password"
                      className="w-full h-12 rounded-xl border border-white/15 bg-white/[0.05] pl-10 pr-11 text-sm font-semibold text-white placeholder:text-slate-500 focus:border-emerald-400 focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-emerald-400/25 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((v) => !v)}
                      aria-label={showPwd ? 'Жасыру' : 'Көрсету'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {inlineError && (
                  <div className="rounded-2xl border border-rose-500/35 bg-rose-500/12 p-3 space-y-2">
                    <div className="flex items-start gap-2 text-xs font-semibold text-rose-200 leading-snug">
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{inlineError}</span>
                    </div>
                  </div>
                )}

                <ShinyButton
                  type="submit"
                  variant="emerald"
                  disabled={submitting}
                  className="w-full h-12 text-sm mt-1"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Тексерілуде...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-4 h-4" />
                      <span>Кіру · Войти</span>
                    </>
                  )}
                </ShinyButton>
              </form>

              <div className="mt-4 pt-3 border-t border-white/10 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setErrorCode(generateClientErrorCode('503'));
                    setDeniedReason(
                      'Бет тек жеке логин-паролі бар қатысушыларға ғана ашылады. Доступ алу үшін Жантасқа жаз.',
                    );
                    setScreen('denied');
                  }}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Менде логин-пароль жоқ / Нет доступа</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="denied-503"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.97 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-md rounded-3xl border border-white/10 bg-slate-950/80 p-5 sm:p-7 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl"
            >
              <BorderBeam colorFrom="#f59e0b" colorTo="#10b981" durationSec={9} />

              {/* Sweating anime tech-error image */}
              <div className="relative mx-auto w-full max-w-[250px] overflow-hidden rounded-2xl border border-amber-400/30 bg-slate-900 shadow-lg">
                <img
                  src="/media/tech-error.jpg"
                  alt="Технические ошибки — страница временно недоступна"
                  className="w-full h-auto block object-cover select-none"
                  loading="eager"
                />
                <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-slate-950/85 border border-amber-400/40 px-2.5 py-1 text-[10px] font-extrabold text-amber-300 backdrop-blur-md">
                  <AlertTriangle className="w-3 h-3" />
                  <span>ERR 503</span>
                </div>
              </div>

              <div className="mt-5 text-center space-y-2">
                <h1 className="text-2xl sm:text-[26px] font-black tracking-tight text-white leading-tight">
                  Сорри, страница увы не робит
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {deniedReason}
                </p>
                {initialReason === 'account_disabled' && (
                  <div className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500/15 border border-rose-500/30 px-3 py-1.5 text-xs font-semibold text-rose-300">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    <span>Аккаунт бұғатталған · Доступ приостановлен</span>
                  </div>
                )}
              </div>

              {/* Diagnostic code strip for quick copy to Zhantas */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                    Қате коды / Error Code
                  </div>
                  <div className="font-mono text-xs font-bold text-amber-300 truncate">
                    {errorCode}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyDiagnosticCode(errorCode, deniedReason)}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.06] hover:bg-white/[0.12] px-3 py-2 text-[11px] font-bold text-slate-200 transition-colors cursor-pointer"
                >
                  {copiedCode === errorCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Көшірілді!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Жантасқа көшіру</span>
                    </>
                  )}
                </button>
              </div>

              {/* Back to login button */}
              <div className="mt-5">
                <ShinyButton
                  variant="emerald"
                  type="button"
                  onClick={() => {
                    setInlineError(null);
                    setScreen('login');
                  }}
                  className="w-full py-3.5 text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Қайта енгізу · Попробовать снова</span>
                </ShinyButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer credits */}
      <footer className="relative z-10 pb-5 pt-2 px-4 text-center">
        <p className="text-[11px] font-semibold text-slate-500 tracking-wide">
          EcoSession · <span className="text-emerald-400/90 font-bold">made by Tursyn Zhantas</span>
        </p>
      </footer>
    </div>
  );
};
