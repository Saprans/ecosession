import { useEffect, useState, type ReactNode } from 'react';
import type { StudyLang } from '../../types/ecology';
import { importWithChunkRetry } from '../../utils/lazyWithRetry';

type ArtPartIndex = 1 | 2 | 3;
type ArtRenderer = (termId: string, lang: StudyLang) => ReactNode | null;

const loadedRenderers: Partial<Record<ArtPartIndex, ArtRenderer>> = {};
const inflightLoads: Partial<Record<ArtPartIndex, Promise<ArtRenderer>>> = {};

function resolvePartForTermId(termId: string): ArtPartIndex {
  const m = termId.match(/^l(\d+)-/i);
  const lecNum = m ? Number(m[1]) : 1;
  if (lecNum <= 5) return 1;
  if (lecNum <= 10) return 2;
  return 3;
}

function loadPartRenderer(part: ArtPartIndex): Promise<ArtRenderer> {
  const cached = loadedRenderers[part];
  if (cached) return Promise.resolve(cached);

  const existing = inflightLoads[part];
  if (existing) return existing;

  const promise = (async () => {
    if (part === 1) {
      const mod = await importWithChunkRetry(() => import('./TermArtPart1'));
      loadedRenderers[1] = mod.renderTermArtPart1;
      return mod.renderTermArtPart1;
    }
    if (part === 2) {
      const mod = await importWithChunkRetry(() => import('./TermArtPart2'));
      loadedRenderers[2] = mod.renderTermArtPart2;
      return mod.renderTermArtPart2;
    }
    const mod = await importWithChunkRetry(() => import('./TermArtPart3'));
    loadedRenderers[3] = mod.renderTermArtPart3;
    return mod.renderTermArtPart3;
  })();

  inflightLoads[part] = promise;
  return promise;
}

interface TermIllustrationProps {
  termId: string;
  lang: StudyLang;
  compact?: boolean;
  className?: string;
}

/**
 * Renders the unique bespoke bilingual SVG infographic for each of the 84 course terms.
 * Artwork banks (Lectures 1-5, 6-10, 11-15) are code-split into 3 lazy chunks so the
 * initial app bundle stays fast and saves Vercel Fast Data Transfer bandwidth.
 */
export function TermIllustration({
  termId,
  lang,
  compact = false,
  className = '',
}: TermIllustrationProps) {
  const part = resolvePartForTermId(termId);
  const [renderer, setRenderer] = useState<ArtRenderer | null>(() => loadedRenderers[part] ?? null);

  useEffect(() => {
    let alive = true;
    const cached = loadedRenderers[part];
    if (cached) {
      setRenderer(() => cached);
      return;
    }
    setRenderer(null);
    void loadPartRenderer(part).then((fn) => {
      if (alive) {
        setRenderer(() => fn);
      }
    });
    return () => {
      alive = false;
    };
  }, [part]);

  const art = renderer ? renderer(termId, lang) : null;

  if (compact) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-[#DCE5E0] bg-[#FAFDFB] shadow-2xs shrink-0 ${className}`}
      >
        {art ? (
          <div className="w-full h-full">{art}</div>
        ) : (
          <div className="w-full h-full animate-pulse bg-gradient-to-br from-[#ECFDF5] via-[#F7F9F8] to-[#E0F2FE]" />
        )}
      </div>
    );
  }

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-[#DCE5E0] bg-[#FAFDFB] shadow-2xs ${className}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#E7EFEA] bg-white/85 px-3 py-1.5">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0B7A53]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0B7A53]" aria-hidden="true" />
          {lang === 'ru' ? 'Визуальная схема термина' : 'Терминнің көрнекі сызбасы'}
        </span>
        <span className="font-mono text-[10px] font-bold text-[#64748B] uppercase">
          {termId}
        </span>
      </div>
      <div className="aspect-[2/1] w-full bg-[#FAFDFB]">
        {art ? (
          art
        ) : (
          <div className="w-full h-full flex items-center justify-center animate-pulse bg-gradient-to-br from-[#ECFDF5]/70 via-[#FAFDFB] to-[#F0F9FF]/70">
            <span className="text-[11px] font-semibold text-[#64748B]">
              {lang === 'ru' ? 'Загрузка схемы...' : 'Сызба жүктелуде...'}
            </span>
          </div>
        )}
      </div>
    </figure>
  );
}
