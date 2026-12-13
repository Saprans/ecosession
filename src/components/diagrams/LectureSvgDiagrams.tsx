import { motion } from 'motion/react';
import type { StudyLang } from '../../types/ecology';

interface LectureSvgDiagramProps {
  lectureId: number;
  lang: StudyLang;
}

/**
 * 15 bespoke, coded, animated scientific SVG schematics — one tailored to each
 * week of the Ecology & Sustainable Development course (Kazakh + Russian).
 */
export function LectureSvgDiagram({ lectureId, lang }: LectureSvgDiagramProps) {
  const isKz = lang === 'kz';

  switch (lectureId) {
    case 1:
      return <DiagramL1ScaleAndHistory isKz={isKz} />;
    case 2:
      return <DiagramL2ShelfordLiebig isKz={isKz} />;
    case 3:
      return <DiagramL3PopulationAndLinks isKz={isKz} />;
    case 4:
      return <DiagramL4EcosystemCycle isKz={isKz} />;
    case 5:
      return <DiagramL5BiosphereProfile isKz={isKz} />;
    case 6:
      return <DiagramL6SustainablePillars isKz={isKz} />;
    case 7:
      return <DiagramL7ResourcesAndSoils isKz={isKz} />;
    case 8:
      return <DiagramL8HydrosphereFlow isKz={isKz} />;
    case 9:
      return <DiagramL9AtmosphereCascade isKz={isKz} />;
    case 10:
      return <DiagramL10GreenhouseAndIndices isKz={isKz} />;
    case 11:
      return <DiagramL11LawAndKyoto isKz={isKz} />;
    case 12:
      return <DiagramL12KazakhstanRoadmap isKz={isKz} />;
    case 13:
      return <DiagramL13ProtectedAreas isKz={isKz} />;
    case 14:
      return <DiagramL14SustainableCities isKz={isKz} />;
    case 15:
    default:
      return <DiagramL15GlobalCooperation isKz={isKz} />;
  }
}

/* --------------------------------------------------------------------------
 * L1: Concentric Ecological Hierarchy (Auto → Dem → Syn → Biosphere) + 3 Eras
 * -------------------------------------------------------------------------- */
function DiagramL1ScaleAndHistory({ isKz }: { isKz: boolean }) {
  const rings = [
    { r: 96, fill: '#E6F4EE', stroke: '#0B7A53', label: isKz ? 'Мегаэкология (Биосфера)' : 'Мегаэкология (Биосфера)', y: 38 },
    { r: 74, fill: '#D1FAE5', stroke: '#0B7A53', label: isKz ? 'Синэкология (Қауымдастық)' : 'Синэкология (Сообщество)', y: 60 },
    { r: 50, fill: '#E0F2FE', stroke: '#0369A1', label: isKz ? 'Демэкология (Популяция)' : 'Демэкология (Популяция)', y: 84 },
    { r: 26, fill: '#FEF3C7', stroke: '#C27803', label: isKz ? 'Ауто (1 дара)' : 'Ауто (1 особь)', y: 128 },
  ];

  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'Экология деңгейлері мен даму кезеңдерінің сызбасы' : 'Схема уровней экологии и этапов развития'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'Экология ауқымы және 3 тарихи кезең' : 'Масштаб экологии и 3 исторических этапа'}
      </text>

      {/* Concentric rings */}
      <g transform="translate(135, 134)">
        {rings.map((ring, idx) => (
          <motion.circle
            key={ring.r}
            cx={0}
            cy={0}
            r={ring.r}
            fill={ring.fill}
            stroke={ring.stroke}
            strokeWidth={1.6}
            strokeDasharray={idx === 0 ? '5 3' : undefined}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
          />
        ))}
        <circle cx={0} cy={0} r={6} fill="#C27803" />
      </g>

      {/* Callout lines to right legend */}
      {[
        { y1: 58, y2: 64, color: '#0B7A53', title: isKz ? '4. Мега / Биосфера' : '4. Мега / Биосфера', sub: isKz ? 'Бүкіл Жер қабығы' : 'Вся оболочка Земли' },
        { y1: 86, y2: 108, color: '#0B7A53', title: isKz ? '3. Синэкология' : '3. Синэкология', sub: isKz ? 'Биоценоз + экожүйе' : 'Сообщество + экосистема' },
        { y1: 112, y2: 152, color: '#0369A1', title: isKz ? '2. Демэкология' : '2. Демэкология', sub: isKz ? 'Бір түр популяциясы' : 'Популяция одного вида' },
        { y1: 134, y2: 196, color: '#C27803', title: isKz ? '1. Аутоэкология' : '1. Аутоэкология', sub: isKz ? 'Жеке ағза мен орта' : 'Отдельная особь и среда' },
      ].map((item, idx) => (
        <g key={idx}>
          <line x1={212 - idx * 22} y1={item.y1} x2={268} y2={item.y2} stroke={item.color} strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx={268} cy={item.y2} r="3" fill={item.color} />
          <rect x="276" y={item.y2 - 15} width="186" height="32" rx="6" fill="#FFFFFF" stroke="#DCE5E0" />
          <text x="286" y={item.y2 - 2} fontSize="10.5" fontWeight="700" fill="#0F241D">{item.title}</text>
          <text x="286" y={item.y2 + 11} fontSize="9.5" fill="#4A5F57">{item.sub}</text>
        </g>
      ))}

      {/* Bottom 3-Stage History Rail */}
      <line x1="28" y1="262" x2="452" y2="262" stroke="#0B7A53" strokeWidth="2" />
      {[
        { x: 64, yr: '< 1860', label: isKz ? '1-кезең: Сипаттау' : '1-й этап: Факты' },
        { x: 240, yr: '1866 · Геккель', label: isKz ? '2-кезең: Жеке ғылым' : '2-й этап: Термины' },
        { x: 404, yr: '1950 → Бүгін', label: isKz ? '3-кезең: Кешенді' : '3-й этап: Охрана ОС' },
      ].map((pt, i) => (
        <g key={i}>
          <circle cx={pt.x} cy={262} r="5.5" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="2.5" />
          <text x={pt.x} y={248} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0B7A53" className="font-mono">{pt.yr}</text>
          <text x={pt.x} y={282} textAnchor="middle" fontSize="9.5" fill="#355246">{pt.label}</text>
        </g>
      ))}
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L2: 3 Environmental Factors + Animated Liebig Barrel & Shelford Bell Curve
 * -------------------------------------------------------------------------- */
