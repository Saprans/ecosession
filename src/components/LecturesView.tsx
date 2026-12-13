import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  FlaskConical,
  Image as ImageIcon,
  Layers,
  LayoutList,
  Lightbulb,
  Maximize2,
  MessageCircle,
  Search,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { LECTURES } from '../data/lectures';
import { QUIZ_QUESTIONS } from '../data/questions';
import { SIMPLE_LECTURE_NOTES } from '../data/simpleNotes';
import { DEEP_TERMS_BY_LECTURE } from '../data/termDetails';
import type { SimulationId, StudyLang, StudyProgress } from '../types/ecology';
import { SafeIllustration } from './SafeIllustration';
import { LectureSvgDiagram } from './diagrams/LectureSvgDiagrams';

export type LectureStepId = 1 | 2 | 3 | 4;

function formatPdfPages(pages: string, lang: StudyLang): string {
  if (lang === 'ru') return pages;
  return `${pages.replace(/^стр\.\s*/i, '')}-б.`;
}

interface LecturesViewProps {
  lang: StudyLang;
  showRuHelper: boolean;
  selectedLectureId: number;
  onSelectLecture: (id: number) => void;
  progress: StudyProgress;
  onToggleCompleted: (id: number) => void;
  onRecordAnswer?: (questionId: string, isCorrect: boolean) => void;
  onOpenSimulation: (simId: SimulationId) => void;
  onStartLectureQuiz: (lectureId: number) => void;
  onStartMockExam: () => void;
  onOpenMethodology: () => void;
  onStepChange?: (step: LectureStepId) => void;
}

const STEPS: {
  id: LectureStepId;
  kz: string;
  ru: string;
  icon: typeof ImageIcon;
}[] = [
  { id: 1, kz: 'Мәні', ru: 'Суть', icon: MessageCircle },
  { id: 2, kz: 'Схема', ru: 'Схема', icon: Layers },
  { id: 3, kz: 'Терминдер', ru: 'Термины', icon: Tag },
  { id: 4, kz: 'Бекіту', ru: 'Закрепить', icon: Lightbulb },
];

