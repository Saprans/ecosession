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
  Users,
  X,
} from 'lucide-react';
import { LECTURES } from '../data/lectures';
import { LECTURE_RICH_STORIES } from '../data/lectureStories';
import { QUIZ_QUESTIONS } from '../data/questions';
import { COURSE_SCIENTISTS, SCIENTIST_BY_ID } from '../data/scientists';
import { SIMPLE_LECTURE_NOTES } from '../data/simpleNotes';
import { DEEP_TERMS_BY_LECTURE } from '../data/termDetails';
import type { ScientistProfile, SimulationId, StudyLang, StudyProgress } from '../types/ecology';
import { SafeIllustration } from './SafeIllustration';
import { LectureSvgDiagram } from './diagrams/LectureSvgDiagrams';
import { TermIllustration } from './illustrations/TermIllustration';
import {
  formatScientistDate,
  PeopleAndTermsHub,
  ScientistDetailCard,
  ScientistPortrait,
  TermOriginBanner,
} from './PeopleAndTermsHub';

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
  onNextAction?: () => void;
}

const STEPS: {
  id: LectureStepId;
  kz: string;
  ru: string;
  icon: typeof ImageIcon;
}[] = [
  { id: 1, kz: 'Мәні', ru: 'Суть', icon: MessageCircle },
  { id: 2, kz: 'Мазмұн', ru: 'Разбор', icon: Layers },
  { id: 3, kz: 'Терминдер', ru: 'Термины', icon: Tag },
  { id: 4, kz: 'Бекіту', ru: 'Закрепить', icon: Lightbulb },
];

