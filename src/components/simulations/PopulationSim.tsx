import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import type { StudyLang } from '../../types/ecology';
import { computePopulationCurve } from '../../utils/examEngine';

interface PopulationSimProps {
  lang: StudyLang;
}

const BIOTIC_PAIRS = [
  {
    id: 'neutral',
    sign: '0  0',
    nameRu: 'Нейтрализм',
    nameKz: 'Бейтараптылық',
    descRu: 'Виды никак не влияют друг на друга.',
    descKz: 'Бірде-бір популяция екіншісіне әсер етпейді.',
    exampleRu: 'Белка и лось в большом лесу.',
    exampleKz: 'Үлкен ормандағы тиін мен бұлан.',
    tone: 'neutral',
  },
  {
    id: 'amens',
    sign: '−  0',
    nameRu: 'Аменсализм',
    nameKz: 'Аменсализм',
    descRu: 'Один угнетает другого без выгоды для себя.',
    descKz: 'Бір түр өзіне пайдасыз екіншісін қинайды.',
    exampleRu: 'Высокое дерево затеняет светолюбивую траву.',
    exampleKz: 'Ағаш көлеңкесіндегі жарық сүйгіш өсімдіктер.',
    tone: 'warn',
  },
  {
    id: 'commens',
    sign: '+  0',
    nameRu: 'Комменсализм',
    nameKz: 'Комменсализм',
    descRu: 'Одному польза (пища/укрытие), другому безразлично.',
    descKz: 'Бір түр пайда көреді, екіншісі еш әсер сезбейді.',
    exampleRu: 'Акула и рыбы-прилипалы; животные разносят семена.',
    exampleKz: 'Акула мен күтуші балықтар; жануарлар тұқым таратады.',
    tone: 'info',
  },
  {
    id: 'symbiosis',
    sign: '+  +',
    nameRu: 'Симбиоз (мутуализм)',
    nameKz: 'Симбиоз (мутуализм)',
    descRu: 'Взаимовыгодное сотрудничество обоих видов.',
    descKz: 'Өзара пайдалы байланыстар.',
    exampleRu: 'Пчёлы и цветковые растения.',
    exampleKz: 'Ара мен гүлдер.',
    tone: 'good',
  },
  {
    id: 'predation',
    sign: '+  −',
    nameRu: 'Хищничество / Паразитизм',
    nameKz: 'Жыртқыштық / Паразиттілік',
    descRu: 'Один получает выгоду, другой становится пищей или страдает.',
    descKz: 'Бір түр пайда табады, екіншісі азық болады не қиналады.',
    exampleRu: 'Волк и заяц; паразит и хозяин.',
    exampleKz: 'Қасқыр мен қоян; паразит және қожайын.',
    tone: 'warn',
  },
  {
    id: 'competition',
    sign: '−  −',
    nameRu: 'Конкуренция (Закон Гаузе)',
    nameKz: 'Бәсекелестік (Гаузе заңы)',
    descRu: 'Борьба за общую еду/территорию вредит ОБОИМ видам.',
    descKz: 'Байланыс екеуіне де зиянды — бірдей түрлер бірге тұра алмайды.',
    exampleRu: 'Два хищника с одинаковой добычей на одном участке.',
    exampleKz: 'Бірдей азық пен аумақ үшін күрес.',
    tone: 'bad',
  },
] as const;

