import type { ReactNode } from 'react';
import type { StudyLang } from '../../types/ecology';
import { renderTermArtPart1, TERM_ART_PART1_IDS } from './TermArtPart1';
import { renderTermArtPart2, TERM_ART_PART2_IDS } from './TermArtPart2';
import { renderTermArtPart3, TERM_ART_PART3_IDS } from './TermArtPart3';

export const ALL_TERM_ILLUSTRATION_IDS: readonly string[] = [
  ...TERM_ART_PART1_IDS,
  ...TERM_ART_PART2_IDS,
  ...TERM_ART_PART3_IDS,
];

export function renderTermArtwork(termId: string, lang: StudyLang): ReactNode | null {
  return (
    renderTermArtPart1(termId, lang) ??
    renderTermArtPart2(termId, lang) ??
    renderTermArtPart3(termId, lang)
  );
}

interface TermIllustrationProps {
  termId: string;
  lang: StudyLang;
  compact?: boolean;
  className?: string;
}

/**
 * Renders the unique bespoke bilingual SVG infographic for each of the 84 course terms.
 * Compact mode renders a crisp 2:1 preview thumbnail for list rows; full mode renders a
 * publication-grade framed visual card right below the "Кім және қашан ұсынды?" origin banner.
 */
export function TermIllustration({
  termId,
  lang,
  compact = false,
  className = '',
}: TermIllustrationProps) {
  const art = renderTermArtwork(termId, lang);

  if (!art) {
    return null;
  }

  if (compact) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-[#DCE5E0] bg-[#FAFDFB] shadow-2xs shrink-0 ${className}`}
      >
        <div className="w-full h-full">{art}</div>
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
      <div className="aspect-[2/1] w-full bg-[#FAFDFB]">{art}</div>
    </figure>
  );
}
