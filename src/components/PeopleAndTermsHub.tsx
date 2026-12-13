import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  History,
  LayoutGrid,
  Lightbulb,
  Search,
  Sparkles,
  Tag,
  Users,
  X,
} from 'lucide-react';
import { LECTURES } from '../data/lectures';
import { COURSE_SCIENTISTS, HISTORICAL_ERAS, SCIENTIST_BY_ID } from '../data/scientists';
import { DEEP_TERMS_BY_LECTURE } from '../data/termDetails';
import type { DeepTerm, HistoricalEraId, ScientistProfile, StudyLang } from '../types/ecology';
import { TermIllustration } from './illustrations/TermIllustration';

export function formatScientistDate(raw: string, lang: StudyLang): string {
  if (lang !== 'ru') return raw;
  const trimmed = raw.trim();
  // Convert "б.з.д. IV ғ." -> "IV в. до н.э."
  const bceCentury = trimmed.match(/^б\.з\.д\.\s+([IVXLCDM]+)\s*ғ\.$/i);
  if (bceCentury) {
    return `${bceCentury[1]} в. до н.э.`;
  }
  // Convert "б.з.д. 384 – 322 жж." -> "384 – 322 гг. до н.э."
  const bceRange = trimmed.match(/^б\.з\.д\.\s+(.+?)\s*жж\.$/i);
  if (bceRange) {
    return `${bceRange[1]} гг. до н.э.`;
  }
  return trimmed
    .replace(/б\.з\.д\.\s*/gi, 'до н.э. ')
    .replace(/ж\.\s*туған/gi, 'г.р.')
    .replace(/жж\./gi, 'гг.')
    .replace(/ж\./gi, 'г.')
    .replace(/ғғ\./gi, 'вв.')
    .replace(/ғ\./gi, 'в.');
}

interface PortraitImageProps {
  scientist: ScientistProfile;
  className?: string;
  compact?: boolean;
}

export function ScientistPortrait({
  scientist,
  className = '',
  compact = false,
}: PortraitImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [scientist.portraitSrc]);

  if (!scientist.portraitSrc || failed) {
    const initials = scientist.nameRu
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? '')
      .join('');
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F241D] via-[#173A2E] to-[#0B7A53] text-white select-none ${className}`}
      >
        <div
          className={`flex items-center justify-center rounded-full border border-emerald-200/35 bg-white/10 shadow-inner ${
            compact ? 'h-8 w-8' : 'h-14 w-14'
          }`}
        >
          <span
            className={`font-serif font-black tracking-wide text-emerald-50 ${
              compact ? 'text-xs' : 'text-xl'
            }`}
          >
            {initials}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={scientist.portraitSrc}
      alt={scientist.nameRu}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover object-top bg-[#EDF2F0] ${className}`}
    />
  );
}

interface TermOriginBannerProps {
  term: DeepTerm;
  lang: StudyLang;
  dualHelper?: boolean;
  onOpenScientist?: (scientistId: string) => void;
}

/**
 * Always placed FIRST at the very top of every term explanation so students see
 * WHEN the term appeared and WHO proposed it BEFORE reading its meaning.
 */
