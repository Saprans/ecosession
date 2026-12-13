import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  RotateCw,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  Compass,
  Calculator,
  Zap,
  ArrowUpRight,
  Check,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import {
  ELIMINATION_RULES,
  EXAM_TRAP_RULES,
  FLASHCARDS,
  FORMULA_CHEATSHEET,
  METHODOLOGY_STEPS,
  ROOT_MORPHEMES,
  SCIENTIST_TIMELINE,
} from '../data/logicVault';
import type { AppSection, SimulationId, StudyLang } from '../types/ecology';

interface LogicVaultViewProps {
  lang: StudyLang;
  showRuHelper?: boolean;
  masteredCardIds: string[];
  onToggleCardMastered: (cardId: string, mastered: boolean) => void;
  onOpenLecture: (lectureId: number) => void;
  onNavigateSection: (section: AppSection, simId?: SimulationId) => void;
}

type VaultTab = 'strategy' | 'roots' | 'traps' | 'timeline' | 'flashcards';

export function LogicVaultView({
  lang,
  showRuHelper = false,
  masteredCardIds,
  onToggleCardMastered,
  onOpenLecture,
  onNavigateSection,
}: LogicVaultViewProps) {
  const [tab, setTab] = useState<VaultTab>('strategy');
  const [selectedRootId, setSelectedRootId] = useState<string>(ROOT_MORPHEMES[0].id);
  const [expandedFormulaId, setExpandedFormulaId] = useState<string | null>(FORMULA_CHEATSHEET[0].id);
  const [trapQuery, setTrapQuery] = useState<string>('');
  const [cardFilter, setCardFilter] = useState<'all' | 'unmastered'>('all');
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);

  const dualHelper = lang === 'kz' && showRuHelper;
  const activeRoot = ROOT_MORPHEMES.find((r) => r.id === selectedRootId) ?? ROOT_MORPHEMES[0];

  const filteredTraps = useMemo(() => {
    const q = trapQuery.trim().toLowerCase();
    if (!q) return EXAM_TRAP_RULES;
    return EXAM_TRAP_RULES.filter(
      (r) =>
        r.titleRu.toLowerCase().includes(q) ||
        r.titleKz.toLowerCase().includes(q) ||
        r.trapRu.toLowerCase().includes(q) ||
        r.truthRu.toLowerCase().includes(q) ||
        r.truthKz.toLowerCase().includes(q)
    );
  }, [trapQuery]);

  const cardPool = useMemo(() => {
    if (cardFilter === 'unmastered') {
      const unmastered = FLASHCARDS.filter((c) => !masteredCardIds.includes(c.id));
      return unmastered.length > 0 ? unmastered : FLASHCARDS;
    }
    return FLASHCARDS;
  }, [cardFilter, masteredCardIds]);

  const safeCardIdx = Math.min(cardIndex, Math.max(0, cardPool.length - 1));
  const currentCard = cardPool[safeCardIdx] ?? FLASHCARDS[0];
  const isCardMastered = masteredCardIds.includes(currentCard.id);

  const handleCardStep = (delta: number) => {
    setFlipped(false);
    setCardIndex((prev) => {
      const len = cardPool.length;
      if (len === 0) return 0;
      return (prev + delta + len) % len;
    });
  };

  const tabs: { id: VaultTab; ru: string; kz: string }[] = [
    { id: 'strategy', ru: 'Методика и формулы', kz: 'Дайындық әдістемесі' },
    { id: 'roots', ru: `Корни (${ROOT_MORPHEMES.length})`, kz: `Түбірлер (${ROOT_MORPHEMES.length})` },
    { id: 'traps', ru: `Ловушки (${EXAM_TRAP_RULES.length})`, kz: `Тұзақтар (${EXAM_TRAP_RULES.length})` },
    { id: 'timeline', ru: 'Учёные (1840–1949)', kz: 'Ғалымдар (1840–1949)' },
    { id: 'flashcards', ru: `Флешкарты (${FLASHCARDS.length})`, kz: `Карталар (${FLASHCARDS.length})` },
  ];

  return (
    <section className="space-y-5 sm:space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#4A5F57]">
            {lang === 'ru'
              ? 'Методология подготовки · Как сдавать тест логикой, а не зубрёжкой'
              : 'Дайындық әдістемесі · Тестті жаттамай, логикамен тапсыру жүйесі'}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F241D]">
            {lang === 'ru' ? 'Методология, формулы и логика теста' : 'Әдістеме, формулалар және тест логикасы'}
          </h1>
        </div>
        <span className="inline-flex items-center self-start sm:self-auto rounded-full border border-[#0B7A53]/25 bg-[#ECFDF5] px-3 py-1 text-[11px] font-semibold text-[#065F46]">
          made by Tursyn Zhantas
        </span>
      </div>

      {/* Horizontal Mobile-First Scrollable Segmented Control */}
      <div
        role="tablist"
        aria-label={lang === 'ru' ? 'Разделы методологии' : 'Әдістеме бөлімдері'}
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-xl bg-[#EDF2F0] p-1.5 border border-[#DCE5E0]"
      >
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === item.id
                ? 'bg-white text-[#0F241D] shadow-xs'
                : 'text-[#4A5F57] hover:text-[#0F241D]'
            }`}
          >
            {lang === 'ru' ? item.ru : item.kz}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* TAB 0: METHODOLOGY PLAYBOOK + FORMULA CHEATSHEET + 5-SEC ELIMINATION */}
        {tab === 'strategy' && (
          <motion.div
            key="strategy"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-6"
          >
            {/* 4-Step Study Pipeline */}
            <div className="rounded-2xl border border-[#DCE5E0] bg-white p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 text-[#0B7A53]" aria-hidden="true" />
                  <h2 className="text-base sm:text-lg font-bold text-[#0F241D]">
                    {lang === 'ru'
                      ? 'Система подготовки за 4 шага'
                      : 'Сессияға дайындалудың 4 қадамдық әдістемесі'}
                  </h2>
                </div>
                <span className="text-[11px] font-medium text-[#64748B]">
                  {lang === 'ru' ? 'Прогресс сохраняется автоматически' : 'Прогресс автоматты сақталады'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {METHODOLOGY_STEPS.map((st) => (
                  <div
                    key={st.id}
                    className="rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] p-4 flex flex-col justify-between gap-3 hover:border-[#0B7A53]/40 transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B7A53] font-mono text-xs font-bold text-white">
                          {st.stepNum}
                        </span>
                        <span className="text-[11px] font-mono font-semibold text-[#4A5F57] bg-white border border-[#DCE5E0] rounded-md px-2 py-0.5">
                          {lang === 'ru' ? st.durationRu : st.durationKz}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#0F241D] leading-snug">
                        {lang === 'ru' ? st.titleRu : st.titleKz}
                      </h3>
                      <p className="text-xs text-[#355246] leading-relaxed">
                        {lang === 'ru' ? st.summaryRu : st.summaryKz}
                      </p>
                      {dualHelper && (
                        <p className="text-[11px] text-[#64748B] leading-relaxed border-t border-[#DCE5E0] pt-1.5">
                          {st.summaryRu}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (st.id === 'step-3') {
                          setTab('flashcards');
                        } else {
                          onNavigateSection(st.targetSection, st.targetSim);
                        }
                      }}
                      className="inline-flex items-center justify-between w-full rounded-lg border border-[#DCE5E0] bg-white px-3 py-2 min-h-[38px] text-xs font-semibold text-[#0B7A53] hover:bg-[#ECFDF5] transition-colors cursor-pointer"
                    >
                      <span>{lang === 'ru' ? st.actionLabelRu : st.actionLabelKz}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Formula & Number Cheat-Sheet */}
            <div className="rounded-2xl border border-[#DCE5E0] bg-white p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                  <h2 className="text-base sm:text-lg font-bold text-[#0F241D]">
                    {lang === 'ru'
                      ? 'Шпаргалка формул и ключевых цифр'
                      : 'Негізгі формулалар мен сандар анықтамалығы'}
                  </h2>
                </div>
                <span className="text-[11px] text-[#64748B]">
                  {lang === 'ru' ? 'Нажми на карточку для разбора' : 'Талдау үшін картаны бас'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {FORMULA_CHEATSHEET.map((item) => {
                  const isOpen = expandedFormulaId === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border transition-colors ${
                        isOpen
                          ? 'border-[#0B7A53] bg-[#ECFDF5]/40'
                          : 'border-[#DCE5E0] bg-[#F7F9F8]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedFormulaId(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        className="w-full p-4 text-left space-y-1.5 cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-[#4A5F57]">
                            {lang === 'ru' ? `Лекция ${item.lectureId}` : `${item.lectureId}-дәріс`}
                          </span>
                          <span className="text-[11px] font-semibold text-[#0B7A53]">
                            {isOpen
                              ? lang === 'ru'
                                ? 'Скрыть'
                                : 'Жабу'
                              : lang === 'ru'
                              ? 'Пример →'
                              : 'Мысал →'}
                          </span>
                        </div>
                        <div className="font-mono text-sm sm:text-base font-extrabold text-[#0F241D] break-words">
                          {item.formula}
                        </div>
                        <div className="text-xs font-bold text-[#355246]">
                          {lang === 'ru' ? item.titleRu : item.titleKz}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#DCE5E0] px-4 pb-4 pt-3 space-y-2.5 text-xs">
                          <p className="text-[#1E3A31] leading-relaxed">
                            {lang === 'ru' ? item.meaningRu : item.meaningKz}
                          </p>
                          <div className="rounded-lg bg-white border border-[#DCE5E0] p-3 text-[#065F46] font-medium leading-relaxed">
                            <strong className="text-[#0F241D]">
                              {lang === 'ru' ? 'На тесте: ' : 'Емтиханда: '}
                            </strong>
                            {lang === 'ru' ? item.exampleRu : item.exampleKz}
                          </div>
                          <div className="flex flex-wrap gap-2 pt-0.5">
                            <button
                              type="button"
                              onClick={() => onOpenLecture(item.lectureId)}
                              className="inline-flex items-center gap-1 rounded-md border border-[#DCE5E0] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0F241D] hover:bg-[#EDF2F0] cursor-pointer"
                            >
                              <BookOpen className="h-3 w-3 text-[#0B7A53]" aria-hidden="true" />
                              {lang === 'ru' ? `Открыть лекцию ${item.lectureId}` : `${item.lectureId}-дәрісті ашу`}
                            </button>
                            {item.linkedSim && (
                              <button
                                type="button"
                                onClick={() => onNavigateSection('simulations', item.linkedSim)}
                                className="inline-flex items-center gap-1 rounded-md bg-[#0B7A53] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#096444] cursor-pointer"
                              >
                                <Sparkles className="h-3 w-3" aria-hidden="true" />
                                {lang === 'ru' ? 'Покрутить модель' : 'Симуляторда көру'}
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 5-Second Elimination Method */}
            <div className="rounded-2xl border border-[#DCE5E0] bg-white p-4 sm:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <h2 className="text-base sm:text-lg font-bold text-[#0F241D]">
                  {lang === 'ru'
                    ? 'Алгоритм отсечения вариантов за 5 секунд'
                    : 'Дұрыс жауапты 5 секундта табу алгоритмі'}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {ELIMINATION_RULES.map((rule) => (
                  <div
                    key={rule.id}
                    className="rounded-xl border border-[#F59E0B]/30 bg-[#FFFBEB]/60 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-[#FEF3C7] border border-[#F59E0B]/35 px-2 py-0.5 text-[11px] font-bold text-[#92400E]">
                          {lang === 'ru' ? rule.badgeRu : rule.badgeKz}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenLecture(rule.lectureId)}
                          className="text-[11px] font-semibold text-[#0369A1] hover:underline cursor-pointer"
                        >
                          {lang === 'ru' ? `Лекция ${rule.lectureId}` : `${rule.lectureId}-дәріс`}
                        </button>
                      </div>
                      <p className="text-xs font-bold text-[#0F241D] leading-snug">
                        {lang === 'ru' ? rule.patternRu : rule.patternKz}
                      </p>
                      <p className="text-xs text-[#78350F] leading-relaxed">
                        → {lang === 'ru' ? rule.answerCueRu : rule.answerCueKz}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 1: GREEK & LATIN ROOT DECODER (Mobile-first chips + instant card) */}
        {tab === 'roots' && (
          <motion.div
            key="roots"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="grid grid-cols-1 gap-4 lg:gap-6 lg:grid-cols-12 items-start"
          >
            {/* Mobile Horizontal Chip Picker (< lg) */}
            <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {ROOT_MORPHEMES.map((item) => {
                const active = item.id === activeRoot.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedRootId(item.id)}
                    className={`rounded-xl border px-3.5 py-2.5 min-h-[42px] text-left transition-colors shrink-0 cursor-pointer ${
                      active
                        ? 'border-[#0B7A53] bg-[#0B7A53] text-white'
                        : 'border-[#DCE5E0] bg-white text-[#0F241D]'
                    }`}
                  >
                    <span className="font-mono text-xs font-bold whitespace-nowrap">{item.root}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Vertical List (lg+) */}
            <div className="hidden lg:grid lg:col-span-5 grid-cols-1 gap-2">
              {ROOT_MORPHEMES.map((item) => {
                const active = item.id === activeRoot.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedRootId(item.id)}
                    className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#0B7A53] bg-white shadow-xs'
                        : 'border-[#DCE5E0] bg-white/70 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-[#0F241D]">
                        {item.root}
                      </span>
                      <span className="text-[11px] text-[#64748B]">
                        {lang === 'kz' ? (item.originKz ?? item.origin) : item.origin}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#4A5F57]">
                      {lang === 'ru' ? item.meaningRu : item.meaningKz}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-7 space-y-5">
              <div className="border-b border-[#DCE5E0] pb-4">
                <div className="text-xs font-medium text-[#0B7A53]">
                  {lang === 'ru' ? 'Расшифровка корня' : 'Түбірдің мағынасы'} ·{' '}
                  {lang === 'kz' ? (activeRoot.originKz ?? activeRoot.origin) : activeRoot.origin}
                </div>
                <h2 className="mt-1 text-xl sm:text-2xl font-bold font-mono text-[#0F241D]">
                  {activeRoot.root}
                </h2>
                <p className="mt-2 text-sm sm:text-base font-medium text-[#355246]">
                  {lang === 'ru' ? activeRoot.meaningRu : activeRoot.meaningKz}
                </p>
                {dualHelper && (
                  <p className="mt-1 text-xs text-[#64748B]">{activeRoot.meaningRu}</p>
                )}
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-bold text-[#4A5F57]">
                  {lang === 'ru'
                    ? 'Как этот корень мгновенно открывает термины на экзамене:'
                    : 'Емтихан терминдерін бірден ажырату:'}
                </h3>
                {activeRoot.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3"
                  >
                    <span className="font-bold text-sm text-[#0F241D]">
                      {lang === 'kz' ? (ex.wordKz ?? ex.word) : ex.word}
                    </span>
                    <span className="text-xs sm:text-sm text-[#0B7A53] font-medium">
                      → {lang === 'ru' ? ex.decodeRu : ex.decodeKz}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: TOP 13 EXAM TRAPS */}
        {tab === 'traps' && (
          <motion.div
            key="traps"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-[#DCE5E0] bg-white p-3">
              <span className="text-xs font-semibold text-[#4A5F57]">
                {lang === 'ru'
                  ? `Показано ${filteredTraps.length} из ${EXAM_TRAP_RULES.length} ловушек`
                  : `${EXAM_TRAP_RULES.length} тұзақтың ${filteredTraps.length}-і көрсетілген`}
              </span>
              <input
                type="search"
                value={trapQuery}
                onChange={(e) => setTrapQuery(e.target.value)}
                placeholder={lang === 'ru' ? 'Фильтр: Киото, вода, қорық...' : 'Сүзгі: Киото, су, қорық...'}
                className="w-full sm:w-64 rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] px-3 py-1.5 text-xs text-[#0F241D] focus:border-[#0B7A53] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTraps.map((rule, idx) => (
                <div
                  key={rule.id}
                  className="rounded-xl border border-[#DCE5E0] bg-white p-4 sm:p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#0F241D] leading-snug">
                        {String(idx + 1).padStart(2, '0')}. {lang === 'ru' ? rule.titleRu : rule.titleKz}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onOpenLecture(rule.lectureId)}
                        className="text-xs font-semibold text-[#0369A1] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {lang === 'ru' ? `Лекция ${rule.lectureId}` : `${rule.lectureId}-дәріс`}
                      </button>
                    </div>

                    <div className="rounded-lg bg-[#FEF2F2] border border-[#EF4444]/25 p-3 flex items-start gap-2.5 text-xs text-[#991B1B] leading-relaxed">
                      <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <strong>{lang === 'ru' ? 'Ловушка:' : 'Қате ой:'}</strong>{' '}
                        {lang === 'ru' ? rule.trapRu : rule.trapKz}
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#ECFDF5] border border-[#0B7A53]/25 p-3 flex items-start gap-2.5 text-xs text-[#065F46] leading-relaxed">
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <strong>{lang === 'ru' ? 'Правильно:' : 'Дұрыс жауап:'}</strong>{' '}
                        {lang === 'ru' ? rule.truthRu : rule.truthKz}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB 3: SCIENTIST TIMELINE (Responsive Mobile Cards + Desktop Table) */}
        {tab === 'timeline' && (
          <motion.div
            key="timeline"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-3"
          >
            {/* Mobile Vertical Timeline Cards (< md) */}
            <div className="md:hidden space-y-2.5">
              {SCIENTIST_TIMELINE.map((m) => (
                <div
                  key={m.year + m.name}
                  className="rounded-xl border border-[#DCE5E0] bg-white p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#0B7A53] px-2 py-0.5 font-mono text-xs font-bold text-white tabular-nums">
                        {m.year}
                      </span>
                      <span className="text-sm font-bold text-[#0F241D]">
                        {lang === 'kz' ? (m.nameKz ?? m.name) : m.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenLecture(m.lectureId)}
                      className="text-[11px] font-semibold text-[#0369A1] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {lang === 'ru' ? `Лекция ${m.lectureId}` : `${m.lectureId}-дәріс`}
                    </button>
                  </div>
                  <p className="text-xs text-[#355246] leading-relaxed">
                    {lang === 'ru' ? m.contributionRu : m.contributionKz}
                  </p>
                  <div className="rounded-lg bg-[#FFFBEB] border border-[#F59E0B]/25 px-3 py-1.5 text-[11px] font-medium text-[#92400E]">
                    {lang === 'ru' ? m.mnemonicRu : m.mnemonicKz}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table (md+) */}
            <div className="hidden md:block overflow-hidden rounded-xl border border-[#DCE5E0] bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead className="bg-[#EDF2F0] text-xs text-[#355246]">
                    <tr>
                      <th className="px-4 py-3 font-semibold">{lang === 'ru' ? 'Год' : 'Жыл'}</th>
                      <th className="px-4 py-3 font-semibold">{lang === 'ru' ? 'Учёный' : 'Ғалым'}</th>
                      <th className="px-4 py-3 font-semibold">{lang === 'ru' ? 'Что вёл / доказал' : 'Негізгі үлесі'}</th>
                      <th className="px-4 py-3 font-semibold">{lang === 'ru' ? 'Мнемоника' : 'Есте сақтау'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE5E0]">
                    {SCIENTIST_TIMELINE.map((m) => (
                      <tr key={m.year + m.name} className="hover:bg-[#F7F9F8] transition-colors">
                        <td className="px-4 py-3.5 font-mono font-bold text-[#0B7A53] tabular-nums whitespace-nowrap">
                          {m.year}
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-[#0F241D] whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onOpenLecture(m.lectureId)}
                            className="hover:text-[#0B7A53] hover:underline cursor-pointer text-left"
                          >
                            {lang === 'kz' ? (m.nameKz ?? m.name) : m.name}
                          </button>
                        </td>
                        <td className="px-4 py-3.5 text-[#355246]">
                          {lang === 'ru' ? m.contributionRu : m.contributionKz}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#B45309] font-medium">
                          {lang === 'ru' ? m.mnemonicRu : m.mnemonicKz}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 4: RAPID FLASHCARDS WITH PROGRESS MASTERY */}
        {tab === 'flashcards' && (
          <motion.div
            key="flashcards"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="mx-auto max-w-2xl space-y-4 sm:space-y-5"
          >
            {/* Mastery progress bar + filter */}
            <div className="rounded-xl border border-[#DCE5E0] bg-white p-3.5 sm:p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#0F241D] tabular-nums">
                  {lang === 'ru'
                    ? `Освоено карт: ${masteredCardIds.length} / ${FLASHCARDS.length}`
                    : `Меңгерілген карта: ${masteredCardIds.length} / ${FLASHCARDS.length}`}
                </span>
                <div className="inline-flex rounded-lg bg-[#EDF2F0] p-0.5 border border-[#DCE5E0]">
                  <button
                    type="button"
                    onClick={() => {
                      setCardFilter('all');
                      setCardIndex(0);
                      setFlipped(false);
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                      cardFilter === 'all' ? 'bg-white text-[#0F241D] shadow-2xs' : 'text-[#4A5F57]'
                    }`}
                  >
                    {lang === 'ru' ? `Все (${FLASHCARDS.length})` : `Барлығы (${FLASHCARDS.length})`}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCardFilter('unmastered');
                      setCardIndex(0);
                      setFlipped(false);
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                      cardFilter === 'unmastered'
                        ? 'bg-white text-[#0B7A53] shadow-2xs'
                        : 'text-[#4A5F57]'
                    }`}
                  >
                    {lang === 'ru'
                      ? `Повторить (${Math.max(0, FLASHCARDS.length - masteredCardIds.length)})`
                      : `Қайталау (${Math.max(0, FLASHCARDS.length - masteredCardIds.length)})`}
                  </button>
                </div>
              </div>
              <div className="h-2 rounded-full bg-[#EDF2F0] overflow-hidden">
                <div
                  className="h-full bg-[#0B7A53] transition-all duration-300"
                  style={{ width: `${Math.round((masteredCardIds.length / FLASHCARDS.length) * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-medium text-[#4A5F57] px-1">
              <span className="font-mono tabular-nums">
                {lang === 'ru' ? 'Карточка' : 'Карта'} {safeCardIdx + 1} / {cardPool.length}
              </span>
              <button
                type="button"
                onClick={() => onOpenLecture(currentCard.lectureId)}
                className="font-semibold text-[#0369A1] hover:underline cursor-pointer"
              >
                {lang === 'ru'
                  ? `Лекция ${currentCard.lectureId} →`
                  : `${currentCard.lectureId}-дәріс →`}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className={`w-full min-h-[240px] sm:min-h-[270px] rounded-2xl border p-5 sm:p-9 text-left shadow-xs transition-all flex flex-col justify-between cursor-pointer ${
                flipped
                  ? 'border-[#0B7A53] bg-[#ECFDF5]/40'
                  : 'border-[#DCE5E0] bg-white hover:border-[#0B7A53]/50'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#0B7A53]">
                <span className="inline-flex items-center gap-1.5">
                  {flipped
                    ? lang === 'ru'
                      ? 'Ответ'
                      : 'Жауап'
                    : lang === 'ru'
                    ? 'Вопрос · Нажми, чтобы перевернуть'
                    : 'Сұрақ · Жауапты көру үшін бас'}
                  {isCardMastered && (
                    <span className="rounded bg-[#D1FAE5] px-1.5 py-0.5 text-[10px] font-bold text-[#065F46]">
                      {lang === 'ru' ? 'Знаю ✓' : 'Білдім ✓'}
                    </span>
                  )}
                </span>
                <RotateCw className="h-4 w-4 shrink-0" aria-hidden="true" />
              </div>

              <div className="my-5 space-y-2">
                <p className="text-lg sm:text-2xl font-bold text-[#0F241D] leading-snug">
                  {flipped
                    ? lang === 'ru'
                      ? currentCard.backRu
                      : currentCard.backKz
                    : lang === 'ru'
                    ? currentCard.frontRu
                    : currentCard.frontKz}
                </p>
                {dualHelper && (
                  <p className="text-xs sm:text-sm text-[#64748B]">
                    {flipped ? currentCard.backRu : currentCard.frontRu}
                  </p>
                )}
              </div>

              <div className="text-xs text-[#64748B] border-t border-[#DCE5E0] pt-3">
                <strong className="text-[#4A5F57]">
                  {lang === 'ru' ? 'Подсказка:' : 'Көмек:'}
                </strong>{' '}
                {lang === 'ru' ? currentCard.hintRu : currentCard.hintKz}
              </div>
            </button>

            <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2.5">
              <button
                type="button"
                onClick={() => handleCardStep(-1)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#DCE5E0] bg-white px-4 py-2.5 min-h-[42px] text-xs font-semibold text-[#0F241D] hover:bg-[#F7F9F8] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                {lang === 'ru' ? 'Назад' : 'Алдыңғы'}
              </button>

              <button
                type="button"
                onClick={() => handleCardStep(1)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#DCE5E0] bg-white px-4 py-2.5 min-h-[42px] text-xs font-semibold text-[#0F241D] hover:bg-[#F7F9F8] cursor-pointer sm:order-last"
              >
                {lang === 'ru' ? 'Следующая' : 'Келесі'}
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  const nextVal = !isCardMastered;
                  onToggleCardMastered(currentCard.id, nextVal);
                  if (nextVal) {
                    handleCardStep(1);
                  }
                }}
                className={`col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-5 py-2.5 min-h-[42px] text-xs font-semibold transition-colors cursor-pointer ${
                  isCardMastered
                    ? 'border border-[#0B7A53] bg-[#ECFDF5] text-[#065F46]'
                    : 'bg-[#0B7A53] text-white hover:bg-[#096444]'
                }`}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                {isCardMastered
                  ? lang === 'ru'
                    ? 'Освоено (снять)'
                    : 'Меңгерілді (алу)'
                  : lang === 'ru'
                  ? 'Знаю · дальше'
                  : 'Білдім · келесі'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
