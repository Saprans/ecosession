import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, AlertTriangle, Wind, Layers, Flame } from 'lucide-react';
import type { StickerStatKey, StudyLang } from '../../types/ecology';
import { computeDustCascade } from '../../utils/examEngine';
import { StickerVideo } from '../ui/StickerVideo';

interface SimProps {
  lang: StudyLang;
  onStickerEvent?: (key: StickerStatKey, summary: string) => void;
}

// ============================================================================
// 3. Ecological Pyramid of Biomass & Energy (Lecture 4)
// ============================================================================
export function PyramidSim({ lang }: SimProps) {
  const [plantMass, setPlantMass] = useState<number>(1000);
  const herbivoreMass = Math.round(plantMass * 0.1);
  const predatorMass = Math.round(plantMass * 0.01);

  const energyBase = Math.round((plantMass / 1000) * 6200);
  const energyMid = Math.round((plantMass / 1000) * 500);
  const energyTop = Number(((plantMass / 1000) * 3.5).toFixed(1));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-7 rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-6">
        <h3 className="text-lg font-bold text-[#0F241D]">
          {lang === 'ru'
            ? 'Пирамида биомассы (правило 10%) и энергии'
            : 'Биомасса (10% ережесі) және энергия пирамидасы'}
        </h3>
        <p className="text-xs text-[#4A5F57] mt-0.5 mb-5">
          {lang === 'ru'
            ? 'Изменяй массу растений у основания — смотри, как быстро тает биомасса и энергия к вершине'
            : 'Өсімдік биомассасын өзгертіп, жоғарғы деңгейлерге қанша энергия жететінін бақыла'}
        </p>

        <div className="flex flex-col items-center justify-center gap-2.5 py-4">
          {/* Level III: Predator */}
          <motion.div
            layout
            className="w-[74%] sm:w-[44%] min-w-[180px] rounded-lg border border-[#C27803]/40 bg-[#FEF3C7] px-3 sm:px-4 py-3 sm:py-3.5 text-center"
          >
            <div className="text-[11px] font-semibold text-[#92400E]">
              {lang === 'ru' ? 'III · Хищники (Лиса / Волк) · 1%' : 'III · Жыртқыш (Түлкі / Қасқыр) · 1%'}
            </div>
            <div className="mt-1 font-mono text-base sm:text-lg font-bold text-[#78350F] tabular-nums">
              {predatorMass.toLocaleString()} кг · {energyTop} Дж
            </div>
          </motion.div>

          {/* Level II: Herbivore */}
          <motion.div
            layout
            className="w-[88%] sm:w-[68%] min-w-[220px] rounded-lg border border-[#0369A1]/35 bg-[#E0F2FE] px-3 sm:px-4 py-3.5 sm:py-4 text-center"
          >
            <div className="text-xs font-semibold text-[#075985]">
              {lang === 'ru' ? 'II · Консументы I (Зайцы / Овцы) · 10%' : 'II · Алғашқы консумент (Қоян / Қой) · 10%'}
            </div>
            <div className="mt-1 font-mono text-lg sm:text-xl font-bold text-[#0C4A6E] tabular-nums">
              {herbivoreMass.toLocaleString()} кг · {energyMid.toLocaleString()} Дж
            </div>
          </motion.div>

          {/* Level I: Producers */}
          <motion.div
            layout
            className="w-full sm:w-[92%] rounded-lg border border-[#0B7A53]/40 bg-[#D1FAE5] px-3 sm:px-4 py-4 sm:py-5 text-center"
          >
            <div className="text-xs font-semibold text-[#065F46]">
              {lang === 'ru' ? 'I · Продуценты (Луговые растения) · 100%' : 'I · Продуценттер (Алқаптағы өсімдіктер) · 100%'}
            </div>
            <div className="mt-1 font-mono text-xl sm:text-2xl font-bold text-[#064E3B] tabular-nums">
              {plantMass.toLocaleString()} кг · {energyBase.toLocaleString()} Дж
            </div>
          </motion.div>

          {/* Decomposers Return Loop */}
          <div className="mt-2 w-full sm:w-[92%] rounded-lg border border-dashed border-[#94A3B8] bg-[#F7F9F8] px-4 py-2.5 text-center text-xs text-[#355246]">
            <strong>{lang === 'ru' ? 'Редуценты (грибы и микробы):' : 'Редуценттер (саңырауқұлақтар мен микробтар):'}</strong>{' '}
            {lang === 'ru'
              ? 'возвращают мёртвую органику всех 3 ступеней обратно в минералы для растений'
              : 'өлі органиканы ыдыратып, өсімдіктерге минерал ретінде қайтарады'}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {[
              { mass: 500, ru: '500 кг (луг)', kz: '500 кг (шағын)' },
              { mass: 1000, ru: '1000 кг (лекция)', kz: '1000 кг (дәріс)' },
              { mass: 5000, ru: '5000 кг (степь)', kz: '5000 кг (жайылым)' },
            ].map((p) => (
              <button
                key={p.mass}
                type="button"
                onClick={() => setPlantMass(p.mass)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                  plantMass === p.mass
                    ? 'border-[#0B7A53] bg-[#ECFDF5] text-[#065F46]'
                    : 'border-[#DCE5E0] bg-[#F7F9F8] text-[#355246] hover:bg-white'
                }`}
              >
                {lang === 'ru' ? p.ru : p.kz}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold text-[#0F241D] mb-2">
              <label htmlFor="biomass-slider">
                {lang === 'ru' ? 'Биомасса растений (I уровень)' : 'Өсімдік биомассасы (I деңгей)'}
              </label>
              <span className="font-mono tabular-nums text-[#0B7A53]">{plantMass.toLocaleString()} кг</span>
            </div>
            <input
              id="biomass-slider"
              type="range"
              min={500}
              max={10000}
              step={500}
              value={plantMass}
              onChange={(e) => setPlantMass(Number(e.target.value))}
              className="w-full h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
              <span>500 кг</span>
              <span>{lang === 'ru' ? '1000 кг (лекция)' : '1000 кг (дәріс)'}</span>
              <span>10 000 кг</span>
            </div>
          </div>

          <div className="rounded-lg bg-[#F7F9F8] border border-[#DCE5E0] p-4 space-y-2 text-xs text-[#355246]">
            <p className="font-semibold text-[#0F241D]">
              {lang === 'ru' ? '3 типа экологических пирамид (стр. 12):' : 'Экологиялық пирамиданың 3 түрі (12-бет):'}
            </p>
            <p>1. {lang === 'ru' ? 'Пирамида чисел (количество особей)' : 'Сан пирамидасы (жеке ағзалар саны)'}</p>
            <p>2. {lang === 'ru' ? 'Пирамида энергии (Дж — никогда не перевёрнута!)' : 'Энергия пирамидасы (берілетін энергия мөлшері)'}</p>
            <p>3. {lang === 'ru' ? 'Пирамида биомассы (сухая масса в кг)' : 'Биомасса пирамидасы (құрғақ биомассасы)'}</p>
          </div>
        </div>

        <div className="border-t border-[#DCE5E0] pt-3.5 text-xs text-[#4A5F57]">
          <strong className="text-[#0F241D]">
            {lang === 'ru' ? 'Железная логика теста:' : 'Тест логикасы:'}
          </strong>{' '}
          {lang === 'ru'
            ? 'Чем больше пищевых цепей в экосистеме, тем она устойчивее; но длина одной цепи короткая, т.к. к вершине биомасса стремится к нулю.'
            : 'Азық жүйесінде тізбек көп болған сайын экожүйе тұрақты, бірақ деңгей саны шектеулі — ұшына қарай биомасса нөлге ұмтылады.'}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. Vertical Biosphere Probe + Vernadsky's 4 Substances (Lecture 5)
// ============================================================================
export function BiosphereSim({ lang, onStickerEvent }: SimProps) {
  // Altitude from -11 km (ocean trench) to +32 km (above ozone UV death)
  const [altitudeKm, setAltitudeKm] = useState<number>(0);

  const wasUvRef = useRef<boolean>(false);
  useEffect(() => {
    const isLethalUv = altitudeKm >= 25;
    if (isLethalUv && !wasUvRef.current) {
      onStickerEvent?.(
        'puddingShown',
        `Словил(а) панический пудинг в зонде биосферы (+${altitudeKm} км УФ)`,
      );
    }
    wasUvRef.current = isLethalUv;
  }, [altitudeKm, onStickerEvent]);

  const getLayerInfo = (alt: number) => {
    if (alt >= 25) {
      return {
        zoneRu: 'Выше озонового экрана (+25…+32 км)',
        zoneKz: 'Озон қабатынан жоғары (+25…+32 км)',
        alive: false,
        detailRu: 'Жёсткое УФ-излучение Солнца убивает всё живое — верхняя граница биосферы уже позади.',
        detailKz: '25–30 км-ден кейін озон қабаты аяқталып, УФ сәуле әсерінен тірі ағзалар өліп қалады.',
      };
    }
    if (alt >= 12) {
      return {
        zoneRu: 'Стратосфера и озоновый слой (+12…+22 км)',
        zoneKz: 'Стратосфера және озон қабаты (+12…+22 км)',
        alive: true,
        detailRu: 'Верхний предел жизни (20–22 км): сюда ветрами заносятся споры микроорганизмов и бактерии.',
        detailKz: 'Биосфераның жоғары шегі (20–22 км): микроб споралары мен бактериялар кездеседі.',
      };
    }
    if (alt >= 0.1) {
      return {
        zoneRu: 'Тропосфера (+0,1…+12 км, Эверест 8848 м)',
        zoneKz: 'Тропосфера (+0,1…+12 км, Эверест 8848 м)',
        alive: true,
        detailRu: 'Нижний плотный переменчивый слой атмосферы (средняя высота 10–12 км). Основная масса микробов держится до 50–70 м.',
        detailKz: 'Жер бетіне жақын тығыз қабат (10–12 км). Микроағзалардың көбі 50–70 м биіктікте тарайды.',
      };
    }
    if (alt >= -0.2) {
      return {
        zoneRu: '«Плёнка жизни» Вернадского и Педосфера (0 км)',
        zoneKz: 'Вернадскийдің «өмір қабықшасы» және педосфера (0 км)',
        alive: true,
        detailRu: 'Самый насыщенный жизнью слой: несколько метров вглубь почвы (педосфера 20 см–1 м) и десятки метров вверх. В океане свет проникает до 200 м.',
        detailKz: 'Тіршілікке ең бай аралық: топырақ қабаты (педосфера 20 см – 1 м) және судың 200 м жарық қабаты.',
      };
    }
    if (alt >= -4) {
      return {
        zoneRu: 'Верхняя литосфера и нефтяные воды (−0,2…−4 км)',
        zoneKz: 'Литосфераның төменгі шегі (−0,2…−4 км)',
        alive: true,
        detailRu: 'Глубинный предел жизни в суше (2–3 км, до 4 км): здесь выживают анаэробные бактерии нефтяных вод; глубже слишком высокая температура.',
        detailKz: 'Литосферадағы шек 2000–3000 м (4 км-ге дейін): мұнай суларындағы анаэробты бактериялар.',
      };
    }
    return {
      zoneRu: 'Глубокий океан — Марианская впадина (−4…−11 км)',
      zoneKz: 'Гидросфераның терең қабаты (−4…−11 км)',
      alive: true,
      detailRu: 'Вечная темнота ниже 200 м, огромное давление, но в гидросфере жизнь существует вплоть до 11 км глубины!',
      detailKz: '200 м-ден төмен мәңгілік қараңғылық болса да, гидросферада 11 км тереңдікке дейін тіршілік бар.',
    };
  };

  const info = getLayerInfo(altitudeKm);
  // Map +32km -> top 6%, -11km -> bottom 94%
  const markerPercent = ((32 - altitudeKm) / 43) * 86 + 7;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-7 rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-6">
        <h3 className="text-lg font-bold text-[#0F241D]">
          {lang === 'ru' ? 'Вертикальный зонд биосферы (Рис. 6)' : 'Биосфераның тік профилі (6-сурет)'}
        </h3>
        <p className="text-xs text-[#4A5F57] mt-0.5 mb-4">
          {lang === 'ru'
            ? 'Опускай и поднимай зонд от −11 км (дно океана) до +32 км (космос/УФ)'
            : 'Зондты −11 км мұхит түбінен +32 км стратосфераға дейін жылжытып көр'}
        </p>

        <div className="relative h-[300px] rounded-xl overflow-hidden border border-[#DCE5E0]">
          {/* Band 1: Lethal UV (>25 km) */}
          <div className="h-[18%] bg-gradient-to-b from-[#0F172A] to-[#1E3A8A] px-4 flex items-center justify-between text-[11px] text-white/90">
            <span className="font-semibold">
              {lang === 'ru' ? 'Выше 25–30 км · Жёсткий УФ (гибель)' : '25–30 км-ден жоғары · УФ (өлу)'}
            </span>
            <span className="font-mono">+32 км</span>
          </div>
          {/* Band 2: Ozone & Stratosphere */}
          <div className="h-[22%] bg-[#38BDF8]/30 border-y border-dashed border-[#0284C7] px-4 flex items-center justify-between text-[11px] text-[#0C4A6E]">
            <span className="font-semibold">
              {lang === 'ru' ? 'Озоновый экран (+20–22 км) · Споры бактерий' : 'Озон қабаты (+20–22 км) · Споралар'}
            </span>
            <span className="font-mono">+20 км</span>
          </div>
          {/* Band 3: Troposphere & Everest */}
          <div className="h-[24%] bg-[#E0F2FE] px-4 flex items-center justify-between text-[11px] text-[#0369A1]">
            <span className="font-semibold">
              {lang === 'ru' ? 'Тропосфера (10–12 км) · Эверест 8848 м' : 'Тропосфера (10–12 км) · Эверест 8848 м'}
            </span>
            <span className="font-mono">+10 км</span>
          </div>
          {/* Band 4: Film of life */}
          <div className="h-[10%] bg-[#0B7A53] px-4 flex items-center justify-between text-[11px] text-white font-semibold">
            <span>{lang === 'ru' ? 'Плёнка жизни Вернадского / Почва' : 'Өмір қабықшасы / Топырақ'}</span>
            <span className="font-mono">0 км</span>
          </div>
          {/* Band 5: Lithosphere 3-4km & Ocean 11km */}
          <div className="h-[26%] grid grid-cols-2">
            <div className="bg-[#D6CFC2] border-r border-[#94A3B8] p-3 text-[11px] text-[#44403C] flex flex-col justify-between">
              <span className="font-semibold">
                {lang === 'ru' ? 'Литосфера (−2…−4 км)' : 'Литосфера (−2…−4 км)'}
              </span>
              <span>{lang === 'ru' ? 'Анаэробные бактерии' : 'Анаэробты бактериялар'}</span>
            </div>
            <div className="bg-gradient-to-b from-[#0284C7] to-[#0C4A6E] p-3 text-[11px] text-white flex flex-col justify-between">
              <span className="font-semibold">
                {lang === 'ru' ? 'Гидросфера (свет 200 м)' : 'Гидросфера (жарық 200 м)'}
              </span>
              <span className="font-mono">−11 км</span>
            </div>
          </div>

          {/* Animated Probe Horizontal Line */}
          <motion.div
            animate={{ top: `${markerPercent}%` }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="absolute left-0 right-0 z-20 flex items-center pointer-events-none"
          >
            <div className="h-0.5 flex-1 bg-[#0F241D]" />
            <div className="rounded-md bg-[#0F241D] px-2.5 py-1 text-[11px] font-mono font-bold text-white shadow-sm tabular-nums">
              {altitudeKm > 0 ? `+${altitudeKm}` : altitudeKm} км
            </div>
            <div className="h-0.5 w-6 bg-[#0F241D]" />
          </motion.div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#4A5F57]">
              {lang === 'ru' ? 'Быстрый прыжок зонда' : 'Зондты 1 батырмамен жіберу'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { alt: 28, ru: '+28 км УФ', kz: '+28 км УФ' },
                { alt: 20, ru: '+20 км Озон', kz: '+20 км Озон' },
                { alt: 0, ru: '0 км Почва', kz: '0 км Топырақ' },
                { alt: -3, ru: '−3 км Суша', kz: '−3 км Литосфера' },
                { alt: -11, ru: '−11 км Океан', kz: '−11 км Мұхит' },
              ].map((p) => (
                <button
                  key={p.alt}
                  type="button"
                  onClick={() => setAltitudeKm(p.alt)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                    altitudeKm === p.alt
                      ? 'border-[#0B7A53] bg-[#ECFDF5] text-[#065F46]'
                      : 'border-[#DCE5E0] bg-[#F7F9F8] text-[#355246] hover:bg-white'
                  }`}
                >
                  {lang === 'ru' ? p.ru : p.kz}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold text-[#0F241D] mb-2">
              <label htmlFor="alt-slider">
                {lang === 'ru' ? 'Высота / Глубина зонда' : 'Зонд биіктігі / тереңдігі'}
              </label>
              <span className="font-mono tabular-nums text-[#0B7A53]">
                {altitudeKm > 0 ? `+${altitudeKm}` : altitudeKm} км
              </span>
            </div>
            <input
              id="alt-slider"
              type="range"
              min={-11}
              max={32}
              step={1}
              value={altitudeKm}
              onChange={(e) => setAltitudeKm(Number(e.target.value))}
              className="w-full h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
              <span>{lang === 'ru' ? '−11 км (океан)' : '−11 км (мұхит)'}</span>
              <span>0 км</span>
              <span>+32 км (УФ)</span>
            </div>
          </div>

          <div
            className={`rounded-lg border p-4 flex items-start gap-3 ${
              info.alive
                ? 'border-[#0B7A53]/30 bg-[#0B7A53]/8'
                : 'border-[#DC2626]/40 bg-[#FEF2F2]'
            }`}
          >
            {!info.alive && (
              <StickerVideo
                id="pudding-shake"
                alt="Опасная УФ-зона"
                className="w-14 h-14 shrink-0 border border-rose-300"
                rounded="rounded-xl"
              />
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#0F241D]">
                {info.alive ? (
                  <CheckCircle2 className="h-4 w-4 text-[#0B7A53] shrink-0" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-[#DC2626] shrink-0" />
                )}
                <span>{lang === 'ru' ? info.zoneRu : info.zoneKz}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#355246]">
                {lang === 'ru' ? info.detailRu : info.detailKz}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] p-4 space-y-1.5 text-xs text-[#355246]">
            <div className="flex items-center gap-1.5 font-semibold text-[#0F241D] mb-1">
              <Layers className="h-4 w-4 text-[#0B7A53]" aria-hidden="true" />
              {lang === 'ru' ? '4 вещества по Вернадскому:' : 'Вернадский бойынша 4 зат:'}
            </div>
            <p><strong>1. {lang === 'ru' ? 'Живое' : 'Тірі'}:</strong> {lang === 'ru' ? 'все живые организмы' : 'барлық тірі ағзалар'}</p>
            <p><strong>2. {lang === 'ru' ? 'Биогенное' : 'Биогендік'}:</strong> {lang === 'ru' ? 'уголь, нефть, битумы' : 'тас көмір, мұнай, битум'}</p>
            <p><strong>3. {lang === 'ru' ? 'Биокосное' : 'Биожанама'}:</strong> {lang === 'ru' ? 'почва, природные минводы' : 'топырақ, минералды су'}</p>
            <p><strong>4. {lang === 'ru' ? 'Косное' : 'Жанама'}:</strong> {lang === 'ru' ? 'магма, метеориты, вода' : 'магма, метеориттер, су'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. Industrial Dust Collector Cascade & SHRS Calculator (Lecture 9)
// ============================================================================
const COLLECTOR_STAGES = [
  { id: 'cyclone', nameRu: 'Циклон (сухой)', nameKz: 'Циклон (құрғақ)', eff: 0.75, dustRu: '10–30 мкм', dustKz: '10–30 мкм' },
  { id: 'radial', nameRu: 'Радиальный', nameKz: 'Радиалды', eff: 0.8, dustRu: '0,25–0,3 мкм', dustKz: '0,25–0,3 мкм' },
  { id: 'venturi', nameRu: 'Скруббер Вентури', nameKz: 'Вентури скруббері', eff: 0.97, dustRu: '1–2 мкм', dustKz: '1–2 мкм' },
  { id: 'electro', nameRu: 'Электрофильтр', nameKz: 'Электрофильтр', eff: 0.99, dustRu: 'ионизация', dustKz: 'иондау' },
] as const;

export function ScrubberSim({ lang, onStickerEvent }: SimProps) {
  const [inletConc, setInletConc] = useState<number>(1000);
  const [selectedStages, setSelectedStages] = useState<string[]>(['cyclone', 'venturi']);
  const [kp, setKp] = useState<number>(10);
  const [shrk, setShrk] = useState<number>(0.5);
  const [cBg, setCBg] = useState<number>(0.1);

  const activeObjs = COLLECTOR_STAGES.filter((s) => selectedStages.includes(s.id));
  const result = computeDustCascade(
    inletConc,
    activeObjs.map((s) => s.eff),
    kp,
    shrk,
    cBg
  );

  const wasZeroRef = useRef<boolean>(false);
  useEffect(() => {
    const isZero = result.shrsLimit === 0;
    if (isZero && !wasZeroRef.current) {
      onStickerEvent?.(
        'facepalmShown',
        'Словил(а) фейспалм в симуляции ШРШ (город переполнен, ШРШ = 0)',
      );
    }
    wasZeroRef.current = isZero;
  }, [result.shrsLimit, onStickerEvent]);

  const toggleStage = (id: string) => {
    setSelectedStages((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-7 rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#0F241D]">
            {lang === 'ru'
              ? 'Каскад пылеуловителей и расчёт ПДВ (ШРШ)'
              : 'Шаңұстаушы жүйелер каскады және ШРШ есебі'}
          </h3>
          <p className="text-xs text-[#4A5F57] mt-0.5 mb-5">
            {lang === 'ru'
              ? 'Включай 1–4 ступени очистки и проверяй формулу ПКқос = 1 − (1−ПК₁)(1−ПК₂)... из 9-й лекции'
              : '1–4 тазарту сатысын қосып, 9-дәрістегі ПКқос формуласының жұмысын тексер'}
          </p>

          {/* Animated pipeline flow */}
          <div className="rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="rounded-lg bg-[#334155] px-3 py-2.5 text-white text-center min-w-[96px]">
                <div className="text-[10px] text-slate-300">{lang === 'ru' ? 'Вход Cк' : 'Кіріс Cк'}</div>
                <div className="font-mono text-sm font-bold tabular-nums">{inletConc} мг/м³</div>
              </div>

              {activeObjs.map((stage) => (
                <div key={stage.id} className="flex items-center gap-2 flex-1 min-w-[120px]">
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.4 }}
                    className="text-[#0B7A53] shrink-0"
                  >
                    <Wind className="h-4 w-4" aria-hidden="true" />
                  </motion.div>
                  <div className="flex-1 rounded-lg border border-[#0B7A53]/40 bg-white px-3 py-2 text-center shadow-2xs">
                    <div className="text-[11px] font-semibold text-[#0F241D] truncate">
                      {lang === 'ru' ? stage.nameRu : stage.nameKz}
                    </div>
                    <div className="font-mono text-xs font-bold text-[#0B7A53] tabular-nums">
                      ПК {(stage.eff * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>
              ))}

              <div className="rounded-lg bg-[#0B7A53] px-3 py-2.5 text-white text-center min-w-[96px]">
                <div className="text-[10px] text-emerald-100">{lang === 'ru' ? 'Выход Cш' : 'Шығыс Cш'}</div>
                <div className="font-mono text-sm font-bold tabular-nums">{result.outletConcentration} мг/м³</div>
              </div>
            </div>
          </div>

          {/* Toggleable cleaner stages */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {COLLECTOR_STAGES.map((stage) => {
              const enabled = selectedStages.includes(stage.id);
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => toggleStage(stage.id)}
                  className={`rounded-lg border p-3 text-left transition-all cursor-pointer ${
                    enabled
                      ? 'border-[#0B7A53] bg-[#0B7A53]/8 text-[#0F241D]'
                      : 'border-[#DCE5E0] bg-white text-[#64748B] hover:border-[#0B7A53]/40'
                  }`}
                >
                  <div className="text-xs font-bold leading-snug">
                    {lang === 'ru' ? stage.nameRu : stage.nameKz}
                  </div>
                  <div className="mt-1 font-mono text-[11px] tabular-nums">
                    {(stage.eff * 100).toFixed(0)}% · {lang === 'ru' ? stage.dustRu : stage.dustKz}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Metrics Bar */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 border-t border-[#DCE5E0] pt-4">
          <div className="rounded-lg bg-[#F7F9F8] p-3 border border-[#DCE5E0] min-w-0">
            <div className="text-[11px] text-[#4A5F57] truncate">{lang === 'ru' ? 'Общий КПД (ПК)' : 'Жалпы ПӘК (ПК)'}</div>
            <div className="font-mono text-lg sm:text-xl font-bold text-[#0B7A53] tabular-nums">
              {(result.combinedEfficiency * 100).toFixed(2)}%
            </div>
          </div>
          <div className="rounded-lg bg-[#F7F9F8] p-3 border border-[#DCE5E0] min-w-0">
            <div className="text-[11px] text-[#4A5F57] truncate">{lang === 'ru' ? 'Кратность K = Cк/Cш' : 'Тазарту еселігі K'}</div>
            <div className="font-mono text-lg sm:text-xl font-bold text-[#0F241D] tabular-nums">
              {result.penetrationFactorK}×
            </div>
          </div>
          <div className="rounded-lg bg-[#F7F9F8] p-3 border border-[#DCE5E0] min-w-0">
            <div className="text-[11px] text-[#4A5F57] truncate">{lang === 'ru' ? 'Лимит ШРШ (ПДВ)' : 'ШРШ шегі'}</div>
            <div className="font-mono text-lg sm:text-xl font-bold text-[#0369A1] tabular-nums">
              {result.shrsLimit} г/с
            </div>
          </div>
        </div>
      </div>

      {/* Parameter Sliders */}
      <div className="lg:col-span-5 rounded-xl border border-[#DCE5E0] bg-white p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          {/* 1-click Scrubber Presets */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#4A5F57]">
              {lang === 'ru' ? 'Готовые примеры' : 'Дайын мысалдар'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedStages(['cyclone']);
                  setInletConc(1000);
                  setShrk(0.5);
                  setCBg(0.1);
                }}
                className="rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] hover:border-[#0B7A53] hover:bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-bold text-[#355246] cursor-pointer"
              >
                {lang === 'ru' ? 'Только циклон (75%)' : 'Тек циклон (75%)'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedStages(['cyclone', 'venturi']);
                  setInletConc(1000);
                  setShrk(0.5);
                  setCBg(0.1);
                }}
                className="rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] hover:border-[#0B7A53] hover:bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-bold text-[#355246] cursor-pointer"
              >
                {lang === 'ru' ? 'Каскад 99,25%' : 'Каскад 99,25%'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShrk(0.5);
                  setCBg(0.5);
                }}
                className="rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 text-[11px] font-bold text-rose-700 cursor-pointer"
              >
                {lang === 'ru' ? 'Город переполнен (ШРШ = 0!)' : 'Ауа толған (ШРШ = 0!)'}
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold text-[#0F241D] mb-1.5">
              <label htmlFor="cin-slider">{lang === 'ru' ? 'Входная пыль Cк' : 'Кірердегі шаң Cк'}</label>
              <span className="font-mono tabular-nums text-[#0B7A53]">{inletConc} мг/м³</span>
            </div>
            <input
              id="cin-slider"
              type="range"
              min={200}
              max={3000}
              step={100}
              value={inletConc}
              onChange={(e) => setInletConc(Number(e.target.value))}
              className="w-full h-2 rounded-lg cursor-pointer"
            />
          </div>

          <div className="border-t border-[#DCE5E0] pt-4 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F241D]">
              <Flame className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
              {lang === 'ru' ? 'Формула ПДВ: ШРШ = Kp · (ШРК − Cф)' : 'ШРШ формуласы: ШРШ = Kp · (ШРК − Cф)'}
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#355246] mb-1">
                <label htmlFor="kp-slider">{lang === 'ru' ? 'Метео-коэффициент Kp' : 'Метеокоэффициент Kp'}</label>
                <span className="font-mono tabular-nums">{kp}</span>
              </div>
              <input
                id="kp-slider"
                type="range"
                min={2}
                max={25}
                step={1}
                value={kp}
                onChange={(e) => setKp(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#355246] mb-1">
                <label htmlFor="shrk-slider">ШРК (ПДК), мг/м³</label>
                <span className="font-mono tabular-nums">{shrk.toFixed(2)}</span>
              </div>
              <input
                id="shrk-slider"
                type="range"
                min={0.2}
                max={1.5}
                step={0.05}
                value={shrk}
                onChange={(e) => setShrk(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#355246] mb-1">
                <label htmlFor="cbg-slider">{lang === 'ru' ? 'Фон города Cф, мг/м³' : 'Фондық Cф, мг/м³'}</label>
                <span className="font-mono tabular-nums">{cBg.toFixed(2)}</span>
              </div>
              <input
                id="cbg-slider"
                type="range"
                min={0}
                max={0.8}
                step={0.05}
                value={cBg}
                onChange={(e) => setCBg(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div
          className={`rounded-lg border p-3 text-xs flex items-center gap-3 ${
            result.shrsLimit === 0
              ? 'bg-rose-50 border-rose-300 text-rose-900'
              : 'bg-[#F7F9F8] border-[#DCE5E0] text-[#4A5F57]'
          }`}
        >
          {result.shrsLimit === 0 && (
            <StickerVideo
              id="facepalm"
              alt="Завод закрыт"
              className="w-14 h-14 shrink-0 border border-rose-300"
              rounded="rounded-xl"
            />
          )}
          <div>
            <strong className="text-[#0F241D]">
              {result.shrsLimit === 0
                ? lang === 'ru'
                  ? 'Завод закрыт (ШРШ = 0):'
                  : 'Зауыт жабылды (ШРШ = 0):'
                : lang === 'ru'
                  ? 'Важно:'
                  : 'Маңызды:'}
            </strong>{' '}
            {lang === 'ru'
              ? 'Если фон Cф в городе уже равен ШРК, то (ШРК − Cф) = 0 и заводу не разрешат новые выбросы (ШРШ = 0)!'
              : 'Егер қала фоны Cф ШРК-ға теңелсе, жаңа шығарындыға рұқсат нөлге тең болады!'}
          </div>
        </div>
      </div>
    </div>
  );
}
