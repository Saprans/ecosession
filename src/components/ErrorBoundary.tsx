import React from 'react';
import { AlertTriangle, Check, Copy, RefreshCw } from 'lucide-react';
import {
  apiReportError,
  formatErrorTicket,
  generateClientErrorCode,
} from '../utils/apiClient';
import { isChunkLoadError, triggerSafeChunkReload } from '../utils/lazyWithRetry';

interface ErrorBoundaryState {
  hasError: boolean;
  errorCode: string;
  message: string;
  copied: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorCode: '', message: '', copied: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorCode: generateClientErrorCode('UI'),
      message: error?.message || 'Непредвиденная ошибка интерфейса',
      copied: false,
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    // Auto-recover seamlessly if a stale tab hit a post-deploy replaced JS chunk
    if (isChunkLoadError(error) && triggerSafeChunkReload()) {
      return;
    }
    void apiReportError(
      'runtime',
      error?.message || 'React runtime crash',
      { stack: (info.componentStack || '').slice(0, 600) },
      this.state.errorCode,
    );
  }

  handleCopy = async () => {
    const ticket = formatErrorTicket(this.state.errorCode, this.state.message, 'React ErrorBoundary');
    try {
      await navigator.clipboard.writeText(ticket);
    } catch {
      // ignore
    }
    this.setState({ copied: true });
    window.setTimeout(() => this.setState({ copied: false }), 2500);
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-[100dvh] bg-[#080d0c] text-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-3xl border border-amber-400/25 bg-slate-950/90 p-6 text-center shadow-2xl space-y-4">
          <img
            src="/media/tech-error.jpg"
            alt="Техническая ошибка"
            className="mx-auto w-44 rounded-2xl border border-amber-400/30"
          />
          <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 border border-rose-500/30 px-3 py-1 text-xs font-bold text-rose-300">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Техникалық қате · Ошибка</span>
          </div>
          <h1 className="text-xl font-black text-white">Сорри, страница увы не робит</h1>
          <p className="text-xs text-slate-400">
            Қате кодын көшіріп Жантасқа жібер — тез түзетеміз:
          </p>
          <div className="rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold text-amber-300">
              {this.state.errorCode}
            </span>
            <button
              type="button"
              onClick={this.handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              {this.state.copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Көшірілді!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Кодты көшіру</span>
                </>
              )}
            </button>
          </div>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 py-3 text-xs font-bold text-white cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Қайта жүктеу · Перезагрузить</span>
          </button>
          <p className="text-[10px] text-slate-500">made by Tursyn Zhantas</p>
        </div>
      </div>
    );
  }
}
