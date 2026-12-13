import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Lightbulb,
  Search,
  Sparkles,
  Tag,
  Users,
  X,
} from 'lucide-react';
import { LECTURES } from '../data/lectures';
import { COURSE_SCIENTISTS } from '../data/scientists';
import { DEEP_TERMS_BY_LECTURE } from '../data/termDetails';
import type { ScientistProfile, StudyLang } from '../types/ecology';

interface PortraitImageProps {
  scientist: ScientistProfile;
  className?: string;
}

export function ScientistPortrait({ scientist, className = '' }: PortraitImageProps) {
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
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-200/35 bg-white/10 shadow-inner">
          <span className="font-serif text-2xl font-black tracking-wide text-emerald-50">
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
  return (
    <div className="rounded-2xl border border-[#DCE5E0] bg-[#FAFDFB] p-4 sm:p-5 space-y-4">
      {/* Portrait + Core Identity Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start border-b border-[#DCE5E0] pb-4">
        <div className="w-28 h-34 sm:w-32 sm:h-40 rounded-2xl overflow-hidden border-2 border-[#0B7A53]/25 shadow-sm shrink-0 mx-auto sm:mx-0">
          <ScientistPortrait scientist={scientist} className="w-full h-full" />
        </div>

        <div className="flex-1 min-w-0 space-y-2 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
            <span className="inline-flex items-center rounded-full bg-[#0B7A53] text-white px-2.5 py-0.5 font-mono text-[11px] font-extrabold">
              {scientist.keyYear}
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
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-black text-[#0F241D] leading-tight">
              {lang === 'ru' ? scientist.nameRu : scientist.nameKz}
            </h3>
            <p className="text-xs font-semibold text-[#4A5F57] mt-0.5">
              {scientist.lifespan} ·{' '}
              {lang === 'ru' ? scientist.countryRoleRu : scientist.countryRoleKz}
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#DCE5E0] px-3 py-1.5 text-xs font-bold text-[#065F46]">
            <GraduationCap className="w-3.5 h-3.5 shrink-0" />
            <span>{lang === 'ru' ? scientist.keyBadgeRu : scientist.keyBadgeKz}</span>
          </div>
        </div>
      </div>

      {/* 1. Short Human Biography */}
      <div className="rounded-xl bg-white border border-[#DCE5E0] p-3.5 space-y-1.5">
        <div className="text-[11px] font-extrabold uppercase tracking-wide text-[#4A5F57]">
          {lang === 'ru' ? 'Кто это (краткая биография)' : 'Қысқаша өмірбаяны (бұл кім?)'}
        </div>
        <p className="text-[13.5px] sm:text-sm text-[#1E3A31] leading-relaxed">
          {lang === 'ru' ? scientist.bioRu : scientist.bioKz}
        </p>
        {dualHelper && (
          <p className="text-xs text-[#64748B] border-t border-[#EDF2F0] pt-1.5 leading-relaxed">
            {scientist.bioRu}
          </p>
        )}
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

      {/* Optional Prev/Next Flipper */}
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
  const [lectureFilter, setLectureFilter] = useState<number | 'all'>(initialLectureFilter);
  const [query, setQuery] = useState('');
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(initialScientistId);
  const [expandedTermId, setExpandedTermId] = useState<string | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  const dualHelper = lang === 'kz' && showRuHelper;

  useEffect(() => {
    scrollBodyRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [selectedPersonId, activeTab, lectureFilter]);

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

  const filteredScientists = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSE_SCIENTISTS.filter((s) => {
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

  const allTermsFlat = useMemo(() => {
    const list: Array<{
      lectureId: number;
      lectureTitleKz: string;
      lectureTitleRu: string;
      illustrationSrc: string;
      term: (typeof DEEP_TERMS_BY_LECTURE)[number][number];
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
    return allTermsFlat.filter((item) => {
      if (lectureFilter !== 'all' && item.lectureId !== lectureFilter) return false;
      if (!q) return true;
      const t = item.term;
      return (
        t.termKz.toLowerCase().includes(q) ||
        t.termRu.toLowerCase().includes(q) ||
        t.simpleKz.toLowerCase().includes(q) ||
        t.simpleRu.toLowerCase().includes(q) ||
        t.officialKz.toLowerCase().includes(q) ||
        t.officialRu.toLowerCase().includes(q)
      );
    });
  }, [allTermsFlat, lectureFilter, query]);

  const activePersonIdx = selectedPersonId
    ? filteredScientists.findIndex((s) => s.id === selectedPersonId)
    : -1;
  const activePerson = activePersonIdx >= 0 ? filteredScientists[activePersonIdx] : null;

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
        className="w-full max-w-4xl h-[92dvh] sm:h-[88dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-white border border-[#DCE5E0] shadow-2xl overflow-hidden"
      >
        {/* Top Sticky Header */}
        <div className="p-4 sm:p-5 border-b border-[#DCE5E0] bg-gradient-to-b from-[#F5FBF8] to-white space-y-3 shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-xl font-black text-[#0F241D] leading-tight">
                {lang === 'ru' ? 'Личности и термины курса' : 'Тұлғалар мен терминдер анықтамалығы'}
              </h2>
              <p className="text-[11.5px] sm:text-xs text-[#4A5F57] mt-0.5">
                {lang === 'ru'
                  ? '21 учёный с портретами и 84 термина простыми словами с примерами'
                  : '21 ғалымның суреті мен өмірбаяны және 84 терминнің түсінікті талдауы'}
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
                      ? 'Поиск термина или объяснения...'
                      : 'Термин немесе түсіндірме іздеу...'
                }
                className="w-full rounded-xl border border-[#DCE5E0] bg-white pl-9 pr-3 py-2 text-xs text-[#0F241D] focus:border-[#0B7A53] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5">
              <button
                type="button"
                onClick={() => setLectureFilter('all')}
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
        </div>

        {/* Scrollable Body */}
        <div ref={scrollBodyRef} className="flex-1 overflow-y-auto p-4 sm:p-5">
          {activeTab === 'people' ? (
            activePerson ? (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setSelectedPersonId(null)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] hover:bg-[#EDF2F0] px-3 py-1.5 text-xs font-bold text-[#355246] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{lang === 'ru' ? 'Ко всем учёным' : 'Барлық тұлғаларға оралу'}</span>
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
            ) : (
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
                        {person.keyYear}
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
            <div className="space-y-3">
              {filteredTerms.map(({ lectureId, illustrationSrc, term }) => {
                const isExpanded = expandedTermId === term.id;
                return (
                  <div
                    key={term.id}
                    className="rounded-2xl border border-[#DCE5E0] bg-[#FAFDFB] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedTermId(isExpanded ? null : term.id)}
                      className="w-full p-3.5 text-left flex items-center gap-3 hover:bg-white transition-colors cursor-pointer"
                    >
                      <img
                        src={illustrationSrc}
                        alt=""
                        loading="lazy"
                        className="w-14 h-14 rounded-xl object-cover border border-[#DCE5E0] shrink-0 bg-[#EDF2F0]"
                      />
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-[#0B7A53]/12 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-[#065F46]">
                            {lang === 'ru' ? `Лекция ${lectureId}` : `${lectureId}-дәріс`}
                          </span>
                          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-[#4A5F57]">
                            {lang === 'ru' ? term.tagRu : term.tagKz}
                          </span>
                        </div>
                        <div className="text-xs sm:text-sm font-black text-[#0F241D] leading-snug">
                          {lang === 'ru' ? term.termRu : term.termKz}
                        </div>
                        {!isExpanded && (
                          <div className="text-[11.5px] text-[#4A5F57] line-clamp-1">
                            {lang === 'ru' ? term.simpleRu : term.simpleKz}
                          </div>
                        )}
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 text-[#0B7A53] shrink-0 transition-transform ${
                          isExpanded ? 'rotate-90' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.16 }}
                          className="overflow-hidden border-t border-[#DCE5E0] bg-white p-3.5 sm:p-4 space-y-2.5"
                        >
                          <div className="rounded-xl bg-[#ECFDF5] border border-[#0B7A53]/20 p-3 space-y-1">
                            <div className="text-[10.5px] font-extrabold uppercase text-[#065F46]">
                              {lang === 'ru' ? 'Понятное объяснение' : 'Қарапайым түсіндірме'}
                            </div>
                            <p className="text-xs sm:text-[13.5px] font-medium text-[#0F241D] leading-relaxed">
                              {lang === 'ru' ? term.simpleRu : term.simpleKz}
                            </p>
                            {dualHelper && (
                              <p className="text-[11.5px] text-[#355246] border-t border-[#0B7A53]/15 pt-1">
                                {term.simpleRu}
                              </p>
                            )}
                          </div>

                          <div className="rounded-xl bg-[#FAFDFB] border border-[#DCE5E0] p-3 text-xs text-[#355246] leading-relaxed">
                            <strong className="text-[#0F241D]">
                              {lang === 'ru' ? 'Официально: ' : 'Ресми анықтама: '}
                            </strong>
                            {lang === 'ru' ? term.officialRu : term.officialKz}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <div className="rounded-xl bg-sky-50/75 border border-sky-200/75 p-2.5 text-xs text-[#0F241D]">
                              <div className="text-[10.5px] font-extrabold text-[#0369A1] mb-0.5">
                                {lang === 'ru' ? 'Пример' : 'Мысал'}
                              </div>
                              {lang === 'ru' ? term.exampleRu : term.exampleKz}
                            </div>
                            <div className="rounded-xl bg-amber-50/90 border border-amber-200 p-2.5 text-xs font-semibold text-amber-950">
                              <div className="text-[10.5px] font-extrabold text-amber-800 mb-0.5">
                                {lang === 'ru' ? 'Запомнить к экзамену' : 'Емтиханда есте сақта'}
                              </div>
                              {lang === 'ru' ? term.examCueRu : term.examCueKz}
                            </div>
                          </div>

                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                onSelectLecture(lectureId);
                                onClose();
                              }}
                              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0B7A53] hover:underline cursor-pointer"
                            >
                              <span>
                                {lang === 'ru'
                                  ? `Открыть лекцию #${lectureId}`
                                  : `${lectureId}-дәрісті ашу`}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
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