export function PopulationSim({ lang }: PopulationSimProps) {
  const [eta, setEta] = useState<number>(0.65);
  const [capK, setCapK] = useState<number>(180);
  const [step, setStep] = useState<number>(14);
  const [playing, setPlaying] = useState<boolean>(false);
  const [selectedRelation, setSelectedRelation] = useState<string>('amens');

  const curve = computePopulationCurve(18, eta, capK, 20);
  const current = curve[Math.min(step, curve.length - 1)];

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= 20) {
          setPlaying(false);
          return 20;
        }
        return prev + 1;
      });
    }, 280);
    return () => window.clearInterval(id);
  }, [playing]);

  const maxY = Math.max(360, capK * 1.6);
  const toX = (t: number) => 48 + (t / 20) * 510;
  const toY = (n: number) => 220 - (Math.min(n, maxY) / maxY) * 185;

  const visiblePoints = curve.slice(0, step + 1);
  const expPath = `M ${visiblePoints.map((p) => `${toX(p.t).toFixed(1)},${toY(p.exponentialN).toFixed(1)}`).join(' L ')}`;
  const logPath = `M ${visiblePoints.map((p) => `${toX(p.t).toFixed(1)},${toY(p.logisticN).toFixed(1)}`).join(' L ')}`;

  const activeRel = BIOTIC_PAIRS.find((r) => r.id === selectedRelation) ?? BIOTIC_PAIRS[1];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-8 rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-lg font-bold text-[#0F241D]">
                {lang === 'ru'
                  ? 'Динамика популяции: Лотка (J) vs Логистический рост (S)'
                  : 'Популяция динамикасы: Лотка (J) және шектеулі өсу (S)'}
              </h3>
              <p className="text-xs text-[#4A5F57] mt-0.5 font-mono">
                dN/dT = ηN &nbsp;vs&nbsp; dN/dT = ηN(K − N)/K
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (step >= 20) setStep(0);
                  setPlaying((p) => !p);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B7A53] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#096444] transition-colors cursor-pointer whitespace-nowrap"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing
                  ? lang === 'ru'
                    ? 'Пауза'
                    : 'Тоқтату'
                  : lang === 'ru'
                  ? 'Запустить рост'
                  : 'Өсуді бастау'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep(0);
                }}
                aria-label={lang === 'ru' ? 'Сбросить симуляцию' : 'Қайта бастау'}
                className="inline-flex items-center justify-center rounded-lg border border-[#DCE5E0] bg-white p-2 text-[#4A5F57] hover:text-[#0F241D] hover:bg-[#F7F9F8] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="rounded-lg bg-[#F7F9F8] border border-[#DCE5E0] p-3">
            <svg viewBox="0 0 600 255" className="w-full h-auto" role="img" aria-label="Population growth curves">
              {/* Carrying capacity line K */}
              <line
                x1="48"
                y1={toY(capK)}
                x2="565"
                y2={toY(capK)}
                stroke="#0369A1"
                strokeDasharray="6 4"
                strokeWidth="1.5"
              />
              <text
                x="558"
                y={toY(capK) - 6}
                textAnchor="end"
                fontSize="11"
                fontWeight="600"
                fill="#0369A1"
                className="font-mono"
              >
                K = {capK} ({lang === 'ru' ? 'ёмкость среды' : 'сыйымдылық'})
              </text>

              {/* Axes */}
              <line x1="48" y1="220" x2="570" y2="220" stroke="#64748B" strokeWidth="1.5" />
              <line x1="48" y1="25" x2="48" y2="220" stroke="#64748B" strokeWidth="1.5" />

              {/* Curves */}
              <path d={expPath} fill="none" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="5 4" />
              <path d={logPath} fill="none" stroke="#0B7A53" strokeWidth="3.2" strokeLinecap="round" />

              {/* Current dots */}
              <circle cx={toX(current.t)} cy={toY(current.exponentialN)} r="5" fill="#DC2626" />
              <circle cx={toX(current.t)} cy={toY(current.logisticN)} r="6" fill="#0B7A53" stroke="#fff" strokeWidth="2" />

              <text x="310" y="244" textAnchor="middle" fontSize="11" fill="#475569">
                {lang === 'ru' ? `Время T (шаг ${current.t} из 20)` : `Уақыт T (${current.t} / 20)`}
              </text>
              <text x="18" y="125" transform="rotate(-90 18 125)" textAnchor="middle" fontSize="11" fill="#475569">
                {lang === 'ru' ? 'Численность N' : 'Даралар саны N'}
              </text>
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-5 px-2 text-xs">
              <span className="inline-flex items-center gap-2 text-[#991B1B] font-medium">
                <span className="h-0.5 w-5 border-t-2 border-dashed border-[#DC2626]" />
                {lang === 'ru' ? 'Лотка (без границ):' : 'Лотка (шексіз):'}{' '}
                <strong className="font-mono tabular-nums">{current.exponentialN}</strong>
              </span>
              <span className="inline-flex items-center gap-2 text-[#065F46] font-medium">
                <span className="h-0.5 w-5 bg-[#0B7A53]" />
                {lang === 'ru' ? 'Реальный рост (с K):' : 'Шектеулі өсу (K):'}{' '}
                <strong className="font-mono tabular-nums">{current.logisticN}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Sliders */}
        <div className="lg:col-span-4 rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* 1-Click Scenario Presets */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wide text-[#4A5F57]">
                {lang === 'ru' ? 'Сценарии роста' : 'Өсу сценарийлері'}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { ru: 'Богатый лес', kz: 'Кең орта', eta: 0.85, k: 260 },
                  { ru: 'Норма', kz: 'Қалыпты', eta: 0.65, k: 180 },
                  { ru: 'Мало еды', kz: 'Тар орта', eta: 0.9, k: 100 },
                ].map((p) => (
                  <button
                    key={p.ru}
                    type="button"
                    onClick={() => {
                      setEta(p.eta);
                      setCapK(p.k);
                      setStep(16);
                      setPlaying(false);
                    }}
                    className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                      capK === p.k && eta === p.eta
                        ? 'border-[#0B7A53] bg-[#ECFDF5] text-[#065F46]'
                        : 'border-[#DCE5E0] bg-[#F7F9F8] text-[#355246] hover:bg-white'
                    }`}
                  >
                    {lang === 'ru' ? p.ru : p.kz}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#0B7A53]/25 bg-[#ECFDF5]/60 p-3 text-xs text-[#0F241D] leading-relaxed">
              <strong className="text-[#065F46]">
                {lang === 'ru' ? 'Что происходит сейчас: ' : 'Қазір не болып жатыр: '}
              </strong>
              {current.logisticN >= capK * 0.92
                ? lang === 'ru'
                  ? `Реальный рост (зелёная линия) упёрся в потолок K=${capK}: пищи больше нет, поэтому (K−N)→0.`
                  : `Нақты өсу (жасыл сызық) K=${capK} шегіне тірелді: қорек таусылғандықтан (K−N)→0 болып тоқтады.`
                : lang === 'ru'
                  ? `Пока особей (${current.logisticN}) намного меньше K=${capK}, обе кривые растут быстро.`
                  : `Әзірше даралар саны (${current.logisticN}) K=${capK} шегінен аз, сондықтан өсім жылдам жүруде.`}
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold text-[#0F241D] mb-1.5">
                <label htmlFor="eta-slider">
                  {lang === 'ru' ? 'Биотический потенциал (η)' : 'Биотикалық потенциал (η)'}
                </label>
                <span className="font-mono tabular-nums text-[#0B7A53]">{eta.toFixed(2)}</span>
              </div>
              <input
                id="eta-slider"
                type="range"
                min={0.25}
                max={1.1}
                step={0.05}
                value={eta}
                onChange={(e) => setEta(Number(e.target.value))}
                className="w-full h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold text-[#0F241D] mb-1.5">
                <label htmlFor="cap-slider">
                  {lang === 'ru' ? 'Ёмкость среды (K)' : 'Орта сыйымдылығы (K)'}
                </label>
                <span className="font-mono tabular-nums text-[#0369A1]">{capK}</span>
              </div>
              <input
                id="cap-slider"
                type="range"
                min={80}
                max={300}
                step={10}
                value={capK}
                onChange={(e) => setCapK(Number(e.target.value))}
                className="w-full h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold text-[#0F241D] mb-1.5">
                <label htmlFor="time-slider">
                  {lang === 'ru' ? 'Момент времени T' : 'Уақыт мезеті T'}
                </label>
                <span className="font-mono tabular-nums text-[#0F241D]">{step} / 20</span>
              </div>
              <input
                id="time-slider"
                type="range"
                min={0}
                max={20}
                step={1}
                value={step}
                onChange={(e) => {
                  setPlaying(false);
                  setStep(Number(e.target.value));
                }}
                className="w-full h-2 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          <div className="rounded-lg bg-[#F7F9F8] border border-[#DCE5E0] p-3.5 text-xs leading-relaxed text-[#355246]">
            <p className="font-semibold text-[#0F241D] mb-1">
              {lang === 'ru' ? 'Почему кривая S тормозит?' : 'Неге өсу шектеледі?'}
            </p>
            {lang === 'ru'
              ? 'Когда N приближается к K (запас еды и места), дробь (K − N)/K стремится к нулю — включается сопротивление среды и саморегуляция.'
              : 'N саны K-ға жақындағанда (K − N)/K нөлге ұмтылады — ортаның қарсылығы мен өз-өзінен реттелу іске қосылады.'}
          </div>
        </div>
      </div>

      {/* Interactive 6-type Biotic Interactions Matrix */}
      <div className="rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-6">
        <h3 className="text-lg font-bold text-[#0F241D]">
          {lang === 'ru'
            ? 'Интерактивная матрица 6 биотических связей (Таблица 1)'
            : '6 биотикалық байланыс матрицасы (1-кесте)'}
        </h3>
        <p className="text-xs text-[#4A5F57] mt-0.5 mb-4">
          {lang === 'ru'
            ? 'Нажми на любой тип взаимодействия, чтобы закрепить знак и пример из лекции'
            : 'Белгісі мен дәрістегі мысалын көру үшін байланыс түрін таңда'}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {BIOTIC_PAIRS.map((item) => {
            const active = item.id === activeRel.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedRelation(item.id)}
                className={`rounded-lg border p-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-[#0B7A53] bg-[#0B7A53]/8 shadow-xs'
                    : 'border-[#DCE5E0] bg-[#F7F9F8] hover:border-[#0B7A53]/40'
                }`}
              >
                <div className="font-mono text-base font-bold text-[#0F241D] tabular-nums">
                  {item.sign}
                </div>
                <div className="text-xs font-semibold text-[#355246] mt-1 leading-snug">
                  {lang === 'ru' ? item.nameRu : item.nameKz}
                </div>
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeRel.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="mt-4 rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-lg font-bold text-[#0B7A53]">{activeRel.sign}</span>
              <h4 className="text-base font-bold text-[#0F241D]">
                {lang === 'ru' ? activeRel.nameRu : activeRel.nameKz}
              </h4>
            </div>
            <p className="text-sm text-[#355246] mt-1">
              {lang === 'ru' ? activeRel.descRu : activeRel.descKz}
            </p>
          </div>
          <div className="sm:text-right text-xs text-[#4A5F57] sm:max-w-xs">
            <span className="font-semibold text-[#0F241D]">
              {lang === 'ru' ? 'Пример из лекции:' : 'Дәріс мысалы:'}
            </span>{' '}
            {lang === 'ru' ? activeRel.exampleRu : activeRel.exampleKz}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
