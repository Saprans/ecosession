import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCw, ChevronLeft, ChevronRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  EXAM_TRAP_RULES,
  FLASHCARDS,
  ROOT_MORPHEMES,
  SCIENTIST_TIMELINE,
} from '../data/logicVault';
import type { StudyLang } from '../types/ecology';

interface LogicVaultViewProps {
  lang: StudyLang;
  onOpenLecture: (lectureId: number) => void;
}

type VaultTab = 'roots' | 'timeline' | 'traps' | 'flashcards';

export function LogicVaultView({ lang, onOpenLecture }: LogicVaultViewProps) {
  const [tab, setTab] = useState<VaultTab>('roots');
  const [selectedRootId, setSelectedRootId] = useState<string>(ROOT_MORPHEMES[0].id);
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);

  const activeRoot = ROOT_MORPHEMES.find((r) => r.id === selectedRootId) ?? ROOT_MORPHEMES[0];
  const currentCard = FLASHCARDS[cardIndex] ?? FLASHCARDS[0];

  const handleCardStep = (delta: number) => {
    setFlipped(false);
    setCardIndex((prev) => (prev + delta + FLASHCARDS.length) % FLASHCARDS.length);
  };

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#4A5F57]">
          {lang === 'ru'
            ? 'Фундамент интуиции · Как отсекать лишние варианты даже без зубрёжки'
            : 'Логикалық негіз · Жауапты жаттамай-ақ дұрыс табу тәсілдері'}
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F241D]">
          {lang === 'ru' ? 'Шпаргалка логики и быстрой памяти' : 'Тест логикасы және жылдам жаттау'}
        </h1>
      </div>

      {/* Sub-navigation Segmented Control */}
      <div
        role="tablist"
        aria-label={lang === 'ru' ? 'Разделы шпаргалки' : 'Бөлімдер'}
        className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EDF2F0] p-1.5 border border-[#DCE5E0]"
      >
        {(
          [
            { id: 'roots', ru: 'Декодер корней', kz: 'Түбірлер декодері' },
            { id: 'traps', ru: 'Топ-10 ловушек теста', kz: 'Тесттің 10 тұзағы' },
            { id: 'timeline', ru: 'Кто что ввёл (1840–1949)', kz: 'Ғалымдар хронологиясы' },
            { id: 'flashcards', ru: 'Блиц-флешкарты (24)', kz: 'Блиц-карталар (24)' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
        {/* TAB 1: GREEK & LATIN ROOT DECODER */}
        {tab === 'roots' && (
          <motion.div
            key="roots"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start"
          >
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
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

            <div className="lg:col-span-7 rounded-xl border border-[#DCE5E0] bg-white p-6 sm:p-7 space-y-5">
              <div className="border-b border-[#DCE5E0] pb-4">
                <div className="text-xs font-medium text-[#0B7A53]">
                  {lang === 'ru' ? 'Расшифровка корня' : 'Түбірдің мағынасы'} ·{' '}
                  {lang === 'kz' ? (activeRoot.originKz ?? activeRoot.origin) : activeRoot.origin}
                </div>
                <h2 className="mt-1 text-2xl font-bold font-mono text-[#0F241D]">
                  {activeRoot.root}
                </h2>
                <p className="mt-2 text-base font-medium text-[#355246]">
                  {lang === 'ru' ? activeRoot.meaningRu : activeRoot.meaningKz}
                </p>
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
                    className="rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <span className="font-bold text-sm text-[#0F241D]">
                      {lang === 'kz' ? (ex.wordKz ?? ex.word) : ex.word}
                    </span>
                    <span className="text-sm text-[#0B7A53] font-medium">
                      → {lang === 'ru' ? ex.decodeRu : ex.decodeKz}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: TOP 10 EXAM TRAPS */}
        {tab === 'traps' && (
          <motion.div
            key="traps"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {EXAM_TRAP_RULES.map((rule, idx) => (
              <div
                key={rule.id}
                className="rounded-xl border border-[#DCE5E0] bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0F241D]">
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

                  <div className="rounded-lg bg-[#FEF2F2] border border-[#EF4444]/25 p-3 flex items-start gap-2.5 text-xs text-[#991B1B]">
                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong>{lang === 'ru' ? 'Ловушка:' : 'Қате ой:'}</strong>{' '}
                      {lang === 'ru' ? rule.trapRu : rule.trapKz}
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#ECFDF5] border border-[#0B7A53]/25 p-3 flex items-start gap-2.5 text-xs text-[#065F46]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong>{lang === 'ru' ? 'Правильно:' : 'Дұрыс жауап:'}</strong>{' '}
                      {lang === 'ru' ? rule.truthRu : rule.truthKz}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* TAB 3: SCIENTIST TIMELINE */}
        {tab === 'timeline' && (
          <motion.div
            key="timeline"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="overflow-hidden rounded-xl border border-[#DCE5E0] bg-white"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-[#EDF2F0] text-xs text-[#355246]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">{lang === 'ru' ? 'Год' : 'Жыл'}</th>
                    <th className="px-4 py-3 font-semibold">{lang === 'ru' ? 'Учёный' : 'Ғалым'}</th>
                    <th className="px-4 py-3 font-semibold">{lang === 'ru' ? 'Что ввёл / доказал' : 'Негізгі үлесі'}</th>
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
                        {lang === 'kz' ? (m.nameKz ?? m.name) : m.name}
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
          </motion.div>
        )}

        {/* TAB 4: RAPID FLASHCARDS */}
        {tab === 'flashcards' && (
          <motion.div
            key="flashcards"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="mx-auto max-w-2xl space-y-5"
          >
            <div className="flex items-center justify-between text-xs font-medium text-[#4A5F57]">
              <span className="font-mono tabular-nums">
                {lang === 'ru' ? 'Карточка' : 'Карта'} {cardIndex + 1} / {FLASHCARDS.length}
              </span>
              <span>
                {lang === 'ru'
                  ? `Лекция ${currentCard.lectureId}`
                  : `${currentCard.lectureId}-дәріс`}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="w-full min-h-[270px] rounded-2xl border border-[#DCE5E0] bg-white p-7 sm:p-10 text-left shadow-xs hover:border-[#0B7A53]/50 transition-all flex flex-col justify-between cursor-pointer"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#0B7A53]">
                <span>
                  {flipped
                    ? lang === 'ru'
                      ? 'Ответ'
                      : 'Жауап'
                    : lang === 'ru'
                    ? 'Вопрос · Нажми, чтобы перевернуть'
                    : 'Сұрақ · Жауапты көру үшін бас'}
                </span>
                <RotateCw className="h-4 w-4" aria-hidden="true" />
              </div>

              <div className="my-6">
                <p className="text-xl sm:text-2xl font-bold text-[#0F241D] leading-snug">
                  {flipped
                    ? lang === 'ru'
                      ? currentCard.backRu
                      : currentCard.backKz
                    : lang === 'ru'
                    ? currentCard.frontRu
                    : currentCard.frontKz}
                </p>
              </div>

              <div className="text-xs text-[#64748B] border-t border-[#DCE5E0] pt-3">
                <strong className="text-[#4A5F57]">
                  {lang === 'ru' ? 'Подсказка:' : 'Көмек:'}
                </strong>{' '}
                {lang === 'ru' ? currentCard.hintRu : currentCard.hintKz}
              </div>
            </button>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleCardStep(-1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5E0] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F241D] hover:bg-[#F7F9F8] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                {lang === 'ru' ? 'Предыдущая' : 'Алдыңғы'}
              </button>
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="rounded-lg bg-[#0B7A53] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#096444] cursor-pointer"
              >
                {flipped
                  ? lang === 'ru'
                    ? 'Показать вопрос'
                    : 'Сұрақты көрсету'
                  : lang === 'ru'
                  ? 'Показать ответ'
                  : 'Жауапты көрсету'}
              </button>
              <button
                type="button"
                onClick={() => handleCardStep(1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5E0] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F241D] hover:bg-[#F7F9F8] cursor-pointer"
              >
                {lang === 'ru' ? 'Следующая' : 'Келесі'}
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
