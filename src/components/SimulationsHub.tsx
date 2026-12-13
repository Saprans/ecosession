import { motion, AnimatePresence } from 'motion/react';
import type { SimulationId, StickerStatKey, StudyLang } from '../types/ecology';
import { ToleranceSim } from './simulations/ToleranceSim';
import { PopulationSim } from './simulations/PopulationSim';
import {
  BiosphereSim,
  PyramidSim,
  ScrubberSim,
} from './simulations/PyramidBiosphereScrubberSims';

interface SimulationsHubProps {
  lang: StudyLang;
  activeSim: SimulationId;
  onSelectSim: (id: SimulationId) => void;
  onStartLectureQuiz: (lectureId: number) => void;
  onStickerEvent?: (key: StickerStatKey, summary: string) => void;
}

const SIM_TABS: {
  id: SimulationId;
  lectureId: number;
  labelRu: string;
  labelKz: string;
  subRu: string;
  subKz: string;
  goalRu: string;
  goalKz: string;
}[] = [
  {
    id: 'tolerance',
    lectureId: 2,
    labelRu: 'Шелфорд и Либих',
    labelKz: 'Шелфорд және Либих',
    subRu: 'Лекция 2',
    subKz: '2-дәріс',
    goalRu: 'Увидеть, почему губителен не только холод, но и избыток тепла — и почему урожай всегда держит «самая короткая доска».',
    goalKz: 'Ағзаны суық қана емес, шамадан тыс ыстық та жоятынын, ал өнімділікті әрқашан «ең қысқа тақтайша» шектейтінін көзбен көру.',
  },
  {
    id: 'population',
    lectureId: 3,
    labelRu: 'Популяции и связи',
    labelKz: 'Популяция және байланыс',
    subRu: 'Лекция 3',
    subKz: '3-дәріс',
    goalRu: 'Сравнить бесконечный рост Лотки (J) с реальной природой (S-кривая упирается в ёмкость K) и запомнить знаки (+/–/0) всех 6 связей.',
    goalKz: 'Лотканың шексіз өсуі (J) мен нақты табиғаттағы шектеулі өсудің (S-қисық K шегіне тіреледі) айырмасын және 6 байланыс белгісін (+/–/0) түсіну.',
  },
  {
    id: 'pyramid',
    lectureId: 4,
    labelRu: 'Пирамида 10%',
    labelKz: '10% пирамидасы',
    subRu: 'Лекция 4',
    subKz: '4-дәріс',
    goalRu: 'Понять правило Линдемана: почему 1000 кг травы дают лишь 100 кг зайцев и 10 кг лис (90% энергии теряется на каждом шаге).',
    goalKz: 'Линдеман ережесін меңгеру: 1000 кг өсімдіктен неге тек 100 кг қоян және 10 кг түлкі ғана өсетінін (әр сатыда 90% энергия жоғалады) көру.',
  },
  {
    id: 'biosphere',
    lectureId: 5,
    labelRu: 'Зонд биосферы',
    labelKz: 'Биосфера зонды',
    subRu: 'Лекция 5',
    subKz: '5-дәріс',
    goalRu: 'Пройти по всем границам жизни: от −11 км на дне океана до +22 км озонового слоя и запомнить 4 вещества Вернадского.',
    goalKz: 'Тіршілік шекараларын −11 км мұхит түбінен +22 км озон қабатына дейін зондпен шарлап, Вернадскийдің 4 затын бекіту.',
  },
  {
    id: 'scrubber',
    lectureId: 9,
    labelRu: 'Пылеуловители и ШРШ',
    labelKz: 'Шаңұстаушы және ШРШ',
    subRu: 'Лекция 9',
    subKz: '9-дәріс',
    goalRu: 'Собрать каскад фильтров (Циклон + Вентури → 99,25%) и проверить, когда заводу запретят новые выбросы (ШРШ = 0).',
    goalKz: 'Сүзгілер каскадын жинап (Циклон + Вентури → 99,25%), қала ауасы толғанда зауытқа неге рұқсат нөлге түсетінін (ШРШ = 0) тексеру.',
  },
];

export function SimulationsHub({
  lang,
  activeSim,
  onSelectSim,
  onStartLectureQuiz,
  onStickerEvent,
}: SimulationsHubProps) {
  const currentTab = SIM_TABS.find((t) => t.id === activeSim) ?? SIM_TABS[0];

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#4A5F57]">
            {lang === 'ru'
              ? 'Интерактивные модели · 5 ключевых законов и формул курса'
              : 'Интерактивті модельдер · Курстың 5 негізгі заңы мен формуласы'}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F241D]">
            {lang === 'ru' ? 'Лаборатория наглядной экологии' : 'Көрнекі экология зертханасы'}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onStartLectureQuiz(currentTab.lectureId)}
          className="self-start md:self-auto rounded-lg border border-[#0B7A53] bg-white px-4 py-2 text-xs font-semibold text-[#0B7A53] hover:bg-[#0B7A53] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {lang === 'ru'
            ? `Мини-тест: 7 вопр. (${currentTab.subRu})`
            : `Шағын тест: 7 сұрақ (${currentTab.subKz})`}
        </button>
      </div>

      {/* Segmented Simulator Switcher (horizontal scroll on phones) */}
      <div
        role="tablist"
        aria-label={lang === 'ru' ? 'Выбор симуляции' : 'Симуляцияны таңдау'}
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-xl bg-[#EDF2F0] p-1.5 border border-[#DCE5E0]"
      >
        {SIM_TABS.map((tab) => {
          const isActive = tab.id === activeSim;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectSim(tab.id)}
              className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-white text-[#0F241D] shadow-xs'
                  : 'text-[#4A5F57] hover:text-[#0F241D]'
              }`}
            >
              {lang === 'ru' ? tab.labelRu : tab.labelKz}
              <span className="ml-1.5 text-[11px] font-normal text-[#64748B]">
                · {lang === 'ru' ? tab.subRu : tab.subKz}
              </span>
            </button>
          );
        })}
      </div>

      {/* Plain-language Goal Strip */}
      <div className="rounded-xl border border-[#0B7A53]/20 bg-[#ECFDF5]/60 px-4 py-2.5 text-xs sm:text-[13px] text-[#0F241D] leading-relaxed">
        <strong className="text-[#065F46]">
          {lang === 'ru' ? 'Цель опыта: ' : 'Тәжірибенің мақсаты: '}
        </strong>
        {lang === 'ru' ? currentTab.goalRu : currentTab.goalKz}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSim}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
        >
          {activeSim === 'tolerance' && <ToleranceSim lang={lang} onStickerEvent={onStickerEvent} />}
          {activeSim === 'population' && <PopulationSim lang={lang} />}
          {activeSim === 'pyramid' && <PyramidSim lang={lang} />}
          {activeSim === 'biosphere' && <BiosphereSim lang={lang} onStickerEvent={onStickerEvent} />}
          {activeSim === 'scrubber' && <ScrubberSim lang={lang} onStickerEvent={onStickerEvent} />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