function DiagramL2ShelfordLiebig({ isKz }: { isKz: boolean }) {
  const staves = [
    { x: 42, h: 112, label: 'N', color: '#0B7A53' },
    { x: 66, h: 96, label: 'P', color: '#0B7A53' },
    { x: 90, h: 52, label: isKz ? 'Су' : 'H₂O', color: '#C81E1E', limiting: true },
    { x: 114, h: 108, label: 'K', color: '#0B7A53' },
    { x: 138, h: 102, label: 't°', color: '#0B7A53' },
  ];

  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'Либих бөшкесі және Шелфорд қисығының сызбасы' : 'Схема бочки Либиха и кривой Шелфорда'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'Либих бөшкесі (1840) + Шелфорд қисығы (1913)' : 'Бочка Либиха (1840) + Кривая Шелфорда (1913)'}
      </text>

      {/* Left panel: Liebig Barrel */}
      <rect x="20" y="38" width="168" height="202" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <text x="104" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F241D">
        {isKz ? 'Минимум заңы (Либих)' : 'Закон минимума'}
      </text>

      {/* Water level capped at shortest stave */}
      <rect x="42" y="160" width="116" height="52" rx="3" fill="#BAE6FD" opacity="0.7" />
      {/* Animated leaking droplet */}
      <motion.circle
        cx={100}
        cy={164}
        r={3.5}
        fill="#0369A1"
        initial={false}
        animate={{ cy: [164, 224], opacity: [1, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeIn' }}
      />
      {staves.map((s) => (
        <g key={s.label}>
          <rect
            x={s.x}
            y={212 - s.h}
            width="18"
            height={s.h}
            rx="3"
            fill={s.limiting ? '#FEE2E2' : '#E6F4EE'}
            stroke={s.color}
            strokeWidth={s.limiting ? 2 : 1.2}
          />
          <text x={s.x + 9} y="226" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={s.limiting ? '#C81E1E' : '#355246'}>
            {s.label}
          </text>
        </g>
      ))}
      <text x="104" y="84" textAnchor="middle" fontSize="9" fontWeight="600" fill="#C81E1E">
        {isKz ? 'Ең қысқа тақтай = шек!' : 'Слабое звено = предел!'}
      </text>

      {/* Right panel: Shelford Curve */}
      <rect x="202" y="38" width="258" height="202" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <text x="331" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F241D">
        {isKz ? 'Толеранттылық шегі (Шелфорд)' : 'Кривая толерантности'}
      </text>

      {/* Zones */}
      <rect x="220" y="72" width="44" height="122" fill="#FEE2E2" opacity="0.55" />
      <rect x="264" y="72" width="42" height="122" fill="#FEF3C7" opacity="0.6" />
      <rect x="306" y="72" width="52" height="122" fill="#D1FAE5" opacity="0.7" />
      <rect x="358" y="72" width="42" height="122" fill="#FEF3C7" opacity="0.6" />
      <rect x="400" y="72" width="44" height="122" fill="#FEE2E2" opacity="0.55" />

      {/* Bell curves: Eurybiont (wide) vs Stenobiont (narrow) */}
      <path d="M 232 194 Q 268 188, 292 128 T 332 82 T 372 128 Q 396 188, 432 194" fill="none" stroke="#0B7A53" strokeWidth="2.8" />
      <path d="M 294 194 Q 312 184, 322 120 Q 332 76, 342 120 Q 352 184, 370 194" fill="none" stroke="#0369A1" strokeWidth="2.2" strokeDasharray="4 3" />

      {/* Animated optimum beacon */}
      <motion.circle
        cx={332}
        cy={82}
        r={5}
        fill="#0B7A53"
        stroke="#FFFFFF"
        strokeWidth="2"
        animate={{ scale: [1, 1.35, 1] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      />

      <line x1="216" y1="194" x2="448" y2="194" stroke="#64748B" strokeWidth="1.3" />
      <text x="242" y="210" textAnchor="middle" fontSize="9" fill="#C81E1E">Min</text>
      <text x="332" y="210" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0B7A53">
        {isKz ? 'ОПТИМУМ' : 'ОПТИМУМ'}
      </text>
      <text x="422" y="210" textAnchor="middle" fontSize="9" fill="#C81E1E">Max</text>

      {/* Legend */}
      <line x1="226" y1="226" x2="246" y2="226" stroke="#0B7A53" strokeWidth="2.5" />
      <text x="250" y="230" fontSize="9" fill="#0F241D">{isKz ? 'Эврибионт (қасқыр)' : 'Эврибионт (волк)'}</text>
      <line x1="348" y1="226" x2="368" y2="226" stroke="#0369A1" strokeWidth="2" strokeDasharray="4 3" />
      <text x="372" y="230" fontSize="9" fill="#0F241D">{isKz ? 'Стенобионт' : 'Стенобионт'}</text>

      {/* Bottom 3 Factor Pillars */}
      {[
        { x: 20, label: isKz ? 'Абиотикалық (тірі емес)' : 'Абиотические (среда)', bg: '#E0F2FE', fg: '#0369A1' },
        { x: 174, label: isKz ? 'Биотикалық (тірі ағза)' : 'Биотические (живые)', bg: '#E6F4EE', fg: '#0B7A53' },
        { x: 328, label: isKz ? 'Антропогендік (адам)' : 'Антропогенные (человек)', bg: '#FEF3C7', fg: '#B45309' },
      ].map((f) => (
        <g key={f.x}>
          <rect x={f.x} y="254" width="132" height="30" rx="7" fill={f.bg} />
          <text x={f.x + 66} y="273" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={f.fg}>
            {f.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L3: Lotka J-curve vs Logistic S-curve + 6 Biotic Signs Matrix
 * -------------------------------------------------------------------------- */
function DiagramL3PopulationAndLinks({ isKz }: { isKz: boolean }) {
  const links = [
    { sign: '+ +', name: isKz ? 'Симбиоз' : 'Симбиоз', bg: '#D1FAE5', fg: '#065F46' },
    { sign: '+ 0', name: isKz ? 'Комменсализм' : 'Комменсализм', bg: '#E0F2FE', fg: '#075985' },
    { sign: '0 0', name: isKz ? 'Бейтараптылық' : 'Нейтрализм', bg: '#EDF2F0', fg: '#355246' },
    { sign: '− 0', name: isKz ? 'Аменсализм' : 'Аменсализм', bg: '#FEF3C7', fg: '#92400E' },
    { sign: '+ −', name: isKz ? 'Жыртқыштық' : 'Хищничество', bg: '#FFEDD5', fg: '#9A3412' },
    { sign: '− −', name: isKz ? 'Бәсекелестік' : 'Конкуренция', bg: '#FEE2E2', fg: '#991B1B' },
  ];

  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'Лотки қисығы мен 6 биотикалық байланыс' : 'Кривая Лотки и 6 биотических связей'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'Популяция өсуі (J vs S) және 1-кесте белгілері' : 'Рост популяций (J vs S) и матрица связей'}
      </text>

      {/* Top plot card */}
      <rect x="20" y="36" width="440" height="140" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      {/* K carrying capacity line */}
      <line x1="56" y1="74" x2="438" y2="74" stroke="#0369A1" strokeDasharray="5 4" strokeWidth="1.4" />
      <text x="434" y="67" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#0369A1" className="font-mono">
        K ({isKz ? 'орта сыйымдылығы' : 'ёмкость среды'})
      </text>

      {/* Axes */}
      <line x1="56" y1="154" x2="440" y2="154" stroke="#64748B" strokeWidth="1.3" />
      <line x1="56" y1="50" x2="56" y2="154" stroke="#64748B" strokeWidth="1.3" />

      {/* J-curve (Lotka) */}
      <path d="M 60 150 Q 170 146, 225 110 T 278 48" fill="none" stroke="#C81E1E" strokeWidth="2.2" strokeDasharray="4 3" />
      <text x="284" y="57" fontSize="9.5" fontWeight="700" fill="#C81E1E" className="font-mono">J: dN/dT = ηN</text>

      {/* S-curve (Logistic) */}
      <motion.path
        d="M 60 150 C 145 148, 175 82, 265 76 L 430 75"
        fill="none"
        stroke="#0B7A53"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0.2 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />
      <text x="345" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0B7A53" className="font-mono">
        S: ηN(K−N)/K
      </text>
      <text x="42" y="104" textAnchor="middle" fontSize="10" fontWeight="600" fill="#4A5F57">N</text>
      <text x="432" y="168" textAnchor="end" fontSize="9.5" fill="#4A5F57">{isKz ? 'Уақыт T' : 'Время T'}</text>

      {/* Bottom 6 Biotic Links Cards (3x2) */}
      {links.map((item, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const x = 20 + col * 150;
        const y = 190 + row * 50;
        return (
          <g key={item.name}>
            <rect x={x} y={y} width="140" height="40" rx="8" fill={item.bg} />
            <text x={x + 12} y={y + 24} fontSize="12" fontWeight="800" fill={item.fg} className="font-mono">
              {item.sign}
            </text>
            <text x={x + 48} y={y + 24} fontSize="10" fontWeight="700" fill="#0F241D">
              {item.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L4: Ecosystem Energy Flow Pyramid (100% → 10% → 1%) + Decomposer Return Loop
 * -------------------------------------------------------------------------- */
function DiagramL4EcosystemCycle({ isKz }: { isKz: boolean }) {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? '10% пирамидасы мен зат айналымы сызбасы' : 'Схема пирамиды 10% и круговорота веществ'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? '10% биомасса пирамидасы және редуцент айналымы' : 'Пирамида 10% и круговорот через редуценты'}
      </text>

      {/* Sun on top-left */}
      <g transform="translate(56, 72)">
        <motion.circle
          cx={0}
          cy={0}
          r={20}
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="2"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.8, repeat: Infinity }}
        />
        <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="800" fill="#B45309">
          {isKz ? 'КҮН' : 'SUN'}
        </text>
      </g>
      {/* Energy arrow Sun -> Producers */}
      <path d="M 56 96 L 56 218 L 104 218" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="4 3" />
      <polygon points="104,213 114,218 104,223" fill="#D97706" />

      {/* 3-Tier Ecological Pyramid */}
      {/* Tier III */}
      <rect x="196" y="54" width="118" height="44" rx="8" fill="#FEF3C7" stroke="#C27803" strokeWidth="1.6" />
      <text x="255" y="73" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">
        {isKz ? 'III · Жыртқыш (1%)' : 'III · Хищник (1%)'}
      </text>
      <text x="255" y="89" textAnchor="middle" fontSize="10" fontWeight="700" fill="#78350F" className="font-mono">
        10 кг · 3,5 Дж
      </text>

      {/* Tier II */}
      <rect x="158" y="116" width="194" height="48" rx="8" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.6" />
      <text x="255" y="137" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#075985">
        {isKz ? 'II · Консумент I (10%)' : 'II · Консумент I (10%)'}
      </text>
      <text x="255" y="153" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0C4A6E" className="font-mono">
        100 кг · 500 Дж
      </text>

      {/* Tier I */}
      <rect x="118" y="182" width="274" height="52" rx="8" fill="#D1FAE5" stroke="#0B7A53" strokeWidth="1.8" />
      <text x="255" y="204" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">
        {isKz ? 'I · Продуценттер — Өсімдіктер (100%)' : 'I · Продуценты — Растения (100%)'}
      </text>
      <text x="255" y="222" textAnchor="middle" fontSize="11" fontWeight="800" fill="#064E3B" className="font-mono">
        1000 кг · 6200 Дж
      </text>

      {/* Upward 10% arrows */}
      <text x="255" y="111" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0B7A53">↑ ×0,1 (10%)</text>
      <text x="255" y="176" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0B7A53">↑ ×0,1 (10%)</text>

      {/* Right Return Loop: Decomposers */}
      <path d="M 318 76 L 428 76 L 428 266 L 255 266 L 255 240" fill="none" stroke="#0B7A53" strokeWidth="2" strokeDasharray="5 4" />
      <polygon points="250,244 255,234 260,244" fill="#0B7A53" />
      <rect x="372" y="138" width="94" height="56" rx="8" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="419" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0B7A53">
        {isKz ? 'Редуценттер' : 'Редуценты'}
      </text>
      <text x="419" y="174" textAnchor="middle" fontSize="9" fill="#4A5F57">
        {isKz ? 'Органика →' : 'Органика →'}
      </text>
      <text x="419" y="186" textAnchor="middle" fontSize="9" fill="#4A5F57">
        {isKz ? 'Минералдар' : 'Минералы'}
      </text>

      <text x="255" y="286" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#355246">
        {isKz ? 'Биогеоценоз = Биоценоз (тірі) + Биотоп (орта)' : 'Биогеоценоз = Биоценоз (живые) + Биотоп (среда)'}
      </text>
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L5: Vertical Biosphere Cross-Section (-11 km to +30 km) + Vernadsky 4 Matters
 * -------------------------------------------------------------------------- */
function DiagramL5BiosphereProfile({ isKz }: { isKz: boolean }) {
  const layers = [
    { y: 38, h: 32, fill: '#FEE2E2', border: '#C81E1E', alt: '+25–30 км', title: isKz ? 'УФ өлім аймағы (Озоннан жоғары)' : 'УФ-гибель (выше озона)' },
    { y: 74, h: 36, fill: '#E0F2FE', border: '#0369A1', alt: '+20–22 км', title: isKz ? 'Стратосфера / Озон (жоғарғы шек)' : 'Озоновый слой (верхний предел)' },
    { y: 114, h: 40, fill: '#F0F9FF', border: '#0369A1', alt: '+10–12 км', title: isKz ? 'Тропосфера (негізгі ауа қабаты)' : 'Тропосфера (облака и жизнь)' },
    { y: 158, h: 38, fill: '#D1FAE5', border: '#0B7A53', alt: '0 км', title: isKz ? '«Өмір қабықшасы» + Педосфера' : '«Плёнка жизни» + Педосфера' },
    { y: 200, h: 38, fill: '#FEF3C7', border: '#C27803', alt: '−2…4 км', title: isKz ? 'Литосфера (анаэробты бактерия)' : 'Литосфера (нефтяные бактерии)' },
    { y: 242, h: 42, fill: '#DBEAFE', border: '#1D4ED8', alt: '−11 км', title: isKz ? 'Гидросфера (жарық 200 м, шегі 11 км)' : 'Гидросфера (свет 200 м, дно 11 км)' },
  ];

  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'Биосфера шектері мен Вернадскийдің 4 заты' : 'Границы биосферы и 4 вещества Вернадского'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'Биосфераның тік қимасы және Вернадскийдің 4 заты' : 'Вертикальный профиль биосферы и 4 вещества'}
      </text>

      {/* Left: Altitude cross-section */}
      {layers.map((l) => (
        <g key={l.alt}>
          <rect x="20" y={l.y} width="292" height={l.h} rx="7" fill={l.fill} stroke={l.border} strokeWidth="1.2" />
          <text x="30" y={l.y + l.h / 2 + 4} fontSize="10" fontWeight="800" fill={l.border} className="font-mono">
            {l.alt}
          </text>
          <text x="102" y={l.y + l.h / 2 + 4} fontSize="10" fontWeight="600" fill="#0F241D">
            {l.title}
          </text>
        </g>
      ))}

      {/* Animated probe indicator */}
      <motion.circle
        cx={298}
        cy={177}
        r={5}
        fill="#0B7A53"
        stroke="#FFFFFF"
        strokeWidth="2"
        initial={false}
        animate={{ cy: [92, 177, 260, 177] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Right: Vernadsky 4 matters */}
      <rect x="326" y="38" width="134" height="246" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <text x="393" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F241D">
        {isKz ? 'Вернадский: 4 зат' : 'Вернадский: 4 зата'}
      </text>
      {[
        { y: 74, title: isKz ? '1. Тірі зат' : '1. Живое', sub: isKz ? 'Барлық ағзалар' : 'Организмы', c: '#0B7A53' },
        { y: 126, title: isKz ? '2. Биогендік' : '2. Биогенное', sub: isKz ? 'Көмір, мұнай' : 'Уголь, нефть', c: '#0369A1' },
        { y: 178, title: isKz ? '3. Биожанама' : '3. Биокосное', sub: isKz ? 'Топырақ, су' : 'Почва, минводы', c: '#C27803' },
        { y: 230, title: isKz ? '4. Жанама' : '4. Косное', sub: isKz ? 'Магма, метеорит' : 'Магма, метеорит', c: '#64748B' },
      ].map((m) => (
        <g key={m.y}>
          <rect x="336" y={m.y} width="114" height="42" rx="7" fill="#F7F9F8" stroke="#DCE5E0" />
          <text x="346" y={m.y + 17} fontSize="10" fontWeight="700" fill={m.c}>{m.title}</text>
          <text x="346" y={m.y + 32} fontSize="9.5" fill="#4A5F57">{m.sub}</text>
        </g>
      ))}
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L6: Sustainable Development 3 Interlocking Circles + UN Summits Timeline
 * -------------------------------------------------------------------------- */
function DiagramL6SustainablePillars({ isKz }: { isKz: boolean }) {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'Тұрақты дамудың 3 факторы және БҰҰ саммиттері' : '3 опоры устойчивого развития и саммиты ООН'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'Тұрақты дамудың 3 тірегі және тарихи саммиттер' : '3 опоры устойчивого развития и саммиты ООН'}
      </text>

      {/* Venn diagram */}
      <g transform="translate(240, 134)">
        <motion.circle
          cx={0}
          cy={-34}
          r={56}
          fill="#0B7A53"
          fillOpacity={0.18}
          stroke="#0B7A53"
          strokeWidth="2"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        />
        <motion.circle
          cx={-48}
          cy={26}
          r={56}
          fill="#0369A1"
          fillOpacity={0.16}
          stroke="#0369A1"
          strokeWidth="2"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 3.5, delay: 0.4, repeat: Infinity }}
        />
        <motion.circle
          cx={48}
          cy={26}
          r={56}
          fill="#C27803"
          fillOpacity={0.16}
          stroke="#C27803"
          strokeWidth="2"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 3.5, delay: 0.8, repeat: Infinity }}
        />

        <text x="0" y="-56" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065F46">
          {isKz ? 'ЭКОЛОГИЯ' : 'ЭКОЛОГИЯ'}
        </text>
        <text x="-66" y="42" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#075985">
          {isKz ? 'ЭКОНОМИКА' : 'ЭКОНОМИКА'}
        </text>
        <text x="66" y="42" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#92400E">
          {isKz ? 'ӘЛЕУМЕТ' : 'СОЦИУМ'}
        </text>

        {/* Center intersection */}
        <rect x="-46" y="-4" width="92" height="24" rx="6" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
        <text x="0" y="12" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F241D">
          {isKz ? 'Тұрақты даму' : 'Баланс УР'}
        </text>
      </g>

      {/* Bottom UN Timeline */}
      <line x1="36" y1="254" x2="444" y2="254" stroke="#0B7A53" strokeWidth="2" />
      {[
        { x: 64, yr: '1987', sub: isKz ? '«Ортақ болашақ»' : 'Брундтланд' },
        { x: 182, yr: '1992 · Рио', sub: isKz ? 'Күн тәртібі – 21' : 'Повестка – 21' },
        { x: 300, yr: '2000 · NY', sub: isKz ? 'Мыңжылдық' : 'Миллениум' },
        { x: 416, yr: '2002', sub: isKz ? 'Йоханнесбург' : 'Йоханнесбург' },
      ].map((s) => (
        <g key={s.yr}>
          <circle cx={s.x} cy={254} r="5.5" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="2.4" />
          <text x={s.x} y={240} textAnchor="middle" fontSize="10" fontWeight="800" fill="#0B7A53" className="font-mono">{s.yr}</text>
          <text x={s.x} y={274} textAnchor="middle" fontSize="9.5" fill="#355246">{s.sub}</text>
        </g>
      ))}
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L7: Natural Resources Classification Tree + Kazakhstan Mineral Ranks
 * -------------------------------------------------------------------------- */
function DiagramL7ResourcesAndSoils({ isKz }: { isKz: boolean }) {
  const ranks = [
    { place: '#1', items: isKz ? 'Мырыш, Вольфрам, Барит' : 'Цинк, Вольфрам, Барит', w: 188, c: '#0B7A53' },
    { place: '#2', items: isKz ? 'Күміс, Қорғасын, Хром' : 'Серебро, Свинец, Хром', w: 162, c: '#0369A1' },
    { place: '#3', items: isKz ? 'Мыс, Флюорит' : 'Медь, Флюорит', w: 132, c: '#C27803' },
    { place: '#6', items: isKz ? 'Алтын (99/105 элемент)' : 'Золото (99/105 элем.)', w: 108, c: '#475569' },
  ];

  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'Табиғи қорлар жіктелуі және ҚР қазба байлықтары' : 'Классификация ресурсов и недра Казахстана'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'Табиғи қорлар ағашы және ҚР әлемдік рейтингі' : 'Классификация ресурсов и позиции Казахстана'}
      </text>

      {/* Top Tree */}
      <rect x="150" y="38" width="180" height="28" rx="7" fill="#0F241D" />
      <text x="240" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
        {isKz ? 'Табиғи қорлар (ресурстар)' : 'Природные ресурсы'}
      </text>

      <path d="M 200 66 L 116 92 M 280 66 L 352 92" stroke="#64748B" strokeWidth="1.5" />

      {/* Left branch: Inexhaustible */}
      <rect x="20" y="92" width="192" height="60" rx="8" fill="#E6F4EE" stroke="#0B7A53" />
      <text x="116" y="111" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065F46">
        {isKz ? 'Таусылмайтын' : 'Неисчерпаемые'}
      </text>
      <text x="116" y="128" textAnchor="middle" fontSize="9.5" fill="#1E3A31">
        {isKz ? 'Күн, жел, ағын су,' : 'Солнце, ветер, реки,'}
      </text>
      <text x="116" y="142" textAnchor="middle" fontSize="9.5" fill="#1E3A31">
        {isKz ? 'Жер қойнауы энергиясы' : 'геотермальная энергия'}
      </text>

      {/* Right branch: Exhaustible */}
      <rect x="228" y="92" width="232" height="60" rx="8" fill="#FEF3C7" stroke="#C27803" />
      <text x="344" y="111" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#92400E">
        {isKz ? 'Таусылатын (3 тармақ)' : 'Исчерпаемые (3 ветви)'}
      </text>
      <text x="344" y="127" textAnchor="middle" fontSize="9.5" fill="#78350F">
        {isKz ? 'Толатын (флора) · Толмайтын (мұнай)' : 'Возобн. (лес/жив.) · Невозобн. (нефть)'}
      </text>
      <text x="344" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">
        {isKz ? 'Салыстырмалы: топырақ пен орман' : 'Относительно: плодородная почва'}
      </text>

      {/* Bottom Kazakhstan Mineral Ranking Bars */}
      <rect x="20" y="166" width="440" height="118" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <text x="34" y="185" fontSize="10" fontWeight="700" fill="#0F241D">
        {isKz ? 'ҚР пайдалы қазбалары (әлемдегі орны · 493 кен орны):' : 'Ископаемые РК (место в мире · 493 месторождения):'}
      </text>
      {ranks.map((r, i) => {
        const y = 196 + i * 21;
        return (
          <g key={r.place}>
            <text x="36" y={y + 12} fontSize="10.5" fontWeight="800" fill={r.c} className="font-mono">{r.place}</text>
            <motion.rect
              x="64"
              y={y + 1}
              height="14"
              rx="4"
              fill={r.c}
              fillOpacity={0.18}
              stroke={r.c}
              initial={{ width: 20 }}
              animate={{ width: r.w }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            />
            <text x={72 + r.w} y={y + 12} fontSize="9.5" fontWeight="600" fill="#1E3A31">{r.items}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L8: Hydrosphere 97/3 Split + 4-Stage Wastewater Treatment Pipeline
 * -------------------------------------------------------------------------- */
function DiagramL8HydrosphereFlow({ isKz }: { isKz: boolean }) {
  const stages = [
    { x: 24, n: '1', title: isKz ? 'Сүзу' : 'Решётки', sub: '25–40°' },
    { x: 136, n: '2', title: isKz ? 'Тұндыру' : 'Отстойник', sub: isKz ? 'Гравитация' : 'Гравитация' },
    { x: 248, n: '3', title: isKz ? 'Центрифуга' : 'Циклон', sub: isKz ? 'Ортадан тепкіш' : 'Центробежн.' },
    { x: 360, n: '4', title: isKz ? 'Фильтр' : 'Фильтр', sub: isKz ? 'Кварц құмы' : 'Кварц/уголь' },
  ];

  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'Гидросфера үлесі және су тазарту конвейері' : 'Доли гидросферы и очистка сточных вод'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'Гидросфера балансы (97% / 3%) және су тазарту тізбегі' : 'Баланс гидросферы (97% / 3%) и очистка воды'}
      </text>

      {/* Top Split: Donut Chart + Water-intensive metals */}
      <rect x="20" y="38" width="212" height="122" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <g transform="translate(76, 99)">
        <circle cx="0" cy="0" r="38" fill="none" stroke="#BAE6FD" strokeWidth="14" />
        <circle cx="0" cy="0" r="38" fill="none" stroke="#0369A1" strokeWidth="14" strokeDasharray="228 240" transform="rotate(-90)" />
        <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1" className="font-mono">97%</text>
      </g>
      <text x="128" y="76" fontSize="10" fontWeight="700" fill="#0369A1">{isKz ? 'Мұхит: 97%' : 'Океаны: 97%'}</text>
      <text x="128" y="96" fontSize="10" fontWeight="700" fill="#0B7A53">{isKz ? 'Тұщы су: 28 млн' : 'Пресная: 28 млн'}</text>
      <text x="128" y="114" fontSize="9.5" fill="#4A5F57">{isKz ? '85% — мұздықтар' : '85% — ледники'}</text>
      <text x="128" y="132" fontSize="9.5" fontWeight="700" fill="#C81E1E">{isKz ? 'Өзендер: 0,04%' : 'Реки: 0,04%'}</text>

      {/* Right top: Water consumption per 1t metal */}
      <rect x="244" y="38" width="216" height="122" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <text x="256" y="58" fontSize="10" fontWeight="700" fill="#0F241D">
        {isKz ? '1 т металға су шығыны (м³):' : 'Расход воды на 1 т металла:'}
      </text>
      {[
        { y: 72, label: isKz ? 'Шойын' : 'Чугун', val: '200 м³', w: 32, c: '#64748B' },
        { y: 98, label: isKz ? 'Мыс' : 'Медь', val: '500 м³', w: 68, c: '#C27803' },
        { y: 124, label: isKz ? 'Алюминий' : 'Алюминий', val: '1500 м³', w: 132, c: '#0369A1' },
      ].map((m) => (
        <g key={m.label}>
          <text x="256" y={m.y + 12} fontSize="9.5" fontWeight="600" fill="#355246">{m.label}</text>
          <rect x="314" y={m.y + 1} width={m.w} height="14" rx="4" fill={m.c} opacity="0.22" stroke={m.c} />
          <text x={318 + m.w > 410 ? 320 : 320 + m.w} y={m.y + 12} fontSize="9.5" fontWeight="800" fill={m.c} className="font-mono">
            {m.val}
          </text>
        </g>
      ))}

      {/* Bottom: 4-Stage Mechanical Water Treatment Pipeline */}
      <text x="20" y="182" fontSize="10" fontWeight="700" fill="#0F241D">
        {isKz ? 'Ағынды суды механикалық тазарту сатылары · pH 6,5–8,5' : 'Этапы механической очистки воды · pH 6,5–8,5'}
      </text>
      <line x1="60" y1="226" x2="430" y2="226" stroke="#0369A1" strokeWidth="2.5" strokeDasharray="5 4" />
      <motion.circle
        cx={60}
        cy={226}
        r={5}
        fill="#0369A1"
        initial={false}
        animate={{ cx: [40, 445] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
      />

      {stages.map((st) => (
        <g key={st.n}>
          <rect x={st.x} y="196" width="98" height="60" rx="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.4" />
          <text x={st.x + 12} y="214" fontSize="10" fontWeight="800" fill="#0369A1" className="font-mono">0{st.n}</text>
          <text x={st.x + 32} y="214" fontSize="10" fontWeight="700" fill="#0F241D">{st.title}</text>
          <text x={st.x + 49} y="238" textAnchor="middle" fontSize="9.5" fill="#4A5F57">{st.sub}</text>
        </g>
      ))}
      <text x="240" y="282" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0B7A53">
        {isKz ? 'Ауыр металдар: Hg (нерв), Pb (улану), Cd (сүйек пен нерв) · ЗШК ≤ 1' : 'Тяжёлые металлы: Hg (нервы), Pb (отравление), Cd (кости/нервы) · ЗШК ≤ 1'}
      </text>
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L9: 3-Stage Industrial Dust Collector Cascade + Animated Particles + SHRS
 * -------------------------------------------------------------------------- */
function DiagramL9AtmosphereCascade({ isKz }: { isKz: boolean }) {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'Шаңұстаушы каскад және ШРШ формуласы' : 'Каскад пылеуловителей и формула ШРШ'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'Шаңұстаушы каскад және ШРШ есебі (2 м төменгі қабат)' : 'Каскад пылеуловителей и расчёт ШРШ (слой 2 м)'}
      </text>

      {/* Gas pipe */}
      <line x1="20" y1="108" x2="458" y2="108" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />

      {/* Animated dust particles shrinking from left to right */}
      {[0, 0.7, 1.4].map((delay, i) => (
        <motion.circle
          key={i}
          cx={30}
          cy={108}
          r={4.5}
          fill="#C81E1E"
          initial={false}
          animate={{ cx: [26, 155, 290, 445], r: [4.5, 3.2, 2, 1.2], opacity: [1, 0.85, 0.55, 0.2] }}
          transition={{ duration: 3.2, delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      {/* Stage 1: Cyclone */}
      <rect x="52" y="56" width="110" height="106" rx="10" fill="#FFFFFF" stroke="#C27803" strokeWidth="1.6" />
      <text x="107" y="76" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#92400E">
        {isKz ? '1. Циклон' : '1. Циклон'}
      </text>
      <text x="107" y="94" textAnchor="middle" fontSize="9.5" fill="#4A5F57">{isKz ? 'Құрғақ әдіс' : 'Сухой метод'}</text>
      <text x="107" y="132" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C27803" className="font-mono">70–80%</text>
      <text x="107" y="148" textAnchor="middle" fontSize="9" fill="#64748B">10–30 мкм</text>

      {/* Stage 2: Venturi Scrubber */}
      <rect x="186" y="56" width="110" height="106" rx="10" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.6" />
      <text x="241" y="76" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#075985">
        {isKz ? '2. Вентури' : '2. Вентури'}
      </text>
      <text x="241" y="94" textAnchor="middle" fontSize="9.5" fill="#4A5F57">{isKz ? 'Ылғал скруббер' : 'Мокрый скруббер'}</text>
      <text x="241" y="132" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369A1" className="font-mono">96–98%</text>
      <text x="241" y="148" textAnchor="middle" fontSize="9" fill="#64748B">1–2 мкм (шлам)</text>

      {/* Stage 3: Electrostatic */}
      <rect x="320" y="56" width="114" height="106" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.8" />
      <text x="377" y="76" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065F46">
        {isKz ? '3. Электрофильтр' : '3. Электрофильтр'}
      </text>
      <text x="377" y="94" textAnchor="middle" fontSize="9.5" fill="#4A5F57">{isKz ? 'Иондау әдісі' : 'Ионизация'}</text>
      <text x="377" y="132" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0B7A53" className="font-mono">99%+</text>
      <text x="377" y="148" textAnchor="middle" fontSize="9" fill="#64748B">{isKz ? 'Ең жоғары тазалау' : 'Макс. очистка'}</text>

      {/* Bottom Formula & Dry Air Strip */}
      <rect x="20" y="182" width="222" height="100" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <text x="34" y="203" fontSize="10" fontWeight="700" fill="#0B7A53">
        {isKz ? 'Негізгі емтихан формулалары:' : 'Главные формулы теста:'}
      </text>
      <text x="34" y="226" fontSize="11.5" fontWeight="800" fill="#0F241D" className="font-mono">ШРШ = Kр(ШРК − Сф)</text>
      <text x="34" y="248" fontSize="10.5" fontWeight="700" fill="#355246" className="font-mono">ПК = (Ск − Сш) / Ск</text>
      <text x="34" y="268" fontSize="9.5" fill="#4A5F57">
        {isKz ? 'Қала ластануының 60% — автокөлік' : '60% городского смога — автотранспорт'}
      </text>

      <rect x="256" y="182" width="204" height="100" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <text x="270" y="203" fontSize="10" fontWeight="700" fill="#0369A1">
        {isKz ? 'Құрғақ ауа (5-кесте):' : 'Сухой воздух (Табл. 5):'}
      </text>
      <text x="270" y="224" fontSize="10.5" fontWeight="700" fill="#0F241D" className="font-mono">N₂ · 78,09%</text>
      <text x="270" y="244" fontSize="10.5" fontWeight="700" fill="#0B7A53" className="font-mono">O₂ · 20,95%</text>
      <text x="270" y="264" fontSize="10" fontWeight="600" fill="#4A5F57" className="font-mono">Ar 0,93% · CO₂ 0,03%</text>
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L10: Greenhouse Trap Schematic + Kazakhstan Global Indices Dashboard
 * -------------------------------------------------------------------------- */
function DiagramL10GreenhouseAndIndices({ isKz }: { isKz: boolean }) {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'Парниктік эффект және ҚР индекстері' : 'Парниковый эффект и индексы Казахстана'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'Парниктік эффект және ҚР тұрақтылық индекстері' : 'Парниковый эффект и индексы устойчивости РК'}
      </text>

      {/* Left: Greenhouse loop */}
      <rect x="20" y="38" width="194" height="244" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <text x="117" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F241D">
        {isKz ? 'CO₂ жылу қақпаны' : 'Тепловая ловушка CO₂'}
      </text>
      {/* Atmosphere CO2 blanket */}
      <path d="M 32 108 Q 117 82, 202 108" fill="none" stroke="#C27803" strokeWidth="10" opacity="0.28" />
      <text x="117" y="102" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400E" className="font-mono">CO₂ + CH₄</text>

      {/* Sun ray entering */}
      <line x1="68" y1="68" x2="96" y2="218" stroke="#D97706" strokeWidth="2.2" />
      <polygon points="91,214 97,224 101,213" fill="#D97706" />

      {/* IR heat bouncing back */}
      <motion.path
        d="M 116 218 L 146 112 L 166 218"
        fill="none"
        stroke="#C81E1E"
        strokeWidth="2.2"
        strokeDasharray="4 3"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      />

      {/* Earth arc */}
      <path d="M 32 232 Q 117 210, 202 232 L 202 270 L 32 270 Z" fill="#D1FAE5" stroke="#0B7A53" strokeWidth="1.5" />
      <text x="117" y="255" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065F46">
        {isKz ? 'Жер беті (+2,5°C)' : 'Земля (+2,5°C)'}
      </text>

      {/* Right: Kazakhstan Indices */}
      <rect x="228" y="38" width="232" height="244" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <text x="242" y="58" fontSize="10" fontWeight="700" fill="#0F241D">
        {isKz ? 'Қазақстан көрсеткіштері (10-дәріс):' : 'Ключевые цифры РК (Лекция 10):'}
      </text>

      {/* RPT bar */}
      <text x="242" y="84" fontSize="9.5" fontWeight="700" fill="#355246">
        {isKz ? 'РПТ тиімділігі (ҚР 31% → Мақсат 53%)' : 'РПТ (РК 31% → Цель УР 53%)'}
      </text>
      <rect x="242" y="92" width="202" height="14" rx="5" fill="#EDF2F0" />
      <motion.rect x="242" y="92" height="14" rx="5" fill="#0B7A53" initial={{ width: 20 }} animate={{ width: 63 }} transition={{ duration: 0.7 }} />
      <line x1="349" y1="88" x2="349" y2="110" stroke="#0F241D" strokeWidth="1.5" strokeDasharray="2 2" />
      <text x="250" y="103" fontSize="9" fontWeight="800" fill="#FFFFFF" className="font-mono">31%</text>
      <text x="355" y="103" fontSize="9" fontWeight="700" fill="#0F241D" className="font-mono">{isKz ? '53% ТД' : '53% УР'}</text>

      {/* SHZHI box */}
      <rect x="242" y="124" width="202" height="44" rx="8" fill="#FEE2E2" stroke="#C81E1E" strokeWidth="1" />
      <text x="254" y="142" fontSize="9.5" fontWeight="700" fill="#991B1B">
        {isKz ? 'ШЖИ (Шынайы жинақтау):' : 'ШЖИ (Истинные сбережения):'}
      </text>
      <text x="254" y="159" fontSize="11.5" fontWeight="800" fill="#C81E1E" className="font-mono">
        −25,5 {isKz ? '(Норвегия +14,8)' : '(Норвегия +14,8)'}
      </text>

      {/* Ladder 70 - 78 - 80 */}
      <text x="242" y="190" fontSize="9.5" fontWeight="700" fill="#0F241D">
        {isKz ? 'Рейтинг баспалдағы «70 – 78 – 80»:' : 'Лестница рейтингов «70 – 78 – 80»:'}
      </text>
      {[
        { y: 200, place: '70', label: isKz ? 'Эко-тұрақтылық (63,8)' : 'Эко-устойчивость (63,8)', c: '#0B7A53' },
        { y: 226, place: '78', label: isKz ? 'Өмір сүру сапасы (1,17)' : 'Качество жизни (1,17)', c: '#0369A1' },
        { y: 252, place: '80', label: isKz ? 'АӘДИ (адам әлеуеті)' : 'АӘДИ (чел. потенциал)', c: '#C27803' },
      ].map((r) => (
        <g key={r.place}>
          <rect x="242" y={r.y} width="32" height="20" rx="5" fill={r.c} />
          <text x="258" y={r.y + 14} textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF" className="font-mono">{r.place}</text>
          <text x="282" y={r.y + 14} fontSize="10" fontWeight="600" fill="#1E3A31">{r.label}</text>
        </g>
      ))}
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L11: Environmental Law Stack + Kyoto CO2 Quota Trading Mechanism
 * -------------------------------------------------------------------------- */
function DiagramL11LawAndKyoto({ isKz }: { isKz: boolean }) {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'ҚР экологиялық заңдары және Киото квота саудасы' : 'Законы РК и торговля квотами Киото'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'ҚР заңнамасы (1995–2003) және Киото CO₂ квота биржасы' : 'Экоправо РК (1995–2003) и торговля квотами CO₂'}
      </text>

      {/* Left: Law Timeline Stack */}
      <rect x="20" y="38" width="214" height="244" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <text x="34" y="58" fontSize="10" fontWeight="700" fill="#0B7A53">
        {isKz ? 'ҚР Экологиялық құқық тізбегі:' : 'Хронология законов РК:'}
      </text>
      {[
        { y: 70, yr: '1995–96', txt: isKz ? 'Мұнай, Жер қойнауы, Қауіпсіздік' : 'Нефть, Недра, Концепция ОС' },
        { y: 110, yr: '1997', txt: isKz ? 'Қоршаған орта, ЕҚТА, Сараптама' : 'Охрана ОС, ООПТ, Экспертиза' },
        { y: 150, yr: '1998–02', txt: isKz ? 'Радиация (98) · Ауа қорғау (02)' : 'Радиация (98) · Воздух (02)' },
        { y: 190, yr: '2003', txt: isKz ? '3 Кодекс: Орман, Су, Жер' : '3 Кодекса: Лес, Вода, Земля' },
        { y: 230, yr: '2010–14', txt: isKz ? '«Жасыл даму» бағдарламасы' : 'Программа «Жасыл даму»' },
      ].map((law) => (
        <g key={law.yr}>
          <rect x="32" y={law.y} width="190" height="32" rx="6" fill="#F7F9F8" stroke="#DCE5E0" />
          <text x="40" y={law.y + 13} fontSize="9.5" fontWeight="800" fill="#0B7A53" className="font-mono">{law.yr}</text>
          <text x="40" y={law.y + 26} fontSize="9.2" fill="#1E3A31">{law.txt}</text>
        </g>
      ))}

      {/* Right: Kyoto Quota Exchange */}
      <rect x="248" y="38" width="212" height="244" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <text x="354" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">
        {isKz ? 'Киото хаттамасы (CO₂)' : 'Киотский протокол (CO₂)'}
      </text>

      {/* Factory A (Clean) */}
      <rect x="262" y="74" width="184" height="52" rx="8" fill="#D1FAE5" stroke="#0B7A53" />
      <text x="354" y="94" textAnchor="middle" fontSize="10" fontWeight="800" fill="#065F46">
        {isKz ? 'А зауыты (Таза фильтр)' : 'Завод А (Чистый фильтр)'}
      </text>
      <text x="354" y="112" textAnchor="middle" fontSize="9.5" fill="#1E3A31">
        {isKz ? 'Артық квотаны сатады: 15–30 €/т' : 'Продаёт излишек: 15–30 €/т'}
      </text>

      {/* Animated exchange arrows */}
      <motion.g animate={{ y: [0, 4, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
        <line x1="322" y1="132" x2="322" y2="168" stroke="#0B7A53" strokeWidth="2" />
        <polygon points="317,164 322,174 327,164" fill="#0B7A53" />
        <text x="292" y="156" fontSize="9" fontWeight="700" fill="#0B7A53">CO₂</text>

        <line x1="386" y1="172" x2="386" y2="136" stroke="#C27803" strokeWidth="2" />
        <polygon points="381,140 386,130 391,140" fill="#C27803" />
        <text x="396" y="156" fontSize="9" fontWeight="700" fill="#C27803">€€€</text>
      </motion.g>

      {/* Factory B (Over limit) */}
      <rect x="262" y="176" width="184" height="52" rx="8" fill="#FEF3C7" stroke="#C27803" />
      <text x="354" y="196" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400E">
        {isKz ? 'Б зауыты (Лимиттен асты)' : 'Завод Б (Превысил лимит)'}
      </text>
      <text x="354" y="214" textAnchor="middle" fontSize="9.5" fill="#78350F">
        {isKz ? 'ЕО айыппұлы: 100 €/т CO₂!' : 'Штраф ЕС: 100 €/т CO₂!'}
      </text>

      {/* Footer note */}
      <rect x="262" y="240" width="184" height="30" rx="6" fill="#E0F2FE" />
      <text x="354" y="259" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#075985">
        {isKz ? 'Базалық жыл: 2008 · Жасыл жоба' : 'Базовый год: 2008 · Экопроекты'}
      </text>
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L12: Stylized Kazakhstan Eco-Hotspots Map + 4 Transition Stages (2007–2024)
 * -------------------------------------------------------------------------- */
function DiagramL12KazakhstanRoadmap({ isKz }: { isKz: boolean }) {
  const hotspots = [
    { cx: 78, cy: 112, label: isKz ? 'Каспий' : 'Каспий', c: '#0369A1' },
    { cx: 158, cy: 132, label: isKz ? 'Арал (−14,7 м)' : 'Арал (−14,7 м)', c: '#C81E1E' },
    { cx: 266, cy: 120, label: isKz ? 'Балқаш' : 'Балхаш', c: '#0369A1' },
    { cx: 344, cy: 86, label: isKz ? 'Семей / ШҚО' : 'Семей / ВКО', c: '#C81E1E' },
    { cx: 238, cy: 146, label: isKz ? 'Сексеуіл шөлі' : 'Саксаул', c: '#C27803' },
  ];

  const steps = [
    { x: 24, y: 244, h: 36, yr: '2007–09', name: isKz ? 'Дайындық' : 'Подгот.' },
    { x: 136, y: 230, h: 50, yr: '2010–12', name: isKz ? '1: Топ-50' : '1: Топ-50' },
    { x: 248, y: 214, h: 66, yr: '2013–18', name: isKz ? '2: Сапа' : '2: Качество' },
    { x: 360, y: 196, h: 84, yr: '2019–24', name: isKz ? '3: 88 балл' : '3: 88 баллов' },
  ];

  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'ҚР экологиялық картасы және 4 көшу кезеңі' : 'Экологические зоны РК и 4 этапа перехода к УР'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'ҚР экологиялық тәуекел аймақтары (75%) және 4 кезең' : 'Зоны риска РК (~75%) и 4 этапа перехода к УР'}
      </text>

      {/* Stylized Kazakhstan silhouette card */}
      <rect x="20" y="36" width="440" height="142" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <path
        d="M 52 94 L 116 64 L 210 54 L 314 58 L 404 76 L 424 114 L 372 150 L 296 158 L 208 164 L 138 148 L 62 132 Z"
        fill="#E6F4EE"
        stroke="#0B7A53"
        strokeWidth="1.8"
      />
      <text x="412" y="56" textAnchor="end" fontSize="10" fontWeight="800" fill="#C81E1E" className="font-mono">
        {isKz ? '~75% тәуекел' : '~75% риск'}
      </text>

      {hotspots.map((pt) => (
        <g key={pt.label}>
          <motion.circle
            cx={pt.cx}
            cy={pt.cy}
            r={5}
            fill={pt.c}
            stroke="#FFFFFF"
            strokeWidth="1.8"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
          <text x={pt.cx} y={pt.cy - 9} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0F241D">
            {pt.label}
          </text>
        </g>
      ))}

      {/* Ascending 4-stage staircase 2007–2024 */}
      {steps.map((st, idx) => (
        <motion.g
          key={st.yr}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: idx * 0.08 }}
        >
          <rect
            x={st.x}
            y={st.y}
            width="98"
            height={st.h}
            rx="7"
            fill={idx === 3 ? '#0B7A53' : '#E6F4EE'}
            stroke="#0B7A53"
            strokeWidth="1.4"
          />
          <text x={st.x + 49} y={st.y + 16} textAnchor="middle" fontSize="10" fontWeight="800" fill={idx === 3 ? '#FFFFFF' : '#0B7A53'} className="font-mono">
            {st.yr}
          </text>
          <text x={st.x + 49} y={st.y + 30} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={idx === 3 ? '#D1FAE5' : '#0F241D'}>
            {st.name}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L13: Protected Natural Areas (ЕҚТА) 5 Categories + Strictness Matrix
 * -------------------------------------------------------------------------- */
function DiagramL13ProtectedAreas({ isKz }: { isKz: boolean }) {
  const rows = [
    {
      y: 44,
      name: isKz ? '1. Қорық (Заповедник)' : '1. Заповедник (Қорық)',
      rule: isKz ? 'Қатаң тыйым · Тек ғылым' : 'Строгий запрет · Только наука',
      ex: isKz ? 'Ақсу-Жабағылы, Қорғалжын' : 'Аксу-Жабаглы, Коргалжын',
      fill: '#D1FAE5',
      stroke: '#0B7A53',
      badge: isKz ? 'ҚАТАҢ' : 'СТРОГО',
    },
    {
      y: 90,
      name: isKz ? '2. Ұлттық парк' : '2. Нацпарк (Ұлттық парк)',
      rule: isKz ? 'Қорғау + Реттелген туризм' : 'Охрана + Регул. туризм',
      ex: isKz ? 'Іле-Алатауы, Бурабай, Көлсай' : 'Иле-Алатау, Бурабай, Кольсай',
      fill: '#E0F2FE',
      stroke: '#0369A1',
      badge: isKz ? 'ТУРИЗМ' : 'ТУРИЗМ',
    },
    {
      y: 136,
      name: isKz ? '3. Резерват' : '3. Резерват',
      rule: isKz ? 'Қорғау + Қалпына келтіру' : 'Охрана + Восстановление',
      ex: isKz ? 'Алтын Дала, Іле-Балқаш' : 'Алтын Дала, Иле-Балхаш',
      fill: '#FEF3C7',
      stroke: '#C27803',
      badge: isKz ? 'ҚАЛПЫНА' : 'ВОССТ.',
    },
    {
      y: 182,
      name: isKz ? '4. Қаумал · 5. Ескерткіш' : '4. Заказник · 5. Памятник',
      rule: isKz ? 'Жеке түр · Бірегей нысан' : 'Отд. виды · Уникал. объект',
      ex: isKz ? 'Шарын шатқалы, Әншіқұм' : 'Чарын, Поющий бархан',
      fill: '#F1F5F9',
      stroke: '#64748B',
      badge: isKz ? 'АРНАЙЫ' : 'ОСОБЫЙ',
    },
  ];

  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'ЕҚТА түрлері мен салыстыру сызбасы' : 'Схема категорий ООПТ Казахстана'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'ЕҚТА 5 санаты: Қорық пен Ұлттық парктің айырмасы' : '5 видов ООПТ: отличие заповедника от нацпарка'}
      </text>

      {rows.map((r, idx) => (
        <motion.g
          key={r.y}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: idx * 0.08 }}
        >
          <rect x="20" y={r.y} width="440" height="38" rx="8" fill={r.fill} stroke={r.stroke} strokeWidth="1.3" />
          <text x="32" y={r.y + 16} fontSize="10" fontWeight="800" fill="#0F241D">{r.name}</text>
          <text x="32" y={r.y + 30} fontSize="9.2" fill="#355246">{r.rule}</text>
          <text x="368" y={r.y + 23} textAnchor="end" fontSize="9.2" fontWeight="600" fill="#1E3A31">{r.ex}</text>
          <rect x="380" y={r.y + 9} width="70" height="20" rx="5" fill="#FFFFFF" stroke={r.stroke} strokeWidth="1" />
          <text x="415" y={r.y + 22} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={r.stroke} className="font-mono">
            {r.badge}
          </text>
        </motion.g>
      ))}

      {/* Bottom International Strip */}
      <rect x="20" y="232" width="214" height="52" rx="9" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="32" y="251" fontSize="9.8" fontWeight="800" fill="#0B7A53">
        {isKz ? 'ЮНЕСКО «Сарыарқа» мұрасы' : 'Наследие ЮНЕСКО «Сарыарка»'}
      </text>
      <text x="32" y="269" fontSize="9.5" fontWeight="600" fill="#0F241D">
        {isKz ? 'Қорғалжын + Наурызым қорықтары' : 'Заповедники Коргалжын + Наурзум'}
      </text>

      <rect x="246" y="232" width="214" height="52" rx="9" fill="#0B7A53" />
      <text x="258" y="251" fontSize="9.8" fontWeight="800" fill="#D1FAE5">
        {isKz ? 'БҰҰ Тұрақты даму мақсаты' : 'Цель устойчивого развития ООН'}
      </text>
      <text x="258" y="270" fontSize="10.5" fontWeight="800" fill="#FFFFFF" className="font-mono">
        {isKz ? '15-мақсат · Құрлық экожүйесі' : 'ЦУР №15 · Экосистемы суши'}
      </text>
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L14: Urban Heat Island vs Sustainable Smart City (SDG 11)
 * -------------------------------------------------------------------------- */
function DiagramL14SustainableCities({ isKz }: { isKz: boolean }) {
  const pillars = [
    { x: 248, y: 54, title: isKz ? 'Жасыл белдеу' : 'Зелёный пояс', sub: isKz ? 'Саябақ · шатыр' : 'Парки · крыши', c: '#0B7A53' },
    { x: 358, y: 54, title: isKz ? 'Экокөлік' : 'Экотранспорт', sub: isKz ? 'Электробус · вело' : 'Электробус · вело', c: '#0369A1' },
    { x: 248, y: 122, title: isKz ? 'Айналымды экон.' : 'Циркулярная', sub: isKz ? 'Сұрыптау · өңдеу' : 'Сортировка · 3R', c: '#C27803' },
    { x: 358, y: 122, title: 'Smart City', sub: isKz ? 'Ауа датчик · ICT' : 'Датчики · светоф.', c: '#7C3AED' },
  ];

  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'Қалалық жылу аралы және Тұрақты қала сызбасы' : 'Городской остров тепла и Устойчивый город'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? 'Урбандалу тәуекелі vs Тұрақты қала (БҰҰ 11-мақсат)' : 'Риски урбанизации vs Устойчивый город (ЦУР №11)'}
      </text>

      {/* Left: Urban Heat Island Problem */}
      <rect x="20" y="38" width="202" height="150" rx="10" fill="#FFF7ED" stroke="#C27803" strokeWidth="1.4" />
      <text x="121" y="57" textAnchor="middle" fontSize="10" fontWeight="800" fill="#9A3412">
        {isKz ? 'Мәселе: «Қалалық жылу аралы»' : 'Риск: «Городской остров тепла»'}
      </text>

      {/* City silhouette */}
      <rect x="44" y="106" width="22" height="50" fill="#94A3B8" rx="2" />
      <rect x="72" y="88" width="28" height="68" fill="#64748B" rx="2" />
      <rect x="106" y="78" width="30" height="78" fill="#475569" rx="2" />
      <rect x="142" y="96" width="24" height="60" fill="#64748B" rx="2" />
      <rect x="172" y="112" width="22" height="44" fill="#94A3B8" rx="2" />

      {/* Animated heat dome */}
      <motion.path
        d="M 38 110 Q 121 56, 204 110"
        fill="none"
        stroke="#DC2626"
        strokeWidth="2.4"
        strokeDasharray="5 4"
        animate={{ opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      />
      <text x="121" y="176" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#991B1B">
        {isKz ? 'Алматы: тауаралық ойпат + көлік' : 'Алматы: межгорная котловина + авто'}
      </text>

      {/* Right: 4 Sustainable Solutions */}
      <rect x="236" y="38" width="224" height="150" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      {pillars.map((p) => (
        <g key={p.title}>
          <rect x={p.x} y={p.y} width="98" height="54" rx="8" fill="#F7F9F8" stroke={p.c} strokeWidth="1.3" />
          <text x={p.x + 49} y={p.y + 22} textAnchor="middle" fontSize="9.6" fontWeight="800" fill={p.c}>{p.title}</text>
          <text x={p.x + 49} y={p.y + 39} textAnchor="middle" fontSize="8.8" fill="#355246">{p.sub}</text>
        </g>
      ))}

      {/* Bottom 3 types of expansion + SDG 11 */}
      <rect x="20" y="202" width="440" height="82" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="34" y="222" fontSize="10" fontWeight="800" fill="#0B7A53">
        {isKz ? 'Қала кеңеюінің 3 түрі · БҰҰ 11-мақсаты: Тұрақты қалалар' : '3 типа роста города · ЦУР №11: Устойчивые города'}
      </text>
      {[
        { x: 34, t: isKz ? '1. Ішкі тығыздалу' : '1. Внутр. уплотнение', s: isKz ? 'Орталықта жаңа үй' : 'Застройка внутри' },
        { x: 178, t: isKz ? '2. Көлденең кеңею' : '2. Горизонт. рост', s: isKz ? 'Шекараның ұлғаюы' : 'Расширение границ' },
        { x: 322, t: isKz ? '3. Қала маңы өсуі' : '3. Рост пригородов', s: isKz ? 'Серіктес аудандар' : 'Пригородные зоны' },
      ].map((item) => (
        <g key={item.x}>
          <rect x={item.x} y="232" width="128" height="40" rx="6" fill="#E6F4EE" />
          <text x={item.x + 64} y="249" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#065F46">{item.t}</text>
          <text x={item.x + 64} y="263" textAnchor="middle" fontSize="8.8" fill="#355246">{item.s}</text>
        </g>
      ))}
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * L15: International Environmental Conventions Timeline + Orgs + KZ Rivers
 * -------------------------------------------------------------------------- */
function DiagramL15GlobalCooperation({ isKz }: { isKz: boolean }) {
  const treaties = [
    { x: 42, yr: '1971', name: isKz ? 'Рамсар' : 'Рамсар', sub: isKz ? 'Батпақ' : 'Болота', c: '#0369A1' },
    { x: 118, yr: '1989', name: isKz ? 'Базель' : 'Базель', sub: isKz ? 'Қалдық' : 'Отходы', c: '#C81E1E' },
    { x: 194, yr: '1992', name: isKz ? 'Рио (2)' : 'Рио (2)', sub: isKz ? 'Климат/Био' : 'Климат/Био', c: '#0B7A53' },
    { x: 270, yr: '1994', name: isKz ? 'Шөлейт.' : 'Опустын.', sub: isKz ? 'Жер қорғ.' : 'Земли', c: '#C27803' },
    { x: 346, yr: '1997', name: isKz ? 'Киото' : 'Киото', sub: 'CO₂', c: '#0369A1' },
    { x: 422, yr: '2015', name: isKz ? 'Париж' : 'Париж', sub: '<1,5–2°C', c: '#0B7A53' },
  ];

  const orgs = [
    { x: 24, code: 'UNEP (1972)', role: isKz ? 'БҰҰ эко-үйлестіруші' : 'Экокоординатор ООН' },
    { x: 174, code: 'IUCN', role: isKz ? 'Қызыл кітап · түрлер' : 'Красная книга · виды' },
    { x: 324, code: 'WWF · UNESCO · GEF', role: isKz ? 'Қор · Резерват · Қаржы' : 'Природа · Мұра · Фонд' },
  ];

  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label={isKz ? 'Халықаралық экологиялық келісімдер мен ұйымдар сызбасы' : 'Международные конвенции и организации'}>
      <rect width="480" height="300" fill="#F7F9F8" />
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="#0F241D">
        {isKz ? '7 халықаралық конвенция (1971–2015) және ұйымдар' : '7 международных конвенций (1971–2015) и организации'}
      </text>

      {/* Top Timeline Card */}
      <rect x="20" y="38" width="440" height="106" rx="10" fill="#FFFFFF" stroke="#DCE5E0" />
      <line x1="42" y1="86" x2="422" y2="86" stroke="#0B7A53" strokeWidth="2.2" />
      <motion.circle
        cx={42}
        cy={86}
        r={4.5}
        fill="#0B7A53"
        initial={false}
        animate={{ cx: [42, 422] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
      />

      {treaties.map((t) => (
        <g key={t.yr}>
          <circle cx={t.x} cy={86} r="6" fill="#FFFFFF" stroke={t.c} strokeWidth="2.4" />
          <text x={t.x} y="68" textAnchor="middle" fontSize="10" fontWeight="800" fill={t.c} className="font-mono">{t.yr}</text>
          <text x={t.x} y="110" textAnchor="middle" fontSize="9.6" fontWeight="800" fill="#0F241D">{t.name}</text>
          <text x={t.x} y="126" textAnchor="middle" fontSize="8.8" fill="#4A5F57">{t.sub}</text>
        </g>
      ))}

      {/* Middle Orgs Strip */}
      {orgs.map((o) => (
        <g key={o.code}>
          <rect x={o.x} y="158" width="136" height="50" rx="8" fill="#FFFFFF" stroke="#DCE5E0" />
          <text x={o.x + 68} y="178" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#0B7A53" className="font-mono">{o.code}</text>
          <text x={o.x + 68} y="196" textAnchor="middle" fontSize="9" fill="#355246">{o.role}</text>
        </g>
      ))}

      {/* Bottom Kazakhstan Transboundary Strip */}
      <rect x="20" y="222" width="440" height="62" rx="10" fill="#E6F4EE" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="34" y="242" fontSize="10" fontWeight="800" fill="#065F46">
        {isKz ? 'Қазақстанның 4 трансшекаралық өзені және Солтүстік Арал:' : '4 трансграничные реки Казахстана и Северный Арал:'}
      </text>
      <text x="34" y="264" fontSize="11" fontWeight="800" fill="#0F241D" className="font-mono">
        {isKz ? 'Іле  ·  Ертіс  ·  Сырдария  ·  Жайық' : 'Или  ·  Иртыш  ·  Сырдарья  ·  Жайык (Урал)'}
      </text>
    </svg>
  );
}