const PREVIEW_SCIENTISTS: ScientistProfile[] = ['darwin', 'haeckel', 'vernadsky']
  .map((id) => SCIENTIST_BY_ID[id])
  .filter((s): s is ScientistProfile => Boolean(s));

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
  onNextAction,
}: LecturesViewProps) {
  const [step, setStep] = useState<LectureStepId>(1);
  const [step3Tab, setStep3Tab] = useState<'people' | 'terms'>('terms');
  const [personIdx, setPersonIdx] = useState(0);
  const [termIdx, setTermIdx] = useState(0);
  const [termsListMode, setTermsListMode] = useState(false);
  const [viewedTerms, setViewedTerms] = useState<Record<string, boolean>>({});
  const [showRuStory, setShowRuStory] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarFilter, setSidebarFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [mobilePickerOpen, setMobilePickerOpen] = useState(false);
  const [expandedVisual, setExpandedVisual] = useState<'art' | 'svg' | null>(null);
  const [miniAnswers, setMiniAnswers] = useState<Record<string, number>>({});

  // Global illustrated "Тұлғалар мен терминдер" Hub modal state
  const [hubOpen, setHubOpen] = useState(false);
  const [hubInitialTab, setHubInitialTab] = useState<'people' | 'terms'>('people');
  const [hubLectureFilter, setHubLectureFilter] = useState<number | 'all'>('all');
  const [hubScientistId, setHubScientistId] = useState<string | null>(null);

  const cardTopRef = useRef<HTMLDivElement | null>(null);

  const totalLectures = LECTURES.length;
  const totalQuestions = QUIZ_QUESTIONS.length;
  const totalDeepTerms = useMemo(
    () => Object.values(DEEP_TERMS_BY_LECTURE).reduce((sum, arr) => sum + arr.length, 0),
    [],
  );

  const activeLecture = LECTURES.find((l) => l.id === selectedLectureId) ?? LECTURES[0];
  const activeSimple = SIMPLE_LECTURE_NOTES[activeLecture.id];
  const activeStory = LECTURE_RICH_STORIES[activeLecture.id];
  const lectureScientists = useMemo(
    () =>
      (activeStory?.scientistIds ?? [])
        .map((id) => SCIENTIST_BY_ID[id])
        .filter((s): s is ScientistProfile => Boolean(s))
        .sort((a, b) => a.chronologyYear - b.chronologyYear),
    [activeStory],
  );
  const deepTerms = useMemo(
    () =>
      [...(DEEP_TERMS_BY_LECTURE[activeLecture.id] ?? [])].sort(
        (a, b) => a.originSortYear - b.originSortYear,
      ),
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

  // Reset step & sub-indices cleanly ONLY when switching lectures
  useEffect(() => {
    setStep(1);
    setTermIdx(0);
    setPersonIdx(0);
    setTermsListMode(false);
    setShowRuStory(false);
    // For Lecture 1 (packed with historical figures), default Step 3 to People first so students meet them!
    setStep3Tab(activeLecture.id === 1 ? 'people' : 'terms');
    onStepChangeRef.current?.(1);
  }, [activeLecture.id]);

  // Mark currently focused term as viewed
  useEffect(() => {
    const activeTerm = deepTerms[termIdx];
    if (step === 3 && step3Tab === 'terms' && activeTerm) {
      setViewedTerms((prev) => (prev[activeTerm.id] ? prev : { ...prev, [activeTerm.id]: true }));
    }
  }, [step, step3Tab, termIdx, deepTerms]);

  const changeStep = (next: LectureStepId) => {
    setStep(next);
    onStepChangeRef.current?.(next);
    if (cardTopRef.current) {
      const rect = cardTopRef.current.getBoundingClientRect();
      if (rect.top < 64) {
        window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 72), behavior: 'smooth' });
      }
    }
  };

  const openPeopleTermsHub = (
    tab: 'people' | 'terms',
    filter: number | 'all' = 'all',
    scientistId: string | null = null,
  ) => {
    setHubInitialTab(tab);
    setHubLectureFilter(filter);
    setHubScientistId(scientistId);
    setHubOpen(true);
  };

  const filteredLectures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LECTURES.filter((lec) => {
      const done = progress.completedLectures.includes(lec.id);
      if (sidebarFilter === 'todo' && done) return false;
      if (sidebarFilter === 'done' && !done) return false;
      if (!q) return true;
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
  }, [searchQuery, sidebarFilter, progress.completedLectures]);

  const currentTerm = deepTerms[termIdx] ?? deepTerms[0];
  const currentScientist = lectureScientists[personIdx] ?? lectureScientists[0];
  const viewedCountInLecture = deepTerms.filter((t) => viewedTerms[t.id]).length;

  const handleMiniAnswer = (qId: string, optionIdx: number, correctIdx: number) => {
    if (miniAnswers[qId] !== undefined) return;
    setMiniAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
    onRecordAnswer?.(qId, optionIdx === correctIdx);
  };

  return (
    <div className="space-y-3.5 sm:space-y-5">
      {/* Compact Desktop Summary Strip */}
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
            onClick={() => openPeopleTermsHub('people', 'all', null)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#0B7A53]/35 bg-[#ECFDF5] hover:bg-[#D1FAE5] px-3.5 py-2 text-xs font-extrabold text-[#065F46] transition-colors cursor-pointer"
          >
            <span className="flex -space-x-1.5">
              {PREVIEW_SCIENTISTS.map((s) => (
                <span
                  key={s.id}
                  className="h-5 w-5 rounded-full overflow-hidden ring-1 ring-white bg-[#DCE5E0]"
                >
                  <ScientistPortrait scientist={s} className="h-full w-full" />
                </span>
              ))}
            </span>
            <span>{lang === 'ru' ? 'Личности и термины' : 'Тұлғалар мен терминдер'}</span>
          </button>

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

      {/* Mobile Slim Lecture Selector + Clear "Тұлғалар мен терминдер" Button (< lg) */}
      <section className="lg:hidden space-y-2">
        <div className="rounded-2xl border border-[#DCE5E0] bg-white px-3 py-2.5 shadow-2xs">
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
        </div>

        {/* Dedicated, Unmissable Mobile Pill for "Тұлғалар мен терминдер" */}
        <button
          type="button"
          onClick={() => openPeopleTermsHub('people', 'all', null)}
          className="w-full rounded-2xl border border-[#0B7A53]/30 bg-gradient-to-r from-[#ECFDF5] via-white to-[#F0F9FF] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left shadow-2xs active:scale-[0.99] transition-transform cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex -space-x-2 shrink-0">
              {PREVIEW_SCIENTISTS.map((s) => (
                <span
                  key={s.id}
                  className="h-7 w-7 rounded-full overflow-hidden ring-2 ring-white bg-[#DCE5E0]"
                >
                  <ScientistPortrait scientist={s} className="h-full w-full" />
                </span>
              ))}
            </span>
            <div className="min-w-0">
              <div className="text-xs font-black text-[#0F241D] truncate">
                {lang === 'ru' ? 'Личности и термины' : 'Тұлғалар мен терминдер'}
              </div>
              <div className="text-[10.5px] font-semibold text-[#4A5F57] truncate">
                {lang === 'ru'
                  ? `${COURSE_SCIENTISTS.length} учёных (карта) · ${totalDeepTerms} терминов`
                  : `${COURSE_SCIENTISTS.length} тұлға (карта) · ${totalDeepTerms} термин`}
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-0.5 rounded-lg bg-[#0B7A53] text-white px-2.5 py-1.5 text-[11px] font-extrabold shrink-0">
            <span>{lang === 'ru' ? 'Открыть' : 'Ашу'}</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </button>
      </section>

      {/* Main Split: Desktop Sidebar + Focused 4-Step Micro-Lesson */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
        {/* Desktop Sidebar — Full-Height, Searchable, Filterable */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 rounded-2xl border border-[#DCE5E0] bg-white p-3.5 space-y-2.5 lg:sticky lg:top-20">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#4A5F57] px-0.5">
              <span>{lang === 'ru' ? 'Навигатор курса' : 'Курс бағдары'}</span>
              <span className="font-mono text-[#0B7A53] tabular-nums">
                {progress.completedLectures.length}/{totalLectures}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[#EDF3F0] overflow-hidden">
              <div
                className="h-full bg-[#0B7A53] rounded-full transition-all duration-300"
                style={{
                  width: `${Math.round((progress.completedLectures.length / totalLectures) * 100)}%`,
                }}
              />
            </div>

            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#64748B]"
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
                className="w-full rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] pl-8 pr-3 py-1.5 text-xs text-[#0F241D] placeholder:text-[#64748B] focus:border-[#0B7A53] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#F1F6F3] p-0.5 border border-[#DCE5E0]/80">
              {(
                [
                  { id: 'all', ru: 'Все', kz: 'Бәрі' },
                  { id: 'todo', ru: 'Осталось', kz: 'Қалғаны' },
                  { id: 'done', ru: 'Изучено', kz: 'Оқылды' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSidebarFilter(f.id)}
                  className={`py-1 rounded-md text-[10.5px] font-bold transition-colors cursor-pointer ${
                    sidebarFilter === f.id
                      ? 'bg-white text-[#0B7A53] shadow-2xs'
                      : 'text-[#4A5F57] hover:text-[#0F241D]'
                  }`}
                >
                  {lang === 'ru' ? f.ru : f.kz}
                </button>
              ))}
            </div>
          </div>

          <nav
            aria-label={lang === 'ru' ? 'Список 15 лекций' : '15 дәріс тізімі'}
            className="space-y-1 max-h-[calc(100vh-240px)] overflow-y-auto pr-1"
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
                const pCount = (LECTURE_RICH_STORIES[lec.id]?.scientistIds ?? []).length;
                const lecSolved = QUIZ_QUESTIONS.filter(
                  (q) => q.lectureId === lec.id && progress.answeredCorrectIds.includes(q.id),
                ).length;
                return (
                  <button
                    key={lec.id}
                    type="button"
                    onClick={() => onSelectLecture(lec.id)}
                    className={`w-full rounded-xl px-2.5 py-2 text-left transition-colors flex items-start gap-2 cursor-pointer ${
                      active
                        ? 'bg-[#0B7A53]/10 text-[#0F241D] ring-1 ring-[#0B7A53]/30'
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
                      <span className="flex items-center justify-between gap-1.5 text-[10px] font-mono text-[#64748B]">
                        <span>
                          {String(lec.id).padStart(2, '0')} · {formatPdfPages(lec.pdfPages, lang)}
                        </span>
                        <span className="text-[#0B7A53] font-bold">
                          {pCount > 0
                            ? lang === 'ru'
                              ? `${pCount} уч. · `
                              : `${pCount} тұлға · `
                            : ''}
                          {tCount} {lang === 'ru' ? 'терм.' : 'терм.'}
                        </span>
                      </span>
                      <span className="block text-xs font-bold leading-snug mt-0.5">
                        {lang === 'ru' ? lec.titleRu : lec.titleKz}
                      </span>
                      {lecSolved > 0 && (
                        <span className="inline-block mt-1 rounded bg-emerald-50 border border-emerald-200/80 px-1.5 py-0.2 font-mono text-[9.5px] font-bold text-[#065F46] tabular-nums">
                          {lang === 'ru' ? `Тест: ${lecSolved}/7` : `Тест: ${lecSolved}/7`}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })
            )}
          </nav>
        </aside>

        {/* Right Detail Panel: Wide, Calm, Progressive 4-Step Story-Driven Micro-Lesson */}
        <div ref={cardTopRef} className="lg:col-span-8 xl:col-span-9">
          <article className="rounded-2xl border border-[#DCE5E0] bg-white shadow-2xs">
            {/* Lecture Header */}
            <div className="p-4 sm:p-6 pb-3 sm:pb-4 rounded-t-2xl bg-gradient-to-b from-[#FAFDFB] to-white">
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
            </div>

            {/* Sticky 4-Step Orientation Bar (always visible while scrolling!) */}
            <div className="sticky top-14 md:top-16 z-20 px-4 sm:px-6 py-2.5 border-y border-[#DCE5E0] bg-white/95 backdrop-blur-md">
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

            {/* Step Content Body */}
            <div className="p-4 sm:p-6">
              <AnimatePresence mode="wait">
                {/* STEP 1: Illustration + Rich Context Story + Key Anchor Numbers */}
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

                    {/* Rich Context Story Block ("Неге бұл маңызды?") */}
                    {activeStory && (
                      <div className="rounded-2xl bg-[#ECFDF5] border border-[#0B7A53]/25 p-4 sm:p-5 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-extrabold text-[#065F46]">
                          <Sparkles className="h-4 w-4 shrink-0" />
                          <span>
                            {lang === 'ru' ? activeStory.introTitleRu : activeStory.introTitleKz}
                          </span>
                        </div>
                        <p className="text-[14px] sm:text-[15.5px] font-medium text-[#0F241D] leading-relaxed">
                          {lang === 'ru' ? activeStory.contextRu : activeStory.contextKz}
                        </p>
                        {dualHelper && (
                          <p className="text-xs sm:text-sm text-[#355246] leading-relaxed border-t border-[#0B7A53]/15 pt-2.5">
                            <span className="font-bold text-[#065F46]">РУС: </span>
                            {activeStory.contextRu}
                          </p>
                        )}
                        {activeSimple && (
                          <div className="rounded-xl bg-white/90 border border-[#0B7A53]/20 px-3.5 py-2.5 text-xs text-[#065F46] font-bold leading-relaxed">
                            {lang === 'ru' ? 'Главный ориентир: ' : 'Басты бағдар: '}
                            <span className="font-medium text-[#0F241D]">
                              {lang === 'ru' ? activeSimple.rememberRu : activeSimple.rememberKz}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Quick Preview of This Lecture's Scientists (if any!) */}
                    {lectureScientists.length > 0 && (
                      <div className="rounded-2xl border border-[#DCE5E0] bg-[#FAFDFB] p-3.5 sm:p-4 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F241D]">
                            <Users className="w-4 h-4 text-[#0B7A53]" />
                            <span>
                              {lang === 'ru'
                                ? `Ключевые учёные этой лекции (${lectureScientists.length})`
                                : `Осы дәрістің басты тұлғалары (${lectureScientists.length})`}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setStep3Tab('people');
                              changeStep(3);
                            }}
                            className="text-[11px] font-extrabold text-[#0B7A53] hover:underline cursor-pointer shrink-0"
                          >
                            {lang === 'ru' ? 'Все биографии →' : 'Өмірбаяндары →'}
                          </button>
                        </div>

                        <div className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-1 -mx-0.5 px-0.5">
                          {lectureScientists.map((person, idx) => (
                            <button
                              key={person.id}
                              type="button"
                              onClick={() => {
                                setPersonIdx(idx);
                                setStep3Tab('people');
                                changeStep(3);
                              }}
                              className="w-[122px] shrink-0 rounded-xl border border-[#DCE5E0] bg-white hover:border-[#0B7A53] transition-colors overflow-hidden text-left flex flex-col cursor-pointer"
                            >
                              <div className="relative h-24 w-full bg-[#EDF2F0]">
                                <ScientistPortrait scientist={person} className="w-full h-full" />
                                <span className="absolute bottom-1 left-1 rounded bg-[#0F241D]/80 text-white px-1.5 py-0.5 font-mono text-[9.5px] font-bold">
                                  {formatScientistDate(person.keyYear, lang)}
                                </span>
                              </div>
                              <div className="p-2 space-y-0.5">
                                <div className="text-[11px] font-black text-[#0F241D] leading-tight line-clamp-1">
                                  {lang === 'ru' ? person.nameRu : person.nameKz}
                                </div>
                                <div className="text-[10px] text-[#4A5F57] leading-tight line-clamp-2">
                                  {lang === 'ru' ? person.keyBadgeRu : person.keyBadgeKz}
                                </div>
                              </div>
                            </button>
                          ))}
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

                {/* STEP 2: Animated SVG Schema + Structured Story Chapters + Life Example */}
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
                            ? 'Наглядная схема темы'
                            : 'Тақырыптың көрнекі сызбасы'}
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

                    {/* Structured Story Chapters (Natural, Connected Explanation instead of dry date dumps!) */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-sm sm:text-base font-extrabold text-[#0F241D]">
                          {lang === 'ru' ? 'Подробный разбор по шагам' : 'Тақырыптың кезеңдік мазмұны'}
                        </h2>
                        {dualHelper && (
                          <button
                            type="button"
                            onClick={() => setShowRuStory((v) => !v)}
                            className="rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] px-2.5 py-1 text-[11px] font-bold text-[#0B7A53] cursor-pointer"
                          >
                            {showRuStory ? 'Орысшасын жасыру' : '+ РУС аударма'}
                          </button>
                        )}
                      </div>

                      {activeStory && activeStory.storyBlocks.length > 0 ? (
                        <div className="space-y-3">
                          {activeStory.storyBlocks.map((block, idx) => (
                            <div
                              key={idx}
                              className="rounded-2xl border border-[#DCE5E0] bg-[#FAFDFB] p-4 space-y-2"
                            >
                              <div className="flex items-center gap-2">
                                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#0B7A53] font-mono text-xs font-black text-white">
                                  {idx + 1}
                                </span>
                                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#065F46]">
                                  {lang === 'ru' ? block.badgeRu : block.badgeKz}
                                </span>
                              </div>
                              <h3 className="text-sm sm:text-[15px] font-black text-[#0F241D] leading-snug">
                                {lang === 'ru' ? block.titleRu : block.titleKz}
                              </h3>
                              <p className="text-[13.5px] sm:text-sm text-[#1E3A31] leading-relaxed">
                                {lang === 'ru' ? block.bodyRu : block.bodyKz}
                              </p>
                              {dualHelper && showRuStory && (
                                <p className="text-xs text-[#64748B] border-t border-[#DCE5E0] pt-2 leading-relaxed">
                                  {block.bodyRu}
                                </p>
                              )}
                              {(block.exampleKz || block.exampleRu) && (
                                <div className="rounded-xl bg-white border border-[#DCE5E0] px-3 py-2 text-xs text-[#355246] leading-relaxed">
                                  <strong className="text-[#0B7A53]">
                                    {lang === 'ru' ? 'Важная деталь: ' : 'Маңызды дерек: '}
                                  </strong>
                                  {lang === 'ru' ? block.exampleRu : block.exampleKz}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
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
                              <p className="text-[13.5px] sm:text-sm text-[#1E3A31] leading-relaxed">
                                {point}
                              </p>
                            </li>
                          ))}
                        </ol>
                      )}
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

                {/* STEP 3: People (with Portraits & Bios) + Deep Term Explorer */}
                {step === 3 && (
                  <motion.div
                    key={`step3-${activeLecture.id}`}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    {/* Sub-Switcher when this lecture has scientists */}
                    {lectureScientists.length > 0 && (
                      <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#EDF3F0] p-1 border border-[#DCE5E0]">
                        <button
                          type="button"
                          onClick={() => setStep3Tab('people')}
                          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                            step3Tab === 'people'
                              ? 'bg-white text-[#0B7A53] shadow-xs'
                              : 'text-[#4A5F57] hover:text-[#0F241D]'
                          }`}
                        >
                          <Users className="w-3.5 h-3.5" />
                          <span>
                            {lang === 'ru'
                              ? `Личности (${lectureScientists.length})`
                              : `Тұлғалар (${lectureScientists.length})`}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep3Tab('terms')}
                          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                            step3Tab === 'terms'
                              ? 'bg-white text-[#0B7A53] shadow-xs'
                              : 'text-[#4A5F57] hover:text-[#0F241D]'
                          }`}
                        >
                          <Tag className="w-3.5 h-3.5" />
                          <span>
                            {lang === 'ru'
                              ? `Термины (${deepTerms.length})`
                              : `Терминдер (${deepTerms.length})`}
                          </span>
                        </button>
                      </div>
                    )}

                    {/* PEOPLE VIEW inside Step 3 */}
                    {lectureScientists.length > 0 && step3Tab === 'people' && currentScientist ? (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h2 className="text-sm sm:text-base font-extrabold text-[#0F241D]">
                              {lang === 'ru'
                                ? `Учёные лекции #${activeLecture.id}`
                                : `${activeLecture.id}-дәрістің басты тұлғалары`}
                            </h2>
                            <p className="text-[11.5px] text-[#4A5F57]">
                              {lang === 'ru'
                                ? 'Нажми на портрет, чтобы узнать биографию и вклад'
                                : 'Өмірбаяны мен ашқан жаңалығын көру үшін тұлғаны таңда'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => openPeopleTermsHub('people', 'all', null)}
                            className="inline-flex items-center gap-1 rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] hover:bg-[#EDF2F0] px-3 py-1.5 text-xs font-bold text-[#0B7A53] cursor-pointer"
                          >
                            <span>
                              {lang === 'ru'
                                ? `Все ${COURSE_SCIENTISTS.length} учёных`
                                : `Барлық ${COURSE_SCIENTISTS.length} тұлға`}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Avatar Pill Selector */}
                        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
                          {lectureScientists.map((s, idx) => {
                            const active = idx === personIdx;
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => setPersonIdx(idx)}
                                className={`shrink-0 inline-flex items-center gap-2 rounded-full border pl-1.5 pr-3 py-1 text-xs font-bold transition-all cursor-pointer ${
                                  active
                                    ? 'border-[#0B7A53] bg-[#0B7A53] text-white shadow-xs'
                                    : 'border-[#DCE5E0] bg-[#FAFDFB] text-[#355246] hover:bg-[#EDF2F0]'
                                }`}
                              >
                                <span className="h-6 w-6 rounded-full overflow-hidden bg-white/20 shrink-0">
                                  <ScientistPortrait scientist={s} className="h-full w-full" />
                                </span>
                                <span className="whitespace-nowrap">
                                  {(lang === 'ru' ? s.nameRu : s.nameKz).split(' ').slice(-1)[0]}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <AnimatePresence mode="wait">
                          <motion.div
                            key={currentScientist.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.16 }}
                          >
                            <ScientistDetailCard
                              scientist={currentScientist}
                              lang={lang}
                              dualHelper={dualHelper}
                              indexLabel={`${personIdx + 1} / ${lectureScientists.length}`}
                              onPrev={
                                personIdx > 0 ? () => setPersonIdx((i) => Math.max(0, i - 1)) : undefined
                              }
                              onNext={
                                personIdx < lectureScientists.length - 1
                                  ? () =>
                                      setPersonIdx((i) =>
                                        Math.min(lectureScientists.length - 1, i + 1),
                                      )
                                  : undefined
                              }
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    ) : (
                      /* TERMS VIEW inside Step 3 */
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h2 className="text-sm sm:text-base font-extrabold text-[#0F241D]">
                              {lang === 'ru'
                                ? `Подробный разбор терминов (${deepTerms.length})`
                                : `Терминдерді терең талдау (${deepTerms.length})`}
                            </h2>
                            <p className="text-[11.5px] text-[#4A5F57]">
                              {lang === 'ru'
                                ? `По хронологии появления (${viewedCountInLecture}/${deepTerms.length}) — сначала автор и год, затем суть`
                                : `Хронология ретімен (${viewedCountInLecture}/${deepTerms.length}) — алдымен кім/қашан ұсынды, сосын мәні`}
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
                                    <span className="font-mono text-[10px] opacity-80">
                                      {lang === 'ru' ? t.originYearRu : t.originYearKz}
                                    </span>
                                    <span className="max-w-[155px] truncate">{shortLabel}</span>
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

                                {/* 1. WHO & WHEN FIRST — BEFORE THE ESSENCE! */}
                                <TermOriginBanner
                                  term={currentTerm}
                                  lang={lang}
                                  dualHelper={dualHelper}
                                  onOpenScientist={(sid) => openPeopleTermsHub('people', 'all', sid)}
                                />

                                {/* 2. BESPOKE VISUAL ILLUSTRATION FOR THIS EXACT TERM */}
                                <TermIllustration termId={currentTerm.id} lang={lang} />

                                <div className="rounded-xl bg-[#ECFDF5] border border-[#0B7A53]/25 p-3.5 space-y-1.5">
                                  <div className="text-[11px] font-extrabold uppercase tracking-wide text-[#065F46]">
                                    {lang === 'ru'
                                      ? 'Суть термина простыми словами'
                                      : 'Терминнің мәні (қарапайым тілмен)'}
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

                                <div className="rounded-xl bg-white border border-[#DCE5E0] p-3.5 space-y-1.5">
                                  <div className="text-[11px] font-extrabold uppercase tracking-wide text-[#4A5F57]">
                                    {lang === 'ru'
                                      ? 'Точное определение из лекции (PDF)'
                                      : 'Дәрістегі ресми анықтама (PDF)'}
                                  </div>
                                  <p className="text-xs sm:text-[13.5px] text-[#1E3A31] leading-relaxed">
                                    {lang === 'ru'
                                      ? currentTerm.officialRu
                                      : currentTerm.officialKz}
                                  </p>
                                  {dualHelper && (
                                    <p className="text-[11.5px] text-[#64748B] border-t border-[#EDF2F0] pt-1.5">
                                      {currentTerm.officialRu}
                                    </p>
                                  )}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                  <div className="rounded-xl bg-sky-50/75 border border-sky-200/75 p-3 space-y-1">
                                    <div className="text-[11px] font-extrabold text-[#0369A1]">
                                      {lang === 'ru' ? 'Пример из жизни / РК' : 'Өмірден / ҚР мысалы'}
                                    </div>
                                    <p className="text-xs text-[#0F241D] leading-relaxed">
                                      {lang === 'ru'
                                        ? currentTerm.exampleRu
                                        : currentTerm.exampleKz}
                                    </p>
                                  </div>

                                  <div className="rounded-xl bg-amber-50/90 border border-amber-300/60 p-3 space-y-1">
                                    <div className="text-[11px] font-extrabold text-amber-800">
                                      {lang === 'ru' ? 'Крючок для экзамена' : 'Емтиханда есте сақта'}
                                    </div>
                                    <p className="text-xs font-semibold text-amber-950 leading-relaxed">
                                      {lang === 'ru'
                                        ? currentTerm.examCueRu
                                        : currentTerm.examCueKz}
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
                                <TermOriginBanner
                                  term={term}
                                  lang={lang}
                                  dualHelper={dualHelper}
                                  onOpenScientist={(sid) => openPeopleTermsHub('people', 'all', sid)}
                                />
                                <TermIllustration termId={term.id} lang={lang} />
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
                      </div>
                    )}

                    {/* Quick Link to Full Illustrated Atlas */}
                    <div className="pt-1 flex justify-center">
                      <button
                        type="button"
                        onClick={() => openPeopleTermsHub(step3Tab, 'all', null)}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B7A53] hover:underline cursor-pointer"
                      >
                        <Users className="w-3.5 h-3.5" />
                        <span>
                          {lang === 'ru'
                            ? `Открыть общий справочник: ${COURSE_SCIENTISTS.length} учёных и ${totalDeepTerms} терминов`
                            : `Жалпы анықтамалықты ашу: ${COURSE_SCIENTISTS.length} тұлға және ${totalDeepTerms} термин`}
                        </span>
                      </button>
                    </div>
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

                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-sm sm:text-base font-extrabold text-[#0F241D]">
                          {lang === 'ru'
                            ? 'Быстрая разминка (2 вопроса по теме)'
                            : 'Жылдам жылыну (осы дәрістен 2 сұрақ)'}
                        </h2>
                        <span className="rounded-full bg-[#EDF3F0] px-2.5 py-0.5 text-[11px] font-bold text-[#355246]">
                          {lang === 'ru' ? 'Шаг 1 из 2 · без таймера' : '1-қадам · уақытсыз'}
                        </span>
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

                    <div className="rounded-2xl border border-[#0B7A53]/25 bg-[#ECFDF5]/60 p-4 sm:p-5 space-y-3.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="text-xs sm:text-sm font-black text-[#0F241D]">
                            {lang === 'ru'
                              ? `Закрепи лекцию #${activeLecture.id} — мини-тест из ${lectureQuestions.length} вопросов`
                              : `${activeLecture.id}-дәрісті бекіту — бар болғаны ${lectureQuestions.length} сұрақ`}
                          </div>
                          <p className="text-[11.5px] text-[#355246] mt-0.5">
                            {lang === 'ru'
                              ? 'Откроются ТОЛЬКО 7 вопросов по этой лекции (не общий марафон на 105 вопросов).'
                              : 'Тек осы дәрістің 7 сұрағы ашылады — 105 сұрақтық жалпы тест емес!'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onStartLectureQuiz(activeLecture.id)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B7A53] hover:bg-[#096444] text-white py-2.5 px-4 text-xs sm:text-sm font-extrabold shadow-xs cursor-pointer shrink-0"
                        >
                          <span>
                            {lang === 'ru'
                              ? `Пройти 7 вопросов лекции #${activeLecture.id}`
                              : `${activeLecture.id}-дәрістің 7 сұрағын тапсыру`}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[#0B7A53]/15">
                        <button
                          type="button"
                          onClick={() => onToggleCompleted(activeLecture.id)}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-extrabold transition-colors cursor-pointer ${
                            isCompleted
                              ? 'bg-[#0F241D] text-white'
                              : 'bg-white border border-[#0B7A53]/40 text-[#065F46] hover:bg-[#0B7A53] hover:text-white'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>
                            {isCompleted
                              ? lang === 'ru'
                                ? 'Лекция изучена ✓'
                                : 'Дәріс оқылды ✓'
                              : lang === 'ru'
                                ? 'Отметить изученной'
                                : 'Оқылды деп белгілеу'}
                          </span>
                        </button>

                        {activeLecture.linkedSimulation && (
                          <button
                            type="button"
                            onClick={() => onOpenSimulation(activeLecture.linkedSimulation!)}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DCE5E0] bg-white hover:bg-[#F7F9F8] text-[#0F241D] py-2.5 px-3 text-xs font-bold cursor-pointer"
                          >
                            <FlaskConical className="w-3.5 h-3.5 text-[#0B7A53]" />
                            <span>
                              {lang === 'ru' ? 'Открыть симуляцию' : 'Симуляцияны көру'}
                            </span>
                          </button>
                        )}

                        {activeLecture.id < totalLectures && (
                          <button
                            type="button"
                            onClick={() => onSelectLecture(activeLecture.id + 1)}
                            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#0B7A53]/30 bg-white hover:bg-[#ECFDF5] text-[#065F46] py-2.5 px-3 text-xs font-extrabold cursor-pointer ${
                              activeLecture.linkedSimulation ? '' : 'sm:col-span-2'
                            }`}
                          >
                            <span>
                              {lang === 'ru'
                                ? `Перейти к лекции #${activeLecture.id + 1}`
                                : `${activeLecture.id + 1}-дәріске өту`}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Clean Bottom Step Navigation Bar */}
            <div className="rounded-b-2xl border-t border-[#DCE5E0] bg-[#FAFDFB] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-2">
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
                  onClick={() => {
                    changeStep((step + 1) as LectureStepId);
                    onNextAction?.();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B7A53] hover:bg-[#096444] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs cursor-pointer"
                >
                  <span>
                    {lang === 'ru' ? `Далее: ${STEPS[step].ru}` : `Келесі: ${STEPS[step].kz}`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={activeLecture.id >= totalLectures}
                  onClick={() => {
                    onSelectLecture(Math.min(totalLectures, activeLecture.id + 1));
                    onNextAction?.();
                  }}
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
                  const pCount = (LECTURE_RICH_STORIES[lec.id]?.scientistIds ?? []).length;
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
                          <span>
                            {lang === 'ru'
                              ? `Лекция ${String(lec.id).padStart(2, '0')}`
                              : `${String(lec.id).padStart(2, '0')}-дәріс`}
                          </span>
                          <span className="text-[#0B7A53] font-bold">
                            {pCount > 0
                              ? lang === 'ru'
                                ? `${pCount} уч. · `
                                : `${pCount} тұлға · `
                              : ''}
                            {tCount} {lang === 'ru' ? 'терм.' : 'термин'}
                          </span>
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

      {/* Unified "Тұлғалар мен терминдер" Illustrated Atlas Modal */}
      <PeopleAndTermsHub
        open={hubOpen}
        initialTab={hubInitialTab}
        initialLectureFilter={hubLectureFilter}
        initialScientistId={hubScientistId}
        lang={lang}
        showRuHelper={showRuHelper}
        onClose={() => setHubOpen(false)}
        onSelectLecture={(lecId) => onSelectLecture(lecId)}
      />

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
