import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bug, Check, Copy, Loader2, Send, X } from 'lucide-react';
import { apiReportError, formatErrorTicket } from '../utils/apiClient';
import { ShinyButton } from './ui/MotionPrimitives';

interface ErrorReportModalProps {
  open: boolean;
  onClose: () => void;
  contextSummary: string;
  username?: string;
}

const QUICK_ISSUES = [
  'Тест ашылмай / қатып қалды',
  'Сурет немесе схема көрінбейді',
  'Прогресс сақталмай қалды',
  'Телефонда ыңғайсыз / экран қисық',
];

export const ErrorReportModal: React.FC<ErrorReportModalProps> = ({
  open,
  onClose,
  contextSummary,
  username,
}) => {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = message.trim() || 'Пользователь сообщил о проблеме';
    setSending(true);
    const res = await apiReportError('manual', text, {
      context: contextSummary,
      username: username || 'unknown',
    });
    setSending(false);
    setSentMessage(text);
    setGeneratedCode(res.errorCode);
  };

  const handleCopy = async () => {
    if (!generatedCode) return;
    const ticket = formatErrorTicket(generatedCode, sentMessage, contextSummary);
    try {
      await navigator.clipboard.writeText(ticket);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const resetAndClose = () => {
    setMessage('');
    setGeneratedCode(null);
    setCopied(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-sm p-3 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) resetAndClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl max-h-[90dvh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 border border-amber-200">
                  <Bug className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Қате туралы хабарлау
                  </h3>
                  <p className="text-xs text-slate-500">
                    Жантасқа бірден код жіберу · Быстрый отчёт об ошибке
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Жабу"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!generatedCode ? (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Жылдам таңдау / Быстрый выбор
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_ISSUES.map((issue) => (
                      <button
                        key={issue}
                        type="button"
                        onClick={() => setMessage(issue)}
                        className={`rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          message === issue
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {issue}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Не болды? / Что случилось?
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Қысқаша жаз (мысалы: 5-дәрісте тест басылмады)..."
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2 text-[11px] text-slate-500">
                  Автоматты тіркеледі: <span className="font-semibold text-slate-700">{contextSummary}</span>
                </div>

                <ShinyButton
                  type="submit"
                  variant="emerald"
                  disabled={sending}
                  className="w-full h-11"
                >
                  {sending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Жіберілуде...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Қате кодын жасау · Получить код</span>
                    </>
                  )}
                </ShinyButton>
              </form>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-center space-y-2">
                  <div className="text-xs font-bold text-emerald-800">
                    Қате серверге жазылды! Кодты Жантасқа жібере сал:
                  </div>
                  <div className="font-mono text-lg font-black text-slate-900 tracking-wide">
                    {generatedCode}
                  </div>
                </div>

                <div className="flex gap-2">
                  <ShinyButton
                    type="button"
                    variant="emerald"
                    onClick={handleCopy}
                    className="flex-1 h-11"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Көшірілді!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Кодты көшіру</span>
                      </>
                    )}
                  </ShinyButton>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-4 text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    Дайын
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