export function TermOriginBanner({
  term,
  lang,
  dualHelper = false,
  onOpenScientist,
}: TermOriginBannerProps) {
  const linkedScientist = term.scientistId ? SCIENTIST_BY_ID[term.scientistId] : undefined;

  return (
    <div className="rounded-xl border border-[#0369A1]/25 bg-gradient-to-r from-[#F0F9FF] via-white to-[#ECFDF5] p-3 sm:p-3.5 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#0369A1]">
          <History className="w-3.5 h-3.5 shrink-0" />
          <span>
            {lang === 'ru' ? 'Кто и когда предложил' : 'Кім және қашан ұсынды?'}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#0F241D] text-white px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold">
          <Calendar className="w-3 h-3 text-emerald-300 shrink-0" />
          <span>{lang === 'ru' ? term.originYearRu : term.originYearKz}</span>
        </span>
      </div>

      <div className="flex items-start gap-2.5">
        {linkedScientist && (
          <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-[#0B7A53]/30 shrink-0 bg-[#EDF2F0]">
            <ScientistPortrait scientist={linkedScientist} compact className="h-full w-full" />
          </div>
        )}
        <div className="flex-1 min-w-0 space-y-1">
          <p className="text-xs sm:text-[13px] font-bold text-[#0F241D] leading-snug">
            {lang === 'ru' ? term.originWhoRu : term.originWhoKz}
          </p>
          {dualHelper && (
            <p className="text-[11px] text-[#4A5F57] leading-snug">{term.originWhoRu}</p>
          )}
          {linkedScientist && onOpenScientist && (
            <button
              type="button"
              onClick={() => onOpenScientist(linkedScientist.id)}
              className="inline-flex items-center gap-1 rounded-lg bg-[#0B7A53]/10 hover:bg-[#0B7A53]/20 border border-[#0B7A53]/25 px-2.5 py-1 text-[11px] font-extrabold text-[#065F46] transition-colors cursor-pointer"
            >
              <span>
                {lang === 'ru'
                  ? `Биография: ${linkedScientist.nameRu}`
                  : `Өмірбаяны: ${linkedScientist.nameKz}`}
              </span>
              <ArrowRight className="w-3 h-3 shrink-0" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

interface ScientistDetailCardProps {
  scientist: ScientistProfile;
  lang: StudyLang;
  dualHelper: boolean;
  onPrev?: () => void;
  onNext?: () => void;
  indexLabel?: string;
  onOpenLecture?: (lectureId: number) => void;
}

export function ScientistDetailCard({
  scientist,
  lang,
  dualHelper,
  onPrev,
  onNext,
  indexLabel,
  onOpenLecture,
}: ScientistDetailCardProps) {
  const formattedKeyYear = formatScientistDate(scientist.keyYear, lang);
  const formattedLifespan = formatScientistDate(scientist.lifespan, lang);

  return (
    <div className="rounded-2xl border border-[#DCE5E0] bg-[#FAFDFB] p-4 sm:p-5 space-y-3.5">
      {/* Unified Portrait + Identity + Short Biography Hero (Zero hollow whitespace on desktop!) */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start border-b border-[#DCE5E0] pb-4">
        <div className="w-28 h-36 sm:w-32 sm:h-44 rounded-2xl overflow-hidden border-2 border-[#0B7A53]/25 shadow-sm shrink-0 mx-auto sm:mx-0">
          <ScientistPortrait scientist={scientist} className="w-full h-full" />
        </div>

        <div className="flex-1 min-w-0 space-y-2.5 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
            <span className="inline-flex items-center rounded-full bg-[#0B7A53] text-white px-2.5 py-0.5 font-mono text-[11px] font-extrabold">
              {formattedKeyYear}
            </span>
            {scientist.lectureIds.map((lecId) => (
              <button
                key={lecId}
                type="button"
                onClick={() => onOpenLecture?.(lecId)}
                className="inline-flex items-center gap-1 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-[#065F46] cursor-pointer"
              >
                <span>{lang === 'ru' ? `Лекция ${lecId}` : `${lecId}-дәріс`}</span>
                {onOpenLecture && <ArrowRight className="w-3 h-3" />}
              </button>
            ))}
            <span className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE5E0] px-2.5 py-0.5 text-[11px] font-bold text-[#065F46]">
              <GraduationCap className="w-3 h-3 shrink-0" />
              <span>{lang === 'ru' ? scientist.keyBadgeRu : scientist.keyBadgeKz}</span>
            </span>
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-black text-[#0F241D] leading-tight">
              {lang === 'ru' ? scientist.nameRu : scientist.nameKz}
            </h3>
            <p className="text-xs font-semibold text-[#4A5F57] mt-0.5">
              {formattedLifespan} ·{' '}
              {lang === 'ru' ? scientist.countryRoleRu : scientist.countryRoleKz}
            </p>
          </div>

          {/* Short Human Biography seamlessly inside hero band */}
          <div className="rounded-xl bg-white border border-[#DCE5E0] p-3 text-left space-y-1">
            <div className="text-[10.5px] font-extrabold uppercase tracking-wide text-[#4A5F57]">
              {lang === 'ru' ? 'Кто это (краткая биография)' : 'Қысқаша өмірбаяны'}
            </div>
            <p className="text-[13px] sm:text-sm text-[#1E3A31] leading-relaxed">
              {lang === 'ru' ? scientist.bioRu : scientist.bioKz}
            </p>
            {dualHelper && (
              <p className="text-xs text-[#64748B] border-t border-[#EDF2F0] pt-1.5 leading-relaxed">
                {scientist.bioRu}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 2. What They Contributed / Opened */}
      <div className="rounded-xl bg-[#ECFDF5] border border-[#0B7A53]/25 p-3.5 space-y-1.5">
        <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#065F46]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{lang === 'ru' ? 'Что сделал(а) для науки' : 'Ғылымға не қосты?'}</span>
        </div>
        <p className="text-[13.5px] sm:text-sm font-medium text-[#0F241D] leading-relaxed">
          {lang === 'ru' ? scientist.contributionRu : scientist.contributionKz}
        </p>
        {dualHelper && (
          <p className="text-xs text-[#355246] border-t border-[#0B7A53]/15 pt-1.5 leading-relaxed">
            <span className="font-bold text-[#065F46]">РУС: </span>
            {scientist.contributionRu}
          </p>
        )}
      </div>

      {/* 3. Concrete Example & 4. What to Remember for the Exam */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-sky-50/75 border border-sky-200/80 p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#0369A1]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{lang === 'ru' ? 'Понятный пример' : 'Түсінікті мысал'}</span>
          </div>
          <p className="text-xs text-[#0F241D] leading-relaxed">
            {lang === 'ru' ? scientist.exampleRu : scientist.exampleKz}
          </p>
        </div>

        <div className="rounded-xl bg-amber-50/90 border border-amber-300/65 p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-800">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>{lang === 'ru' ? 'Что запомнить к экзамену' : 'Емтиханда нені есте сақтау керек'}</span>
          </div>
          <p className="text-xs font-semibold text-amber-950 leading-relaxed">
            {lang === 'ru' ? scientist.rememberRu : scientist.rememberKz}
          </p>
        </div>
      </div>

      {/* Optional Prev/Next Chronological Flipper */}
      {(onPrev || onNext) && (
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            disabled={!onPrev}
            onClick={onPrev}
            className="inline-flex items-center gap-1 rounded-xl border border-[#DCE5E0] bg-white hover:bg-[#F7F9F8] px-3 py-2 text-xs font-bold text-[#355246] whitespace-nowrap shrink-0 disabled:opacity-35 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{lang === 'ru' ? 'Назад' : 'Алдыңғы'}</span>
          </button>

          {indexLabel && (
            <span className="font-mono text-xs font-extrabold text-[#4A5F57] tabular-nums whitespace-nowrap shrink-0">
              {indexLabel}
            </span>
          )}

          <button
            type="button"
            disabled={!onNext}
            onClick={onNext}
            className="inline-flex items-center gap-1 rounded-xl border border-[#0B7A53]/30 bg-[#ECFDF5] hover:bg-[#D1FAE5] px-3 py-2 text-xs font-extrabold text-[#065F46] whitespace-nowrap shrink-0 disabled:opacity-35 cursor-pointer"
          >
            <span>{lang === 'ru' ? 'Следующий' : 'Келесі тұлға'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

interface PeopleAndTermsHubProps {
  open: boolean;
  initialTab?: 'people' | 'terms';
  initialLectureFilter?: number | 'all';
  initialScientistId?: string | null;
  lang: StudyLang;
  showRuHelper: boolean;
  onClose: () => void;
  onSelectLecture: (lectureId: number) => void;
}

export function PeopleAndTermsHub({
  open,
  initialTab = 'people',
  initialLectureFilter = 'all',
  initialScientistId = null,
  lang,
  showRuHelper,
  onClose,
  onSelectLecture,
}: PeopleAndTermsHubProps) {
  const [activeTab, setActiveTab] = useState<'people' | 'terms'>(initialTab);
  const [peopleView, setPeopleView] = useState<'timeline' | 'grid'>('timeline');
  const [termsSort, setTermsSort] = useState<'chronology' | 'lecture'>('chronology');
  const [lectureFilter, setLectureFilter] = useState<number | 'all'>(initialLectureFilter);
  const [query, setQuery] = useState('');
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(initialScientistId);
  const [expandedTermId, setExpandedTermId] = useState<string | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  const dualHelper = lang === 'kz' && showRuHelper;

  useEffect(() => {
    scrollBodyRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [selectedPersonId, activeTab, lectureFilter, peopleView, termsSort]);

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
      setLectureFilter(initialLectureFilter);
      setSelectedPersonId(initialScientistId);
      setQuery('');
    }
  }, [open, initialTab, initialLectureFilter, initialScientistId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Scientists strictly sorted in chronological order
  const filteredScientists = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...COURSE_SCIENTISTS]
      .sort((a, b) => a.chronologyYear - b.chronologyYear)
      .filter((s) => {
        if (lectureFilter !== 'all' && !s.lectureIds.includes(lectureFilter)) return false;
        if (!q) return true;
        return (
          s.nameKz.toLowerCase().includes(q) ||
          s.nameRu.toLowerCase().includes(q) ||
          s.keyYear.toLowerCase().includes(q) ||
          s.keyBadgeKz.toLowerCase().includes(q) ||
          s.keyBadgeRu.toLowerCase().includes(q) ||
          s.contributionKz.toLowerCase().includes(q) ||
          s.contributionRu.toLowerCase().includes(q)
        );
      });
  }, [lectureFilter, query]);

  const scientistsByEra = useMemo(() => {
    const map = new Map<HistoricalEraId, ScientistProfile[]>();
    for (const era of HISTORICAL_ERAS) map.set(era.id, []);
    for (const s of filteredScientists) {
      map.get(s.eraId)?.push(s);
    }
    return HISTORICAL_ERAS.map((era) => ({
      era,
      items: map.get(era.id) ?? [],
    })).filter((g) => g.items.length > 0);
  }, [filteredScientists]);

  const allTermsFlat = useMemo(() => {
    const list: Array<{
      lectureId: number;
      lectureTitleKz: string;
      lectureTitleRu: string;
      illustrationSrc: string;
      term: DeepTerm;
    }> = [];
    for (const lec of LECTURES) {
      for (const term of DEEP_TERMS_BY_LECTURE[lec.id] ?? []) {
        list.push({
          lectureId: lec.id,
          lectureTitleKz: lec.titleKz,
          lectureTitleRu: lec.titleRu,
          illustrationSrc: lec.illustrationSrc,
          term,
        });
      }
    }
    return list;
  }, []);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allTermsFlat.filter((item) => {
      if (lectureFilter !== 'all' && item.lectureId !== lectureFilter) return false;
      if (!q) return true;
      const t = item.term;
      return (
        t.termKz.toLowerCase().includes(q) ||
        t.termRu.toLowerCase().includes(q) ||
        t.originYearKz.toLowerCase().includes(q) ||
        t.originYearRu.toLowerCase().includes(q) ||
        t.originWhoKz.toLowerCase().includes(q) ||
        t.originWhoRu.toLowerCase().includes(q) ||
        t.simpleKz.toLowerCase().includes(q) ||
        t.simpleRu.toLowerCase().includes(q) ||
        t.officialKz.toLowerCase().includes(q) ||
        t.officialRu.toLowerCase().includes(q)
      );
    });
    if (termsSort === 'chronology') {
      return [...list].sort(
        (a, b) =>
          a.term.originSortYear - b.term.originSortYear || a.lectureId - b.lectureId,
      );
    }
    return list;
  }, [allTermsFlat, lectureFilter, query, termsSort]);

  const activePersonIdx = selectedPersonId
    ? filteredScientists.findIndex((s) => s.id === selectedPersonId)
    : -1;
  const activePerson = activePersonIdx >= 0 ? filteredScientists[activePersonIdx] : null;

  const jumpToScientist = (scientistId: string) => {
    setQuery('');
    setLectureFilter('all');
    setActiveTab('people');
    setSelectedPersonId(scientistId);
  };

  const scrollToEra = (eraId: HistoricalEraId) => {
    const el = scrollBodyRef.current?.querySelector(`[data-era="${eraId}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'ru' ? 'Личности и термины' : 'Тұлғалар мен терминдер'}
      className="fixed inset-0 z-50 bg-[#0F241D]/70 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl h-[92dvh] sm:h-[88dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-white border border-[#DCE5E0] shadow-2xl overflow-hidden"
      >
        {/* Top Sticky Header */}
        <div className="p-3.5 sm:p-5 border-b border-[#DCE5E0] bg-gradient-to-b from-[#F5FBF8] to-white space-y-2.5 sm:space-y-3 shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-base sm:text-xl font-black text-[#0F241D] leading-tight">
                {lang === 'ru'
                  ? 'Хронология личностей и терминов'
                  : 'Тұлғалар мен терминдер хронологиясы'}
              </h2>
              <p className="text-[11px] sm:text-xs text-[#4A5F57] mt-0.5">
                {lang === 'ru'
                  ? `Все ${COURSE_SCIENTISTS.length} учёных курса на карте времени · ${allTermsFlat.length} терминов по истории появления`
                  : `Курстағы барлық ${COURSE_SCIENTISTS.length} ғалым хронология картасында · ${allTermsFlat.length} термин шығу ретімен`}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'ru' ? 'Закрыть' : 'Жабу'}
              className="h-9 w-9 rounded-xl border border-[#DCE5E0] bg-white hover:bg-[#EDF2F0] flex items-center justify-center text-[#0F241D] shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 2-Tab Switcher: Тұлғалар vs Терминдер */}
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#EDF3F0] p-1 border border-[#DCE5E0]">
            <button
              type="button"
              onClick={() => {
                setActiveTab('people');
                setSelectedPersonId(null);
              }}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                activeTab === 'people'
                  ? 'bg-white text-[#0B7A53] shadow-xs'
                  : 'text-[#4A5F57] hover:text-[#0F241D]'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>
                {lang === 'ru'
                  ? `Личности (${COURSE_SCIENTISTS.length})`
                  : `Тұлғалар (${COURSE_SCIENTISTS.length})`}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('terms')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                activeTab === 'terms'
                  ? 'bg-white text-[#0B7A53] shadow-xs'
                  : 'text-[#4A5F57] hover:text-[#0F241D]'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              <span>
                {lang === 'ru'
                  ? `Термины (${allTermsFlat.length})`
                  : `Терминдер (${allTermsFlat.length})`}
              </span>
            </button>
          </div>

          {/* Search + Lecture Filter Pills */}
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  activeTab === 'people'
                    ? lang === 'ru'
                      ? 'Поиск учёного, года или открытия...'
                      : 'Ғалым, жыл немесе жаңалық іздеу...'
                    : lang === 'ru'
                      ? 'Поиск термина, автора или года...'
                      : 'Термин, автор немесе жыл іздеу...'
                }
                className="w-full rounded-xl border border-[#DCE5E0] bg-white pl-9 pr-3 py-2 text-xs text-[#0F241D] focus:border-[#0B7A53] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5">
              <button
                type="button"
                onClick={() => {
                  setLectureFilter('all');
                  setSelectedPersonId(null);
                }}
                className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold cursor-pointer ${
                  lectureFilter === 'all'
                    ? 'border-[#0B7A53] bg-[#0B7A53] text-white'
                    : 'border-[#DCE5E0] bg-white text-[#4A5F57]'
                }`}
              >
                {lang === 'ru' ? 'Все' : 'Барлығы'}
              </button>
              {(activeTab === 'people' ? [1, 2, 3, 4, 5, 6, 7, 9] : LECTURES.map((l) => l.id)).map(
                (id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setLectureFilter(id);
                      setSelectedPersonId(null);
                    }}
                    className={`shrink-0 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-bold cursor-pointer ${
                      lectureFilter === id
                        ? 'border-[#0B7A53] bg-[#0B7A53] text-white'
                        : 'border-[#DCE5E0] bg-white text-[#4A5F57]'
                    }`}
                  >
                    #{id}
                  </button>
                ),
              )}
            </div>
          </div>

          {/* Sub-controls: Era quick jump + Timeline/Grid OR Chronology/Lecture sort */}
          {activeTab === 'people' && !activePerson && (
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar min-w-0">
                {peopleView === 'timeline' &&
                  scientistsByEra.map(({ era, items }) => (
                    <button
                      key={era.id}
                      type="button"
                      onClick={() => scrollToEra(era.id)}
                      className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#0B7A53]/25 px-2.5 py-1 text-[10.5px] font-bold text-[#065F46] cursor-pointer"
                    >
                      <span>{lang === 'ru' ? era.spanRu : era.spanKz}</span>
                      <span className="font-mono text-[9.5px] opacity-75">({items.length})</span>
                    </button>
                  ))}
              </div>
              <div className="inline-flex rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] p-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setPeopleView('timeline')}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10.5px] font-extrabold cursor-pointer ${
                    peopleView === 'timeline'
                      ? 'bg-white text-[#0B7A53] shadow-2xs'
                      : 'text-[#4A5F57]'
                  }`}
                >
                  <History className="w-3 h-3" />
                  <span>{lang === 'ru' ? 'Карта' : 'Карта'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPeopleView('grid')}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10.5px] font-extrabold cursor-pointer ${
                    peopleView === 'grid'
                      ? 'bg-white text-[#0B7A53] shadow-2xs'
                      : 'text-[#4A5F57]'
                  }`}
                >
                  <LayoutGrid className="w-3 h-3" />
                  <span>{lang === 'ru' ? 'Сетка' : 'Тор'}</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <div className="text-[11px] font-bold text-[#4A5F57] truncate">
                {termsSort === 'chronology'
                  ? lang === 'ru'
                    ? 'От 1760 к 2015 г. · сначала автор и год, затем суть'
                    : '1760 → 2015 ж. · алдымен кім/қашан ұсынды, сосын мәні'
                  : lang === 'ru'
                    ? 'Сгруппировано по лекциям #1–#15'
                    : '#1–#15 дәрістер ретімен'}
              </div>
              <div className="inline-flex rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] p-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setTermsSort('chronology')}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10.5px] font-extrabold cursor-pointer ${
                    termsSort === 'chronology'
                      ? 'bg-white text-[#0B7A53] shadow-2xs'
                      : 'text-[#4A5F57]'
                  }`}
                >
                  <History className="w-3 h-3" />
                  <span>{lang === 'ru' ? 'По годам' : 'Хронология'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTermsSort('lecture')}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10.5px] font-extrabold cursor-pointer ${
                    termsSort === 'lecture'
                      ? 'bg-white text-[#0B7A53] shadow-2xs'
                      : 'text-[#4A5F57]'
                  }`}
                >
                  <BookOpen className="w-3 h-3" />
                  <span>{lang === 'ru' ? 'Лекции' : 'Дәріс'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Scrollable Body */}
        <div ref={scrollBodyRef} className="flex-1 overflow-y-auto p-3.5 sm:p-5">
          {activeTab === 'people' ? (
            activePerson ? (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setSelectedPersonId(null)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] hover:bg-[#EDF2F0] px-3 py-1.5 text-xs font-bold text-[#355246] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>
                    {lang === 'ru' ? 'Назад к карте времени' : 'Хронология картасына оралу'}
                  </span>
                </button>

                <ScientistDetailCard
                  scientist={activePerson}
                  lang={lang}
                  dualHelper={dualHelper}
                  indexLabel={`${activePersonIdx + 1} / ${filteredScientists.length}`}
                  onPrev={
                    activePersonIdx > 0
                      ? () => setSelectedPersonId(filteredScientists[activePersonIdx - 1].id)
                      : undefined
                  }
                  onNext={
                    activePersonIdx < filteredScientists.length - 1
                      ? () => setSelectedPersonId(filteredScientists[activePersonIdx + 1].id)
                      : undefined
                  }
                  onOpenLecture={(lecId) => {
                    onSelectLecture(lecId);
                    onClose();
                  }}
                />
              </div>
            ) : filteredScientists.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#64748B]">
                {lang === 'ru' ? 'По запросу никто не найден' : 'Іздеу бойынша тұлға табылмады'}
              </div>
            ) : peopleView === 'timeline' ? (
              /* CHRONOLOGICAL TIMELINE MAP */
              <div className="space-y-6">
                {scientistsByEra.map(({ era, items }) => (
                  <section key={era.id} data-era={era.id} className="space-y-3 scroll-mt-2">
                    {/* Era Milestone Banner */}
                    <div className="rounded-2xl border border-[#0B7A53]/25 bg-gradient-to-r from-[#0F241D] via-[#15352A] to-[#0B7A53] px-4 py-3 text-white shadow-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-emerald-200">
                          <Calendar className="w-3 h-3" />
                          <span>{lang === 'ru' ? era.spanRu : era.spanKz}</span>
                        </span>
                        <span className="rounded-full bg-emerald-400/20 border border-emerald-300/30 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-100">
                          {items.length} {lang === 'ru' ? 'учёных' : 'тұлға'}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-black leading-snug mt-1.5">
                        {lang === 'ru' ? era.titleRu : era.titleKz}
                      </h3>
                      <p className="text-[11.5px] text-emerald-100/85 leading-snug mt-0.5">
                        {lang === 'ru' ? era.summaryRu : era.summaryKz}
                      </p>
                    </div>

                    {/* Vertical Timeline Spine */}
                    <div className="relative ml-2.5 sm:ml-4 border-l-2 border-[#0B7A53]/30 pl-4 sm:pl-5 space-y-2.5">
                      {items.map((person) => {
                        const globalIdx =
                          filteredScientists.findIndex((x) => x.id === person.id) + 1;
                        return (
                          <button
                            key={person.id}
                            type="button"
                            onClick={() => setSelectedPersonId(person.id)}
                            className="group relative w-full rounded-2xl border border-[#DCE5E0] bg-[#FAFDFB] hover:bg-white hover:border-[#0B7A53] hover:shadow-sm p-2.5 sm:p-3 text-left transition-all flex items-center gap-3 cursor-pointer"
                          >
                            {/* Timeline Node Dot */}
                            <span
                              aria-hidden="true"
                              className="absolute -left-[23px] sm:-left-[27px] top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#0B7A53] shadow-xs group-hover:scale-125 transition-transform"
                            />

                            {/* Verified Portrait */}
                            <div className="w-14 h-[68px] sm:w-16 sm:h-[78px] rounded-xl overflow-hidden border border-[#DCE5E0] shrink-0 bg-[#EDF2F0]">
                              <ScientistPortrait
                                scientist={person}
                                compact
                                className="w-full h-full group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>

                            {/* Chronological Card Text */}
                            <div className="flex-1 min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded-md bg-[#0B7A53] text-white px-2 py-0.5 font-mono text-[10.5px] font-extrabold">
                                  {formatScientistDate(person.keyYear, lang)}
                                </span>
                                <span className="font-mono text-[10px] font-bold text-[#64748B]">
                                  #{globalIdx}
                                </span>
                                {person.lectureIds.map((lecId) => (
                                  <span
                                    key={lecId}
                                    className="rounded-md bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 font-mono text-[9.5px] font-extrabold text-[#065F46]"
                                  >
                                    {lang === 'ru' ? `Л${lecId}` : `${lecId}-дәріс`}
                                  </span>
                                ))}
                              </div>

                              <div className="text-[13.5px] sm:text-sm font-black text-[#0F241D] leading-snug group-hover:text-[#0B7A53] transition-colors truncate">
                                {lang === 'ru' ? person.nameRu : person.nameKz}
                              </div>

                              <div className="text-[11px] font-medium text-[#4A5F57] leading-snug line-clamp-2">
                                {lang === 'ru' ? person.keyBadgeRu : person.keyBadgeKz}
                              </div>
                            </div>

                            <ChevronRight className="w-4 h-4 text-[#0B7A53] shrink-0 opacity-65 group-hover:translate-x-0.5 transition-transform" />
                          </button>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              /* COMPACT GRID VIEW (Still strictly chronological!) */
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filteredScientists.map((person) => (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() => setSelectedPersonId(person.id)}
                    className="group rounded-2xl border border-[#DCE5E0] bg-white hover:border-[#0B7A53] hover:shadow-md transition-all overflow-hidden text-left flex flex-col cursor-pointer"
                  >
                    <div className="relative aspect-[5/6] w-full overflow-hidden bg-[#EDF2F0]">
                      <ScientistPortrait
                        scientist={person}
                        className="w-full h-full group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2 left-2 rounded-lg bg-[#0F241D]/80 text-white px-2 py-0.5 font-mono text-[10px] font-bold backdrop-blur-xs">
                        {formatScientistDate(person.keyYear, lang)}
                      </span>
                      <span className="absolute bottom-2 right-2 rounded-lg bg-white/90 text-[#065F46] px-1.5 py-0.5 font-mono text-[10px] font-extrabold shadow-2xs">
                        {person.lectureIds.map((id) => `#${id}`).join(' ')}
                      </span>
                    </div>
                    <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between gap-1">
                      <div className="text-xs sm:text-[13px] font-black text-[#0F241D] leading-snug group-hover:text-[#0B7A53] transition-colors">
                        {lang === 'ru' ? person.nameRu : person.nameKz}
                      </div>
                      <div className="text-[11px] text-[#4A5F57] leading-snug line-clamp-2">
                        {lang === 'ru' ? person.keyBadgeRu : person.keyBadgeKz}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )
          ) : filteredTerms.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#64748B]">
              {lang === 'ru' ? 'Термины не найдены' : 'Терминдер табылмады'}
            </div>
          ) : (
            /* TERMS SECTION: CHRONOLOGICAL TIMELINE + WHO & WHEN FIRST */
            <div
              className={
                termsSort === 'chronology'
                  ? 'relative ml-2 sm:ml-3 border-l-2 border-[#0369A1]/25 pl-3.5 sm:pl-4 space-y-3'
                  : 'space-y-3'
              }
            >
              {filteredTerms.map(({ lectureId, term }) => {
                const isExpanded = expandedTermId === term.id;
                return (
                  <div
                    key={term.id}
                    className="relative rounded-2xl border border-[#DCE5E0] bg-[#FAFDFB] overflow-hidden"
                  >
                    {termsSort === 'chronology' && (
                      <span
                        aria-hidden="true"
                        className="absolute -left-[21px] sm:-left-[23px] top-6 h-3 w-3 rounded-full border-2 border-white bg-[#0369A1] shadow-2xs"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => setExpandedTermId(isExpanded ? null : term.id)}
                      className="w-full p-3 sm:p-3.5 text-left flex items-start gap-3 hover:bg-white transition-colors cursor-pointer"
                    >
                      <TermIllustration
                        termId={term.id}
                        lang={lang}
                        compact
                        className="w-20 h-11 sm:w-24 sm:h-12 mt-0.5"
                      />
                      <div className="flex-1 min-w-0 space-y-1">
                        {/* Year & Lecture FIRST */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-[#0F241D] text-white px-2 py-0.5 font-mono text-[10px] font-extrabold">
                            {lang === 'ru' ? term.originYearRu : term.originYearKz}
                          </span>
                          <span className="rounded-md bg-[#0B7A53]/12 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-[#065F46]">
                            {lang === 'ru' ? `Лекция ${lectureId}` : `${lectureId}-дәріс`}
                          </span>
                          <span className="rounded-md bg-white border border-[#DCE5E0] px-1.5 py-0.5 text-[10px] font-bold text-[#4A5F57]">
                            {lang === 'ru' ? term.tagRu : term.tagKz}
                          </span>
                        </div>

                        <div className="text-[13px] sm:text-sm font-black text-[#0F241D] leading-snug">
                          {lang === 'ru' ? term.termRu : term.termKz}
                        </div>

                        {/* WHO & WHEN preview line BEFORE meaning */}
                        <div className="text-[11px] font-bold text-[#0369A1] leading-snug line-clamp-1">
                          {lang === 'ru' ? 'Автор / источник: ' : 'Кім ұсынды: '}
                          <span className="font-semibold text-[#1E3A31]">
                            {lang === 'ru' ? term.originWhoRu : term.originWhoKz}
                          </span>
                        </div>

                        <div className="text-[11.5px] text-[#4A5F57] line-clamp-1">
                          {lang === 'ru' ? term.simpleRu : term.simpleKz}
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 text-[#0B7A53] shrink-0 mt-1 transition-transform ${
                          isExpanded ? 'rotate-90' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden border-t border-[#DCE5E0] bg-white"
                        >
                          <div className="p-3.5 sm:p-4 space-y-3">
                            {/* 1. WHO & WHEN FIRST — BEFORE THE ESSENCE! */}
                            <TermOriginBanner
                              term={term}
                              lang={lang}
                              dualHelper={dualHelper}
                              onOpenScientist={jumpToScientist}
                            />

                            {/* 2. BESPOKE VISUAL ILLUSTRATION FOR THIS EXACT TERM */}
                            <TermIllustration termId={term.id} lang={lang} />

                            {/* 3. ESSENCE / PLAIN-LANGUAGE EXPLANATION */}
                            <div className="rounded-xl bg-[#ECFDF5] border border-[#0B7A53]/25 p-3 space-y-1">
                              <div className="text-[10.5px] font-extrabold uppercase tracking-wide text-[#065F46]">
                                {lang === 'ru'
                                  ? 'Суть термина простыми словами'
                                  : 'Терминнің мәні (қарапайым тілмен)'}
                              </div>
                              <p className="text-xs sm:text-[13px] font-medium text-[#0F241D] leading-relaxed">
                                {lang === 'ru' ? term.simpleRu : term.simpleKz}
                              </p>
                              {dualHelper && (
                                <p className="text-[11.5px] text-[#355246] border-t border-[#0B7A53]/15 pt-1">
                                  {term.simpleRu}
                                </p>
                              )}
                            </div>

                            {/* 3. OFFICIAL LECTURE DEFINITION */}
                            <div className="rounded-xl bg-[#F7F9F8] border border-[#DCE5E0] p-3 space-y-1">
                              <div className="text-[10.5px] font-extrabold uppercase tracking-wide text-[#4A5F57]">
                                {lang === 'ru' ? 'Определение из лекции' : 'Дәрістегі ресми анықтама'}
                              </div>
                              <p className="text-xs text-[#1E3A31] leading-relaxed">
                                {lang === 'ru' ? term.officialRu : term.officialKz}
                              </p>
                            </div>

                            {/* 4. EXAMPLE & EXAM CUE */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <div className="rounded-xl bg-sky-50/80 border border-sky-200/80 p-2.5 text-xs text-[#0F241D] leading-relaxed">
                                <span className="font-extrabold text-[#0369A1]">
                                  {lang === 'ru' ? 'Пример: ' : 'Мысал: '}
                                </span>
                                {lang === 'ru' ? term.exampleRu : term.exampleKz}
                              </div>
                              <div className="rounded-xl bg-amber-50/90 border border-amber-300/60 p-2.5 text-xs font-semibold text-amber-950 leading-relaxed">
                                ★ {lang === 'ru' ? term.examCueRu : term.examCueKz}
                              </div>
                            </div>

                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectLecture(lectureId);
                                  onClose();
                                }}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#0B7A53] hover:bg-[#096444] text-white px-3 py-1.5 text-[11px] font-bold cursor-pointer"
                              >
                                <span>
                                  {lang === 'ru'
                                    ? `Перейти к лекции #${lectureId}`
                                    : `${lectureId}-дәріске өту`}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
