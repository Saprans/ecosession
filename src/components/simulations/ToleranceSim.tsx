import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Skull, Droplets, Sun, Sprout, Flame } from 'lucide-react';
import type { StickerStatKey, StudyLang } from '../../types/ecology';
import {
  computeLiebigLimitingFactor,
  computeToleranceVitality,
  type ToleranceZone,
} from '../../utils/examEngine';
import { StickerVideo } from '../ui/StickerVideo';

interface ToleranceSimProps {
  lang: StudyLang;
  onStickerEvent?: (key: StickerStatKey, summary: string) => void;
}

export function ToleranceSim({ lang, onStickerEvent }: ToleranceSimProps) {
  const [temp, setTemp] = useState<number>(18);
  const [organism, setOrganism] = useState<'eurybiont' | 'stenobiont'>('eurybiont');
  const [barrel, setBarrel] = useState({ water: 80, light: 75, nitrogen: 35, heat: 90 });

  const tol = computeToleranceVitality(temp, organism);
  const liebig = computeLiebigLimitingFactor(barrel);

  const wasLethalRef = useRef<boolean>(false);
  useEffect(() => {
    const isLethal = tol.vitality === 0;
    if (isLethal && !wasLethalRef.current) {
      onStickerEvent?.(
        'puddingShown',
        `Словил(а) панический пудинг в симуляции Шелфорда (${temp}°C, ${organism})`,
      );
    }
    wasLethalRef.current = isLethal;
  }, [tol.vitality, temp, organism, onStickerEvent]);

  // Build smooth SVG path for Shelford bell curve (-20C to +50C mapped to x: 40..560)
  const tempToX = (t: number) => 40 + ((t + 20) / 70) * 520;
  const valToY = (v: number) => 220 - (v / 100) * 165;

  const curvePoints: string[] = [];
  for (let t = -20; t <= 50; t += 1) {
    const res = computeToleranceVitality(t, organism);
    curvePoints.push(`${tempToX(t).toFixed(1)},${valToY(res.vitality).toFixed(1)}`);
  }
  const linePath = `M ${curvePoints.join(' L ')}`;
  const areaPath = `${linePath} L ${tempToX(50)},220 L ${tempToX(-20)},220 Z`;

  const zoneMeta: Record<
    ToleranceZone,
    { labelRu: string; labelKz: string; color: string; bg: string; icon: 'ok' | 'warn' | 'dead' }
  > = {
    optimum: {
      labelRu: 'Зона оптимума — идеальный рост',
      labelKz: 'Оптимум аумағы — жақсы өсу',
      color: 'text-[#0B7A53]',
      bg: 'bg-[#0B7A53]/10 border-[#0B7A53]/25',
      icon: 'ok',
    },
    stress_low: {
      labelRu: 'Зона стресса (холод) — рост угнетён',
      labelKz: 'Стресс аумағы (суық) — өсу нашарлайды',
      color: 'text-[#B45309]',
      bg: 'bg-[#FEF3C7] border-[#F59E0B]/40',
      icon: 'warn',
    },
    stress_high: {
      labelRu: 'Зона стресса (жара) — избыток фактора!',
      labelKz: 'Стресс аумағы (ыстық) — фактор артықтығы!',
      color: 'text-[#B45309]',
      bg: 'bg-[#FEF3C7] border-[#F59E0B]/40',
      icon: 'warn',
    },
    lethal_low: {
      labelRu: 'Зона гибели — ниже нижнего предела',
      labelKz: 'Өлу аумағы — төменгі шектен тыс',
      color: 'text-[#B91C1C]',
      bg: 'bg-[#FEE2E2] border-[#EF4444]/40',
      icon: 'dead',
    },
    lethal_high: {
      labelRu: 'Зона гибели — выше максимума (Шелфорд)',
      labelKz: 'Өлу аумағы — максимумнан жоғары (Шелфорд)',
      color: 'text-[#B91C1C]',
      bg: 'bg-[#FEE2E2] border-[#EF4444]/40',
      icon: 'dead',
    },
  };

  const currentMeta = zoneMeta[tol.zone];
  const staveMeta: { key: keyof typeof barrel; ru: string; kz: string; icon: typeof Droplets }[] = [
    { key: 'water', ru: 'Вода', kz: 'Су', icon: Droplets },
    { key: 'light', ru: 'Свет', kz: 'Жарық', icon: Sun },
    { key: 'nitrogen', ru: 'Азот', kz: 'Азот', icon: Sprout },
    { key: 'heat', ru: 'Тепло', kz: 'Жылу', icon: Flame },
  ];

  return (
    <div className="space-y-8">
      {/* PART 1: Shelford Tolerance Curve */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-8 rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-lg font-bold text-[#0F241D]">
                {lang === 'ru'
                  ? 'Кривая толерантности Шелфорда (1913)'
                  : 'Шелфордтың толеранттылық қисығы (1913)'}
              </h3>
              <p className="text-xs text-[#4A5F57] mt-0.5">
                {lang === 'ru'
                  ? 'Двигай температуру и переключай организм, чтобы увидеть разницу между эври- и стенобионтом'
                  : 'Температураны өзгертіп, эврибионт пен стенобионттың төзімділік шегін салыстыр'}
              </p>
            </div>
            <div className="w-full sm:w-auto grid grid-cols-2 sm:flex items-center gap-1 rounded-lg bg-[#EDF2F0] p-1">
              <button
                type="button"
                onClick={() => setOrganism('eurybiont')}
                className={`px-2.5 sm:px-3 py-2 sm:py-1.5 text-[11px] sm:text-xs font-semibold rounded-md transition-colors text-center truncate cursor-pointer ${
                  organism === 'eurybiont'
                    ? 'bg-white text-[#0F241D] shadow-xs'
                    : 'text-[#4A5F57] hover:text-[#0F241D]'
                }`}
              >
                {lang === 'ru' ? 'Эврибионт (Волк)' : 'Эврибионт (Қасқыр)'}
              </button>
              <button
                type="button"
                onClick={() => setOrganism('stenobiont')}
                className={`px-2.5 sm:px-3 py-2 sm:py-1.5 text-[11px] sm:text-xs font-semibold rounded-md transition-colors text-center truncate cursor-pointer ${
                  organism === 'stenobiont'
                    ? 'bg-white text-[#0F241D] shadow-xs'
                    : 'text-[#4A5F57] hover:text-[#0F241D]'
                }`}
              >
                {lang === 'ru' ? 'Стенобионт (Форель)' : 'Стенобионт (Форель)'}
              </button>
            </div>
          </div>

          <div className="relative w-full overflow-hidden rounded-lg bg-[#F7F9F8] border border-[#DCE5E0] p-3">
            <svg viewBox="0 0 600 265" className="w-full h-auto" role="img" aria-label="Shelford tolerance curve">
              {/* Background Zones */}
              <rect
                x={tempToX(tol.minLimit)}
                y={35}
                width={tempToX(tol.optMin) - tempToX(tol.minLimit)}
                height={185}
                fill="#FEF3C7"
                opacity={0.55}
              />
              <rect
                x={tempToX(tol.optMin)}
                y={35}
                width={tempToX(tol.optMax) - tempToX(tol.optMin)}
                height={185}
                fill="#D1FAE5"
                opacity={0.65}
              />
              <rect
                x={tempToX(tol.optMax)}
                y={35}
                width={tempToX(tol.maxLimit) - tempToX(tol.optMax)}
                height={185}
                fill="#FEF3C7"
                opacity={0.55}
              />

              {/* Axes */}
              <line x1="40" y1="220" x2="570" y2="220" stroke="#64748B" strokeWidth="1.5" />
              <line x1="40" y1="30" x2="40" y2="220" stroke="#64748B" strokeWidth="1.5" />

              {/* Limit dashed lines */}
              <line
                x1={tempToX(tol.minLimit)}
                y1={35}
                x2={tempToX(tol.minLimit)}
                y2={220}
                stroke="#C81E1E"
                strokeDasharray="4 4"
                strokeWidth="1.2"
              />
              <line
                x1={tempToX(tol.maxLimit)}
                y1={35}
                x2={tempToX(tol.maxLimit)}
                y2={220}
                stroke="#C81E1E"
                strokeDasharray="4 4"
                strokeWidth="1.2"
              />

              {/* Zone labels */}
              <text
                x={(tempToX(tol.optMin) + tempToX(tol.optMax)) / 2}
                y={50}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="#065F46"
              >
                {lang === 'ru' ? 'ОПТИМУМ' : 'ОПТИМУМ'}
              </text>
              <text x={58} y={50} fontSize="10" fontWeight="600" fill="#991B1B">
                {lang === 'ru' ? 'Гибель' : 'Өлу'}
              </text>
              <text x={522} y={50} fontSize="10" fontWeight="600" fill="#991B1B">
                {lang === 'ru' ? 'Гибель' : 'Өлу'}
              </text>

              {/* Animated Curve */}
              <motion.path
                d={areaPath}
                fill="#0B7A53"
                fillOpacity={0.14}
                initial={false}
                animate={{ d: areaPath }}
                transition={{ duration: 0.28 }}
              />
              <motion.path
                d={linePath}
                fill="none"
                stroke="#0B7A53"
                strokeWidth="3"
                strokeLinecap="round"
                initial={false}
                animate={{ d: linePath }}
                transition={{ duration: 0.28 }}
              />

              {/* Live Temp Vertical Guide & Marker */}
              <line
                x1={tempToX(temp)}
                y1={35}
                x2={tempToX(temp)}
                y2={220}
                stroke="#0F241D"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <motion.circle
                cx={tempToX(temp)}
                cy={valToY(tol.vitality)}
                r={7}
                fill={tol.zone === 'optimum' ? '#0B7A53' : tol.vitality === 0 ? '#C81E1E' : '#D97706'}
                stroke="#FFFFFF"
                strokeWidth="2.5"
                initial={false}
                animate={{ cx: tempToX(temp), cy: valToY(tol.vitality) }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              />

              {/* X-axis ticks */}
              {[-20, -10, 0, 10, 20, 30, 40, 50].map((tick) => (
                <g key={tick}>
                  <line
                    x1={tempToX(tick)}
                    y1={220}
                    x2={tempToX(tick)}
                    y2={225}
                    stroke="#64748B"
                    strokeWidth="1.2"
                  />
                  <text
                    x={tempToX(tick)}
                    y={240}
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="#475569"
                    className="font-mono"
                  >
                    {tick}°C
                  </text>
                </g>
              ))}
              <text x="20" y="130" transform="rotate(-90 20 130)" textAnchor="middle" fontSize="11" fill="#475569">
                {lang === 'ru' ? 'Жизнеспособность, %' : 'Өсу жылдамдығы, %'}
              </text>
            </svg>
          </div>
        </div>

        {/* Controls & Live State Readout */}
        <div className="lg:col-span-4 rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            {/* 1-Click Scenario Presets */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wide text-[#4A5F57]">
                {lang === 'ru' ? 'Быстрые сценарии' : 'Дайын сценарийлер'}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { t: -15, ru: 'Мороз −15°C', kz: 'Аяз −15°C' },
                  { t: 16, ru: 'Оптимум +16°C', kz: 'Оптимум +16°C' },
                  { t: 25, ru: '+25°C (форель ✗)', kz: '+25°C (форель ✗)' },
                  { t: 46, ru: 'Жара +46°C', kz: 'Аптап +46°C' },
                ].map((preset) => (
                  <button
                    key={preset.t}
                    type="button"
                    onClick={() => setTemp(preset.t)}
                    className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                      temp === preset.t
                        ? 'border-[#0B7A53] bg-[#ECFDF5] text-[#065F46]'
                        : 'border-[#DCE5E0] bg-[#F7F9F8] text-[#355246] hover:bg-white'
                    }`}
                  >
                    {lang === 'ru' ? preset.ru : preset.kz}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-semibold text-[#0F241D] mb-2">
                <label htmlFor="temp-slider">
                  {lang === 'ru' ? 'Температура среды' : 'Орта температурасы'}
                </label>
                <span className="font-mono tabular-nums text-[#0B7A53]">{temp} °C</span>
              </div>
              <input
                id="temp-slider"
                type="range"
                min={-20}
                max={50}
                step={1}
                value={temp}
                onChange={(e) => setTemp(Number(e.target.value))}
                className="w-full h-2 rounded-lg bg-[#DCE5E0] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
                <span>−20 °C</span>
                <span>+15 °C</span>
                <span>+50 °C</span>
              </div>
            </div>

            {/* Dual-coded state banner */}
            <div className={`rounded-lg border p-3.5 flex items-start gap-2.5 ${currentMeta.bg}`}>
              {currentMeta.icon === 'ok' && (
                <CheckCircle2 className="h-5 w-5 text-[#0B7A53] shrink-0 mt-0.5" aria-hidden="true" />
              )}
              {currentMeta.icon === 'warn' && (
                <AlertTriangle className="h-5 w-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
              )}
              {currentMeta.icon === 'dead' && (
                <Skull className="h-5 w-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <p className={`text-sm font-semibold ${currentMeta.color}`}>
                  {lang === 'ru' ? currentMeta.labelRu : currentMeta.labelKz}
                </p>
                <p className="text-xs text-[#334155] mt-1 font-mono tabular-nums">
                  {lang === 'ru' ? 'Активность' : 'Белсенділік'}: {tol.vitality}% ·{' '}
                  {lang === 'ru' ? 'Пределы' : 'Шектер'}: {tol.minLimit}°…+{tol.maxLimit}°C
                </p>
              </div>
            </div>

            {/* Animated organism reaction */}
            <div className="rounded-lg bg-[#F7F9F8] border border-[#DCE5E0] p-4 flex items-center gap-4">
              {tol.vitality === 0 ? (
                <StickerVideo
                  id="pudding-shake"
                  alt="Организм в панике"
                  className="h-14 w-14 shrink-0 border border-rose-300"
                  rounded="rounded-xl"
                />
              ) : (
                <motion.div
                  animate={{
                    scale: 0.88 + (tol.vitality / 100) * 0.22,
                    rotate: tol.zone === 'optimum' ? 0 : -6,
                    opacity: 1,
                  }}
                  transition={{ duration: 0.25 }}
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white border border-[#DCE5E0]"
                >
                  <Sprout
                    className={`h-8 w-8 ${
                      tol.zone === 'optimum' ? 'text-[#0B7A53]' : 'text-[#D97706]'
                    }`}
                    aria-hidden="true"
                  />
                </motion.div>
              )}
              <div className="text-xs leading-relaxed text-[#355246]">
                {organism === 'eurybiont'
                  ? lang === 'ru'
                    ? 'Эврибионт (волк) имеет широкий купол — легко переносит перепад от −12° до +44°C.'
                    : 'Эврибионт (қасқыр) кең төзімділік диапазонына ие (−12°-тан +44°C-қа дейін).'
                  : lang === 'ru'
                  ? 'Стенобионт (форель) имеет узкий пик: при +23°C в тёплой воде уже гибнет!'
                  : 'Стенобионт (форель) өте тар диапазонды қажет етеді: +23°C-та тіршілігін тоқтатады.'}
              </div>
            </div>
          </div>

          <div className="border-t border-[#DCE5E0] pt-3.5 text-xs text-[#4A5F57]">
            <span className="font-semibold text-[#0F241D]">
              {lang === 'ru' ? 'На тесте спросят:' : 'Тестте келеді:'}
            </span>{' '}
            {lang === 'ru'
              ? 'Почему кривая падает и слева, и справа? По Шелфорду (1913) губителен и минимум, и максимум фактора.'
              : 'Шелфорд заңы (1913) бойынша фактордың аздығы да, артықтығы да ағзаны жояды.'}
          </div>
        </div>
      </div>

      {/* PART 2: Interactive Liebig's Barrel (1840) */}
      <div className="rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <h3 className="text-lg font-bold text-[#0F241D]">
              {lang === 'ru' ? '«Бочка Либиха» — Закон минимума (1840)' : '«Либих бөшкесі» — Минимум заңы (1840)'}
            </h3>
            <p className="text-xs text-[#4A5F57] mt-1 mb-5">
              {lang === 'ru'
                ? 'Уровень воды (урожай/рост) НИКОГДА не поднимется выше самой короткой доски — даже если остальные факторы на 100%.'
                : 'Су деңгейі (өсу) ең қысқа тақтайшадан жоғары көтерілмейді — басқа факторлар 100% болса да.'}
            </p>

            {/* Visual Barrel */}
            <div className="relative mx-auto max-w-[300px] h-[190px] rounded-b-2xl border-x-4 border-b-4 border-[#5C4033] bg-[#F8FAFC] overflow-hidden flex items-end px-2 gap-1.5">
              {/* Animated Water level capped by minimum stave */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-[#0284C7]/25 border-t-2 border-[#0284C7]"
                animate={{ height: `${liebig.maxYieldPercent}%` }}
                transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              />
              {staveMeta.map((s) => {
                const val = barrel[s.key];
                const isMin = liebig.limitingKey === s.key;
                return (
                  <div key={s.key} className="relative z-10 flex-1 h-full flex flex-col justify-end items-center">
                    <motion.div
                      animate={{ height: `${val}%` }}
                      transition={{ duration: 0.2 }}
                      className={`w-full rounded-t-md border flex flex-col items-center justify-start pt-2 ${
                        isMin
                          ? 'bg-[#DC2626]/20 border-[#DC2626] text-[#991B1B]'
                          : 'bg-[#A16207]/15 border-[#A16207]/40 text-[#451A03]'
                      }`}
                    >
                      <span className="text-[10px] font-bold font-mono tabular-nums">{val}%</span>
                      <span className="text-[10px] font-medium mt-0.5">{lang === 'ru' ? s.ru : s.kz}</span>
                    </motion.div>
                  </div>
                );
              })}
            </div>
            <p className="text-center text-xs font-semibold text-[#0F241D] mt-3 tabular-nums">
              {lang === 'ru' ? 'Макс. рост ограничен слабым звеном:' : 'Ең осал тізбекпен шектелген деңгей:'}{' '}
              <span className="text-[#C81E1E] font-mono">{liebig.maxYieldPercent}%</span>
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-[#4A5F57] mr-1">
                {lang === 'ru' ? 'Проверь опыт:' : 'Тәжірибе таңда:'}
              </span>
              {[
                {
                  labelRu: 'Дефицит азота (25%)',
                  labelKz: 'Азот тапшы (25%)',
                  vals: { water: 85, light: 80, nitrogen: 25, heat: 90 },
                },
                {
                  labelRu: 'Засуха (вода 15%)',
                  labelKz: 'Құрғақшылық (су 15%)',
                  vals: { water: 15, light: 95, nitrogen: 85, heat: 90 },
                },
                {
                  labelRu: 'Баланс (85%)',
                  labelKz: 'Теңгерім (85%)',
                  vals: { water: 85, light: 85, nitrogen: 85, heat: 85 },
                },
              ].map((p) => (
                <button
                  key={p.labelRu}
                  type="button"
                  onClick={() => setBarrel(p.vals)}
                  className="rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] hover:border-[#0B7A53] hover:bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-bold text-[#355246] transition-colors cursor-pointer"
                >
                  {lang === 'ru' ? p.labelRu : p.labelKz}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {staveMeta.map((s) => {
              const Icon = s.icon;
              const val = barrel[s.key];
              const isMin = liebig.limitingKey === s.key;
              return (
                <div
                  key={s.key}
                  className={`rounded-lg border p-4 transition-colors ${
                    isMin ? 'border-[#DC2626]/50 bg-[#FEF2F2]' : 'border-[#DCE5E0] bg-[#F7F9F8]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor={`stave-${s.key}`} className="flex items-center gap-2 text-sm font-semibold text-[#0F241D]">
                      <Icon className={`h-4 w-4 ${isMin ? 'text-[#DC2626]' : 'text-[#0B7A53]'}`} aria-hidden="true" />
                      {lang === 'ru' ? s.ru : s.kz}
                    </label>
                    <span className="text-xs font-mono font-semibold tabular-nums">
                      {val}% {isMin ? (lang === 'ru' ? '· МИНИМУМ' : '· ОСАЛ') : ''}
                    </span>
                  </div>
                  <input
                    id={`stave-${s.key}`}
                    type="range"
                    min={10}
                    max={100}
                    value={val}
                    onChange={(e) =>
                      setBarrel((prev) => ({ ...prev, [s.key]: Number(e.target.value) }))
                    }
                    className="w-full h-2 rounded-lg cursor-pointer"
                  />
                </div>
              );
            })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
