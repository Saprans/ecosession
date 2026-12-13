import React from 'react';

const RELOAD_GUARD_KEY = 'ecosess_chunk_reload_at';
const RELOAD_COOLDOWN_MS = 30_000;

export function isChunkLoadError(err: unknown): boolean {
  const msg =
    err instanceof Error
      ? `${err.name} ${err.message}`
      : typeof err === 'string'
        ? err
        : String(err ?? '');
  return (
    /Failed to fetch dynamically imported module/i.test(msg) ||
    /Importing a module script failed/i.test(msg) ||
    /error loading dynamically imported module/i.test(msg) ||
    /ChunkLoadError/i.test(msg) ||
    /Loading chunk \d+ failed/i.test(msg)
  );
}

/**
 * Triggers a single safe page reload (at most once per 30 seconds) so a tab
 * left open across a Vercel deployment seamlessly picks up the fresh asset manifest
 * instead of crashing with "Failed to fetch dynamically imported module".
 */
export function triggerSafeChunkReload(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const lastStr = window.sessionStorage.getItem(RELOAD_GUARD_KEY);
    const lastTs = lastStr ? Number(lastStr) : 0;
    const now = Date.now();
    if (Number.isFinite(lastTs) && now - lastTs < RELOAD_COOLDOWN_MS) {
      return false;
    }
    window.sessionStorage.setItem(RELOAD_GUARD_KEY, String(now));
  } catch {
    // sessionStorage unavailable in restricted private mode — still allow reload once
  }
  window.location.reload();
  return true;
}

/**
 * Drop-in replacement for React.lazy() that transparently retries once on stale
 * post-deploy chunk errors and triggers a seamless one-shot reload if the deploy
 * replaced old hashed filenames.
 */
export function lazyWithRetry<T extends React.ComponentType<any>>(
  importer: () => Promise<{ default: T }>,
): React.LazyExoticComponent<T> {
  return React.lazy(async () => {
    try {
      return await importer();
    } catch (firstErr) {
      if (!isChunkLoadError(firstErr)) {
        throw firstErr;
      }
      // Brief retry in case of flaky mobile network blip
      try {
        await new Promise((r) => window.setTimeout(r, 450));
        return await importer();
      } catch (secondErr) {
        if (isChunkLoadError(secondErr) && triggerSafeChunkReload()) {
          // Keep Suspense pending while browser reloads so ErrorBoundary does not flash
          return new Promise<{ default: T }>(() => {});
        }
        throw secondErr;
      }
    }
  });
}

/**
 * Wrapper for direct dynamic import() calls (like lazy SVG artwork chunks).
 */
export async function importWithChunkRetry<T>(importer: () => Promise<T>): Promise<T> {
  try {
    return await importer();
  } catch (err) {
    if (!isChunkLoadError(err)) throw err;
    try {
      await new Promise((r) => window.setTimeout(r, 450));
      return await importer();
    } catch (secondErr) {
      if (isChunkLoadError(secondErr)) {
        triggerSafeChunkReload();
      }
      throw secondErr;
    }
  }
}

/**
 * Registers Vite's preload error handler at app startup.
 */
export function installChunkErrorRecovery(): void {
  if (typeof window === 'undefined') return;
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    triggerSafeChunkReload();
  });
}