export function LecturesView({
  lang,
  showRuHelper,
  selectedLectureId,
  onSelectLecture,
  progress,
  onToggleCompleted,
  onRecordAnswer,
  onOpenSimulation,
  onStartLectureQuiz,
  onStartMockExam,
  onOpenMethodology,
  onStepChange,
}: LecturesViewProps) {
  const [step, setStep] = useState<LectureStepId>(1);
  const [termIdx, setTermIdx] = useState(0);
  const [termsListMode, setTermsListMode] = useState(false);
  const [viewedTerms, setViewedTerms] = useState<Record<string, boolean>>({});
  const [showRuBullets, setShowRuBullets] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobilePickerOpen, setMobilePickerOpen] = useState(false);
  const [expandedVisual, setExpandedVisual] = useState<'art' | 'svg' | null>(null);
  const [miniAnswers, setMiniAnswers] = useState<Record<string, number>>({});

  const cardTopRef = useRef<HTMLDivElement | null>(null);

  const totalLectures = LECTURES.length;
  const totalQuestions = QUIZ_QUESTIONS.length;
  const activeLecture = LECTURES.find((l) => l.id === selectedLectureId) ?? LECTURES[0];
  const activeSimple = SIMPLE_LECTURE_NOTES[activeLecture.id];
  const deepTerms = useMemo(
    () => DEEP_TERMS_BY_LECTURE[activeLecture.id] ?? [],
    [activeLecture.id],
  );
  const lectureQuestions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => q.lectureId === activeLecture.id),
    [activeLecture.id],
  );
  const miniCheckQuestions = useMemo(() => lectureQuestions.slice(0, 2), [lectureQuestions]);

  const isCompleted = progress.completedLectures.includes(activeLecture.id);
  const dualHelper = lang === 'kz' && showRuHelper;

  const onStepChangeRef = useRef(onStepChange);
  onStepChangeRef.current = onStepChange;

  // Reset step & term index cleanly ONLY when switching lectures
  useEffect(() => {
    setStep(1);
    setTermIdx(0);
    setTermsListMode(false);
    setShowRuBullets(false);
    onStepChangeRef.current?.(1);
  }, [activeLecture.id]);

  // Mark currently focused term as viewed
  useEffect(() => {
    const activeTerm = deepTerms[termIdx];
    if (step === 3 && activeTerm) {
      setViewedTerms((prev) => (prev[activeTerm.id] ? prev : { ...prev, [activeTerm.id]: true }));
    }
  }, [step, termIdx, deepTerms]);

  const changeStep = (next: LectureStepId) => {
    setStep(next);
    onStepChange?.(next);
    if (cardTopRef.current) {
      const rect = cardTopRef.current.getBoundingClientRect();
      if (rect.top < 64) {
        window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 72), behavior: 'smooth' });
      }
    }
  };

  const filteredLectures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LECTURES;
    return LECTURES.filter((lec) => {
      const terms = DEEP_TERMS_BY_LECTURE[lec.id] ?? [];
      return (
        lec.titleRu.toLowerCase().includes(q) ||
        lec.titleKz.toLowerCase().includes(q) ||
        lec.coreIdeaRu.toLowerCase().includes(q) ||
        lec.coreIdeaKz.toLowerCase().includes(q) ||
        terms.some(
          (t) =>
            t.termRu.toLowerCase().includes(q) ||
            t.termKz.toLowerCase().includes(q) ||
            t.simpleRu.toLowerCase().includes(q) ||
            t.simpleKz.toLowerCase().includes(q),
        )
      );
    });
  }, [searchQuery]);

  const currentTerm = deepTerms[termIdx] ?? deepTerms[0];
  const viewedCountInLecture = deepTerms.filter((t) => viewedTerms[t.id]).length;

  const handleMiniAnswer = (qId: string, optionIdx: number, correctIdx: number) => {
    if (miniAnswers[qId] !== undefined) return;
    setMiniAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
    onRecordAnswer?.(qId, optionIdx === correctIdx);
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Compact Desktop Summary Strip (Hidden on Mobile so phones go straight into learning!) */}
      <section className="hidden lg:flex items-center justify-between gap-4 rounded-2xl border border-[#DCE5E0] bg-white px-5 py-3.5">
        <div className="flex items-center gap-6">
          <div>
            <div className="text-[11px] font-semibold text-[#4A5F57]">
              {lang === 'ru' ? 'Изучено лекций' : 'Оқылған дәрістер'}
            </div>
            <div className="font-mono text-lg font-black text-[#0F241D] tabular-nums">
              {progress.completedLectures.length} / {totalLectures}
            </div>
          </div>
          <div className="h-8 w-px bg-[#DCE5E0]" />
          <div>
            <div className="text-[11px] font-semibold text-[#4A5F57]">
              {lang === 'ru' ? 'Освоено вопросов' : 'Меңгерілген сұрақтар'}
            </div>
            <div className="font-mono text-lg font-black text-[#0B7A53] tabular-nums">
              {progress.answeredCorrectIds.length} / {totalQuestions}
            </div>
          </div>
          <div className="h-8 w-px bg-[#DCE5E0]" />
          <div>
            <div className="text-[11px] font-semibold text-[#4A5F57]">
              {lang === 'ru' ? 'Лучший экзамен' : 'Үздік сынақ'}
            </div>
            <div className="font-mono text-lg font-black text-[#0369A1] tabular-nums">
              {progress.bestExamScore !== null ? `${progress.bestExamScore}%` : '—'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenSimulation(activeLecture.linkedSimulation ?? 'tolerance')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] hover:bg-[#EDF2F0] px-3.5 py-2 text-xs font-bold text-[#0F241D] transition-colors cursor-pointer"
          >
            <FlaskConical className="w-3.5 h-3.5 text-[#0B7A53]" />
            <span>{lang === 'ru' ? 'Симуляции' : 'Симуляциялар'}</span>
          </button>
          <button
            type="button"
            onClick={onOpenMethodology}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5E0] bg-white hover:bg-[#EDF2F0] px-3.5 py-2 text-xs font-bold text-[#0F241D] transition-colors cursor-pointer"
          >
            <Brain className="w-3.5 h-3.5 text-[#0369A1]" />
            <span>{lang === 'ru' ? 'Методика' : 'Әдістеме'}</span>
          </button>
          <button
            type="button"
            onClick={onStartMockExam}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B7A53] hover:bg-[#096444] px-4 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
          >
            <span>{lang === 'ru' ? 'Пробный экзамен' : 'Сынақ емтиханы'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Mobile Slim Lecture Selector Bar (< lg) — 1 clean compact row! */}
      <section className="lg:hidden rounded-2xl border border-[#DCE5E0] bg-white px-3 py-2.5 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={activeLecture.id <= 1}
            onClick={() => onSelectLecture(Math.max(1, activeLecture.id - 1))}
            aria-label={lang === 'ru' ? 'Предыдущая лекция' : 'Алдыңғы дәріс'}
            className="h-9 w-9 rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] flex items-center justify-center text-[#355246] disabled:opacity-35 shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobilePickerOpen(true)}
            className="flex-1 min-w-0 flex items-center justify-between gap-2 rounded-xl bg-[#F4F8F6] hover:bg-[#EAF3EE] border border-[#DCE5E0]/80 px-3 py-1.5 text-left cursor-pointer"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#0B7A53]">
                <span>
                  {lang === 'ru'
                    ? `ЛЕКЦИЯ ${activeLecture.id} / ${totalLectures}`
                    : `${activeLecture.id}-ДӘРІС / ${totalLectures}`}
                </span>
                {isCompleted && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
              </div>
              <div className="text-xs font-extrabold text-[#0F241D] truncate">
                {lang === 'ru' ? activeLecture.titleRu : activeLecture.titleKz}
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-[#0B7A53] shrink-0" />
          </button>

          <button
            type="button"
            disabled={activeLecture.id >= totalLectures}
            onClick={() => onSelectLecture(Math.min(totalLectures, activeLecture.id + 1))}
            aria-label={lang === 'ru' ? 'Следующая лекция' : 'Келесі дәріс'}
            className="h-9 w-9 rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] flex items-center justify-center text-[#355246] disabled:opacity-35 shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Main Split: Desktop Sidebar + Focused 4-Step Micro-Lesson */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 rounded-2xl border border-[#DCE5E0] bg-white p-4 space-y-3 lg:sticky lg:top-20">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'ru' ? 'Поиск по темам и терминам...' : 'Тақырып немесе термин іздеу...'
              }
              aria-label={lang === 'ru' ? 'Поиск лекций' : 'Дәрістерді іздеу'}
              className="w-full rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] pl-9 pr-3 py-2 text-xs text-[#0F241D] placeholder:text-[#64748B] focus:border-[#0B7A53] focus:bg-white focus:outline-none"
            />
          </div>

          <nav
            aria-label={lang === 'ru' ? 'Список 15 лекций' : '15 дәріс тізімі'}
            className="space-y-1 max-h-[600px] overflow-y-auto pr-1"
          >
            {filteredLectures.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#64748B]">
                {lang === 'ru' ? 'Ничего не найдено' : 'Ештеңе табылмады'}
              </p>
            ) : (
              filteredLectures.map((lec) => {
                const active = lec.id === activeLecture.id;
                const done = progress.completedLectures.includes(lec.id);
                const tCount = (DEEP_TERMS_BY_LECTURE[lec.id] ?? []).length;
                return (
                  <button
                    key={lec.id}
                    type="button"
                    onClick={() => onSelectLecture(lec.id)}
                    className={`w-full rounded-xl px-3 py-2.5 text-left transition-colors flex items-start gap-2.5 cursor-pointer ${
                      active
                        ? 'bg-[#0B7A53]/10 text-[#0F241D] ring-1 ring-[#0B7A53]/25'
                        : 'hover:bg-[#F7F9F8] text-[#355246]'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0" aria-hidden="true">
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-[#0B7A53]" />
                      ) : (
                        <Circle
                          className={`h-4 w-4 ${active ? 'text-[#0B7A53]' : 'text-[#94A3B8]'}`}
                        />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2 text-[10.5px] font-mono text-[#64748B]">
                        <span>
                          {String(lec.id).padStart(2, '0')} · {formatPdfPages(lec.pdfPages, lang)}
                        </span>
                        <span className="text-[#0B7A53] font-bold">{tCount} терм.</span>
                      </span>
                      <span className="block text-xs font-bold leading-snug mt-0.5">
                        {lang === 'ru' ? lec.titleRu : lec.titleKz}
                      </span>
                    </span>
                  </button>
                );
              })
            )}
          </nav>
        </aside>

        {/* Right Detail Panel: Calm, Progressive 4-Step Micro-Lesson */}
        <div ref={cardTopRef} className="lg:col-span-8">
          <article className="rounded-2xl border border-[#DCE5E0] bg-white overflow-hidden shadow-2xs">
            {/* Lecture Header + 4-Step Segmented Stepper */}
            <div className="p-4 sm:p-6 border-b border-[#DCE5E0] space-y-4 bg-gradient-to-b from-[#FAFDFB] to-white">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-[#0B7A53]">
                    <span>
                      {lang === 'ru' ? activeLecture.weekLabelRu : activeLecture.weekLabelKz}
                    </span>
                    <span className="text-[#94A3B8]">·</span>
                    <span className="font-mono text-[#4A5F57]">
                      {formatPdfPages(activeLecture.pdfPages, lang)}
                    </span>
                  </div>
                  <h1 className="text-lg sm:text-2xl font-black text-[#0F241D] leading-snug">
                    {lang === 'ru' ? activeLecture.titleRu : activeLecture.titleKz}
                  </h1>
                  {dualHelper && (
                    <p className="text-xs sm:text-sm text-[#64748B] leading-snug">
                      {activeLecture.titleRu}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onToggleCompleted(activeLecture.id)}
                  title={
                    isCompleted
                      ? lang === 'ru'
                        ? 'Лекция изучена'
                        : 'Дәріс оқылды'
                      : lang === 'ru'
                        ? 'Отметить изученной'
                        : 'Оқылды деп белгілеу'
                  }
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    isCompleted
                      ? 'border-[#0B7A53] bg-[#0B7A53] text-white'
                      : 'border-[#DCE5E0] bg-white text-[#355246] hover:border-[#0B7A53]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {isCompleted
                      ? lang === 'ru'
                        ? 'Изучено'
                        : 'Оқылды'
                      : lang === 'ru'
                        ? 'Отметить'
                        : 'Белгілеу'}
                  </span>
                </button>
              </div>

              {/* 4-Step Guided Progress Bar */}
              <div className="space-y-2">
                <div
                  role="tablist"
                  aria-label={lang === 'ru' ? 'Шаги изучения лекции' : 'Дәрісті оқу қадамдары'}
                  className="grid grid-cols-4 gap-1 rounded-xl bg-[#EDF3F0] p-1 border border-[#DCE5E0]"
                >
                  {STEPS.map((s) => {
                    const Icon = s.icon;
                    const active = step === s.id;
                    const passed = step > s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => changeStep(s.id)}
                        className={`relative flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 rounded-lg py-2 px-0.5 sm:px-2 text-[10.5px] sm:text-xs font-extrabold tracking-tight transition-all cursor-pointer ${
                          active
                            ? 'bg-white text-[#0B7A53] shadow-xs ring-1 ring-[#0B7A53]/20'
                            : passed
                              ? 'text-[#065F46] hover:bg-white/60'
                              : 'text-[#526960] hover:bg-white/60'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1">
                          <span
                            className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-mono ${
                              active
                                ? 'bg-[#0B7A53] text-white'
                                : passed
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-[#DCE5E0] text-[#4A5F57]'
                            }`}
                          >
                            {passed ? <Check className="w-2.5 h-2.5" /> : s.id}
                          </span>
                          <Icon className="hidden sm:inline w-3.5 h-3.5" />
                        </span>
                        <span className="whitespace-nowrap leading-none">
                          {lang === 'ru' ? s.ru : s.kz}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step Content Body (Only ONE bite-sized stage shown at a time!) */}
            <div className="p-4 sm:p-6">
              <AnimatePresence mode="wait">
                {/* STEP 1: Visual Illustration + Plain-Language Essence + 4 Key Numbers */}
                {step === 1 && (
                  <motion.div
                    key={`step1-${activeLecture.id}`}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    {/* Crisp Illustration Card */}
                    <div className="rounded-2xl border border-[#DCE5E0] bg-[#F7F9F8] p-2.5 sm:p-3 space-y-2">
                      <div className="relative group">
                        <SafeIllustration
                          src={activeLecture.illustrationSrc}
                          alt={
                            lang === 'ru'
                              ? activeLecture.illustrationCaptionRu
                              : activeLecture.illustrationCaptionKz
                          }
                          crop={activeLecture.illustrationCrop}
                          className="min-h-[180px] max-h-[280px] sm:max-h-[320px]"
                        />
                        <button
                          type="button"
                          onClick={() => setExpandedVisual('art')}
                          aria-label={lang === 'ru' ? 'Открыть крупно' : 'Үлкейту'}
                          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-[#0F241D]/80 hover:bg-[#0F241D] text-white px-2.5 py-1.5 text-[11px] font-bold backdrop-blur-xs cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>{lang === 'ru' ? 'Крупно' : 'Үлкейту'}</span>
                        </button>
                      </div>
                      <p className="text-[11.5px] text-[#4A5F57] px-1 leading-snug">
                        {lang === 'ru'
                          ? activeLecture.illustrationCaptionRu
                          : activeLecture.illustrationCaptionKz}
                      </p>
                    </div>

                    {/* Plain-Language Friendly Explanation */}
                    {activeSimple && (
                      <div className="rounded-2xl bg-[#ECFDF5] border border-[#0B7A53]/25 p-4 sm:p-5 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-extrabold text-[#065F46]">
                          <Sparkles className="h-4 w-4 shrink-0" />
                          <span>
                            {lang === 'ru'
                              ? 'О чём эта лекция простыми словами'
                              : 'Бұл дәріс не туралы? (Қарапайым тілмен)'}
                          </span>
                        </div>
                        <p className="text-[14px] sm:text-[15.5px] font-medium text-[#0F241D] leading-relaxed">
                          {lang === 'ru' ? activeSimple.ru : activeSimple.kz}
                        </p>
                        {dualHelper && (
                          <p className="text-xs sm:text-sm text-[#355246] leading-relaxed border-t border-[#0B7A53]/15 pt-2.5">
                            <span className="font-bold text-[#065F46]">РУС: </span>
                            {activeSimple.ru}
                          </p>
                        )}
                        <div className="rounded-xl bg-white/90 border border-[#0B7A53]/20 px-3.5 py-2.5 text-xs text-[#065F46] font-bold leading-relaxed">
                          {lang === 'ru' ? 'Главное запомнить: ' : 'Есте сақта: '}
                          <span className="font-medium text-[#0F241D]">
                            {lang === 'ru' ? activeSimple.rememberRu : activeSimple.rememberKz}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* 4 Compact Exam Numbers */}
                    <div className="space-y-2">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#4A5F57]">
                        {lang === 'ru' ? 'Главные цифры и факты' : 'Басты сандар мен деректер'}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {activeLecture.examFacts.map((fact, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-[#DCE5E0] bg-[#FAFDFB] p-3"
                          >
                            <div className="text-[11px] text-[#4A5F57] leading-snug">
                              {lang === 'ru' ? fact.labelRu : fact.labelKz}
                            </div>
                            <div className="mt-1 font-mono text-xs sm:text-[13px] font-extrabold text-[#0F241D] tabular-nums">
                              {lang === 'kz' ? (fact.valueKz ?? fact.value) : fact.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: Interactive Animated SVG Diagram + Clean Numbered Points + Life Example */}
                {step === 2 && (
                  <motion.div
                    key={`step2-${activeLecture.id}`}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    {/* Bespoke Coded SVG Diagram */}
                    <div className="rounded-2xl border border-[#DCE5E0] bg-[#F7F9F8] p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F241D]">
                          <Layers className="h-4 w-4 text-[#0369A1]" />
                          {lang === 'ru'
                            ? 'Визуальная схема темы'
                            : 'Тақырыптың көрнекі SVG-сызбасы'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setExpandedVisual('svg')}
                          className="inline-flex items-center gap-1 rounded-lg bg-white border border-[#DCE5E0] px-2.5 py-1 text-[11px] font-bold text-[#355246] hover:text-[#0B7A53] cursor-pointer"
                        >
                          <Maximize2 className="h-3 w-3" />
                          <span>{lang === 'ru' ? 'Крупно' : 'Үлкейту'}</span>
                        </button>
                      </div>
                      <div className="overflow-hidden rounded-xl border border-[#DCE5E0] bg-white">
                        <LectureSvgDiagram lectureId={activeLecture.id} lang={lang} />
                      </div>
                    </div>

                    {/* Numbered Bite-Sized Summary Cards */}
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-sm sm:text-base font-extrabold text-[#0F241D]">
                          {lang === 'ru' ? 'Главные тезисы по порядку' : 'Негізгі ойлар ретімен'}
                        </h2>
                        {dualHelper && (
                          <button
                            type="button"
                            onClick={() => setShowRuBullets((v) => !v)}
                            className="rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] px-2.5 py-1 text-[11px] font-bold text-[#0B7A53] cursor-pointer"
                          >
                            {showRuBullets ? 'Орысшасын жасыру' : '+ РУС аударма'}
                          </button>
                        )}
                      </div>

                      <ol className="space-y-2">
                        {(lang === 'ru'
                          ? activeLecture.bulletPointsRu
                          : activeLecture.bulletPointsKz
                        ).map((point, idx) => (
                          <li
                            key={idx}
                            className="rounded-xl border border-[#DCE5E0]/90 bg-[#FAFDFB] p-3.5 flex items-start gap-3"
                          >
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#0B7A53]/12 font-mono text-xs font-black text-[#0B7A53]">
                              {idx + 1}
                            </span>
                            <div className="space-y-1.5 text-[13.5px] sm:text-sm text-[#1E3A31] leading-relaxed">
                              <p>{point}</p>
                              {dualHelper && showRuBullets && activeLecture.bulletPointsRu[idx] && (
                                <p className="text-xs text-[#64748B] border-t border-[#DCE5E0] pt-1.5">
                                  {activeLecture.bulletPointsRu[idx]}
                                </p>
                              )}
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Real-life Example */}
                    <div className="rounded-2xl border border-sky-200/80 bg-sky-50/70 p-4 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0369A1]">
                        <BookOpen className="h-4 w-4" />
                        <span>
                          {lang === 'ru' ? 'Понятный пример из жизни' : 'Өмірден нақты мысал'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#0F241D] leading-relaxed">
                        {lang === 'ru' ? activeLecture.exampleRu : activeLecture.exampleKz}
                      </p>
                      {dualHelper && (
                        <p className="text-xs text-[#475569] leading-relaxed border-t border-sky-200/70 pt-2">
                          {activeLecture.exampleRu}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: Deep Plain-Language Term Explorer (1 term at a time OR all list) */}
                {step === 3 && (
                  <motion.div
                    key={`step3-${activeLecture.id}`}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    {/* Header + View Mode Toggle */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="text-sm sm:text-base font-extrabold text-[#0F241D]">
                          {lang === 'ru'
                            ? `Подробный разбор терминов (${deepTerms.length})`
                            : `Терминдерді терең талдау (${deepTerms.length})`}
                        </h2>
                        <p className="text-[11.5px] text-[#4A5F57]">
                          {lang === 'ru'
                            ? `Изучено в этой лекции: ${viewedCountInLecture} из ${deepTerms.length}`
                            : `Қаралғаны: ${viewedCountInLecture} / ${deepTerms.length} — көз шаршамауы үшін 1-ден ашылады`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTermsListMode((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] hover:bg-[#EDF2F0] px-3 py-1.5 text-xs font-bold text-[#355246] cursor-pointer"
                      >
                        <LayoutList className="w-3.5 h-3.5 text-[#0B7A53]" />
                        <span>
                          {termsListMode
                            ? lang === 'ru'
                              ? 'По одному'
                              : '1-ден оқу'
                            : lang === 'ru'
                              ? 'Весь список'
                              : 'Барлық тізім'}
                        </span>
                      </button>
                    </div>

                    {!termsListMode && currentTerm ? (
                      <div className="space-y-4">
                        {/* Scrollable 1-Tap Term Selector Chips */}
                        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
                          {deepTerms.map((t, idx) => {
                            const active = idx === termIdx;
                            const seen = Boolean(viewedTerms[t.id]);
                            const shortLabel = (lang === 'ru' ? t.termRu : t.termKz)
                              .split(/[(:·]/)[0]
                              .trim();
                            return (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => setTermIdx(idx)}
                                className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-all cursor-pointer ${
                                  active
                                    ? 'border-[#0B7A53] bg-[#0B7A53] text-white shadow-xs'
                                    : seen
                                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                                      : 'border-[#DCE5E0] bg-[#F7F9F8] text-[#355246] hover:bg-[#EDF2F0]'
                                }`}
                              >
                                <span className="font-mono text-[10px] opacity-80">{idx + 1}.</span>
                                <span className="max-w-[165px] truncate">{shortLabel}</span>
                                {!active && seen && (
                                  <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Single Focused Deep Term Card */}
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={currentTerm.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.16 }}
                            className="rounded-2xl border border-[#DCE5E0] bg-[#FAFDFB] p-4 sm:p-5 space-y-3.5"
                          >
                            {/* Term Title + Category Badge */}
                            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#DCE5E0] pb-3">
                              <div className="space-y-0.5 min-w-0">
                                <h3 className="text-base sm:text-lg font-black text-[#0F241D] leading-snug">
                                  {lang === 'ru' ? currentTerm.termRu : currentTerm.termKz}
                                </h3>
                                <p className="text-xs font-semibold text-[#64748B]">
                                  {lang === 'ru' ? currentTerm.termKz : currentTerm.termRu}
                                </p>
                              </div>
                              <span className="shrink-0 inline-flex items-center rounded-full bg-[#0B7A53]/10 border border-[#0B7A53]/20 px-2.5 py-1 text-[11px] font-extrabold text-[#065F46]">
                                {lang === 'ru' ? currentTerm.tagRu : currentTerm.tagKz}
                              </span>
                            </div>

                            {/* 1. Plain everyday words FIRST so it clicks immediately */}
                            <div className="rounded-xl bg-[#ECFDF5] border border-[#0B7A53]/25 p-3.5 space-y-1.5">
                              <div className="text-[11px] font-extrabold uppercase tracking-wide text-[#065F46]">
                                {lang === 'ru'
                                  ? 'Простыми словами (как другу)'
                                  : 'Қарапайым тілмен (оңай түсіндірме)'}
                              </div>
                              <p className="text-[13.5px] sm:text-sm font-medium text-[#0F241D] leading-relaxed">
                                {lang === 'ru' ? currentTerm.simpleRu : currentTerm.simpleKz}
                              </p>
                              {dualHelper && (
                                <p className="text-xs text-[#355246] border-t border-[#0B7A53]/15 pt-1.5 leading-relaxed">
                                  <span className="font-bold text-[#065F46]">РУС: </span>
                                  {currentTerm.simpleRu}
                                </p>
                              )}
                            </div>

                            {/* 2. Official Textbook Definition from Professor's PDF */}
                            <div className="rounded-xl bg-white border border-[#DCE5E0] p-3.5 space-y-1.5">
                              <div className="text-[11px] font-extrabold uppercase tracking-wide text-[#4A5F57]">
                                {lang === 'ru'
                                  ? 'Точное определение из лекции (PDF)'
                                  : 'Дәрістегі ресми анықтама (PDF)'}
                              </div>
                              <p className="text-xs sm:text-[13.5px] text-[#1E3A31] leading-relaxed">
                                {lang === 'ru' ? currentTerm.officialRu : currentTerm.officialKz}
                              </p>
                              {dualHelper && (
                                <p className="text-[11.5px] text-[#64748B] border-t border-[#EDF2F0] pt-1.5">
                                  {currentTerm.officialRu}
                                </p>
                              )}
                            </div>

                            {/* 3. Real-Life / Kazakhstan Example & 4. Exam Hook */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              <div className="rounded-xl bg-sky-50/75 border border-sky-200/75 p-3 space-y-1">
                                <div className="text-[11px] font-extrabold text-[#0369A1]">
                                  {lang === 'ru' ? 'Пример из жизни / РК' : 'Өмірден / ҚР мысалы'}
                                </div>
                                <p className="text-xs text-[#0F241D] leading-relaxed">
                                  {lang === 'ru' ? currentTerm.exampleRu : currentTerm.exampleKz}
                                </p>
                              </div>

                              <div className="rounded-xl bg-amber-50/90 border border-amber-300/60 p-3 space-y-1">
                                <div className="text-[11px] font-extrabold text-amber-800">
                                  {lang === 'ru' ? 'Крючок для экзамена' : 'Емтиханда есте сақта'}
                                </div>
                                <p className="text-xs font-semibold text-amber-950 leading-relaxed">
                                  {lang === 'ru' ? currentTerm.examCueRu : currentTerm.examCueKz}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        </AnimatePresence>

                        {/* Prev / Next Term Controls */}
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            disabled={termIdx <= 0}
                            onClick={() => setTermIdx((i) => Math.max(0, i - 1))}
                            className="inline-flex items-center gap-1 rounded-xl border border-[#DCE5E0] bg-white hover:bg-[#F7F9F8] px-3 py-2.5 text-xs font-bold text-[#355246] whitespace-nowrap shrink-0 disabled:opacity-35 cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4 shrink-0" />
                            <span>{lang === 'ru' ? 'Назад' : 'Алдыңғы'}</span>
                          </button>

                          <span className="font-mono text-xs font-extrabold text-[#4A5F57] tabular-nums whitespace-nowrap shrink-0">
                            {termIdx + 1} / {deepTerms.length}
                          </span>

                          <button
                            type="button"
                            disabled={termIdx >= deepTerms.length - 1}
                            onClick={() =>
                              setTermIdx((i) => Math.min(deepTerms.length - 1, i + 1))
                            }
                            className="inline-flex items-center gap-1 rounded-xl border border-[#0B7A53]/30 bg-[#ECFDF5] hover:bg-[#D1FAE5] px-3 py-2.5 text-xs font-extrabold text-[#065F46] whitespace-nowrap shrink-0 disabled:opacity-35 cursor-pointer"
                          >
                            <span>{lang === 'ru' ? 'След. термин' : 'Келесі термин'}</span>
                            <ChevronRight className="w-4 h-4 shrink-0" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Optional Expanded Full List Mode for Fast Revision */
                      <div className="space-y-3">
                        {deepTerms.map((term, idx) => (
                          <div
                            key={term.id}
                            className="rounded-xl border border-[#DCE5E0] bg-[#FAFDFB] p-3.5 space-y-2"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="text-sm font-extrabold text-[#0F241D]">
                                  {idx + 1}. {lang === 'ru' ? term.termRu : term.termKz}
                                </div>
                                <div className="text-[11px] font-medium text-[#64748B]">
                                  {lang === 'ru' ? term.termKz : term.termRu}
                                </div>
                              </div>
                              <span className="shrink-0 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                                {lang === 'ru' ? term.tagRu : term.tagKz}
                              </span>
                            </div>
                            <p className="text-xs sm:text-[13px] font-medium text-[#065F46] bg-[#ECFDF5] rounded-lg px-3 py-2 leading-relaxed">
                              {lang === 'ru' ? term.simpleRu : term.simpleKz}
                            </p>
                            <p className="text-xs text-[#355246] leading-relaxed">
                              {lang === 'ru' ? term.officialRu : term.officialKz}
                            </p>
                            <div className="text-[11.5px] font-bold text-amber-900 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1.5">
                              ★ {lang === 'ru' ? term.examCueRu : term.examCueKz}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* STEP 4: Exam Logic + Built-in Mini-Check (2 real questions) + Finish CTA */}
                {step === 4 && (
                  <motion.div
                    key={`step4-${activeLecture.id}`}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    {/* Golden Exam Logic Rule */}
                    <div className="rounded-2xl border border-amber-300/70 bg-amber-50/90 p-4 sm:p-5 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-amber-800">
                        <Lightbulb className="h-4 w-4" />
                        <span>
                          {lang === 'ru'
                            ? 'Логика: как безошибочно угадать на тесте'
                            : 'Емтихан логикасы: тестте қалай оңай табамыз'}
                        </span>
                      </div>
                      <p className="text-[13.5px] sm:text-sm font-medium text-amber-950 leading-relaxed">
                        {lang === 'ru' ? activeLecture.logicRuleRu : activeLecture.logicRuleKz}
                      </p>
                      {dualHelper && (
                        <p className="text-xs text-amber-900/80 border-t border-amber-300/40 pt-2">
                          {activeLecture.logicRuleRu}
                        </p>
                      )}
                    </div>

                    {/* Built-in Mini-Check (2 Real Exam Questions for Instant Reinforcement!) */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-sm sm:text-base font-extrabold text-[#0F241D]">
                          {lang === 'ru'
                            ? 'Быстрая проверка (2 вопроса по теме)'
                            : 'Жылдам бекіту (тақырып бойынша 2 сұрақ)'}
                        </h2>
                      </div>

                      {miniCheckQuestions.map((q, qIdx) => {
                        const chosen = miniAnswers[q.id];
                        const answered = chosen !== undefined;
                        const options = lang === 'ru' ? q.optionsRu : q.optionsKz;
                        return (
                          <div
                            key={q.id}
                            className="rounded-2xl border border-[#DCE5E0] bg-[#FAFDFB] p-4 space-y-3"
                          >
                            <div className="text-xs sm:text-sm font-bold text-[#0F241D] leading-snug">
                              {qIdx + 1}. {lang === 'ru' ? q.questionRu : q.questionKz}
                            </div>
                            {dualHelper && (
                              <div className="text-[11.5px] text-[#64748B] -mt-1.5">
                                {q.questionRu}
                              </div>
                            )}

                            <div className="space-y-1.5">
                              {options.map((opt, optIdx) => {
                                const isRight = optIdx === q.correctIndex;
                                const isPicked = chosen === optIdx;
                                let cls =
                                  'border-[#DCE5E0] bg-white text-[#1E3A31] hover:border-[#0B7A53]';
                                if (answered) {
                                  if (isRight) {
                                    cls =
                                      'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                                  } else if (isPicked) {
                                    cls = 'border-rose-400 bg-rose-50 text-rose-900';
                                  } else {
                                    cls = 'border-[#DCE5E0]/70 bg-white/60 text-[#64748B]';
                                  }
                                }
                                return (
                                  <button
                                    key={optIdx}
                                    type="button"
                                    disabled={answered}
                                    onClick={() => handleMiniAnswer(q.id, optIdx, q.correctIndex)}
                                    className={`w-full rounded-xl border px-3 py-2.5 text-left text-xs sm:text-[13px] transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>

                            {answered && (
                              <div
                                className={`rounded-xl px-3 py-2 text-xs leading-relaxed ${
                                  chosen === q.correctIndex
                                    ? 'bg-emerald-100/70 text-emerald-950'
                                    : 'bg-amber-50 border border-amber-200 text-amber-950'
                                }`}
                              >
                                <strong className="mr-1">
                                  {chosen === q.correctIndex
                                    ? lang === 'ru'
                                      ? 'Верно!'
                                      : 'Дұрыс!'
                                    : lang === 'ru'
                                      ? 'Подсказка:'
                                      : 'Түсіндірме:'}
                                </strong>
                                {lang === 'ru' ? q.explanationRu : q.explanationKz}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Completion & Next Actions */}
                    <div className="rounded-2xl border border-[#0B7A53]/25 bg-[#ECFDF5]/60 p-4 space-y-3">
                      <button
                        type="button"
                        onClick={() => onToggleCompleted(activeLecture.id)}
                        className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                          isCompleted
                            ? 'bg-[#0B7A53] text-white'
                            : 'bg-white border-2 border-[#0B7A53] text-[#065F46] hover:bg-[#0B7A53] hover:text-white'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {isCompleted
                            ? lang === 'ru'
                              ? 'Лекция отмечена изученной ✓'
                              : 'Дәріс оқылды деп белгіленді ✓'
                            : lang === 'ru'
                              ? 'Завершить и отметить изученной'
                              : 'Дәрісті аяқтадым ✓'}
                        </span>
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onStartLectureQuiz(activeLecture.id)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F241D] hover:bg-[#193A2F] text-white py-2.5 px-3 text-xs font-bold cursor-pointer"
                        >
                          <span>
                            {lang === 'ru'
                              ? `Все ${lectureQuestions.length} вопр. по лекции ${activeLecture.id}`
                              : `${activeLecture.id}-дәрістің барлық ${lectureQuestions.length} сұрағы`}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        {activeLecture.linkedSimulation ? (
                          <button
                            type="button"
                            onClick={() => onOpenSimulation(activeLecture.linkedSimulation!)}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DCE5E0] bg-white hover:bg-[#F7F9F8] text-[#0F241D] py-2.5 px-3 text-xs font-bold cursor-pointer"
                          >
                            <FlaskConical className="w-3.5 h-3.5 text-[#0B7A53]" />
                            <span>
                              {lang === 'ru' ? 'Открыть симуляцию' : 'Симуляцияны ашу'}
                            </span>
                          </button>
                        ) : (
                          activeLecture.id < totalLectures && (
                            <button
                              type="button"
                              onClick={() => onSelectLecture(activeLecture.id + 1)}
                              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#0B7A53]/30 bg-white hover:bg-[#ECFDF5] text-[#065F46] py-2.5 px-3 text-xs font-extrabold cursor-pointer"
                            >
                              <span>
                                {lang === 'ru'
                                  ? `К лекции ${activeLecture.id + 1}`
                                  : `Келесі дәріс (#${activeLecture.id + 1})`}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Clean Bottom Step Navigation Bar */}
            <div className="border-t border-[#DCE5E0] bg-[#FAFDFB] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-2">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => changeStep((step - 1) as LectureStepId)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5E0] bg-white hover:bg-[#F7F9F8] px-3.5 py-2.5 text-xs font-bold text-[#355246] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{lang === 'ru' ? 'Назад' : 'Артқа'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={activeLecture.id <= 1}
                  onClick={() => onSelectLecture(Math.max(1, activeLecture.id - 1))}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5E0] bg-white hover:bg-[#F7F9F8] px-3 py-2.5 text-xs font-bold text-[#355246] disabled:opacity-35 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{lang === 'ru' ? 'Пред. лекция' : 'Алдыңғы дәріс'}</span>
                </button>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => changeStep((step + 1) as LectureStepId)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B7A53] hover:bg-[#096444] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs cursor-pointer"
                >
                  <span>
                    {lang === 'ru'
                      ? `Далее: ${STEPS[step].ru}`
                      : `Келесі: ${STEPS[step].kz}`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={activeLecture.id >= totalLectures}
                  onClick={() => onSelectLecture(Math.min(totalLectures, activeLecture.id + 1))}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B7A53] hover:bg-[#096444] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white disabled:opacity-40 cursor-pointer"
                >
                  <span>
                    {lang === 'ru'
                      ? `Лекция #${Math.min(totalLectures, activeLecture.id + 1)}`
                      : `Келесі дәріс (#${Math.min(totalLectures, activeLecture.id + 1)})`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </article>
        </div>
      </section>

      {/* Mobile Full Lecture Picker Modal Sheet */}
      <AnimatePresence>
        {mobilePickerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#0F241D]/60 backdrop-blur-xs flex items-end justify-center"
            onClick={() => setMobilePickerOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-h-[82dvh] flex flex-col rounded-t-3xl bg-white border-t border-[#DCE5E0] shadow-2xl"
            >
              <div className="p-4 border-b border-[#DCE5E0] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-black text-[#0F241D]">
                      {lang === 'ru' ? 'Выберите лекцию (1–15)' : 'Дәріс таңдау (1–15)'}
                    </h2>
                    <p className="text-[11px] text-[#4A5F57]">
                      {lang === 'ru'
                        ? `Изучено ${progress.completedLectures.length} из ${totalLectures}`
                        : `Оқылғаны: ${progress.completedLectures.length} / ${totalLectures}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobilePickerOpen(false)}
                    aria-label="Жабу"
                    className="h-9 w-9 rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] flex items-center justify-center text-[#0F241D]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      lang === 'ru'
                        ? 'Поиск по теме или термину...'
                        : 'Тақырып немесе термин іздеу...'
                    }
                    className="w-full rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] pl-9 pr-3 py-2.5 text-xs text-[#0F241D] focus:border-[#0B7A53] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="overflow-y-auto p-3 space-y-1.5 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
                {filteredLectures.map((lec) => {
                  const active = lec.id === activeLecture.id;
                  const done = progress.completedLectures.includes(lec.id);
                  const tCount = (DEEP_TERMS_BY_LECTURE[lec.id] ?? []).length;
                  return (
                    <button
                      key={lec.id}
                      type="button"
                      onClick={() => {
                        onSelectLecture(lec.id);
                        setMobilePickerOpen(false);
                      }}
                      className={`w-full rounded-xl px-3 py-3 text-left flex items-start gap-2.5 cursor-pointer ${
                        active
                          ? 'bg-[#0B7A53]/10 text-[#0F241D] ring-1 ring-[#0B7A53]/30'
                          : 'bg-[#FAFDFB] text-[#355246]'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-[#0B7A53] mt-0.5 shrink-0" />
                      ) : (
                        <Circle className="h-4 w-4 text-[#94A3B8] mt-0.5 shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between text-[10.5px] font-mono text-[#64748B]">
                          <span>{String(lec.id).padStart(2, '0')}-дәріс</span>
                          <span className="text-[#0B7A53] font-bold">{tCount} термин</span>
                        </div>
                        <div className="text-xs font-bold leading-snug mt-0.5">
                          {lang === 'ru' ? lec.titleRu : lec.titleKz}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal for Expanding Illustration or SVG Diagram */}
      {expandedVisual && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expandedVisual === 'art' ? 'Иллюстрация' : 'SVG-сызба'}
          className="fixed inset-0 z-50 bg-[#0F241D]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setExpandedVisual(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-white border border-[#DCE5E0] p-4 sm:p-6 space-y-3 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-bold text-[#0F241D]">
                {activeLecture.id}. {lang === 'ru' ? activeLecture.titleRu : activeLecture.titleKz}
              </div>
              <button
                type="button"
                onClick={() => setExpandedVisual(null)}
                aria-label={lang === 'ru' ? 'Закрыть' : 'Жабу'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] text-[#0F241D] hover:bg-[#EDF2F0] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {expandedVisual === 'art' ? (
              <SafeIllustration
                src={activeLecture.illustrationSrc}
                alt={
                  lang === 'ru'
                    ? activeLecture.illustrationCaptionRu
                    : activeLecture.illustrationCaptionKz
                }
                caption={
                  lang === 'ru'
                    ? activeLecture.illustrationCaptionRu
                    : activeLecture.illustrationCaptionKz
                }
                className="max-h-[75vh]"
              />
            ) : (
              <div className="overflow-hidden rounded-xl border border-[#DCE5E0] bg-[#F7F9F8]">
                <LectureSvgDiagram lectureId={activeLecture.id} lang={lang} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
