import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  Circle,
  FlaskConical,
  Lightbulb,
  BookOpen,
  ArrowRight,
  Search,
  Layers,
  Image as ImageIcon,
  Maximize2,
  X,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Brain,
} from 'lucide-react';
import { ASSETS, LECTURES } from '../data/lectures';
import { QUIZ_QUESTIONS } from '../data/questions';
import { SIMPLE_LECTURE_NOTES } from '../data/simpleNotes';
import type { SimulationId, StudyLang, StudyProgress } from '../types/ecology';
import { SafeIllustration } from './SafeIllustration';
import { LectureSvgDiagram } from './diagrams/LectureSvgDiagrams';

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
  onOpenSimulation: (simId: SimulationId) => void;
  onStartLectureQuiz: (lectureId: number) => void;
  onStartMockExam: () => void;
  onOpenMethodology: () => void;
}

export function LecturesView({
  lang,
  showRuHelper,
  selectedLectureId,
  onSelectLecture,
  progress,
  onToggleCompleted,
  onOpenSimulation,
  onStartLectureQuiz,
  onStartMockExam,
  onOpenMethodology,
}: LecturesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileListOpen, setMobileListOpen] = useState(false);
  const [expandedVisual, setExpandedVisual] = useState<'art' | 'svg' | null>(null);

  const totalLectures = LECTURES.length;
  const totalQuestions = QUIZ_QUESTIONS.length;

  const filteredLectures = LECTURES.filter((lec) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      lec.titleRu.toLowerCase().includes(q) ||
      lec.titleKz.toLowerCase().includes(q) ||
      lec.coreIdeaRu.toLowerCase().includes(q) ||
      lec.coreIdeaKz.toLowerCase().includes(q) ||
      lec.keyTerms.some(
        (t) =>
          t.termRu.toLowerCase().includes(q) ||
          t.termKz.toLowerCase().includes(q)
      )
    );
  });

  const activeLecture =
    LECTURES.find((l) => l.id === selectedLectureId) ?? LECTURES[0];
  const activeSimple = SIMPLE_LECTURE_NOTES[activeLecture.id];
  const isCompleted = progress.completedLectures.includes(activeLecture.id);
  const lectureQuestionCount = QUIZ_QUESTIONS.filter(
    (q) => q.lectureId === activeLecture.id
  ).length;

  const dualHelper = lang === 'kz' && showRuHelper;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Compact Hero Banner — balanced 2-column stretch */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-[#DCE5E0] bg-white p-5 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#4A5F57]">
              <span>{lang === 'ru' ? `${totalLectures} лекций` : `${totalLectures} дәріс`}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'ru' ? `${totalQuestions} вопросов` : `${totalQuestions} сұрақ`}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'ru' ? '5 симуляций' : '5 симуляция'}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0B7A53] font-semibold">made by Tursyn Zhantas</span>
            </div>
            <h1 className="mt-2.5 text-2xl sm:text-4xl font-bold tracking-tight text-[#0F241D] leading-[1.15]">
              {lang === 'ru'
                ? 'Подготовка к сессии по экологии простым языком'
                : 'Экология сессиясына оңай әрі нақты дайындық'}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#355246] leading-relaxed max-w-2xl">
              {lang === 'ru'
                ? 'Все 15 лекций объяснены простыми словами без сложных формул, с наглядными иллюстрациями, анимированными SVG-схемами и базой из 105 реальных тестовых вопросов.'
                : 'Барлық 15 дәріс күрделі формуласыз қарапайым қазақ тілінде, жанында орысша көмекші аудармасымен, иллюстрациялар, SVG-сызбалар және 105 нағыз емтихан сұрағымен жиналған.'}
            </p>
            {dualHelper && (
              <p className="mt-1.5 text-xs sm:text-sm text-[#64748B] leading-relaxed max-w-2xl">
                Все 15 лекций объяснены простыми словами — казахский сверху, понятный русский перевод рядом, чтобы быстро уловить суть перед тестом.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onStartMockExam}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B7A53] px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#096444] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'ru' ? 'Пройти пробный экзамен' : 'Сынақ емтиханын бастау'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpenSimulation('tolerance')}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#0F241D] hover:bg-[#EDF2F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FlaskConical className="h-4 w-4 text-[#0B7A53]" aria-hidden="true" />
              {lang === 'ru' ? 'Интерактивные модели' : 'Симуляцияларды ашу'}
            </button>
            <button
              type="button"
              onClick={onOpenMethodology}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DCE5E0] bg-white px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#0F241D] hover:bg-[#EDF2F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Brain className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
              {lang === 'ru' ? 'Методика и формулы' : 'Дайындық әдістемесі'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col">
          <SafeIllustration
            src={ASSETS.kazakhstan}
            alt={
              lang === 'ru'
                ? 'Экологический атлас Казахстана: Каспий, Балхаш, ВИЭ и горы Иле-Алатау'
                : 'Қазақстанның экологиялық атласы: Каспий, Балқаш, баламалы энергия және Іле Алатауы'
            }
            className="h-full min-h-[200px] sm:min-h-[240px]"
          />
        </div>
      </section>

      {/* Progress Strip — full-width 4-column metric bar below hero */}
      <section
        aria-label={lang === 'ru' ? 'Прогресс подготовки' : 'Дайындық барысы'}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
      >
        <div className="rounded-xl border border-[#DCE5E0] bg-white px-4 py-3.5 sm:px-5 sm:py-4">
          <div className="text-xs text-[#4A5F57]">
            {lang === 'ru' ? 'Изучено лекций' : 'Оқылған дәрістер'}
          </div>
          <div className="mt-1 font-mono text-xl sm:text-2xl font-bold text-[#0F241D] tabular-nums">
            {progress.completedLectures.length} / {totalLectures}
          </div>
        </div>
        <div className="rounded-xl border border-[#DCE5E0] bg-white px-4 py-3.5 sm:px-5 sm:py-4">
          <div className="text-xs text-[#4A5F57]">
            {lang === 'ru' ? 'Освоено вопросов' : 'Меңгерілген сұрақтар'}
          </div>
          <div className="mt-1 font-mono text-xl sm:text-2xl font-bold text-[#0B7A53] tabular-nums">
            {progress.answeredCorrectIds.length} / {totalQuestions}
          </div>
        </div>
        <div className="rounded-xl border border-[#DCE5E0] bg-white px-4 py-3.5 sm:px-5 sm:py-4">
          <div className="text-xs text-[#4A5F57]">
            {lang === 'ru' ? 'Ошибки на повтор' : 'Қайталауға қателер'}
          </div>
          <div className="mt-1 font-mono text-xl sm:text-2xl font-bold text-[#C27803] tabular-nums">
            {progress.mistakeIds.length}
          </div>
        </div>
        <div className="rounded-xl border border-[#DCE5E0] bg-white px-4 py-3.5 sm:px-5 sm:py-4">
          <div className="text-xs text-[#4A5F57]">
            {lang === 'ru' ? 'Лучший экзамен' : 'Үздік сынақ нәтижесі'}
          </div>
          <div className="mt-1 font-mono text-xl sm:text-2xl font-bold text-[#0369A1] tabular-nums">
            {progress.bestExamScore !== null ? `${progress.bestExamScore}%` : '—'}
          </div>
        </div>
      </section>

      {/* Mobile Compact Lecture Quick-Picker (visible only below lg) */}
      <section className="lg:hidden rounded-xl border border-[#DCE5E0] bg-white p-3.5 space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="block text-[11px] font-mono font-semibold text-[#0B7A53]">
              {lang === 'ru'
                ? `Лекция ${activeLecture.id} из ${totalLectures}`
                : `${activeLecture.id}-дәріс (барлығы ${totalLectures})`}
            </span>
            <span className="block text-xs font-bold text-[#0F241D] truncate mt-0.5">
              {lang === 'ru' ? activeLecture.titleRu : activeLecture.titleKz}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileListOpen((o) => !o)}
            aria-expanded={mobileListOpen}
            className="inline-flex items-center gap-1 rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] px-3 py-1.5 min-h-[36px] text-xs font-semibold text-[#0B7A53] cursor-pointer whitespace-nowrap shrink-0"
          >
            {mobileListOpen
              ? lang === 'ru'
                ? 'Свернуть список'
                : 'Тізімді жабу'
              : lang === 'ru'
              ? 'Все 15 тем'
              : 'Барлық 15 тақырып'}
            {mobileListOpen ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Horizontal 1-tap number strip for phones */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-0.5 px-0.5"
          role="navigation"
          aria-label={lang === 'ru' ? 'Быстрый выбор лекции' : 'Дәрісті жылдам таңдау'}
        >
          {LECTURES.map((lec) => {
            const active = lec.id === activeLecture.id;
            const done = progress.completedLectures.includes(lec.id);
            return (
              <button
                key={lec.id}
                type="button"
                onClick={() => {
                  onSelectLecture(lec.id);
                  setMobileListOpen(false);
                }}
                aria-label={`${lec.id}: ${lang === 'ru' ? lec.titleRu : lec.titleKz}`}
                className={`min-w-[44px] min-h-[44px] rounded-lg border font-mono text-xs font-bold transition-colors flex flex-col items-center justify-center shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'border-[#0B7A53] bg-[#0B7A53] text-white'
                    : done
                    ? 'border-[#0B7A53]/40 bg-[#ECFDF5] text-[#065F46]'
                    : 'border-[#DCE5E0] bg-[#F7F9F8] text-[#355246]'
                }`}
              >
                <span>{String(lec.id).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>

        {mobileListOpen && (
          <div className="space-y-2 border-t border-[#DCE5E0] pt-3">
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
                  lang === 'ru'
                    ? 'Поиск по темам и терминам...'
                    : 'Тақырып немесе термин іздеу...'
                }
                aria-label={lang === 'ru' ? 'Поиск лекций' : 'Дәрістерді іздеу'}
                className="w-full rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] pl-9 pr-3 py-2 text-xs text-[#0F241D] focus:border-[#0B7A53] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="max-h-64 overflow-y-auto space-y-1">
              {filteredLectures.map((lec) => {
                const active = lec.id === activeLecture.id;
                const done = progress.completedLectures.includes(lec.id);
                return (
                  <button
                    key={lec.id}
                    type="button"
                    onClick={() => {
                      onSelectLecture(lec.id);
                      setMobileListOpen(false);
                    }}
                    className={`w-full rounded-lg px-3 py-2.5 text-left flex items-start gap-2.5 cursor-pointer ${
                      active ? 'bg-[#0B7A53]/10 text-[#0F241D]' : 'text-[#355246] hover:bg-[#F7F9F8]'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-[#0B7A53] mt-0.5 shrink-0" />
                    ) : (
                      <Circle className="h-4 w-4 text-[#94A3B8] mt-0.5 shrink-0" />
                    )}
                    <span className="text-xs font-semibold leading-snug">
                      {String(lec.id).padStart(2, '0')}. {lang === 'ru' ? lec.titleRu : lec.titleKz}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Main 15-Lecture Explorer Split */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Desktop Left Sidebar: 15 Weeks Index + Search */}
        <aside className="hidden lg:block lg:col-span-4 rounded-xl border border-[#DCE5E0] bg-white p-4 space-y-3 lg:sticky lg:top-20">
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
                lang === 'ru'
                  ? 'Поиск по темам и терминам...'
                  : 'Тақырып немесе термин іздеу...'
              }
              aria-label={lang === 'ru' ? 'Поиск лекций' : 'Дәрістерді іздеу'}
              className="w-full rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] pl-9 pr-3 py-2 text-xs text-[#0F241D] placeholder:text-[#64748B] focus:border-[#0B7A53] focus:bg-white focus:outline-none"
            />
          </div>

          <nav
            aria-label={lang === 'ru' ? 'Список 15 лекций' : '15 дәріс тізімі'}
            className="space-y-1 max-h-[580px] overflow-y-auto pr-1"
          >
            {filteredLectures.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#64748B]">
                {lang === 'ru' ? 'Ничего не найдено' : 'Ештеңе табылмады'}
              </p>
            ) : (
              filteredLectures.map((lec) => {
                const active = lec.id === activeLecture.id;
                const done = progress.completedLectures.includes(lec.id);
                return (
                  <button
                    key={lec.id}
                    type="button"
                    onClick={() => onSelectLecture(lec.id)}
                    className={`w-full rounded-lg px-3 py-2.5 text-left transition-colors flex items-start gap-2.5 cursor-pointer ${
                      active
                        ? 'bg-[#0B7A53]/10 text-[#0F241D]'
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
                      <span className="block text-[11px] font-mono text-[#64748B]">
                        {String(lec.id).padStart(2, '0')} · {formatPdfPages(lec.pdfPages, lang)}
                      </span>
                      <span className="block text-xs font-semibold leading-snug mt-0.5">
                        {lang === 'ru' ? lec.titleRu : lec.titleKz}
                      </span>
                    </span>
                  </button>
                );
              })
            )}
          </nav>
        </aside>

        {/* Right Detail Panel: Active Compressed Lecture */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.article
              key={`${activeLecture.id}-${lang}-${showRuHelper}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-8 space-y-6"
            >
              {/* Header row */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-[#DCE5E0] pb-5">
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-[#4A5F57] flex items-center gap-2">
                    <span>
                      {lang === 'ru'
                        ? activeLecture.weekLabelRu
                        : activeLecture.weekLabelKz}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{formatPdfPages(activeLecture.pdfPages, lang)}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0F241D] leading-snug">
                    {lang === 'ru' ? activeLecture.titleRu : activeLecture.titleKz}
                  </h2>
                  {dualHelper && (
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      {activeLecture.titleRu}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onToggleCompleted(activeLecture.id)}
                  className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2 min-h-[40px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isCompleted
                      ? 'border-[#0B7A53] bg-[#0B7A53] text-white'
                      : 'border-[#DCE5E0] bg-[#F7F9F8] text-[#0F241D] hover:border-[#0B7A53]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {isCompleted
                    ? lang === 'ru'
                      ? 'Лекция изучена'
                      : 'Дәріс оқылды'
                    : lang === 'ru'
                    ? 'Отметить изученной'
                    : 'Оқылды деп белгілеу'}
                </button>
              </div>

              {/* Plain-Language Formula-Free Explanation ("Қарапайым тілмен") */}
              {activeSimple && (
                <div className="rounded-xl bg-[#ECFDF5] border border-[#0B7A53]/25 p-4 sm:p-5 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#065F46]">
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {lang === 'ru'
                      ? 'Простыми словами (без сложных формул)'
                      : 'Қарапайым тілмен (формуласыз, оңай түсіндірме)'}
                  </div>
                  <p className="text-sm sm:text-[15px] font-medium text-[#0F241D] leading-relaxed">
                    {lang === 'ru' ? activeSimple.ru : activeSimple.kz}
                  </p>
                  {dualHelper && (
                    <p className="text-xs sm:text-sm text-[#355246] leading-relaxed border-t border-[#0B7A53]/15 pt-2">
                      <span className="font-semibold text-[#065F46]">РУС:</span> {activeSimple.ru}
                    </p>
                  )}
                  <div className="rounded-lg bg-white/85 border border-[#0B7A53]/20 px-3.5 py-2 text-xs text-[#065F46] font-semibold">
                    {lang === 'ru' ? 'Главное запомнить: ' : 'Есте сақтау: '}
                    <span className="font-normal text-[#0F241D]">
                      {lang === 'ru' ? activeSimple.rememberRu : activeSimple.rememberKz}
                    </span>
                  </div>
                </div>
              )}

              {/* BOTH Visuals Together: Generated Editorial Illustration + Coded Animated SVG Diagram */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-[#0F241D]">
                    {lang === 'ru'
                      ? 'Наглядная иллюстрация и понятная SVG-схема'
                      : 'Көрнекі иллюстрация және қарапайым SVG-сызба'}
                  </h3>
                  <span className="text-[11px] text-[#64748B]">
                    {lang === 'ru' ? 'Оба формата рядом' : 'Екеуі де қатар'}
                  </span>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
                  {/* Left: Generated Editorial Illustration */}
                  <div className="rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] p-3 flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F241D]">
                        <ImageIcon className="h-3.5 w-3.5 text-[#0B7A53]" aria-hidden="true" />
                        {lang === 'ru' ? 'Иллюстрация' : 'Иллюстрация'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setExpandedVisual('art')}
                        aria-label={lang === 'ru' ? 'Открыть иллюстрацию крупно' : 'Иллюстрацияны үлкейту'}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4A5F57] hover:text-[#0B7A53] cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {lang === 'ru' ? 'Крупно' : 'Үлкейту'}
                      </button>
                    </div>
                    <SafeIllustration
                      src={activeLecture.illustrationSrc}
                      alt={
                        lang === 'ru'
                          ? activeLecture.illustrationCaptionRu
                          : activeLecture.illustrationCaptionKz
                      }
                      crop={activeLecture.illustrationCrop}
                      className="flex-1 min-h-[190px] max-h-[250px]"
                    />
                    <p className="text-[11px] text-[#4A5F57] leading-snug">
                      {lang === 'ru'
                        ? activeLecture.illustrationCaptionRu
                        : activeLecture.illustrationCaptionKz}
                    </p>
                  </div>

                  {/* Right: Bespoke Coded Animated SVG Schematic */}
                  <div className="rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] p-3 flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F241D]">
                        <Layers className="h-3.5 w-3.5 text-[#0369A1]" aria-hidden="true" />
                        {lang === 'ru' ? 'Интерактивная SVG-схема' : 'Қарапайым SVG-сызба'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setExpandedVisual('svg')}
                        aria-label={lang === 'ru' ? 'Открыть схему крупно' : 'Сызбаны үлкейту'}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4A5F57] hover:text-[#0B7A53] cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {lang === 'ru' ? 'Крупно' : 'Үлкейту'}
                      </button>
                    </div>
                    <div className="overflow-hidden rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] flex-1 flex items-center">
                      <LectureSvgDiagram lectureId={activeLecture.id} lang={lang} />
                    </div>
                    <p className="text-[11px] text-[#4A5F57] leading-snug">
                      {lang === 'ru'
                        ? 'Ключевые связи и цифры лекции на одной схеме'
                        : 'Дәрістің басты байланыстары мен сандар бір сызбада'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Exam Facts Tabular Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {activeLecture.examFacts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#DCE5E0] bg-white p-3"
                  >
                    <div className="text-[11px] text-[#4A5F57] leading-snug">
                      {lang === 'ru' ? fact.labelRu : fact.labelKz}
                    </div>
                    <div className="mt-1 font-mono text-xs sm:text-sm font-semibold text-[#0F241D] tabular-nums">
                      {lang === 'kz' ? (fact.valueKz ?? fact.value) : fact.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Compressed No-Fluff Points */}
              <div>
                <h3 className="text-base font-bold text-[#0F241D] mb-3">
                  {lang === 'ru' ? 'Сжатый конспект без воды' : 'Сусыз қысқаша конспект'}
                </h3>
                <ul className="space-y-2.5 text-sm text-[#1E3A31] leading-relaxed">
                  {(lang === 'ru'
                    ? activeLecture.bulletPointsRu
                    : activeLecture.bulletPointsKz
                  ).map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0B7A53] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Real-life Example & Guessing Logic (Balanced 2-column row with optional RU helper) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                <div className="rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0369A1]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    {lang === 'ru' ? 'Понятный пример из жизни' : 'Өмірден нақты мысал'}
                  </div>
                  <p className="text-xs sm:text-sm text-[#1E3A31] leading-relaxed">
                    {lang === 'ru' ? activeLecture.exampleRu : activeLecture.exampleKz}
                  </p>
                  {dualHelper && (
                    <p className="text-xs text-[#64748B] leading-relaxed border-t border-[#DCE5E0] pt-2">
                      {activeLecture.exampleRu}
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-[#F59E0B]/35 bg-[#FFFBEB] p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#B45309]">
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                    {lang === 'ru' ? 'Логика: как угадать на тесте' : 'Логика: тестте қалай табуға болады'}
                  </div>
                  <p className="text-xs sm:text-sm text-[#78350F] leading-relaxed">
                    {lang === 'ru' ? activeLecture.logicRuleRu : activeLecture.logicRuleKz}
                  </p>
                  {dualHelper && (
                    <p className="text-xs text-[#92400E]/80 leading-relaxed border-t border-[#F59E0B]/25 pt-2">
                      {activeLecture.logicRuleRu}
                    </p>
                  )}
                </div>
              </div>

              {/* Bilingual Key Terms (Mobile Stacked Cards + Desktop Table) */}
              <div>
                <h3 className="text-base font-bold text-[#0F241D] mb-3">
                  {lang === 'ru'
                    ? 'Ключевые термины (РУС / ҚАЗ)'
                    : 'Негізгі терминдер (ҚАЗ / РУС)'}
                </h3>

                {/* Mobile Cards (< sm) */}
                <div className="sm:hidden space-y-2.5">
                  {activeLecture.keyTerms.map((term, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] p-3.5 space-y-1.5"
                    >
                      <div className="font-bold text-xs text-[#0F241D]">
                        {lang === 'ru' ? term.termRu : term.termKz}
                      </div>
                      <div className="text-[11px] font-medium text-[#64748B]">
                        {lang === 'ru' ? term.termKz : term.termRu}
                      </div>
                      <div className="text-xs text-[#355246] leading-relaxed border-t border-[#DCE5E0] pt-1.5">
                        {lang === 'ru' ? term.meaningRu : term.meaningKz}
                      </div>
                      {dualHelper && (
                        <div className="text-[11px] text-[#64748B] leading-relaxed">
                          {term.meaningRu}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Desktop/Tablet Table (sm+) */}
                <div className="hidden sm:block overflow-x-auto rounded-xl border border-[#DCE5E0]">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead className="bg-[#EDF2F0] text-[#355246]">
                      <tr>
                        <th className="px-4 py-2.5 font-semibold">Термин</th>
                        <th className="px-4 py-2.5 font-semibold">
                          {lang === 'ru' ? 'Суть' : 'Мәні'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE5E0] bg-white">
                      {activeLecture.keyTerms.map((term, i) => (
                        <tr key={i}>
                          <td className="px-4 py-3 font-semibold text-[#0F241D] align-top w-1/3">
                            <div>{lang === 'ru' ? term.termRu : term.termKz}</div>
                            <div className="text-[11px] font-normal text-[#64748B] mt-0.5">
                              {lang === 'ru' ? term.termKz : term.termRu}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-[#355246] leading-relaxed align-top">
                            <div>{lang === 'ru' ? term.meaningRu : term.meaningKz}</div>
                            {dualHelper && (
                              <div className="text-[11px] text-[#64748B] mt-1">
                                {term.meaningRu}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Footer Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE5E0] pt-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onStartLectureQuiz(activeLecture.id)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B7A53] px-4 py-2.5 min-h-[42px] text-xs font-semibold text-white hover:bg-[#096444] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {lang === 'ru'
                      ? `Тест по лекции ${activeLecture.id} (${lectureQuestionCount} вопр.)`
                      : `${activeLecture.id}-дәріс бойынша тест (${lectureQuestionCount} сұрақ)`}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {activeLecture.linkedSimulation && (
                    <button
                      type="button"
                      onClick={() => onOpenSimulation(activeLecture.linkedSimulation!)}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] px-4 py-2.5 min-h-[42px] text-xs font-semibold text-[#0F241D] hover:bg-[#EDF2F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <FlaskConical className="h-3.5 w-3.5 text-[#0B7A53]" aria-hidden="true" />
                      {lang === 'ru' ? 'Интерактивная модель' : 'Интерактивті модель'}
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeLecture.id <= 1}
                    onClick={() => onSelectLecture(Math.max(1, activeLecture.id - 1))}
                    className="rounded-lg border border-[#DCE5E0] px-3.5 py-2 min-h-[40px] text-xs font-semibold text-[#355246] hover:bg-[#F7F9F8] disabled:opacity-40 cursor-pointer"
                  >
                    {lang === 'ru' ? '← Пред.' : '← Алдыңғы'}
                  </button>
                  <button
                    type="button"
                    disabled={activeLecture.id >= totalLectures}
                    onClick={() => onSelectLecture(Math.min(totalLectures, activeLecture.id + 1))}
                    className="rounded-lg border border-[#DCE5E0] px-3.5 py-2 min-h-[40px] text-xs font-semibold text-[#355246] hover:bg-[#F7F9F8] disabled:opacity-40 cursor-pointer"
                  >
                    {lang === 'ru' ? 'След. →' : 'Келесі →'}
                  </button>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>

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
