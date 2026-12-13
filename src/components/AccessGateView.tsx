import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Check,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  User,
  X,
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

export const AccessGateView: React.FC<AccessGateViewProps> = ({
  onAuthenticated,
  initialReason,
}) => {
  const [loginOpen, setLoginOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [gateCode] = useState(() => generateClientErrorCode('503'));
  const [videoFallback, setVideoFallback] = useState(false);
  const [shakeTick, setShakeTick] = useState(0);
  const reportedCodesRef = React.useRef<Set<string>>(new Set());

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLoginOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const copyDiagnosticCode = async (code: string, reason: string) => {
    const ticket = formatErrorTicket(code, reason, 'Access Gate / Login');
    try {
      await navigator.clipboard.writeText(ticket);
    } catch {
      // Fallback textarea copy for older mobile webviews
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
    // Log manual gate report at most once per code to avoid spamming Vercel/Supabase
    if (!reportedCodesRef.current.has(code)) {
      reportedCodesRef.current.add(code);
      void apiReportError('manual', reason, { source: 'access_gate' }, code);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = username.trim();
    if (!cleanUser || !password) {
      setErrorMsg('Логин мен парольді толтыр!');
      setShakeTick((t) => t + 1);
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    setErrorCode(null);

    const resp = await apiLogin(cleanUser, password);
    setSubmitting(false);

    if (resp.ok && resp.user) {
      onAuthenticated(resp);
      return;
    }

    const code = resp.errorCode || generateClientErrorCode('AUTH');
    setErrorCode(code);
    setShakeTick((t) => t + 1);
    if (resp.reason === 'account_disabled') {
      setErrorMsg('Сорри, аккаунт отключён администратором. Страница увы не робит.');
    } else if (resp.reason === 'rate_limited') {
      setErrorMsg('Көп рет қате жаздың — 5 минуттан кейін қайталап көр.');
    } else if (resp.reason === 'network_error') {
      setErrorMsg('Серверге қосылу мүмкін болмады. Интернетті тексер немесе кодты Жантасқа жібер.');
    } else {
      setErrorMsg('Сорри, мұндай логин/пароль жоқ — страница увы не робит.');
    }
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden bg-[#080d0c] text-slate-100 flex flex-col justify-between selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Subtle architectural botanical-slate ambient grid & soft spotlights */}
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
        className="pointer-events-none fixed -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[620px] rounded-full bg-emerald-500/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-32 right-0 h-[340px] w-[420px] rounded-full bg-amber-500/10 blur-[110px]"
      />

      {/* Minimal top status bar */}
      <header className="relative z-10 w-full max-w-4xl mx-auto px-4 pt-4 sm:pt-6 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-[11px] font-bold tracking-wide text-slate-300">
            STATUS 503 · MAINTENANCE
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setErrorMsg(null);
            setErrorCode(null);
            setLoginOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/20 hover:text-emerald-200 transition-colors cursor-pointer backdrop-blur-md"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Кіру</span>
        </button>
      </header>

      {/* Center decoy / technical error card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-md rounded-3xl border border-white/10 bg-slate-950/75 p-5 sm:p-7 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl"
        >
          <BorderBeam colorFrom="#f59e0b" colorTo="#10b981" durationSec={9} />

          {/* Sweating anime tech-error image */}
          <div className="relative mx-auto w-full max-w-[270px] overflow-hidden rounded-2xl border border-amber-400/30 bg-slate-900 shadow-lg">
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
              Жүйеде техникалық қателіктер немесе доступ жабық. Бет тек жеке логин-паролі бар қатысушыларға ғана ашылады.
            </p>
            {initialReason === 'account_disabled' && (
              <div className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500/15 border border-rose-500/30 px-3 py-1.5 text-xs font-semibold text-rose-300">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                <span>Аккаунт уақытша бұғатталған · Доступ приостановлен</span>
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
                {gateCode}
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                copyDiagnosticCode(gateCode, 'Главная страница недоступна (503 / закрытый доступ)')
              }
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.06] hover:bg-white/[0.12] px-3 py-2 text-[11px] font-bold text-slate-200 transition-colors cursor-pointer"
            >
              {copiedCode === gateCode ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Көшірілді!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Кодты көшіру</span>
                </>
              )}
            </button>
          </div>

          {/* Action buttons */}
          <div className="mt-5 flex flex-col gap-2.5">
            <ShinyButton
              variant="emerald"
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setErrorCode(null);
                setLoginOpen(true);
              }}
              className="w-full py-3.5 text-sm"
            >
              <KeyRound className="w-4 h-4" />
              <span>Логинмен кіру · Войти</span>
            </ShinyButton>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] py-2.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Бетті жаңарту · Обновить</span>
            </button>
          </div>
        </motion.div>
      </main>

      {/* Footer credits */}
      <footer className="relative z-10 pb-5 pt-2 px-4 text-center">
        <p className="text-[11px] font-semibold text-slate-500 tracking-wide">
          EcoSession · <span className="text-emerald-400/90 font-bold">made by Tursyn Zhantas</span>
        </p>
      </footer>

      {/* Login Modal with Staring Kitten & exact prompt "Пароль логин жазып кір тез" */}
      <AnimatePresence>
        {loginOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget && !submitting) setLoginOpen(false);
            }}
          >
            <motion.div
              key={shakeTick}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={
                shakeTick > 0
                  ? { opacity: 1, y: 0, scale: 1, x: [0, -8, 8, -5, 5, 0] }
                  : { opacity: 1, y: 0, scale: 1, x: 0 }
              }
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-sm max-h-[92dvh] overflow-y-auto rounded-3xl border border-white/15 bg-[#0c1311] p-5 sm:p-6 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.9)]"
            >
              <BorderBeam colorFrom="#10b981" colorTo="#34d399" durationSec={6} />

              <button
                type="button"
                aria-label="Жабу"
                onClick={() => !submitting && setLoginOpen(false)}
                className="absolute top-3.5 right-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Staring Kitten Video */}
              <div className="relative mx-auto w-36 h-36 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border-2 border-emerald-400/40 shadow-[0_0_40px_-8px_rgba(16,185,129,0.45)] bg-slate-900">
                {!videoFallback ? (
                  <video
                    src="/media/staring-cat.webm"
                    autoPlay
                    loop
                    muted
                    playsInline
                    onError={() => setVideoFallback(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src="/media/tech-error.jpg"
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
                <h2 className="text-xl font-black tracking-tight text-white">
                  Пароль логин жазып кір тез
                </h2>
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

                {errorMsg && (
                  <div className="rounded-2xl border border-rose-500/35 bg-rose-500/12 p-3 space-y-2">
                    <div className="flex items-start gap-2 text-xs font-semibold text-rose-200 leading-snug">
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                    {errorCode && (
                      <div className="flex items-center justify-between gap-2 rounded-xl bg-black/35 px-2.5 py-1.5 border border-rose-500/25">
                        <span className="font-mono text-[11px] font-bold text-amber-300">
                          {errorCode}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyDiagnosticCode(errorCode, errorMsg)}
                          className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/20 px-2 py-1 text-[10px] font-bold text-white transition-colors cursor-pointer"
                        >
                          {copiedCode === errorCode ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span>Көшірілді</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Жантасқа көшіру</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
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
                      <span>Кіру</span>
                    </>
                  )}
                </ShinyButton>
              </form>

              <p className="mt-4 text-center text-[10px] text-slate-500 font-medium leading-relaxed">
                Құрылғы автоматты түрде 90 күнге сақталады · made by Tursyn Zhantas
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
