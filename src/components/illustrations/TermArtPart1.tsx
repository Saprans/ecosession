import type { ReactNode } from 'react';
import type { StudyLang } from '../../types/ecology';

const FONT = 'system-ui, -apple-system, sans-serif';

export const TERM_ART_PART1_IDS: readonly string[] = [
  'l1-t1',
  'l1-t2',
  'l1-t3',
  'l1-t4',
  'l1-t5',
  'l2-t1',
  'l2-t2',
  'l2-t3',
  'l2-t4',
  'l2-t5',
  'l2-t6',
  'l3-t1',
  'l3-t2',
  'l3-t3',
  'l3-t4',
  'l3-t5',
  'l3-t6',
  'l4-t1',
  'l4-t2',
  'l4-t3',
  'l4-t4',
  'l4-t5',
  'l4-t6',
  'l5-t1',
  'l5-t2',
  'l5-t3',
  'l5-t4',
  'l5-t5',
  'l5-t6',
] as const;

type ArtFn = (ru: boolean) => ReactNode;

/* ============================================================================
 * LECTURE 1: Ecology Foundations, Scales, Biocoenosis, Biotope & Ecosystem
 * ============================================================================ */

function artL1T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Экология как наука об общем доме Земле: Эрнст Геккель 1866, кольцо природы и прикладная задача'
          : 'Экология — ортақ үй Жер туралы ғылым: Эрнст Геккель 1866, табиғат шеңбері және қолданбалы міндет'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l1-t1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <radialGradient id="l1-t1-earth" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0369A1" />
        </radialGradient>
        <linearGradient id="l1-t1-roof" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#065F46" />
          <stop offset="100%" stopColor="#0B7A53" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l1-t1-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Экология = Oikos (дом) + Logos (наука)' : 'Экология = Oikos (үй) + Logos (ғылым)'}
      </text>
      <rect x="304" y="8" width="102" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="355" y="20" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#065F46">
        {ru ? 'Э. Геккель · 1866' : 'Э. Геккель · 1866 ж.'}
      </text>

      {/* Left card: Origin milestones */}
      <rect x="14" y="42" width="108" height="118" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
      <text x="68" y="57" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#0F241D">
        {ru ? 'Истоки науки' : 'Ғылым бастауы'}
      </text>
      <rect x="22" y="65" width="92" height="38" rx="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.9" />
      <text x="68" y="79" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#B45309">
        {ru ? '1859 · Ч. Дарвин' : '1859 · Ч. Дарвин'}
      </text>
      <text x="68" y="92" textAnchor="middle" fontSize="7.3" fill="#78350F">
        {ru ? 'Эволюционная база' : 'Эволюция іргетасы'}
      </text>
      <path d="M68 104 L68 112 M64 109 L68 113 L72 109" stroke="#0B7A53" strokeWidth="1.4" fill="none" />
      <rect x="22" y="114" width="92" height="38" rx="7" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="68" y="128" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#065F46">
        {ru ? '1866 · Э. Геккель' : '1866 · Э. Геккель'}
      </text>
      <text x="68" y="141" textAnchor="middle" fontSize="7.3" fill="#065F46">
        {ru ? 'Ввёл сам термин' : 'Терминді енгізді'}
      </text>

      {/* Center: Earth inside Oikos house + interaction ring */}
      <circle cx="210" cy="105" r="57" fill="none" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* House roof over Earth */}
      <path d="M167 84 L210 53 L253 84" fill="none" stroke="url(#l1-t1-roof)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="234" y="57" width="8" height="14" rx="1.5" fill="#0B7A53" />
      <rect x="192" y="65" width="36" height="12" rx="6" fill="#065F46" />
      <text x="210" y="73.5" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#ECFDF5">
        OIKOS
      </text>

      {/* Earth globe */}
      <circle cx="210" cy="111" r="32" fill="url(#l1-t1-earth)" stroke="#0F241D" strokeWidth="1.3" />
      {/* Continents */}
      <path d="M192 94 Q205 90 214 98 Q222 106 213 116 Q201 119 194 110 Z" fill="#10B981" />
      <path d="M219 108 Q232 106 237 118 Q230 132 217 128 Q214 118 219 108 Z" fill="#059669" />
      <path d="M188 120 Q196 121 200 132 Q192 136 186 128 Z" fill="#34D399" />

      {/* 4 Orbit nodes around Earth */}
      {/* Top-Left: Sun */}
      <circle cx="159" cy="68" r="11" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
      <circle cx="159" cy="68" r="5" fill="#F59E0B" />
      <path d="M159 59 V61 M159 75 V77 M150 68 H152 M166 68 H168" stroke="#D97706" strokeWidth="1.2" strokeLinecap="round" />

      {/* Top-Right: Leaf */}
      <circle cx="261" cy="68" r="11" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.2" />
      <path d="M256 73 Q257 62 266 62 Q265 72 256 73 Z" fill="#10B981" />
      <path d="M256 73 L264 64" stroke="#065F46" strokeWidth="1" />

      {/* Bottom-Left: Water */}
      <circle cx="163" cy="144" r="11" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.2" />
      <path d="M163 137 Q169 144 163 150 Q157 144 163 137 Z" fill="#0284C7" />

      {/* Bottom-Right: Fauna/Bird */}
      <circle cx="257" cy="144" r="11" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.2" />
      <path d="M251 146 Q254 140 257 144 Q260 140 263 146" fill="none" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />

      {/* Right card: Applied task example */}
      <rect x="298" y="42" width="108" height="118" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
      <text x="352" y="57" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#0F241D">
        {ru ? 'Задача на деле' : 'Іс жүзінде'}
      </text>
      {/* Mini factory + smoke + trees */}
      <rect x="308" y="96" width="24" height="22" rx="2" fill="#475569" />
      <rect x="312" y="79" width="6" height="17" fill="#334155" />
      <circle cx="318" cy="73" r="4.5" fill="#94A3B8" opacity="0.7" />
      <circle cx="326" cy="69" r="5.5" fill="#DC2626" opacity="0.28" />
      {/* Check arrow to forest/river */}
      <path d="M336 96 H356 M352 92 L357 96 L352 100" stroke="#0B7A53" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Mini trees + blue water */}
      <polygon points="370,104 378,84 386,104" fill="#0B7A53" />
      <polygon points="381,106 389,89 397,106" fill="#10B981" />
      <rect x="376" y="104" width="3" height="7" fill="#78350F" />
      <path d="M362 114 Q378 110 396 114" fill="none" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
      <text x="352" y="133" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#065F46">
        {ru ? 'Оценка влияния' : 'Түтіннің ағаш пен'}
      </text>
      <text x="352" y="144" textAnchor="middle" fontSize="7.4" fill="#475569">
        {ru ? 'дыма на лес и людей' : 'адамға әсерін есептеу'}
      </text>

      {/* Bottom hierarchy strip */}
      <rect x="14" y="172" width="392" height="26" rx="8" fill="#0F241D" />
      <text x="210" y="188.5" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#A7F3D0">
        {ru
          ? 'Объект изучения: Особь  →  Популяция  →  Сообщество  →  Биосфера'
          : 'Зерттеу ауқымы: Жеке ағза  →  Популяция  →  Қауымдастық  →  Биосфера'}
      </text>
    </svg>
  );
}

function artL1T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Три масштаба экологии: аутоэкология особи, демэкология популяции и синэкология сообщества'
          : 'Экологияның үш масштабы: аутоэкология, демэкология және синэкология'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l1-t2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l1-t2-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? '3 масштаба науки · «Зум камеры»' : '3 масштаб деңгейі · «Камера зумы»'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="349" y="20" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#0369A1">
        {ru ? 'Брюссель · 1910 г.' : 'Брюссель · 1910 ж.'}
      </text>

      {/* Camera viewfinder frame around concentric rings */}
      <path d="M22 48 V38 H34 M192 38 H204 V48 M22 186 V196 H34 M192 196 H204 V186" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />

      {/* Concentric scale rings (centered at 113, 117) */}
      {/* Outer ring: Synecology */}
      <circle cx="113" cy="117" r="74" fill="#D1FAE5" stroke="#065F46" strokeWidth="1.8" />
      {/* Outer ring wildlife/sun icons */}
      <circle cx="62" cy="76" r="5" fill="#F59E0B" />
      <path d="M150 66 Q155 61 160 66 Q165 61 170 66" fill="none" stroke="#065F46" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M68 164 Q113 174 158 164" fill="none" stroke="#0284C7" strokeWidth="3.2" strokeLinecap="round" />

      {/* Middle ring: Demecology */}
      <circle cx="113" cy="117" r="49" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.7" />
      {/* Grove trees in middle ring */}
      <g>
        <polygon points="75,112 81,96 87,112" fill="#0284C7" />
        <rect x="80" y="112" width="2" height="5" fill="#475569" />
        <polygon points="139,112 145,96 151,112" fill="#0284C7" />
        <rect x="144" y="112" width="2" height="5" fill="#475569" />
        <polygon points="107,84 113,70 119,84" fill="#0369A1" />
        <rect x="112" y="84" width="2" height="4" fill="#475569" />
      </g>

      {/* Inner ring: Autoecology */}
      <circle cx="113" cy="117" r="24" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="2.2" />
      {/* Single Birch tree inside inner circle */}
      <circle cx="113" cy="110" r="9" fill="#10B981" />
      <circle cx="107" cy="113" r="6" fill="#059669" />
      <circle cx="119" cy="113" r="6" fill="#34D399" />
      <rect x="111.5" y="118" width="3" height="12" rx="1" fill="#F8FAFC" stroke="#0F241D" strokeWidth="0.9" />
      <line x1="112" y1="122" x2="114" y2="122" stroke="#0F241D" strokeWidth="0.9" />
      <line x1="112" y1="126" x2="114" y2="126" stroke="#0F241D" strokeWidth="0.9" />

      {/* Leader lines to 3 right cards */}
      <path d="M137 110 L214 62" stroke="#0B7A53" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="137" cy="110" r="2.8" fill="#0B7A53" />
      <path d="M161 117 L214 117" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="161" cy="117" r="2.8" fill="#0284C7" />
      <path d="M180 148 L214 170" stroke="#065F46" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="180" cy="148" r="2.8" fill="#065F46" />

      {/* Card 1: Autoecology */}
      <rect x="214" y="38" width="192" height="46" rx="9" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <rect x="220" y="44" width="24" height="34" rx="6" fill="#ECFDF5" />
      <text x="232" y="65" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0B7A53">1×</text>
      <text x="251" y="54" fontSize="9.2" fontWeight="800" fill="#065F46">
        {ru ? 'Аутоэкология (особь)' : 'Аутоэкология (1 дара)'}
      </text>
      <text x="251" y="66" fontSize="7.6" fill="#334155">
        {ru ? '«Ауто» = сам · 1 волк / 1 берёза' : '«Ауто» = өзі · 1 қасқыр / 1 қайың'}
      </text>
      <text x="251" y="77" fontSize="7.3" fill="#0B7A53" fontWeight="700">
        {ru ? 'Морозостойкость одного дерева' : 'Бір қайыңның аязға төзімділігі'}
      </text>

      {/* Card 2: Demecology */}
      <rect x="214" y="94" width="192" height="46" rx="9" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.4" />
      <rect x="220" y="100" width="24" height="34" rx="6" fill="#E0F2FE" />
      <text x="232" y="121" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0369A1">N×</text>
      <text x="251" y="110" fontSize="9.2" fontWeight="800" fill="#0369A1">
        {ru ? 'Демэкология (популяция)' : 'Демэкология (популяция)'}
      </text>
      <text x="251" y="122" fontSize="7.6" fill="#334155">
        {ru ? '«Демо» = группа · стая / роща' : '«Демо» = топ · үйір / тоғай'}
      </text>
      <text x="251" y="133" fontSize="7.3" fill="#0284C7" fontWeight="700">
        {ru ? 'Все берёзы рощи Бурабая' : 'Бурабайдағы барлық қайың саны'}
      </text>

      {/* Card 3: Synecology */}
      <rect x="214" y="150" width="192" height="46" rx="9" fill="#FFFFFF" stroke="#065F46" strokeWidth="1.4" />
      <rect x="220" y="156" width="24" height="34" rx="6" fill="#D1FAE5" />
      <text x="232" y="177" textAnchor="middle" fontSize="11" fontWeight="900" fill="#065F46">∞</text>
      <text x="251" y="166" fontSize="9.2" fontWeight="800" fill="#065F46">
        {ru ? 'Синэкология (сообщество)' : 'Синэкология (қауымдастық)'}
      </text>
      <text x="251" y="178" fontSize="7.6" fill="#334155">
        {ru ? '«Син» = вместе · разные виды' : '«Син» = бірге · барлық түрлер'}
      </text>
      <text x="251" y="189" fontSize="7.3" fill="#065F46" fontWeight="700">
        {ru ? 'Весь лес: волки, зайцы, травы' : 'Бүкіл орман: аң, құс, өсімдік'}
      </text>
    </svg>
  );
}

function artL1T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Биоценоз по Карлу Мёбиусу 1877: только живые организмы водоёма без неживых камней и воды'
          : 'Карл Мебиус бойынша биоценоз 1877: тек тірі ағзалар бірлестігі, өлі тас пен сусыз'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l1-t3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="l1-t3-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l1-t3-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Биоценоз — ТОЛЬКО ЖИВЫЕ соседи' : 'Биоценоз — ТЕК ТІРІ көршілер'}
      </text>
      <rect x="298" y="8" width="108" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="352" y="20" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#065F46">
        {ru ? 'К. Мёбиус · 1877' : 'К. Мебиус · 1877 ж.'}
      </text>

      {/* Main Living Community Pond Box */}
      <rect x="14" y="36" width="268" height="128" rx="12" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.6" />
      {/* Sky & Water backdrop */}
      <path d="M16 74 Q82 69 148 74 Q214 79 280 74 L280 152 Q280 162 270 162 L26 162 Q16 162 16 152 Z" fill="url(#l1-t3-water)" opacity="0.55" />

      {/* Gull in sky */}
      <path d="M108 52 Q116 44 124 52 Q132 44 140 52" fill="none" stroke="#0F241D" strokeWidth="2.2" strokeLinecap="round" />
      <text x="124" y="63" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#0F241D">
        {ru ? 'Чайка' : 'Шағала'}
      </text>

      {/* Aquatic plants / algae on left */}
      <path d="M36 156 Q31 130 40 105 M46 156 Q52 128 45 96 M56 156 Q62 135 55 112" fill="none" stroke="#0B7A53" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="42" cy="108" rx="5" ry="2.5" fill="#10B981" transform="rotate(-25 42 108)" />
      <ellipse cx="52" cy="120" rx="5" ry="2.5" fill="#10B981" transform="rotate(20 52 120)" />
      <text x="48" y="88" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#065F46">
        {ru ? 'Водоросли' : 'Балдыр'}
      </text>

      {/* Sazan fish in center */}
      <ellipse cx="148" cy="106" rx="22" ry="10" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" />
      <polygon points="126,106 116,98 116,114" fill="#D97706" />
      <circle cx="162" cy="103" r="2" fill="#0F241D" />
      <path d="M142 97 Q148 90 155 97" fill="#D97706" />
      <text x="148" y="125" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#92400E">
        {ru ? 'Сазан (рыба)' : 'Сазан балық'}
      </text>

      {/* Oyster bank (Möbius 1877 homage) + crustacean at bottom */}
      <ellipse cx="102" cy="148" rx="14" ry="7" fill="#E2E8F0" stroke="#475569" strokeWidth="1.2" />
      <ellipse cx="118" cy="151" rx="12" ry="6" fill="#CBD5E1" stroke="#475569" strokeWidth="1.2" />
      <text x="110" y="140" textAnchor="middle" fontSize="7" fontWeight="700" fill="#334155">
        {ru ? 'Устрицы' : 'Устрица'}
      </text>

      {/* Microbes magnifier inset on right inside pond */}
      <circle cx="238" cy="116" r="24" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.4" strokeDasharray="3 2" />
      <ellipse cx="231" cy="110" rx="5" ry="2.5" fill="#10B981" transform="rotate(-30 231 110)" />
      <circle cx="246" cy="113" r="3.5" fill="#0B7A53" />
      <ellipse cx="238" cy="124" rx="5.5" ry="2.5" fill="#059669" transform="rotate(20 238 124)" />
      <text x="238" y="148" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#065F46">
        {ru ? 'Микробы' : 'Микробтар'}
      </text>

      {/* Interdependence dashed arrows */}
      <path d="M64 110 Q95 95 120 105" fill="none" stroke="#0B7A53" strokeWidth="1.3" strokeDasharray="3 2" />
      <path d="M174 108 Q195 108 212 114" fill="none" stroke="#0B7A53" strokeWidth="1.3" strokeDasharray="3 2" />
      <path d="M134 65 Q143 80 148 93" fill="none" stroke="#0B7A53" strokeWidth="1.3" strokeDasharray="3 2" />

      {/* Right Column: YES Living vs NO Non-living */}
      <rect x="292" y="36" width="114" height="62" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.3" />
      <text x="349" y="51" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#065F46">
        {ru ? '✓ ВХОДИТ (живое)' : '✓ КІРЕДІ (тірі)'}
      </text>
      <text x="303" y="66" fontSize="7.7" fill="#0F241D">
        {ru ? '• Растения (флора)' : '• Өсімдіктер'}
      </text>
      <text x="303" y="78" fontSize="7.7" fill="#0F241D">
        {ru ? '• Животные (фауна)' : '• Жануарлар'}
      </text>
      <text x="303" y="90" fontSize="7.7" fill="#0F241D">
        {ru ? '• Микроорганизмы' : '• Микроағзалар'}
      </text>

      <rect x="292" y="106" width="114" height="58" rx="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.2" />
      <text x="349" y="121" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#991B1B">
        {ru ? '✕ НЕ входит' : '✕ КІРМЕЙДІ'}
      </text>
      <text x="349" y="135" textAnchor="middle" fontSize="7.6" fill="#7F1D1D">
        {ru ? 'Камни · Вода · Свет' : 'Тас · Су · Температура'}
      </text>
      <rect x="304" y="142" width="90" height="15" rx="7.5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="0.8" />
      <text x="349" y="152.5" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#991B1B">
        {ru ? 'Это уже биотоп!' : 'Олар — биотоп!'}
      </text>

      {/* Bottom Kazakhstan example */}
      <rect x="14" y="172" width="392" height="26" rx="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1" />
      <text x="210" y="188.5" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#0369A1">
        {ru
          ? 'Пример РК: водоросли, рачки, сазаны и чайки оз. Балхаш = биоценоз озера'
          : 'ҚР мысалы: Балқаш көліндегі балдыр, шаян, сазан мен құстар = көл биоценозы'}
      </text>
    </svg>
  );
}

function artL1T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Биотоп по Фридриху Далю 1903: абиотическое место обитания как квартира с климатом, светом, водой и почвой'
          : 'Фридрих Даль бойынша биотоп 1903: климат, жарық, су мен топырағы бар өлі орта пәтері'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l1-t4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="l1-t4-soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l1-t4-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Биотоп (topos = место) · Неживая сцена' : 'Биотоп (topos = орын) · Өлі орта мекені'}
      </text>
      <rect x="304" y="8" width="102" height="18" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
      <text x="355" y="20" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#B45309">
        {ru ? 'Ф. Даль · 1903' : 'Ф. Даль · 1903 ж.'}
      </text>

      {/* Main Abiotic Stage Box */}
      <rect x="14" y="36" width="268" height="128" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.6" />
      {/* Sky gradient inside */}
      <rect x="16" y="38" width="264" height="84" rx="10" fill="#E0F2FE" opacity="0.65" />

      {/* Sun (Light) */}
      <circle cx="52" cy="64" r="14" fill="#F59E0B" />
      <g stroke="#D97706" strokeWidth="1.8" strokeLinecap="round">
        <line x1="52" y1="43" x2="52" y2="47" />
        <line x1="52" y1="81" x2="52" y2="85" />
        <line x1="31" y1="64" x2="35" y2="64" />
        <line x1="69" y1="64" x2="73" y2="64" />
        <line x1="38" y1="50" x2="41" y2="53" />
        <line x1="63" y1="75" x2="66" y2="78" />
      </g>
      <text x="52" y="96" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#B45309">
        {ru ? 'Свет' : 'Жарық'}
      </text>

      {/* Thermometer (Temperature) */}
      <rect x="97" y="47" width="8" height="30" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.3" />
      <circle cx="101" cy="81" r="6.5" fill="#DC2626" />
      <rect x="99.5" y="57" width="3" height="22" fill="#DC2626" />
      <text x="101" y="97" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#991B1B">
        °C
      </text>

      {/* Wind/Air Swirls */}
      <path d="M132 58 Q148 52 162 58 Q170 61 164 66" fill="none" stroke="#0284C7" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M126 70 Q146 66 164 72" fill="none" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" />
      <text x="148" y="86" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#0369A1">
        {ru ? 'Климат / воздух' : 'Климат / ауа'}
      </text>

      {/* Rocky mountain slope + stream */}
      <polygon points="186,122 222,62 254,104 268,84 280,122" fill="#94A3B8" />
      <polygon points="222,62 213,78 230,78" fill="#F8FAFC" />
      <path d="M226 88 Q218 106 238 122 Q248 134 234 150" fill="none" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />
      <text x="242" y="64" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#334155">
        {ru ? 'Рельеф' : 'Рельеф'}
      </text>

      {/* Layered soil & rock bottom */}
      <path d="M16 122 L280 122 L280 153 Q280 162 270 162 L26 162 Q16 162 16 153 Z" fill="url(#l1-t4-soil)" opacity="0.88" />
      <path d="M16 142 Q90 138 170 144 Q230 147 280 141" fill="none" stroke="#FEF3C7" strokeWidth="1" strokeDasharray="4 3" />
      <text x="86" y="136" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Почва · песок · камни' : 'Топырақ · құм · тас'}
      </text>
      <text x="234" y="156" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#BAE6FD">
        {ru ? 'Вода / влага' : 'Су / ылғал'}
      </text>

      {/* Right Analogy Box: Apartment vs Tenants */}
      <rect x="292" y="36" width="114" height="128" rx="10" fill="#FFFFFF" stroke="#0F241D" strokeWidth="1.2" />
      <text x="349" y="52" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#0F241D">
        {ru ? 'Простая метафора' : 'Қарапайым теңеу'}
      </text>
      {/* Apartment Icon */}
      <rect x="321" y="60" width="56" height="36" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.3" />
      <polygon points="317,60 349,47 381,60" fill="#D97706" opacity="0.25" />
      <rect x="329" y="68" width="12" height="10" rx="1.5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <rect x="357" y="68" width="12" height="10" rx="1.5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <rect x="344" y="80" width="10" height="16" rx="1" fill="#B45309" />

      <rect x="299" y="104" width="100" height="24" rx="6" fill="#FEF3C7" />
      <text x="349" y="114.5" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#B45309">
        {ru ? 'Биотоп = квартира' : 'Биотоп = пәтер'}
      </text>
      <text x="349" y="124" textAnchor="middle" fontSize="6.9" fill="#78350F">
        {ru ? '(стены, тепло, свет)' : '(жылу, жарық, ауа)'}
      </text>

      <rect x="299" y="133" width="100" height="24" rx="6" fill="#ECFDF5" />
      <text x="349" y="143.5" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#065F46">
        {ru ? 'Биоценоз = жильцы' : 'Биоценоз = тұрғын'}
      </text>
      <text x="349" y="153" textAnchor="middle" fontSize="6.9" fill="#047857">
        {ru ? '(живые организмы)' : '(тірі ағзалар)'}
      </text>

      {/* Bottom Example */}
      <rect x="14" y="172" width="392" height="26" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="1" />
      <text x="210" y="188.5" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#92400E">
        {ru
          ? 'Пример: каменистый горный склон с ручьём или жаркий песок пустыни'
          : 'Мысал: құмды шөлдің ыстық ауасы, құмы мен аз жауыны — шөл биотопы'}
      </text>
    </svg>
  );
}

function artL1T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Диаграмма Эйлера: широкое понятие Экосистема Тенсли 1935 включает природный Биогеоценоз Сукачёва и искусственные системы'
          : 'Эйлер диаграммасы: Тенслидің кең Экожүйе ұғымы ішінде Сукачевтің табиғи Биогеоценозы орналасқан'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l1-t5-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="l1-t5-eco" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <linearGradient id="l1-t5-bgc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="100%" stopColor="#A7F3D0" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l1-t5-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Экосистема ⊃ Биогеоценоз · Отличие' : 'Экожүйе ⊃ Биогеоценоз · Айырмасы'}
      </text>
      <rect x="294" y="8" width="112" height="18" rx="9" fill="#0F241D" />
      <text x="350" y="20" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#A7F3D0">
        {ru ? '1935 · 1940-е гг.' : '1935 · 1940-жж.'}
      </text>

      {/* Outer Venn: ECOSYSTEM */}
      <rect x="14" y="34" width="392" height="132" rx="22" fill="url(#l1-t5-eco)" stroke="#0369A1" strokeWidth="1.8" />
      <text x="30" y="51" fontSize="9.3" fontWeight="800" fill="#0369A1">
        {ru ? 'ЭКОСИСТЕМА (А. Тенсли, 1935)' : 'ЭКОЖҮЙЕ (А. Тенсли, 1935)'}
      </text>
      <text x="30" y="63" fontSize="7.4" fill="#0C4A6E">
        {ru ? 'Любой масштаб · в т.ч. искусственные' : 'Кез келген өлшем · жасанды да кіреді'}
      </text>

      {/* Left inside Ecosystem ONLY: Aquarium + Flowerpot */}
      <rect x="26" y="72" width="134" height="82" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1" strokeDasharray="3 2" />
      {/* Aquarium */}
      <rect x="36" y="82" width="46" height="34" rx="4" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.4" />
      <path d="M37 91 Q59 87 81 91 L81 114 L37 114 Z" fill="#38BDF8" opacity="0.45" />
      <ellipse cx="62" cy="102" rx="7" ry="3.8" fill="#F59E0B" />
      <polygon points="55,102 51,99 51,105" fill="#D97706" />
      <path d="M44 114 Q42 103 46 96" fill="none" stroke="#0B7A53" strokeWidth="1.8" strokeLinecap="round" />
      <text x="59" y="128" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#0369A1">
        {ru ? 'Аквариум' : 'Аквариум'}
      </text>

      {/* Space greenhouse / Flowerpot */}
      <path d="M102 114 L106 102 L126 102 L130 114 Z" fill="#D97706" />
      <path d="M116 102 V88 M116 94 Q107 87 109 82 Q115 84 116 94 M116 91 Q125 84 123 79 Q117 81 116 91" fill="#10B981" stroke="#065F46" strokeWidth="1" />
      <path d="M97 104 A20 20 0 0 1 135 104" fill="none" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="2 2" />
      <text x="116" y="128" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#0369A1">
        {ru ? 'Горшок / МКС' : 'Құмыра / Ғарыш'}
      </text>

      <text x="93" y="145" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Только экосистема!' : 'Тек экожүйе ғана!'}
      </text>

      {/* Inner Nested Venn: NATURAL BIOGEOCENOSIS */}
      <rect x="172" y="45" width="222" height="110" rx="18" fill="url(#l1-t5-bgc)" stroke="#065F46" strokeWidth="2" />
      <text x="283" y="62" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#065F46">
        {ru ? 'БИОГЕОЦЕНОЗ (В.Н. Сукачёв)' : 'БИОГЕОЦЕНОЗ (В.Н. Сукачев)'}
      </text>
      <rect x="200" y="68" width="166" height="16" rx="8" fill="#065F46" />
      <text x="283" y="79" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#ECFDF5">
        {ru ? '= Биотоп + Биоценоз (природа)' : '= Биотоп + Биоценоз (табиғи)'}
      </text>

      {/* Natural Burabay / Ile-Alatau Forest vignette */}
      <path d="M186 132 L212 104 L236 124 L268 96 L300 132 Z" fill="#94A3B8" opacity="0.45" />
      {/* Spruce / Pine trees */}
      <polygon points="205,134 215,103 225,134" fill="#065F46" />
      <polygon points="222,134 234,96 246,134" fill="#0B7A53" />
      <polygon points="243,134 252,107 261,134" fill="#10B981" />
      <polygon points="314,134 324,104 334,134" fill="#0B7A53" />
      <polygon points="330,134 342,98 354,134" fill="#065F46" />
      {/* Stream between trees */}
      <path d="M266 135 Q283 125 304 135" fill="none" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
      <text x="283" y="148" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#065F46">
        {ru ? 'Лес Бурабая / Иле-Алатау (и то, и другое!)' : 'Іле Алатауы / Бурабай орманы (екеуі де!)'}
      </text>

      {/* Bottom Rule */}
      <rect x="14" y="173" width="392" height="25" rx="8" fill="#0F241D" />
      <text x="210" y="189" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FEF3C7">
        {ru
          ? 'Правило: каждый биогеоценоз — экосистема, но НЕ каждая экосистема — биогеоценоз!'
          : 'Ереже: әр биогеоценоз — экожүйе, бірақ әр экожүйе биогеоценоз ЕМЕС!'}
      </text>
    </svg>
  );
}

/* ============================================================================
 * LECTURE 2: Ecological Factors, Tolerance, Liebig, Shelford & Adaptations
 * ============================================================================ */

function artL2T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Три группы экологических факторов, действующих на организм: абиотические, биотические и антропогенные'
          : 'Ағзаға әсер ететін экологиялық факторлардың үш тобы: абиотикалық, биотикалық және антропогендік'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l2-t1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l2-t1-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? '3 группы экологических факторов' : 'Экологиялық факторлардың 3 тобы'}
      </text>
      <rect x="300" y="8" width="106" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="0.9" />
      <text x="353" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#065F46">
        {ru ? 'Варминг · Докучаев' : 'Варминг · Докучаев'}
      </text>

      {/* Left Card: Abiotic */}
      <rect x="14" y="38" width="126" height="100" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
      <rect x="14" y="38" width="126" height="22" rx="10" fill="#FEF3C7" />
      <text x="77" y="52.5" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#B45309">
        {ru ? '1. Абиотические' : '1. Абиотикалық'}
      </text>
      {/* Sun, Wind, Mountains icons */}
      <circle cx="42" cy="80" r="9" fill="#F59E0B" />
      <path d="M62 77 Q74 72 84 77 M60 84 Q74 80 86 85" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
      <polygon points="97,89 109,70 122,89" fill="#94A3B8" />
      <text x="77" y="106" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F241D">
        {ru ? '«А-» = НЕживая природа' : '«А-» = ТІРІ ЕМЕС табиғат'}
      </text>
      <text x="77" y="118" textAnchor="middle" fontSize="7.1" fill="#475569">
        {ru ? 'Свет · засуха · рельеф' : 'Аптап ыстық · жел · жер'}
      </text>
      <text x="77" y="130" textAnchor="middle" fontSize="7.1" fill="#B45309" fontWeight="700">
        {ru ? 'Температура, почва' : 'Климат, топырақ'}
      </text>

      {/* Center Target: Organism (Steppe plant + wildlife) */}
      <circle cx="210" cy="88" r="35" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="2.2" />
      {/* Steppe plant */}
      <path d="M210 112 V72" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M210 96 Q196 90 194 81 Q204 82 210 93 Z" fill="#10B981" />
      <path d="M210 88 Q224 82 226 73 Q216 74 210 85 Z" fill="#059669" />
      <circle cx="210" cy="69" r="5" fill="#F59E0B" />
      <rect x="179" y="114" width="62" height="15" rx="7.5" fill="#0F241D" />
      <text x="210" y="124.5" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#A7F3D0">
        {ru ? 'ОРГАНИЗМ' : 'АҒЗА'}
      </text>

      {/* Converging arrows */}
      <path d="M142 88 H170 M165 83 L171 88 L165 93" fill="none" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M278 88 H250 M255 83 L249 88 L255 93" fill="none" stroke="#0B7A53" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M210 152 V132 M205 137 L210 131 L215 137" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right Card: Biotic */}
      <rect x="280" y="38" width="126" height="100" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <rect x="280" y="38" width="126" height="22" rx="10" fill="#ECFDF5" />
      <text x="343" y="52.5" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#065F46">
        {ru ? '2. Биотические' : '2. Биотикалық'}
      </text>
      {/* Locust + Wolf head + Bacteria icons */}
      <ellipse cx="308" cy="81" rx="9" ry="4" fill="#10B981" stroke="#065F46" strokeWidth="1" />
      <path d="M304 78 L299 72 M311 81 L317 75" stroke="#065F46" strokeWidth="1.2" />
      {/* Wolf silhouette */}
      <polygon points="335,88 340,74 344,79 349,74 353,88 344,91" fill="#475569" />
      {/* Microbe */}
      <circle cx="378" cy="81" r="7" fill="#D1FAE5" stroke="#0B7A53" strokeWidth="1.2" strokeDasharray="2 1.5" />
      <circle cx="378" cy="81" r="2.5" fill="#065F46" />
      <text x="343" y="106" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F241D">
        {ru ? 'Живые соседи' : 'Тірі ағзалар әсері'}
      </text>
      <text x="343" y="118" textAnchor="middle" fontSize="7.1" fill="#475569">
        {ru ? 'Саранча · хищники' : 'Шегіртке · қасқыр'}
      </text>
      <text x="343" y="130" textAnchor="middle" fontSize="7.1" fill="#065F46" fontWeight="700">
        {ru ? 'Паразиты, микробы' : 'Микробтар, бәсеке'}
      </text>

      {/* Bottom Wide Card: Anthropogenic */}
      <rect x="44" y="153" width="332" height="47" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.4" />
      <rect x="44" y="153" width="124" height="47" rx="10" fill="#FEE2E2" />
      <text x="106" y="172" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#991B1B">
        {ru ? '3. Антропогенные' : '3. Антропогендік'}
      </text>
      <text x="106" y="186" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#7F1D1D">
        {ru ? '«Антропо» = человек' : '«Антропо» = адам'}
      </text>
      {/* Factory + Tractor icons */}
      <rect x="180" y="172" width="18" height="17" rx="1.5" fill="#475569" />
      <rect x="183" y="162" width="5" height="10" fill="#334155" />
      <circle cx="189" cy="159" r="3" fill="#94A3B8" />
      {/* Tractor */}
      <rect x="210" y="174" width="16" height="11" rx="2" fill="#DC2626" />
      <rect x="217" y="166" width="8" height="8" rx="1" fill="#991B1B" />
      <circle cx="213" cy="186" r="3.5" fill="#0F241D" />
      <circle cx="224" cy="185" r="5" fill="#0F241D" />
      <text x="242" y="173" fontSize="7.9" fontWeight="700" fill="#0F241D">
        {ru ? 'Вырубка, заводы, распашка' : 'Зауыт, мал жаю, мұнай өндіру'}
      </text>
      <text x="242" y="187" fontSize="7.3" fill="#475569">
        {ru ? 'Хозяйственное давление людей' : 'Адамның табиғатқа әсері'}
      </text>
    </svg>
  );
}

function artL2T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Колоколообразная кривая толерантности и зона оптимума: гибель, стресс, оптимум, стресс, гибель'
          : 'Толеранттылық қоңырау қисығы және оптимум аумағы: өлу, стресс, оптимум, стресс, өлу'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l2-t2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <clipPath id="l2-t2-bell-clip">
          <path d="M40 148 C96 148, 128 50, 210 50 C292 50, 324 148, 380 148 L380 148 L40 148 Z" />
        </clipPath>
      </defs>

      <rect width="420" height="210" fill="url(#l2-t2-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Толерантность и Зона оптимума' : 'Толеранттылық және Оптимум аумағы'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="349" y="20" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#065F46">
        {ru ? 'В. Шелфорд · 1913' : 'В. Шелфорд · 1913 ж.'}
      </text>

      {/* Background zone columns under plot */}
      <rect x="34" y="42" width="54" height="106" fill="#FEE2E2" opacity="0.55" />
      <rect x="88" y="42" width="66" height="106" fill="#FEF3C7" opacity="0.6" />
      <rect x="154" y="42" width="112" height="106" fill="#D1FAE5" opacity="0.7" />
      <rect x="266" y="42" width="66" height="106" fill="#FEF3C7" opacity="0.6" />
      <rect x="332" y="42" width="54" height="106" fill="#FEE2E2" opacity="0.55" />

      {/* Saturated colored fill inside bell curve */}
      <g clipPath="url(#l2-t2-bell-clip)">
        <rect x="34" y="42" width="54" height="106" fill="#EF4444" opacity="0.35" />
        <rect x="88" y="42" width="66" height="106" fill="#F59E0B" opacity="0.4" />
        <rect x="154" y="42" width="112" height="106" fill="#10B981" opacity="0.48" />
        <rect x="266" y="42" width="66" height="106" fill="#F59E0B" opacity="0.4" />
        <rect x="332" y="42" width="54" height="106" fill="#EF4444" opacity="0.35" />
      </g>

      {/* Dashed zone dividers */}
      <g stroke="#64748B" strokeWidth="0.9" strokeDasharray="3 2">
        <line x1="88" y1="42" x2="88" y2="148" />
        <line x1="154" y1="42" x2="154" y2="148" />
        <line x1="266" y1="42" x2="266" y2="148" />
        <line x1="332" y1="42" x2="332" y2="148" />
      </g>

      {/* Bell curve stroke */}
      <path
        d="M40 148 C96 148, 128 50, 210 50 C292 50, 324 148, 380 148"
        fill="none"
        stroke="#0F241D"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Axes */}
      <line x1="34" y1="148" x2="394" y2="148" stroke="#0F241D" strokeWidth="1.6" />
      <line x1="34" y1="148" x2="34" y2="38" stroke="#0F241D" strokeWidth="1.6" />
      <polygon points="394,148 387,144 387,152" fill="#0F241D" />
      <polygon points="34,38 30,45 38,45" fill="#0F241D" />

      {/* Y-axis label */}
      <text x="20" y="96" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#475569" transform="rotate(-90 20 96)">
        {ru ? 'Активность жизни' : 'Тіршілік белсенділігі'}
      </text>

      {/* Zone labels */}
      <text x="61" y="62" textAnchor="middle" fontSize="8" fontWeight="800" fill="#991B1B">
        {ru ? 'ГИБЕЛЬ' : 'ӨЛУ'}
      </text>
      <text x="61" y="74" textAnchor="middle" fontSize="7.2" fill="#7F1D1D">−60°C</text>

      <text x="121" y="62" textAnchor="middle" fontSize="8" fontWeight="800" fill="#B45309">
        {ru ? 'СТРЕСС' : 'СТРЕСС'}
      </text>
      <text x="121" y="74" textAnchor="middle" fontSize="7.2" fill="#92400E">−20°C</text>

      {/* Peak OPTIMUM pill */}
      <rect x="166" y="78" width="88" height="32" rx="8" fill="#065F46" />
      <text x="210" y="92" textAnchor="middle" fontSize="9" fontWeight="900" fill="#FFFFFF">
        {ru ? 'ОПТИМУМ' : 'ОПТИМУМ'}
      </text>
      <text x="210" y="104" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#A7F3D0">
        {ru ? '+20…+24°C (комфорт)' : '+20…+24°C (алтын орта)'}
      </text>

      <text x="299" y="62" textAnchor="middle" fontSize="8" fontWeight="800" fill="#B45309">
        {ru ? 'СТРЕСС' : 'СТРЕСС'}
      </text>
      <text x="299" y="74" textAnchor="middle" fontSize="7.2" fill="#92400E">+42°C</text>

      <text x="359" y="62" textAnchor="middle" fontSize="8" fontWeight="800" fill="#991B1B">
        {ru ? 'ГИБЕЛЬ' : 'ӨЛУ'}
      </text>
      <text x="359" y="74" textAnchor="middle" fontSize="7.2" fill="#7F1D1D">&gt;55°C</text>

      {/* Min/Max critical dots */}
      <circle cx="88" cy="148" r="3.5" fill="#DC2626" />
      <circle cx="332" cy="148" r="3.5" fill="#DC2626" />
      <text x="88" y="161" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#991B1B">min</text>
      <text x="332" y="161" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#991B1B">max</text>
      <text x="210" y="161" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#065F46">
        {ru ? 'Интенсивность фактора →' : 'Фактор қарқындылығы →'}
      </text>

      {/* Bottom Tolerance Corridor Bracket */}
      <path d="M88 169 V176 H332 V169" fill="none" stroke="#0B7A53" strokeWidth="1.8" />
      <rect x="114" y="179" width="192" height="22" rx="11" fill="#0F241D" />
      <text x="210" y="193" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#A7F3D0">
        {ru ? '◄━━ ДИАПАЗОН ТОЛЕРАНТНОСТИ ━━►' : '◄━━ ТОЛЕРАНТТЫЛЫҚ ДӘЛІЗІ ━━►'}
      </text>
    </svg>
  );
}

function artL2T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Сравнение эврибионта волка с широким диапазоном выносливости и стенобионта горной форели с узким диапазоном'
          : 'Кең ауытқуға төзімді эврибионт қасқыр мен тар жағдайдағы стенобионт форель балығын салыстыру'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l2-t3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="l2-t3-wide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l2-t3-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Эврибионт vs Стенобионт' : 'Эврибионт және Стенобионт'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.9" />
      <text x="349" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#B45309">
        {ru ? 'К. Мёбиус · XIX в.' : 'К. Мебиус · XIX ғ.'}
      </text>

      {/* LEFT PANEL: EURYBIONT (Wolf) */}
      <rect x="14" y="36" width="190" height="162" rx="12" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.6" />
      <rect x="14" y="36" width="190" height="26" rx="12" fill="#ECFDF5" />
      <text x="109" y="53" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#065F46">
        {ru ? 'ЭВРИБИОНТ (широкий)' : 'ЭВРИБИОНТ (кең)'}
      </text>

      {/* Wolf vector illustration */}
      <g transform="translate(55, 68)">
        {/* Habitat icons: snowflake left, sun right */}
        <text x="-32" y="18" fontSize="11" fill="#0284C7">❄</text>
        <circle cx="122" cy="14" r="6" fill="#F59E0B" />
        {/* Stylized standing wolf */}
        <path
          d="M20 46 L26 24 L38 22 L68 20 L80 10 L86 4 L88 12 L97 16 L95 21 L85 24 L82 46 L76 46 L75 33 L42 33 L39 46 L33 46 L34 34 L25 46 Z"
          fill="#475569"
        />
        {/* Tail */}
        <path d="M26 26 Q10 29 8 40" fill="none" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="88" cy="15" r="1.4" fill="#FEF3C7" />
      </g>

      <text x="109" y="128" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#0F241D">
        {ru ? 'Волк · Ворона — «универсал»' : 'Қасқыр · Қарға — «универсал»'}
      </text>

      {/* Wide Tolerance Gauge */}
      <rect x="24" y="138" width="170" height="16" rx="8" fill="#E2E8F0" />
      <rect x="28" y="140" width="162" height="12" rx="6" fill="url(#l2-t3-wide)" />
      <text x="109" y="149" textAnchor="middle" fontSize="7.6" fontWeight="900" fill="#FFFFFF">
        −40°C  ◄━━━━━━━━━►  +40°C
      </text>

      <text x="109" y="170" textAnchor="middle" fontSize="7.5" fill="#065F46" fontWeight="700">
        {ru ? 'Тундра, лес, степь и пустыня' : 'Қазақстанның шөлі де, тауы да'}
      </text>
      <text x="109" y="184" textAnchor="middle" fontSize="7.2" fill="#475569">
        {ru ? '«Эври-» = широко (выживальщик)' : '«Эври-» = кең (төзімді сарбаз)'}
      </text>

      {/* VS badge */}
      <circle cx="210" cy="116" r="11" fill="#0F241D" />
      <text x="210" y="119.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FEF3C7">VS</text>

      {/* RIGHT PANEL: STENOBIONT (Mountain Trout) */}
      <rect x="216" y="36" width="190" height="162" rx="12" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.6" />
      <rect x="216" y="36" width="190" height="26" rx="12" fill="#E0F2FE" />
      <text x="311" y="53" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#0369A1">
        {ru ? 'СТЕНОБИОНТ (узкий)' : 'СТЕНОБИОНТ (тар)'}
      </text>

      {/* Clear mountain stream + Trout */}
      <rect x="234" y="70" width="154" height="44" rx="10" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1" />
      <path d="M242 82 Q265 77 288 82 M334 104 Q358 99 380 104" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
      {/* Trout silhouette */}
      <ellipse cx="312" cy="92" rx="28" ry="10.5" fill="#0284C7" />
      <polygon points="284,92 271,82 271,102" fill="#0369A1" />
      <path d="M304 82 Q314 75 322 82" fill="#0369A1" />
      <circle cx="330" cy="89" r="2.2" fill="#FFFFFF" />
      <circle cx="330.6" cy="89" r="1.1" fill="#0F241D" />
      {/* O2 bubbles */}
      <circle cx="348" cy="85" r="2.5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="0.9" />
      <circle cx="355" cy="79" r="1.8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="0.9" />
      <text x="366" y="88" fontSize="7.4" fontWeight="800" fill="#0369A1">O₂</text>

      <text x="311" y="128" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#0F241D">
        {ru ? 'Горная форель — «неженка»' : 'Тау форелі — «ерке, нәзік түр»'}
      </text>

      {/* Narrow Pinched Gauge */}
      <rect x="226" y="138" width="170" height="16" rx="8" fill="#FEE2E2" />
      <rect x="285" y="140" width="52" height="12" rx="5" fill="#0284C7" />
      <line x1="284" y1="136" x2="284" y2="156" stroke="#DC2626" strokeWidth="2.2" />
      <line x1="338" y1="136" x2="338" y2="156" stroke="#DC2626" strokeWidth="2.2" />
      <text x="311" y="149" textAnchor="middle" fontSize="7.4" fontWeight="900" fill="#FFFFFF">
        +4…+14°C
      </text>
      <text x="255" y="149" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#DC2626">✕</text>
      <text x="367" y="149" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#DC2626">✕</text>

      <text x="311" y="170" textAnchor="middle" fontSize="7.5" fill="#0369A1" fontWeight="700">
        {ru ? 'Только холодная чистая вода' : 'Тек таза әрі суық тау суы'}
      </text>
      <text x="311" y="184" textAnchor="middle" fontSize="7.2" fill="#475569">
        {ru ? '«Стено-» = стены (узкие рамки)' : '«Стено-» = тар шеңбер'}
      </text>
    </svg>
  );
}

function artL2T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Бочка Либиха 1840: вода выливается через самую короткую доску дефицитного азота'
          : 'Либих бөшкесі 1840: су ең қысқа тақтай — жетіспейтін азот деңгейінен ағып кетеді'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l2-t4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="l2-t4-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id="l2-t4-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l2-t4-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Закон минимума · «Бочка Либиха»' : 'Минимум заңы · «Либих бөшкесі»'}
      </text>
      <rect x="296" y="8" width="110" height="18" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
      <text x="351" y="20" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#B45309">
        {ru ? 'Ю. Либих · 1840 г.' : 'Ю. Либих · 1840 ж.'}
      </text>

      {/* Water surface behind staves at level y=108 */}
      <rect x="38" y="108" width="144" height="50" fill="url(#l2-t4-water)" opacity="0.55" />

      {/* Wooden Barrel Staves (uneven heights) */}
      {/* Stave 1: H2O (tall) */}
      <rect x="34" y="46" width="23" height="114" rx="2" fill="url(#l2-t4-wood)" stroke="#78350F" strokeWidth="1" />
      <text x="45.5" y="64" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#FEF3C7">H₂O</text>

      {/* Stave 2: Light (very tall) */}
      <rect x="58" y="40" width="23" height="120" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="1" />
      <text x="69.5" y="57" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#FEF3C7">
        {ru ? 'Свет' : 'Жар.'}
      </text>

      {/* Stave 3: Heat (tall) */}
      <rect x="82" y="48" width="23" height="112" rx="2" fill="url(#l2-t4-wood)" stroke="#78350F" strokeWidth="1" />
      <text x="93.5" y="65" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#FEF3C7">t°C</text>

      {/* Stave 4: P (medium-tall) */}
      <rect x="106" y="58" width="23" height="102" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="1" />
      <text x="117.5" y="74" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FEF3C7">P</text>

      {/* Stave 5: K (medium) */}
      <rect x="130" y="66" width="23" height="94" rx="2" fill="url(#l2-t4-wood)" stroke="#78350F" strokeWidth="1" />
      <text x="141.5" y="82" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FEF3C7">K</text>

      {/* Stave 6: SHORTEST STAVE = N (Nitrogen) */}
      <rect x="154" y="108" width="24" height="52" rx="2" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.4" />
      <text x="166" y="128" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#FFFFFF">N</text>
      <text x="166" y="140" textAnchor="middle" fontSize="6.7" fontWeight="800" fill="#FEE2E2">MIN!</text>

      {/* Stave 7: Ca (tall right edge) */}
      <rect x="179" y="54" width="21" height="106" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="1" />
      <text x="189.5" y="71" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#FEF3C7">Ca</text>

      {/* Two Iron Barrel Hoops */}
      <rect x="31" y="114" width="172" height="7" rx="3" fill="#334155" />
      <rect x="31" y="146" width="172" height="7" rx="3" fill="#334155" />

      {/* Water Spilling Over Short N Stave! */}
      <path
        d="M156 108 Q166 99 178 106 Q198 112 212 135 Q218 148 220 158"
        fill="none"
        stroke="url(#l2-t4-water)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M161 107 Q174 103 189 114" fill="none" stroke="#E0F2FE" strokeWidth="1.6" strokeLinecap="round" />
      {/* Splash puddle */}
      <ellipse cx="218" cy="160" rx="18" ry="5" fill="#38BDF8" opacity="0.75" />
      <circle cx="206" cy="147" r="2.2" fill="#0284C7" />
      <circle cx="227" cy="150" r="1.8" fill="#0284C7" />

      {/* Water ceiling dashed line */}
      <line x1="20" y1="108" x2="236" y2="108" stroke="#0369A1" strokeWidth="1.4" strokeDasharray="4 2" />
      <rect x="150" y="83" width="84" height="17" rx="8.5" fill="#DC2626" />
      <text x="192" y="94.5" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Уровень урожая ↓' : 'Өнім шегі (ағып кетті)'}
      </text>

      {/* Right Explanatory Card */}
      <rect x="242" y="40" width="164" height="122" rx="11" fill="#FFFFFF" stroke="#0F241D" strokeWidth="1.2" />
      <text x="324" y="57" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Правило слабого звена' : 'Ең осал буын ережесі'}
      </text>

      {/* Wheat icon */}
      <path d="M262 114 V74" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="258" cy="82" rx="3" ry="5" fill="#F59E0B" transform="rotate(-25 258 82)" />
      <ellipse cx="266" cy="82" rx="3" ry="5" fill="#F59E0B" transform="rotate(25 266 82)" />
      <ellipse cx="258" cy="92" rx="3" ry="5" fill="#F59E0B" transform="rotate(-25 258 92)" />
      <ellipse cx="266" cy="92" rx="3" ry="5" fill="#F59E0B" transform="rotate(25 266 92)" />

      <text x="278" y="78" fontSize="7.7" fontWeight="700" fill="#065F46">
        {ru ? '✓ Свет, H₂O, тепло — много' : '✓ Жарық, су, жылу — мол'}
      </text>
      <text x="278" y="92" fontSize="7.7" fontWeight="800" fill="#DC2626">
        {ru ? '✕ Азот (N) — в дефиците' : '✕ Азот (N) — жетіспейді'}
      </text>
      <text x="278" y="106" fontSize="7.3" fill="#475569">
        {ru ? 'Сколько воды ни лей —' : 'Қанша су құйсаң да —'}
      </text>
      <text x="278" y="117" fontSize="7.3" fill="#475569">
        {ru ? 'утечёт через короткую!' : 'ең қысқасынан ағады!'}
      </text>

      <rect x="252" y="130" width="144" height="23" rx="7" fill="#FEE2E2" stroke="#DC2626" strokeWidth="0.9" />
      <text x="324" y="144.5" textAnchor="middle" fontSize="7.7" fontWeight="800" fill="#991B1B">
        {ru ? 'Либих = только МИНИМУМ!' : 'Либих = тек МИНИМУМ!'}
      </text>

      {/* Bottom Summary */}
      <rect x="14" y="173" width="392" height="25" rx="8" fill="#0F241D" />
      <text x="210" y="189" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#FEF3C7">
        {ru
          ? 'Рост и урожай ограничивает тот ресурс, которого меньше всего (слабое звено)'
          : 'Өсім мен өнімділікті ең аз мөлшердегі (тапшы) фактор анықтайды'}
      </text>
    </svg>
  );
}

function artL2T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Закон толерантности Шелфорда 1913: губителен не только минимум (засуха), но и максимум (перелив)'
          : 'Шелфордтың толеранттылық заңы 1913: тек минимум (құрғақшылық) емес, максимум (артық су) да өлтіреді'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l2-t5-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#FEE2E2" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l2-t5-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Закон Шелфорда · Губит и ПЕРЕБОР!' : 'Шелфорд заңы · АРТЫҚТЫҚ та өлтіреді!'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="349" y="20" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#991B1B">
        {ru ? 'В. Шелфорд · 1913' : 'В. Шелфорд · 1913 ж.'}
      </text>

      {/* Left Panel: MINIMUM (Drought) */}
      <rect x="14" y="38" width="116" height="122" rx="10" fill="#FFFBEB" stroke="#DC2626" strokeWidth="1.4" />
      <rect x="26" y="45" width="92" height="17" rx="8.5" fill="#DC2626" />
      <text x="72" y="56.5" textAnchor="middle" fontSize="7.7" fontWeight="800" fill="#FFFFFF">
        {ru ? 'МИНИМУМ (мало)' : 'МИНИМУМ (аз)'}
      </text>
      {/* Dry cracked earth + wilted plant */}
      <rect x="24" y="114" width="96" height="16" rx="3" fill="#D97706" opacity="0.6" />
      <path d="M40 114 L46 123 L39 129 M84 114 L78 122 L87 129" stroke="#78350F" strokeWidth="1.3" fill="none" />
      <path d="M72 114 Q70 94 56 96" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="54" cy="100" rx="6" ry="3" fill="#B45309" transform="rotate(35 54 100)" />
      <text x="72" y="142" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#991B1B">
        {ru ? 'Без воды → засох' : 'Сусыз → қурайды'}
      </text>
      <text x="72" y="153" textAnchor="middle" fontSize="7" fill="#78350F">
        {ru ? '(это знал и Либих)' : '(Либих айтқан)'}
      </text>

      {/* Center Panel: OPTIMUM */}
      <rect x="142" y="38" width="136" height="122" rx="10" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.8" />
      <rect x="162" y="45" width="96" height="17" rx="8.5" fill="#0B7A53" />
      <text x="210" y="56.5" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'ОПТИМУМ (норма)' : 'ОПТИМУМ (қалыпты)'}
      </text>
      {/* Bell curve subtle overlay */}
      <path d="M150 124 Q210 56 270 124" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="3 2" />
      {/* Healthy blooming plant */}
      <rect x="158" y="114" width="104" height="16" rx="3" fill="#78350F" opacity="0.75" />
      <path d="M210 114 V78" stroke="#065F46" strokeWidth="3" strokeLinecap="round" />
      <path d="M210 100 Q193 92 191 82 Q204 83 210 96 Z" fill="#10B981" />
      <path d="M210 94 Q227 86 229 76 Q216 77 210 90 Z" fill="#059669" />
      <circle cx="210" cy="75" r="6" fill="#F59E0B" />
      {/* Gentle raindrop */}
      <path d="M178 78 Q182 84 178 88 Q174 84 178 78 Z" fill="#0284C7" />
      <text x="210" y="142" textAnchor="middle" fontSize="7.9" fontWeight="800" fill="#065F46">
        {ru ? 'В меру → расцвет!' : 'Қалыпты → жайқалады!'}
      </text>
      <text x="210" y="153" textAnchor="middle" fontSize="7" fill="#047857">
        {ru ? 'Лучший рост и урожай' : 'Ең жақсы өсу аймағы'}
      </text>

      {/* Right Panel: MAXIMUM (Flooded Excess!) */}
      <rect x="290" y="38" width="116" height="122" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
      <rect x="298" y="45" width="100" height="17" rx="8.5" fill="#991B1B" />
      <text x="348" y="56.5" textAnchor="middle" fontSize="7.6" fontWeight="900" fill="#FEF3C7">
        {ru ? 'МАКСИМУМ (перебор!)' : 'МАКСИМУМ (артық!)'}
      </text>
      {/* Flooded water box + drowning roots */}
      <rect x="300" y="92" width="96" height="38" rx="4" fill="#0369A1" opacity="0.65" />
      <path d="M300 94 Q324 89 348 94 Q372 99 396 94" fill="none" stroke="#BAE6FD" strokeWidth="2" />
      <path d="M348 112 V82 Q358 84 360 90" fill="none" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
      {/* Rotting roots */}
      <path d="M348 112 L338 125 M348 112 L349 127 M348 112 L359 124" stroke="#7F1D1D" strokeWidth="1.8" />
      <text x="348" y="142" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#991B1B">
        {ru ? 'Перелив → гниение!' : 'Батып → тамыр шіриді!'}
      </text>
      <text x="348" y="153" textAnchor="middle" fontSize="7" fontWeight="700" fill="#7F1D1D">
        {ru ? 'Нет O₂ → гибель' : 'Оттек жоқ → өледі'}
      </text>

      {/* Bottom Comparison Strip */}
      <rect x="14" y="170" width="176" height="28" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.1" />
      <text x="102" y="187.5" textAnchor="middle" fontSize="8" fontWeight="800" fill="#B45309">
        {ru ? 'Либих (1840): только MIN' : 'Либих (1840): тек MIN'}
      </text>

      <path d="M193 184 H212 M207 180 L213 184 L207 188" fill="none" stroke="#0F241D" strokeWidth="1.8" strokeLinecap="round" />

      <rect x="216" y="170" width="190" height="28" rx="8" fill="#0F241D" />
      <text x="311" y="187.5" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#A7F3D0">
        {ru ? 'Шелфорд (1913): MIN + MAX!' : 'Шелфорд (1913): MIN + MAX!'}
      </text>
    </svg>
  );
}

function artL2T6(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Три пути адаптации к холоду: активный (волк), анабиоз (спячка медведя), миграция (перелётные птицы) и акклиматизация'
          : 'Суыққа бейімделудің үш жолы: белсенді (қасқыр), анабиоз (аю ұйқысы), миграция (құстар) және акклиматизация'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l2-t6-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#FAFDFB" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l2-t6-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? '3 стратегии выживания в мороз' : 'Суыққа бейімделудің 3 жолы'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1" />
      <text x="349" y="20" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#0369A1">
        {ru ? 'В. Прейер · 1873 г.' : 'В. Прейер · 1873 ж.'}
      </text>

      {/* Card 1: Active (Warm-blooded wolf/fox) */}
      <rect x="14" y="38" width="124" height="122" rx="11" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
      <rect x="14" y="38" width="124" height="22" rx="11" fill="#ECFDF5" />
      <text x="76" y="52.5" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#065F46">
        {ru ? '1. Активный путь' : '1. Белсенді жол'}
      </text>
      {/* Fox/Wolf with inner heat flame */}
      <circle cx="76" cy="91" r="24" fill="#ECFDF5" />
      <polygon points="56,104 64,78 72,85 80,78 88,104" fill="#D97706" />
      <polygon points="62,104 72,94 82,104" fill="#FEF3C7" />
      {/* Heat spark badge */}
      <rect x="94" y="70" width="34" height="16" rx="8" fill="#FEE2E2" stroke="#DC2626" strokeWidth="0.9" />
      <text x="111" y="81" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#DC2626">38°C</text>
      <text x="76" y="130" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Волк / Лиса' : 'Қасқыр / Түлкі'}
      </text>
      <text x="76" y="142" textAnchor="middle" fontSize="7.1" fill="#475569">
        {ru ? 'Теплокровные · густой мех' : 'Жылы қанды · қалың тон'}
      </text>
      <text x="76" y="153" textAnchor="middle" fontSize="7" fontWeight="700" fill="#0B7A53">
        {ru ? 'Греются энергией АТФ' : 'Дене жылуын сақтайды'}
      </text>

      {/* Card 2: Passive / Anabiosis (Hibernating bear) */}
      <rect x="148" y="38" width="124" height="122" rx="11" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
      <rect x="148" y="38" width="124" height="22" rx="11" fill="#EDE9FE" />
      <text x="210" y="52.5" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#6D28D9">
        {ru ? '2. Анабиоз (пауза)' : '2. Анабиоз (пассив)'}
      </text>
      {/* Snowy den + sleeping bear */}
      <path d="M168 110 A42 32 0 0 1 252 110 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.3" />
      <ellipse cx="210" cy="102" rx="22" ry="12" fill="#78350F" />
      <circle cx="228" cy="100" r="8" fill="#92400E" />
      <circle cx="224" cy="93" r="3" fill="#78350F" />
      <text x="234" y="81" fontSize="9" fontWeight="900" fill="#7C3AED">Zzz</text>
      <text x="210" y="130" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Тянь-Шаньский медведь' : 'Тянь-Шань аюы'}
      </text>
      <text x="210" y="142" textAnchor="middle" fontSize="7.1" fill="#475569">
        {ru ? '«Скрытая жизнь» · спячка' : '«Жасырын тіршілік»'}
      </text>
      <text x="210" y="153" textAnchor="middle" fontSize="7" fontWeight="700" fill="#6D28D9">
        {ru ? 'Замедление обмена' : 'Қысқы ұйқы (пауза)'}
      </text>

      {/* Card 3: Avoidance / Migration (Flamingos/Birds) */}
      <rect x="282" y="38" width="124" height="122" rx="11" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
      <rect x="282" y="38" width="124" height="22" rx="11" fill="#E0F2FE" />
      <text x="344" y="52.5" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#0369A1">
        {ru ? '3. Миграция (побег)' : '3. Миграция (қашу)'}
      </text>
      {/* Warm southern sun + flying V-flock */}
      <circle cx="384" cy="79" r="10" fill="#F59E0B" />
      <path d="M298 92 Q305 84 312 92 Q319 84 326 92" fill="none" stroke="#0369A1" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M324 83 Q330 76 336 83 Q342 76 348 83" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
      <path d="M316 104 Q322 97 328 104 Q334 97 340 104" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
      <path d="M300 112 L370 92" stroke="#D97706" strokeWidth="1.4" strokeDasharray="3 2" />
      <polygon points="373,91 365,89 367,96" fill="#D97706" />
      <text x="344" y="130" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Фламинго Коргалжына' : 'Қорғалжын қоқиқазы'}
      </text>
      <text x="344" y="142" textAnchor="middle" fontSize="7.1" fill="#475569">
        {ru ? 'Улетают в тёплые края' : 'Жылы елдерге ұшу'}
      </text>
      <text x="344" y="153" textAnchor="middle" fontSize="7" fontWeight="700" fill="#0369A1">
        {ru ? 'Путь избегания' : 'Қолайсыз ортадан қашу'}
      </text>

      {/* Bottom Strip: Acclimatization */}
      <rect x="14" y="170" width="392" height="29" rx="8" fill="#0F241D" />
      <rect x="22" y="175" width="114" height="19" rx="9.5" fill="#0B7A53" />
      <text x="79" y="187.5" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'АККЛИМАТИЗАЦИЯ' : 'АККЛИМАТИЗАЦИЯ'}
      </text>
      <text x="148" y="188" fontSize="8.1" fontWeight="700" fill="#A7F3D0">
        {ru
          ? 'Постепенное привыкание к климату ( −5° → −15° → −25° )'
          : 'Жаңа ауа райына біртіндеп үйрену ( −5° → −15° → −25° )'}
      </text>
    </svg>
  );
}

/* ============================================================================
 * LECTURE 3: Populations, Ranges, Metrics, Biotic Interactions & Laws
 * ============================================================================ */

function artL3T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Популяция сайгаков Бетпак-Далы и отдельная популяция Устюрта: один вид на одной территории со свободным скрещиванием'
          : 'Бетпақдала мен Үстірттегі ақбөкен популяциялары: бір аумақта еркін шағылысатын бір түр даралары'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l3-t1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l3-t1-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Популяция = ОДИН вид + ОДНА территория' : 'Популяция = БІР түр + БІР аумақ'}
      </text>
      <rect x="288" y="8" width="118" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="347" y="20" textAnchor="middle" fontSize="8.1" fontWeight="800" fill="#065F46">
        {ru ? 'В. Иогансен · 1903' : 'В. Иогансен · 1903 ж.'}
      </text>

      {/* Population 1: Betpak-Dala Steppe Circle */}
      <ellipse cx="142" cy="104" rx="122" ry="62" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="2" strokeDasharray="6 3" />
      <rect x="64" y="34" width="156" height="17" rx="8.5" fill="#0B7A53" />
      <text x="142" y="45.5" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Популяция №1 · Бетпак-Дала' : '№1 популяция · Бетпақдала'}
      </text>

      {/* 4 identical Saiga antelope icons inside Betpak-Dala */}
      {[
        { x: 64, y: 80 },
        { x: 162, y: 74 },
        { x: 96, y: 122 },
        { x: 194, y: 118 },
      ].map((p, idx) => (
        <g key={idx} transform={`translate(${p.x}, ${p.y})`}>
          {/* Body */}
          <ellipse cx="14" cy="12" rx="12" ry="6" fill="#D97706" />
          {/* Legs */}
          <line x1="6" y1="17" x2="5" y2="27" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="10" y1="17" x2="10" y2="27" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="18" y1="17" x2="18" y2="27" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="22" y1="17" x2="23" y2="27" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
          {/* Neck & distinctive Saiga curved nose */}
          <path d="M23 9 L27 2 L32 4 Q34 8 30 10 L24 10 Z" fill="#B45309" />
          {/* Lyre horns */}
          <path d="M26 2 L24 -5 M28 2 L29 -5" stroke="#78350F" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      ))}

      {/* Gene-flow bidirectional arrows between Saigas */}
      <g stroke="#065F46" strokeWidth="1.4" fill="none">
        <path d="M100 88 Q130 78 156 84" strokeDasharray="3 2" />
        <path d="M128 128 Q158 136 188 128" strokeDasharray="3 2" />
        <path d="M168 102 L124 118" strokeDasharray="3 2" />
      </g>
      <rect x="92" y="147" width="102" height="15" rx="7.5" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="0.9" />
      <text x="143" y="157.5" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#065F46">
        {ru ? '⇄ Общий генофонд' : '⇄ Еркін шағылысу'}
      </text>

      {/* Geographic Barrier Divider */}
      <line x1="274" y1="42" x2="274" y2="164" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
      <rect x="256" y="96" width="36" height="16" rx="8" fill="#E2E8F0" />
      <text x="274" y="107" textAnchor="middle" fontSize="6.9" fontWeight="800" fill="#475569">
        {ru ? 'Барьер' : 'Шекара'}
      </text>

      {/* Population 2: Ustyurt Circle */}
      <ellipse cx="348" cy="104" rx="58" ry="54" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.8" strokeDasharray="5 3" />
      <rect x="297" y="40" width="102" height="17" rx="8.5" fill="#0369A1" />
      <text x="348" y="51.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#FFFFFF">
        {ru ? '№2 · Устюрт' : '№2 · Үстірт'}
      </text>
      {/* 2 Saigas in Ustyurt */}
      {[
        { x: 318, y: 78 },
        { x: 344, y: 112 },
      ].map((p, idx) => (
        <g key={idx} transform={`translate(${p.x}, ${p.y})`}>
          <ellipse cx="12" cy="10" rx="10" ry="5" fill="#D97706" />
          <line x1="6" y1="14" x2="6" y2="23" stroke="#92400E" strokeWidth="1.6" />
          <line x1="18" y1="14" x2="18" y2="23" stroke="#92400E" strokeWidth="1.6" />
          <path d="M19 8 L23 2 L27 4 Q28 7 25 9 L20 9 Z" fill="#B45309" />
          <path d="M22 2 L21 -4 M24 2 L25 -4" stroke="#78350F" strokeWidth="1.2" />
        </g>
      ))}
      <text x="348" y="148" textAnchor="middle" fontSize="7" fontWeight="700" fill="#0369A1">
        {ru ? 'Другая популяция' : 'Бөлек популяция'}
      </text>

      {/* Bottom Exam Trap Check */}
      <rect x="14" y="173" width="190" height="25" rx="7" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="109" y="189" textAnchor="middle" fontSize="7.7" fontWeight="800" fill="#065F46">
        {ru ? '✓ Только сайгаки вместе = популяция' : '✓ Тек ақбөкендер = популяция'}
      </text>

      <rect x="214" y="173" width="192" height="25" rx="7" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="310" y="189" textAnchor="middle" fontSize="7.7" fontWeight="800" fill="#991B1B">
        {ru ? '✕ Сайгак + волк = уже биоценоз!' : '✕ Қоян + түлкі = әртүрлі түр (емес!)'}
      </text>
    </svg>
  );
}

function artL3T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Три типа ареала на картах мира: космополит (муха везде), убиквист (волк в разных биомах) и эндемик (пингвин в одном регионе)'
          : 'Ареалдың үш түрі: космополит (үй шыбыны бүкіл әлемде), убиквист (қасқыр) және эндемик (пингвин бір аймақта)'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l3-t2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l3-t2-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Ареал: Космополит · Убиквист · Эндемик' : 'Ареал: Космополит · Убиквист · Эндемик'}
      </text>
      <rect x="290" y="8" width="116" height="18" rx="9" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="348" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0369A1">
        {ru ? 'О. Декандоль · 1820' : 'О. Декандоль · 1820'}
      </text>

      {/* CARD 1: COSMOPOLITAN */}
      <rect x="14" y="36" width="124" height="162" rx="11" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
      <rect x="14" y="36" width="124" height="22" rx="11" fill="#ECFDF5" />
      <text x="76" y="50.5" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#065F46">
        {ru ? 'КОСМОПОЛИТ' : 'КОСМОПОЛИТ'}
      </text>

      {/* World map oval - ALL continents green */}
      <ellipse cx="76" cy="92" rx="50" ry="27" fill="#E0F2FE" stroke="#0B7A53" strokeWidth="1.2" />
      <path d="M40 82 Q52 74 58 84 Q54 96 48 106 Q41 96 40 82 Z" fill="#10B981" />
      <path d="M66 75 Q92 70 112 81 Q108 93 92 94 Q78 92 70 86 Z" fill="#059669" />
      <path d="M72 91 Q84 92 86 105 Q76 112 70 102 Z" fill="#10B981" />
      <ellipse cx="106" cy="105" rx="8" ry="5" fill="#10B981" />

      {/* Housefly mini icon */}
      <ellipse cx="76" cy="137" rx="6" ry="4" fill="#0F241D" />
      <ellipse cx="71" cy="133" rx="6" ry="2.5" fill="#BAE6FD" stroke="#0369A1" strokeWidth="0.8" transform="rotate(-28 71 133)" />
      <ellipse cx="81" cy="133" rx="6" ry="2.5" fill="#BAE6FD" stroke="#0369A1" strokeWidth="0.8" transform="rotate(28 81 133)" />

      <text x="76" y="156" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0F241D">
        {ru ? 'Комнатная муха' : 'Бөлме шыбыны'}
      </text>
      <text x="76" y="169" textAnchor="middle" fontSize="7.2" fill="#065F46" fontWeight="700">
        {ru ? '«Гражданин мира»' : '«Әлем азаматы»'}
      </text>
      <text x="76" y="182" textAnchor="middle" fontSize="7" fill="#475569">
        {ru ? 'Почти на всей Земле' : 'Барлық континентте'}
      </text>

      {/* CARD 2: UBIQUIST */}
      <rect x="148" y="36" width="124" height="162" rx="11" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
      <rect x="148" y="36" width="124" height="22" rx="11" fill="#E0F2FE" />
      <text x="210" y="50.5" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#0369A1">
        {ru ? 'УБИКВИСТ' : 'УБИКВИСТ'}
      </text>

      {/* World map oval - Broad varied biomes shaded */}
      <ellipse cx="210" cy="92" rx="50" ry="27" fill="#F1F5F9" stroke="#0284C7" strokeWidth="1.2" />
      <path d="M174 82 Q186 74 192 84 Q188 94 180 96 Z" fill="#0284C7" />
      <path d="M200 75 Q226 70 246 81 Q242 93 224 94 Q212 91 204 86 Z" fill="#0369A1" />
      <path d="M206 94 Q216 95 218 106 Q210 110 205 102 Z" fill="#CBD5E1" />
      <ellipse cx="240" cy="105" rx="7" ry="4" fill="#CBD5E1" />

      {/* Wolf head mini icon */}
      <polygon points="200,143 204,129 208,134 212,134 216,129 220,143 210,147" fill="#475569" />
      <circle cx="207" cy="138" r="1.2" fill="#FEF3C7" />
      <circle cx="213" cy="138" r="1.2" fill="#FEF3C7" />

      <text x="210" y="156" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0F241D">
        {ru ? 'Волк' : 'Қасқыр'}
      </text>
      <text x="210" y="169" textAnchor="middle" fontSize="7.2" fill="#0369A1" fontWeight="700">
        {ru ? 'Широкий универсал' : 'Кез келген ортаға сіңеді'}
      </text>
      <text x="210" y="182" textAnchor="middle" fontSize="7" fill="#475569">
        {ru ? 'Лес, степь, тундра, горы' : 'Орман, дала, тау, тундра'}
      </text>

      {/* CARD 3: ENDEMIC */}
      <rect x="282" y="36" width="124" height="162" rx="11" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.5" />
      <rect x="282" y="36" width="124" height="22" rx="11" fill="#FEE2E2" />
      <text x="344" y="50.5" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#991B1B">
        {ru ? 'ЭНДЕМИК' : 'ЭНДЕМИК'}
      </text>

      {/* World map oval - All grey EXCEPT tiny glowing red zone */}
      <ellipse cx="344" cy="92" rx="50" ry="27" fill="#F1F5F9" stroke="#DC2626" strokeWidth="1.2" />
      <path d="M308 82 Q320 74 326 84 Q322 96 316 104 Z" fill="#CBD5E1" />
      <path d="M334 75 Q360 70 380 81 Q376 92 358 93 Z" fill="#CBD5E1" />
      <path d="M340 92 Q350 93 352 104 Q344 109 339 101 Z" fill="#CBD5E1" />
      {/* Tiny Antarctic endemic glowing zone */}
      <ellipse cx="344" cy="113" rx="18" ry="4.5" fill="#DC2626" />
      <circle cx="344" cy="113" r="8" fill="#DC2626" opacity="0.22" />

      {/* Penguin mini icon */}
      <ellipse cx="344" cy="138" rx="6.5" ry="9" fill="#0F241D" />
      <ellipse cx="344" cy="140" rx="4" ry="6.2" fill="#FFFFFF" />
      <polygon points="344,132 349,134 344,135" fill="#F59E0B" />

      <text x="344" y="156" textAnchor="middle" fontSize="7.7" fontWeight="800" fill="#0F241D">
        {ru ? 'Пингвин · Касп. тюлень' : 'Пингвин · Каспий итбалығы'}
      </text>
      <text x="344" y="169" textAnchor="middle" fontSize="7.2" fill="#DC2626" fontWeight="700">
        {ru ? '«Местный уникум»' : 'Тек 1 «туған жер»'}
      </text>
      <text x="344" y="182" textAnchor="middle" fontSize="7" fill="#475569">
        {ru ? 'Только 1 узкий регион!' : 'Басқа жерде кездеспейді!'}
      </text>
    </svg>
  );
}

function artL3T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Статические показатели как фотография (численность, плотность, структура) и динамические как видео во времени (рождаемость, смертность, рост)'
          : 'Статикалық көрсеткіштер (фотосурет: саны, тығыздығы, құрылымы) және динамикалық көрсеткіштер (видео: туу, өлу, өсу)'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l3-t3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l3-t3-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Метрики популяции: Фото vs Видео' : 'Популяция өлшемі: Фото және Видео'}
      </text>
      <rect x="288" y="8" width="118" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="0.9" />
      <text x="347" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#065F46">
        {ru ? 'Лотка · Пирл · 1920-е' : 'Лотка · Пирл · 1920-жж.'}
      </text>

      {/* LEFT CARD: STATIC (Camera Snapshot) */}
      <rect x="14" y="36" width="190" height="162" rx="12" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.6" />
      <rect x="14" y="36" width="190" height="25" rx="12" fill="#E0F2FE" />
      <text x="109" y="52" textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#0369A1">
        {ru ? 'СТАТИКА = ФОТО сейчас' : 'СТАТИКА = ФОТО (дәл қазір)'}
      </text>

      {/* Camera Icon + 1 km2 density grid */}
      <rect x="28" y="72" width="48" height="34" rx="6" fill="#0F241D" />
      <rect x="42" y="67" width="20" height="7" rx="2" fill="#334155" />
      <circle cx="52" cy="89" r="10" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="52" cy="89" r="4" fill="#0369A1" />

      {/* Density Grid 1 km2 */}
      <rect x="92" y="70" width="96" height="40" rx="6" fill="#F8FAFC" stroke="#0284C7" strokeWidth="1.1" />
      <line x1="124" y1="70" x2="124" y2="110" stroke="#CBD5E1" strokeWidth="0.9" />
      <line x1="156" y1="70" x2="156" y2="110" stroke="#CBD5E1" strokeWidth="0.9" />
      <line x1="92" y1="90" x2="188" y2="90" stroke="#CBD5E1" strokeWidth="0.9" />
      {/* Dots representing 4 foxes in 1 km2 */}
      <circle cx="108" cy="80" r="3.5" fill="#D97706" />
      <circle cx="140" cy="82" r="3.5" fill="#D97706" />
      <circle cx="172" cy="99" r="3.5" fill="#D97706" />
      <circle cx="112" cy="100" r="3.5" fill="#D97706" />
      <text x="140" y="121" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#0369A1">
        {ru ? '4 лисы / 1 км² (срез)' : '4 түлкі / 1 км² (тығыздық)'}
      </text>

      {/* 3 Static Metrics Pills */}
      <rect x="24" y="130" width="170" height="17" rx="5" fill="#E0F2FE" />
      <text x="109" y="141.5" textAnchor="middle" fontSize="7.7" fontWeight="800" fill="#0C4A6E">
        {ru ? '• Численность (N) · Плотность' : '• Саны (N) · Тығыздығы'}
      </text>
      <rect x="24" y="151" width="170" height="17" rx="5" fill="#F1F5F9" />
      <text x="109" y="162.5" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#334155">
        {ru ? '• Половая и возрастная структура' : '• Жас-жыныс және кеңістік құрылымы'}
      </text>
      <text x="109" y="186" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0369A1">
        {ru ? 'Ключ: «прямо сейчас» (без времени)' : 'Кілт: «осы сәтте» (уақытсыз)'}
      </text>

      {/* RIGHT CARD: DYNAMIC (Film + Clock) */}
      <rect x="216" y="36" width="190" height="162" rx="12" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.6" />
      <rect x="216" y="36" width="190" height="25" rx="12" fill="#ECFDF5" />
      <text x="311" y="52" textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#065F46">
        {ru ? 'ДИНАМИКА = ВИДЕО (Δt)' : 'ДИНАМИКА = ВИДЕО (Δt)'}
      </text>

      {/* Clock Icon */}
      <circle cx="252" cy="89" r="18" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="2" />
      <line x1="252" y1="89" x2="252" y2="78" stroke="#0F241D" strokeWidth="2" strokeLinecap="round" />
      <line x1="252" y1="89" x2="262" y2="93" stroke="#0B7A53" strokeWidth="2" strokeLinecap="round" />
      <circle cx="252" cy="89" r="2" fill="#0F241D" />

      {/* Growth Sparkline + Birth/Death Arrows */}
      <rect x="282" y="70" width="112" height="40" rx="6" fill="#F8FAFC" stroke="#0B7A53" strokeWidth="1.1" />
      <path d="M290 103 L312 96 L334 88 L358 84 L384 75" fill="none" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" />
      <text x="304" y="83" fontSize="7.5" fontWeight="900" fill="#0B7A53">+20 ↑</text>
      <text x="364" y="103" fontSize="7.3" fontWeight="800" fill="#DC2626">−5 ↓</text>
      <text x="338" y="121" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#065F46">
        {ru ? '+15% / год (процесс)' : 'Биыл +20 күшік (1 жылда)'}
      </text>

      {/* 3 Dynamic Metrics Pills */}
      <rect x="226" y="130" width="170" height="17" rx="5" fill="#ECFDF5" />
      <text x="311" y="141.5" textAnchor="middle" fontSize="7.7" fontWeight="800" fill="#065F46">
        {ru ? '• Рождаемость (+) · Смертность (−)' : '• Туу (+) · Өлу (−)'}
      </text>
      <rect x="226" y="151" width="170" height="17" rx="5" fill="#F1F5F9" />
      <text x="311" y="162.5" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#334155">
        {ru ? '• Скорость роста популяции (ΔN/Δt)' : '• Популяция өсу жылдамдығы'}
      </text>
      <text x="311" y="186" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0B7A53">
        {ru ? 'Ключ: «за единицу времени»!' : 'Кілт: «бірлік уақытта»!'}
      </text>
    </svg>
  );
}

function artL3T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Баланс биотического потенциала (педаль газа размножения) и сопротивления среды (тормоз: хищники, холод, нехватка еды)'
          : 'Биотикалық потенциал (газ педалі — көбею) мен ортаның қарсылығы (тормоз — жыртқыш, суық, тамақ тапшылығы) тепе-теңдігі'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l3-t4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="50%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#FEE2E2" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l3-t4-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Биотический потенциал vs Сопротивление среды' : 'Биотикалық потенциал және Орта қарсылығы'}
      </text>
      <rect x="304" y="8" width="102" height="18" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.9" />
      <text x="355" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#B45309">
        {ru ? 'Р. Чэпмен · 1928' : 'Р. Чэпмен · 1928 ж.'}
      </text>

      {/* LEFT: GAS PEDAL (Biotic Potential) */}
      <rect x="14" y="38" width="134" height="122" rx="11" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.6" />
      <rect x="24" y="45" width="114" height="20" rx="10" fill="#0B7A53" />
      <text x="81" y="58" textAnchor="middle" fontSize="8.2" fontWeight="900" fill="#FFFFFF">
        {ru ? 'ГАЗ ↑ Потенциал' : 'ГАЗ ↑ Потенциал'}
      </text>
      {/* Pedal visual */}
      <rect x="36" y="75" width="24" height="36" rx="5" fill="#10B981" stroke="#065F46" strokeWidth="1.3" transform="rotate(-12 48 93)" />
      <line x1="42" y1="84" x2="54" y2="82" stroke="#ECFDF5" strokeWidth="1.6" />
      <line x1="43" y1="92" x2="55" y2="90" stroke="#ECFDF5" strokeWidth="1.6" />
      <line x1="45" y1="100" x2="57" y2="98" stroke="#ECFDF5" strokeWidth="1.6" />
      {/* Exponential reproduction dots */}
      <text x="102" y="85" textAnchor="middle" fontSize="8" fontWeight="900" fill="#065F46">2 → 8 → 64</text>
      <path d="M74 108 Q96 104 128 74" fill="none" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="130,72 122,74 127,80" fill="#10B981" />

      <text x="81" y="130" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0F241D">
        {ru ? 'Стремление плодиться' : 'Шексіз көбеюге ұмтылу'}
      </text>
      <text x="81" y="143" textAnchor="middle" fontSize="7.1" fill="#475569">
        {ru ? 'Мухи, мыши: макс. потомство' : 'Шыбын, тышқан: өте тез'}
      </text>

      {/* CENTER: BALANCE DIAL */}
      <circle cx="210" cy="99" r="40" fill="#FFFFFF" stroke="#0F241D" strokeWidth="2" />
      <path d="M180 105 A30 30 0 0 1 210 70" fill="none" stroke="#10B981" strokeWidth="7" strokeLinecap="round" />
      <path d="M210 70 A30 30 0 0 1 240 105" fill="none" stroke="#DC2626" strokeWidth="7" strokeLinecap="round" />
      {/* Needle upright in balance */}
      <line x1="210" y1="104" x2="210" y2="75" stroke="#0F241D" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="210" cy="104" r="5" fill="#0F241D" />
      <text x="210" y="124" textAnchor="middle" fontSize="8" fontWeight="900" fill="#065F46">
        {ru ? 'БАЛАНС (K)' : 'ТЕПЕ-ТЕҢДІК'}
      </text>

      {/* Opposing force arrows */}
      <path d="M150 99 H166 M161 94 L167 99 L161 104" fill="none" stroke="#0B7A53" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M270 99 H254 M259 94 L253 99 L259 104" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />

      {/* RIGHT: BRAKE PEDAL (Environmental Resistance) */}
      <rect x="272" y="38" width="134" height="122" rx="11" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.6" />
      <rect x="282" y="45" width="114" height="20" rx="10" fill="#DC2626" />
      <text x="339" y="58" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">
        {ru ? 'ТОРМОЗ ↓ Среда' : 'ТОРМОЗ ↓ Қарсылық'}
      </text>

      {/* 3 Resistance badges inside */}
      <rect x="284" y="72" width="110" height="21" rx="6" fill="#FEE2E2" />
      <text x="339" y="85.5" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#991B1B">
        {ru ? '🦉 Хищники и болезни' : '🦉 Жыртқыш пен ауру'}
      </text>
      <rect x="284" y="98" width="110" height="21" rx="6" fill="#E0F2FE" />
      <text x="339" y="111.5" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0369A1">
        {ru ? '❄ Зима, мороз, засуха' : '❄ Суық, қыс, қуаңшылық'}
      </text>
      <rect x="284" y="124" width="110" height="21" rx="6" fill="#FEF3C7" />
      <text x="339" y="137.5" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#B45309">
        {ru ? '🌾 Дефицит пищи и мест' : '🌾 Тамақ пен орын бітуі'}
      </text>

      {/* Bottom Exam Cue */}
      <rect x="14" y="172" width="392" height="27" rx="8" fill="#0F241D" />
      <text x="210" y="189" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#A7F3D0">
        {ru
          ? 'Без сопротивления → взрывная экспонента Лотки; с сопротивлением → плато у ёмкости K'
          : 'Қарсылық болмаса → Лотки экспонентасы; бар болса → K сыйымдылығында тұрақталады'}
      </text>
    </svg>
  );
}

function artL3T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Шесть типов биотических связей по таблице Одума: нейтрализм 0 0, аменсализм минус 0, комменсализм плюс 0, мутуализм плюс плюс, хищничество плюс минус, конкуренция минус минус'
          : 'Биотикалық байланыстардың алты түрі: бейтараптылық 0 0, аменсализм минус 0, комменсализм плюс 0, мутуализм плюс плюс, жыртқыштық плюс минус, бәсекелестік минус минус'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l3-t5-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l3-t5-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Биотические связи · Таблица (+ / – / 0)' : 'Биотикалық байланыстар · 1-кесте (+ / – / 0)'}
      </text>
      <rect x="304" y="8" width="102" height="18" rx="9" fill="#0F241D" />
      <text x="355" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#A7F3D0">
        {ru ? 'Ю. Одум · 1953' : 'Ю. Одум · 1953 ж.'}
      </text>

      {/* ROW 1 */}
      {/* 1. Neutralism (0 0) */}
      <rect x="14" y="34" width="126" height="78" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.3" />
      <rect x="92" y="40" width="42" height="17" rx="8.5" fill="#E2E8F0" />
      <text x="113" y="51.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#334155">0  0</text>
      <text x="22" y="51.5" fontSize="8.3" fontWeight="800" fill="#334155">
        {ru ? 'Нейтрализм' : 'Бейтараптық'}
      </text>
      {/* Two separate circles not touching */}
      <circle cx="52" cy="74" r="9" fill="#CBD5E1" />
      <circle cx="96" cy="74" r="9" fill="#CBD5E1" />
      <line x1="66" y1="74" x2="82" y2="74" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="2 2" />
      <text x="77" y="96" textAnchor="middle" fontSize="7.2" fill="#475569">
        {ru ? 'Белка и лось в лесу' : 'Бір-біріне әсер жоқ'}
      </text>
      <text x="77" y="106" textAnchor="middle" fontSize="6.8" fill="#64748B">
        {ru ? 'Обоим всё равно' : 'Екеуіне де бәрібір'}
      </text>

      {/* 2. Amensalism (- 0) */}
      <rect x="147" y="34" width="126" height="78" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.4" />
      <rect x="225" y="40" width="42" height="17" rx="8.5" fill="#FEE2E2" />
      <text x="246" y="51.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#DC2626">–  0</text>
      <text x="155" y="51.5" fontSize="8.3" fontWeight="800" fill="#991B1B">
        {ru ? 'Аменсализм' : 'Аменсализм'}
      </text>
      {/* Big tree shading tiny grass */}
      <circle cx="202" cy="69" r="12" fill="#065F46" />
      <rect x="200" y="79" width="4" height="12" fill="#78350F" />
      <ellipse cx="222" cy="89" rx="13" ry="3.5" fill="#94A3B8" opacity="0.55" />
      <path d="M220 90 L220 84 M224 90 L225 85" stroke="#DC2626" strokeWidth="1.4" />
      <text x="210" y="99" textAnchor="middle" fontSize="7.1" fontWeight="700" fill="#991B1B">
        {ru ? 'Дуб затеняет траву' : 'Ағаш шөпті көлеңкелейді'}
      </text>
      <text x="210" y="108" textAnchor="middle" fontSize="6.8" fill="#64748B">
        {ru ? '«А-» = минус одному!' : '«А-» = біріне зиян (– 0)'}
      </text>

      {/* 3. Commensalism (+ 0) */}
      <rect x="280" y="34" width="126" height="78" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.4" />
      <rect x="358" y="40" width="42" height="17" rx="8.5" fill="#E0F2FE" />
      <text x="379" y="51.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#0369A1">+  0</text>
      <text x="288" y="51.5" fontSize="8" fontWeight="800" fill="#0369A1">
        {ru ? 'Комменсализм' : 'Комменсализм'}
      </text>
      {/* Shark + tiny remora fish */}
      <path d="M312 77 Q335 66 364 77 Q338 84 312 77 Z" fill="#475569" />
      <polygon points="334,71 340,63 344,71" fill="#334155" />
      <ellipse cx="338" cy="84" rx="7" ry="2.4" fill="#0284C7" />
      <text x="343" y="98" textAnchor="middle" fontSize="7.1" fontWeight="700" fill="#0369A1">
        {ru ? 'Акула + прилипала' : 'Акула + жабысқақ балық'}
      </text>
      <text x="343" y="108" textAnchor="middle" fontSize="6.8" fill="#64748B">
        {ru ? 'Одному +, другому 0' : 'Біріне +, екіншісіне 0'}
      </text>

      {/* ROW 2 */}
      {/* 4. Mutualism / Symbiosis (+ +) */}
      <rect x="14" y="120" width="126" height="78" rx="10" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.6" />
      <rect x="92" y="126" width="42" height="17" rx="8.5" fill="#0B7A53" />
      <text x="113" y="137.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#FFFFFF">+  +</text>
      <text x="22" y="137.5" fontSize="8.3" fontWeight="800" fill="#065F46">
        {ru ? 'Мутуализм' : 'Мутуализм'}
      </text>
      {/* Flower + Bee */}
      <circle cx="58" cy="164" r="7" fill="#F59E0B" />
      <circle cx="58" cy="154" r="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.7" />
      <circle cx="67" cy="164" r="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.7" />
      <circle cx="49" cy="164" r="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.7" />
      {/* Bee */}
      <ellipse cx="94" cy="160" rx="8" ry="5" fill="#F59E0B" stroke="#0F241D" strokeWidth="1" />
      <line x1="92" y1="155" x2="92" y2="165" stroke="#0F241D" strokeWidth="1.5" />
      <line x1="96" y1="155" x2="96" y2="165" stroke="#0F241D" strokeWidth="1.5" />
      <text x="77" y="184" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#065F46">
        {ru ? 'Пчела + цветок (симбиоз)' : 'Ара + гүл (симбиоз)'}
      </text>
      <text x="77" y="193" textAnchor="middle" fontSize="6.8" fill="#047857">
        {ru ? 'Выгодно ОБОИМ!' : 'ЕКЕУІНЕ ДЕ пайдалы!'}
      </text>

      {/* 5. Predation / Parasitism (+ -) */}
      <rect x="147" y="120" width="126" height="78" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
      <rect x="225" y="126" width="42" height="17" rx="8.5" fill="#FEF3C7" />
      <text x="246" y="137.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#B45309">+  –</text>
      <text x="155" y="137.5" fontSize="7.8" fontWeight="800" fill="#B45309">
        {ru ? 'Хищник / Паразит' : 'Жыртқыш / Паразит'}
      </text>
      {/* Wolf chasing hare arrow */}
      <circle cx="182" cy="162" r="10" fill="#475569" />
      <text x="182" y="165" textAnchor="middle" fontSize="8" fontWeight="900" fill="#A7F3D0">+</text>
      <path d="M196 162 H222 M217 158 L223 162 L217 166" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
      <circle cx="236" cy="162" r="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.2" />
      <text x="236" y="165" textAnchor="middle" fontSize="9" fontWeight="900" fill="#DC2626">–</text>
      <text x="210" y="184" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#0F241D">
        {ru ? 'Волк и заяц · клещ' : 'Қасқыр мен қоян · кене'}
      </text>
      <text x="210" y="193" textAnchor="middle" fontSize="6.8" fill="#64748B">
        {ru ? 'Выгода за счёт жертвы' : 'Біріне +, екіншісіне –'}
      </text>

      {/* 6. Competition (- -) */}
      <rect x="280" y="120" width="126" height="78" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
      <rect x="358" y="126" width="42" height="17" rx="8.5" fill="#DC2626" />
      <text x="379" y="137.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#FFFFFF">–  –</text>
      <text x="288" y="137.5" fontSize="8.2" fontWeight="800" fill="#991B1B">
        {ru ? 'Конкуренция' : 'Бәсекелестік'}
      </text>
      {/* Opposing clash arrows */}
      <circle cx="316" cy="162" r="9" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.3" />
      <text x="316" y="165" textAnchor="middle" fontSize="9" fontWeight="900" fill="#DC2626">–</text>
      <text x="343" y="166" textAnchor="middle" fontSize="11" fontWeight="900" fill="#DC2626">⚡</text>
      <circle cx="370" cy="162" r="9" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.3" />
      <text x="370" y="165" textAnchor="middle" fontSize="9" fontWeight="900" fill="#DC2626">–</text>
      <text x="343" y="184" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#991B1B">
        {ru ? 'Борьба за 1 ресурс' : '1 ресурсқа таласу'}
      </text>
      <text x="343" y="193" textAnchor="middle" fontSize="6.9" fontWeight="800" fill="#7F1D1D">
        {ru ? 'ВСЕГДА вред ОБОИМ!' : 'ЫЛҒИ ЕКЕУІНЕ ДЕ – –!'}
      </text>
    </svg>
  );
}

function artL3T6(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Уравнение Лотки и логистическая кривая с потолком K, разделение ниш по закону Гаузе и эффект группы у овец'
          : 'Лотки теңдеуі мен K орта сыйымдылығы, Гаузе заңы бойынша ниша бөлу және қойлардағы топтық эффект'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l3-t6-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l3-t6-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Лотка (K) · Закон Гаузе · Эффект группы' : 'Лотки (K) · Гаузе заңы · Топтық эффект'}
      </text>
      <rect x="296" y="8" width="110" height="18" rx="9" fill="#0F241D" />
      <text x="351" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#A7F3D0">
        {ru ? '1925 · 1934 гг.' : '1925 · 1934 жж.'}
      </text>

      {/* LEFT HALF: Lotka J-curve vs Logistic S-curve hitting K */}
      <rect x="14" y="34" width="206" height="166" rx="11" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="117" y="49" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#0F241D">
        {ru ? 'Рост популяции и потолок K' : 'Популяция өсуі және K шегі'}
      </text>

      {/* Chart Axes */}
      <line x1="34" y1="158" x2="206" y2="158" stroke="#0F241D" strokeWidth="1.4" />
      <line x1="34" y1="158" x2="34" y2="58" stroke="#0F241D" strokeWidth="1.4" />
      <text x="26" y="65" fontSize="8" fontWeight="800" fill="#0F241D">N</text>
      <text x="200" y="168" fontSize="8" fontWeight="800" fill="#0F241D">T</text>

      {/* Carrying capacity K dashed line */}
      <line x1="34" y1="88" x2="204" y2="88" stroke="#0369A1" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="128" y="70" width="76" height="15" rx="7.5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="166" y="80.5" textAnchor="middle" fontSize="7.3" fontWeight="900" fill="#0369A1">
        {ru ? 'K = ёмкость' : 'K = сыйымдылық'}
      </text>

      {/* Red J-curve (Lotka unbounded) */}
      <path d="M36 156 Q82 154 102 122 Q116 96 122 58" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="4 2" />
      <text x="80" y="72" fontSize="7.4" fontWeight="800" fill="#DC2626">J: dN/dT=ηN</text>

      {/* Emerald S-curve (Logistic bounded by K) */}
      <path d="M36 156 C78 156, 98 92, 198 91" fill="none" stroke="#0B7A53" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="114" y="102" width="90" height="16" rx="5" fill="#ECFDF5" />
      <text x="159" y="113" textAnchor="middle" fontSize="7.1" fontWeight="800" fill="#065F46">
        S: ηN(K−N)/K
      </text>

      {/* Bottom formula summary inside chart card */}
      <rect x="22" y="174" width="190" height="19" rx="6" fill="#0F241D" />
      <text x="117" y="186.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#FEF3C7">
        {ru ? 'K = макс. ёмкость среды (на тесте!)' : 'K = ортаның сыйымдылығы (тест!)'}
      </text>

      {/* TOP-RIGHT: GAUSE'S LAW (Niche Partitioning) */}
      <rect x="228" y="34" width="178" height="78" rx="11" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.4" />
      <text x="317" y="48" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#0369A1">
        {ru ? 'Закон Гаузе (1934) · Ниши' : 'Гаузе заңы (1934) · Ниша бөлу'}
      </text>

      {/* Tree canopy + soil split */}
      <rect x="256" y="72" width="7" height="24" fill="#78350F" />
      <circle cx="259" cy="66" r="14" fill="#10B981" />
      <rect x="236" y="94" width="54" height="8" rx="2" fill="#B45309" opacity="0.7" />
      {/* Bird 1 in canopy */}
      <circle cx="268" cy="60" r="3.5" fill="#0369A1" />
      <polygon points="271,60 276,59 271,62" fill="#F59E0B" />
      {/* Bird 2 on soil */}
      <circle cx="278" cy="89" r="3.5" fill="#DC2626" />
      <polygon points="281,89 286,91 281,92" fill="#F59E0B" />

      <text x="344" y="64" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#0369A1">
        {ru ? 'Птица 1: ветки' : '1-құс: ағаш басы'}
      </text>
      <text x="344" y="77" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#DC2626">
        {ru ? 'Птица 2: почва' : '2-құс: топырақ'}
      </text>
      <rect x="296" y="84" width="102" height="20" rx="6" fill="#ECFDF5" />
      <text x="347" y="96.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="#065F46">
        {ru ? 'Разные ниши → живут!' : 'Бөлек ниша → сыйысады!'}
      </text>

      {/* BOTTOM-RIGHT: GROUP EFFECT (Sheep ECG) */}
      <rect x="228" y="120" width="178" height="80" rx="11" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
      <text x="317" y="134" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#B45309">
        {ru ? 'Эффект группы (одиночка vs стадо)' : 'Топтық эффект (жалғыз vs отар)'}
      </text>

      {/* Alone stressed sheep */}
      <rect x="236" y="141" width="76" height="51" rx="7" fill="#FEE2E2" />
      <ellipse cx="264" cy="158" rx="10" ry="6" fill="#FFFFFF" stroke="#991B1B" strokeWidth="1" />
      <circle cx="274" cy="156" r="3.5" fill="#475569" />
      {/* Fast jagged ECG */}
      <path d="M242 175 L250 175 L254 166 L258 182 L262 167 L266 181 L270 166 L274 175 L306 175" fill="none" stroke="#DC2626" strokeWidth="1.5" />
      <text x="274" y="189" textAnchor="middle" fontSize="6.9" fontWeight="800" fill="#991B1B">
        {ru ? '1 овца: пульс ↑!' : 'Жалғыз: стресс ↑'}
      </text>

      {/* Calm herd of 3 sheep */}
      <rect x="320" y="141" width="78" height="51" rx="7" fill="#ECFDF5" />
      <ellipse cx="344" cy="158" rx="8" ry="5" fill="#FFFFFF" stroke="#065F46" strokeWidth="1" />
      <ellipse cx="360" cy="156" rx="8" ry="5" fill="#FFFFFF" stroke="#065F46" strokeWidth="1" />
      <ellipse cx="375" cy="159" rx="8" ry="5" fill="#FFFFFF" stroke="#065F46" strokeWidth="1" />
      {/* Calm smooth ECG */}
      <path d="M326 175 L344 175 L348 169 L352 178 L356 175 L392 175" fill="none" stroke="#0B7A53" strokeWidth="1.6" />
      <text x="359" y="189" textAnchor="middle" fontSize="6.9" fontWeight="800" fill="#065F46">
        {ru ? 'В стаде: норма ✓' : 'Отарда: тыныш ✓'}
      </text>
    </svg>
  );
}

/* ============================================================================
 * LECTURE 4: Ecosystem Roles, Guilds, Links, 10% Pyramid, Resilience & Succession
 * ============================================================================ */

function artL4T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Круговорот трёх ролей экосистемы: продуценты растения, консументы животные и редуценты грибы и бактерии'
          : 'Экожүйедегі үш рөл айналымы: продуцент өсімдіктер, консумент жануарлар және редуцент саңырауқұлақ пен бактериялар'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l4-t1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l4-t1-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? '3 роли: Продуцент · Консумент · Редуцент' : '3 рөл: Продуцент · Консумент · Редуцент'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="0.9" />
      <text x="349" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#065F46">
        {ru ? 'Тинеман · Элтон · 1927' : 'Тинеман · Элтон · 1927'}
      </text>

      {/* Sun in top-left feeding Producers */}
      <circle cx="38" cy="56" r="14" fill="#F59E0B" />
      <path d="M54 64 L74 74" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="78,76 70,76 74,70" fill="#D97706" />
      <text x="38" y="82" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#B45309">
        {ru ? 'Солнце' : 'Күн'}
      </text>

      {/* NODE 1: PRODUCERS (Left-center) */}
      <rect x="74" y="42" width="114" height="62" rx="11" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.8" />
      {/* Grass / wormwood sprout */}
      <path d="M96 86 V61 M96 76 Q87 70 86 63 Q94 64 96 74 M96 71 Q105 65 106 58 Q98 59 96 69" fill="#10B981" stroke="#065F46" strokeWidth="1.2" />
      <text x="148" y="59" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#065F46">
        {ru ? 'ПРОДУЦЕНТЫ' : 'ПРОДУЦЕНТ'}
      </text>
      <text x="148" y="72" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#0F241D">
        {ru ? '«Повара» · растения' : '«Аспаз» · жусан/шөп'}
      </text>
      <text x="148" y="84" textAnchor="middle" fontSize="6.9" fill="#047857">
        {ru ? 'Создают органику' : 'Алғашқы органика'}
      </text>
      <text x="148" y="96" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#0B7A53">Produce</text>

      {/* Arrow Producers -> Consumers */}
      <path d="M190 73 H226 M221 68 L227 73 L221 78" fill="none" stroke="#0B7A53" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* NODE 2: CONSUMERS I & II (Right-center) */}
      <rect x="230" y="42" width="174" height="62" rx="11" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
      <text x="317" y="57" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#B45309">
        {ru ? 'КОНСУМЕНТЫ (I → II)' : 'КОНСУМЕНТ (I → II)'}
      </text>
      {/* Consumer I: Hare/Saiga */}
      <rect x="239" y="63" width="70" height="28" rx="6" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1" />
      <text x="274" y="75" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#92400E">
        {ru ? 'I: Заяц/сайгак' : 'I: Ақбөкен'}
      </text>
      <text x="274" y="85" textAnchor="middle" fontSize="6.6" fill="#78350F">
        {ru ? 'Травоядный' : 'Шөпқоректі'}
      </text>
      <text x="317" y="80" textAnchor="middle" fontSize="9" fontWeight="900" fill="#D97706">→</text>
      {/* Consumer II: Fox/Wolf */}
      <rect x="325" y="63" width="70" height="28" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="360" y="75" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#991B1B">
        {ru ? 'II: Лиса/волк' : 'II: Қасқыр'}
      </text>
      <text x="360" y="85" textAnchor="middle" fontSize="6.6" fill="#7F1D1D">
        {ru ? 'Хищник' : 'Жыртқыш'}
      </text>
      <text x="317" y="100" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#B45309">
        {ru ? 'Consume · «Едоки»' : 'Consume · «Қонақтар»'}
      </text>

      {/* Curved Return Arrows down to Decomposers and back to Producers */}
      <path d="M326 106 Q326 138 292 141" fill="none" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="288,141 295,137 295,145" fill="#92400E" />
      <text x="358" y="132" textAnchor="middle" fontSize="7.1" fontWeight="700" fill="#78350F">
        {ru ? 'Остатки, отпад' : 'Өлі органика'}
      </text>

      {/* NODE 3: DECOMPOSERS (Bottom Center) */}
      <rect x="132" y="116" width="154" height="50" rx="11" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.8" />
      {/* Mushroom + bacteria icon */}
      <path d="M148 144 A10 9 0 0 1 168 144 Z" fill="#7C3AED" />
      <rect x="155" y="144" width="6" height="11" rx="2" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="0.9" />
      <circle cx="174" cy="151" r="2.5" fill="#6D28D9" />
      <circle cx="179" cy="145" r="2" fill="#7C3AED" />
      <text x="232" y="131" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#6D28D9">
        {ru ? 'РЕДУЦЕНТЫ' : 'РЕДУЦЕНТТЕР'}
      </text>
      <text x="232" y="143" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#0F241D">
        {ru ? '«Уборщики» · грибы' : '«Тазалаушы» · микроб'}
      </text>
      <text x="232" y="155" textAnchor="middle" fontSize="6.9" fontWeight="800" fill="#6D28D9">
        {ru ? 'Reduce → в минералы!' : 'Reduce → тыңайтқыш!'}
      </text>

      {/* Arrow Decomposers back up to Producer roots */}
      <path d="M130 141 Q92 141 96 108" fill="none" stroke="#0B7A53" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="96,105 92,112 100,112" fill="#0B7A53" />
      <text x="54" y="133" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#065F46">
        {ru ? 'Минералы' : 'Минералдар'}
      </text>
      <text x="54" y="144" textAnchor="middle" fontSize="6.9" fill="#047857">
        {ru ? 'в почву ↑' : 'тамырға ↑'}
      </text>

      {/* Bottom Mnemonic Banner */}
      <rect x="14" y="174" width="392" height="25" rx="8" fill="#0F241D" />
      <text x="210" y="190" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#A7F3D0">
        {ru
          ? 'Подсказка: Produce (создаёт) → Consume (ест) → Reduce (разлагает в почву)'
          : 'Есте сақтау: Produce (түзеді) → Consume (жейді) → Reduce (минералға ыдыратады)'}
      </text>
    </svg>
  );
}

function artL4T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Состав биоценоза соснового леса: фитоценоз с доминантом сосной, зооценоз с предоминантом белкой и микробоценоз почвы'
          : 'Қарағайлы орман биоценозының құрамы: доминант қарағай фитоценозы, предоминант тиін зооценозы және микробоценоз'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l4-t2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l4-t2-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Состав биоценоза · Доминант и Предоминант' : 'Биоценоз құрамы · Доминант пен Предоминант'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="0.9" />
      <text x="349" y="20" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#065F46">
        {ru ? 'Сукачёв · Пачоский' : 'Сукачев · Пачоский'}
      </text>

      {/* Left Forest Layered Scene */}
      <rect x="14" y="34" width="206" height="164" rx="12" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
      {/* Sky */}
      <rect x="16" y="36" width="202" height="114" rx="10" fill="#E0F2FE" opacity="0.45" />
      {/* Soil underground layer */}
      <path d="M16 150 H218 V186 Q218 196 208 196 H26 Q16 196 16 186 Z" fill="#78350F" opacity="0.88" />

      {/* Pine Trees (Dominant) */}
      {/* Tall Central Pine */}
      <rect x="108" y="96" width="11" height="54" fill="#92400E" />
      <polygon points="82,118 113.5,62 145,118" fill="#065F46" />
      <polygon points="88,96 113.5,52 139,96" fill="#0B7A53" />
      <polygon points="96,76 113.5,46 131,76" fill="#10B981" />
      {/* Secondary Pines */}
      <rect x="52" y="114" width="8" height="36" fill="#92400E" />
      <polygon points="34,128 56,82 78,128" fill="#0B7A53" />
      <polygon points="40,108 56,74 72,108" fill="#10B981" />

      <rect x="166" y="116" width="8" height="34" fill="#92400E" />
      <polygon points="148,130 170,86 192,130" fill="#0B7A53" />
      <polygon points="154,110 170,78 186,110" fill="#10B981" />

      {/* Crown Badge on Pine: DOMINANT */}
      <rect x="65" y="40" width="98" height="16" rx="8" fill="#F59E0B" />
      <text x="114" y="51" textAnchor="middle" fontSize="7.4" fontWeight="900" fill="#FFFFFF">
        {ru ? '★ ДОМИНАНТ: Сосна' : '★ ДОМИНАНТ: Қарағай'}
      </text>

      {/* Squirrel silhouette perched on branch (Predominant) */}
      <g transform="translate(131, 102)">
        <ellipse cx="10" cy="14" rx="6.5" ry="5" fill="#D97706" />
        <circle cx="15" cy="9" r="3.6" fill="#B45309" />
        {/* Bushy tail */}
        <path d="M5 14 Q-4 4 4 1 Q9 1 7 11" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
      </g>
      <rect x="128" y="124" width="82" height="16" rx="8" fill="#0369A1" />
      <text x="169" y="135" textAnchor="middle" fontSize="7" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Предоминант: белка' : 'Предоминант: тиін'}
      </text>

      {/* Underground Microbes & Roots */}
      <path d="M113 150 L98 172 M113 150 L115 178 M113 150 L132 170" stroke="#D97706" strokeWidth="1.5" />
      <circle cx="62" cy="170" r="3.5" fill="#A7F3D0" />
      <ellipse cx="82" cy="178" rx="6" ry="2.6" fill="#34D399" />
      <circle cx="146" cy="174" r="3.5" fill="#A7F3D0" />
      <ellipse cx="174" cy="168" rx="6" ry="2.6" fill="#34D399" />
      <text x="117" y="191" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#FEF3C7">
        {ru ? 'Почвенные микробы и грибница' : 'Топырақтағы микроағзалар'}
      </text>

      {/* Right Column: 3 Guild Cards */}
      {/* 1. Phytocoenosis */}
      <rect x="230" y="34" width="176" height="50" rx="10" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="240" y="49" fontSize="8.8" fontWeight="900" fill="#065F46">
        {ru ? '1. Фитоценоз (растения)' : '1. Фитоценоз (өсімдіктер)'}
      </text>
      <text x="240" y="62" fontSize="7.4" fill="#0F241D">
        {ru ? 'Деревья, кустарники, травы' : 'Ағаштар, бұталар, шөптер'}
      </text>
      <text x="240" y="75" fontSize="7.4" fontWeight="800" fill="#B45309">
        {ru ? '★ Доминант = главный вид (сосна)' : '★ Доминант = басым түр (қарағай)'}
      </text>

      {/* 2. Zoocoenosis */}
      <rect x="230" y="91" width="176" height="50" rx="10" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.4" />
      <text x="240" y="106" fontSize="8.8" fontWeight="900" fill="#0369A1">
        {ru ? '2. Зооценоз (животные)' : '2. Зооценоз (жануарлар)'}
      </text>
      <text x="240" y="119" fontSize="7.4" fill="#0F241D">
        {ru ? 'Звери, птицы, насекомые' : 'Аңдар, құстар, жәндіктер'}
      </text>
      <text x="240" y="132" fontSize="7.4" fontWeight="800" fill="#0369A1">
        {ru ? 'Предоминант = спутник (белка)' : 'Предоминант = серіктесі (тиін)'}
      </text>

      {/* 3. Microbocoenosis */}
      <rect x="230" y="148" width="176" height="50" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
      <text x="240" y="163" fontSize="8.8" fontWeight="900" fill="#92400E">
        {ru ? '3. Микробоценоз (микробы)' : '3. Микробоценоз (микроб)'}
      </text>
      <text x="240" y="176" fontSize="7.4" fill="#0F241D">
        {ru ? 'Бактерии, грибы, простейшие' : 'Бактериялар мен саңырауқұлақ'}
      </text>
      <text x="240" y="189" fontSize="7.3" fontWeight="700" fill="#78350F">
        {ru ? 'Замыкают круговорот в почве' : 'Топырақта органиканы ыдыратады'}
      </text>
    </svg>
  );
}

function artL4T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Четыре типа межвидовых связей по В.Н. Беклемишеву: трофические (еда), топические (среда), форические (перенос) и фабрические (стройка)'
          : 'В.Н. Беклемишев бойынша биоценоздағы 4 байланыс түрі: трофикалық, топикалық, форикалық және фабрикалық'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l4-t3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l4-t3-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? '4 типа межвидовых связей в биоценозе' : 'Биоценоздағы 4 байланыс түрі'}
      </text>
      <rect x="278" y="8" width="128" height="18" rx="9" fill="#0F241D" />
      <text x="342" y="20" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#A7F3D0">
        {ru ? 'В.Н. Беклемишев · 1951' : 'В.Н. Беклемишев · 1951'}
      </text>

      {/* PANEL 1: TROPHIC (Food) */}
      <rect x="14" y="34" width="191" height="78" rx="11" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
      <rect x="14" y="34" width="191" height="22" rx="11" fill="#ECFDF5" />
      <text x="24" y="48.5" fontSize="8.5" fontWeight="900" fill="#065F46">
        {ru ? '1. Трофическая' : '1. Трофикалық'}
      </text>
      <rect x="136" y="37.5" width="62" height="15" rx="7.5" fill="#0B7A53" />
      <text x="167" y="47.5" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#FFFFFF">
        {ru ? '= ЕДА' : '= ТАМАҚ'}
      </text>
      {/* Leaf -> Caterpillar -> Bird */}
      <path d="M26 84 Q34 66 50 74 Q42 89 26 84 Z" fill="#10B981" />
      <text x="60" y="83" fontSize="10" fontWeight="800" fill="#0B7A53">→</text>
      <circle cx="80" cy="80" r="4.5" fill="#84CC16" />
      <circle cx="88" cy="79" r="4.5" fill="#65A30D" />
      <circle cx="96" cy="80" r="4.5" fill="#84CC16" />
      <text x="108" y="83" fontSize="10" fontWeight="800" fill="#0B7A53">→</text>
      <ellipse cx="134" cy="79" rx="11" ry="7" fill="#0284C7" />
      <polygon points="145,78 152,79 145,81" fill="#F59E0B" />
      <text x="109" y="103" textAnchor="middle" fontSize="7.4" fill="#334155">
        {ru ? 'Питание: кто кого ест в цепи' : 'Қоректену: кім кімді жейді'}
      </text>

      {/* PANEL 2: TOPIC (Environment / Place) */}
      <rect x="215" y="34" width="191" height="78" rx="11" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.5" />
      <rect x="215" y="34" width="191" height="22" rx="11" fill="#E0F2FE" />
      <text x="225" y="48.5" fontSize="8.5" fontWeight="900" fill="#0369A1">
        {ru ? '2. Топическая' : '2. Топикалық'}
      </text>
      <rect x="336" y="37.5" width="63" height="15" rx="7.5" fill="#0369A1" />
      <text x="367.5" y="47.5" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#FFFFFF">
        {ru ? '= СРЕДА' : '= ОРТА'}
      </text>
      {/* Beaver dam changing river to pond */}
      <path d="M228 84 H276 V70 H290 V84 H340" fill="none" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
      <rect x="278" y="67" width="14" height="22" rx="3" fill="#92400E" />
      <line x1="278" y1="73" x2="292" y2="73" stroke="#FEF3C7" strokeWidth="1.1" />
      <line x1="278" y1="80" x2="292" y2="80" stroke="#FEF3C7" strokeWidth="1.1" />
      {/* Tree shadow */}
      <circle cx="372" cy="70" r="10" fill="#0B7A53" />
      <rect x="370" y="79" width="4" height="10" fill="#78350F" />
      <text x="310" y="103" textAnchor="middle" fontSize="7.4" fill="#334155">
        {ru ? 'Бобёр строит плотину · тень дерева' : 'Құндыз бөгеті · ортаны өзгерту'}
      </text>

      {/* PANEL 3: PHORIC (Transport / "Fura") */}
      <rect x="14" y="120" width="191" height="78" rx="11" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
      <rect x="14" y="120" width="191" height="22" rx="11" fill="#FEF3C7" />
      <text x="24" y="134.5" fontSize="8.5" fontWeight="900" fill="#B45309">
        {ru ? '3. Форическая' : '3. Форикалық'}
      </text>
      <rect x="128" y="123.5" width="70" height="15" rx="7.5" fill="#D97706" />
      <text x="163" y="133.5" textAnchor="middle" fontSize="7.1" fontWeight="800" fill="#FFFFFF">
        {ru ? '= «ФУРА»' : '= «ФУРА» (тасу)'}
      </text>
      {/* Flying bird carrying cherry seed */}
      <path d="M40 163 Q52 151 64 163 Q76 151 88 163" fill="none" stroke="#0F241D" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="66" cy="169" r="4" fill="#DC2626" />
      <path d="M96 164 H136 M131 160 L137 164 L131 168" fill="none" stroke="#D97706" strokeWidth="1.8" strokeDasharray="3 2" />
      {/* Sprouting new seed far away */}
      <circle cx="156" cy="171" r="4" fill="#92400E" />
      <path d="M156 167 Q152 158 147 160 M156 167 Q161 158 165 160" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
      <text x="109" y="189" textAnchor="middle" fontSize="7.4" fill="#334155">
        {ru ? 'Птица разносит семена ягод · репей' : 'Құс шие дәнін алысқа тасиды'}
      </text>

      {/* PANEL 4: FABRIC (Building / "Fabrika") */}
      <rect x="215" y="120" width="191" height="78" rx="11" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
      <rect x="215" y="120" width="191" height="22" rx="11" fill="#EDE9FE" />
      <text x="225" y="134.5" fontSize="8.5" fontWeight="900" fill="#6D28D9">
        {ru ? '4. Фабрическая' : '4. Фабрикалық'}
      </text>
      <rect x="322" y="123.5" width="77" height="15" rx="7.5" fill="#7C3AED" />
      <text x="360.5" y="133.5" textAnchor="middle" fontSize="7.1" fontWeight="800" fill="#FFFFFF">
        {ru ? '= ФАБРИКА' : '= ҚҰРЫЛЫС'}
      </text>
      {/* Woven bird nest from twigs & wool */}
      <path d="M278 166 Q310 183 342 166 Q336 154 310 156 Q284 154 278 166 Z" fill="#B45309" stroke="#78350F" strokeWidth="1.3" />
      <path d="M286 164 L334 168 M288 170 L330 163" stroke="#FEF3C7" strokeWidth="1.2" />
      {/* Two eggs in nest */}
      <ellipse cx="303" cy="158" rx="5" ry="6.5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1" />
      <ellipse cx="316" cy="158" rx="5" ry="6.5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1" />
      <text x="310" y="189" textAnchor="middle" fontSize="7.4" fill="#334155">
        {ru ? 'Гнездо из веток и овечьей шерсти' : 'Жүн мен бұтақтан ұя соғу'}
      </text>
    </svg>
  );
}

function artL4T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Экологическая пирамида и правило 10 процентов Линдемана: 1000 кг растений, 100 кг травоядных, 10 кг хищников и потеря 90 процентов энергии теплом'
          : 'Экологиялық пирамида және Линдеманның 10 пайыз ережесі: 1000 кг өсімдік, 100 кг шөпқоректі, 10 кг жыртқыш және 90 пайыз жылу жоғалуы'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l4-t4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l4-t4-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Экологическая пирамида · Правило 10%' : 'Экологиялық пирамида · 10% ережесі'}
      </text>
      <rect x="282" y="8" width="124" height="18" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
      <text x="344" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#B45309">
        {ru ? 'Р. Линдеман · 1942' : 'Р. Линдеман · 1942 ж.'}
      </text>

      {/* PYRAMID TIER 3 (TOP): Predators 10 kg (1%) */}
      <polygon points="168,78 198,38 228,78" fill="#DC2626" stroke="#991B1B" strokeWidth="1.4" />
      <text x="198" y="64" textAnchor="middle" fontSize="8.2" fontWeight="900" fill="#FFFFFF">10 кг</text>
      <text x="198" y="74" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FEE2E2">1% · 3,5 Дж</text>

      {/* PYRAMID TIER 2 (MIDDLE): Herbivores 100 kg (10%) */}
      <polygon points="122,120 165,81 231,81 274,120" fill="#F59E0B" stroke="#B45309" strokeWidth="1.4" />
      <text x="198" y="99" textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#FFFFFF">
        {ru ? '100 кг · Травоядные' : '100 кг · Шөпқоректі'}
      </text>
      <text x="198" y="112" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FEF3C7">
        {ru ? '10% · Зайцы · 500 Дж' : '10% · Қояндар · 500 Дж'}
      </text>

      {/* PYRAMID TIER 1 (BASE): Producers 1000 kg (100%) */}
      <polygon points="74,162 119,123 277,123 322,162" fill="#0B7A53" stroke="#065F46" strokeWidth="1.5" />
      <text x="198" y="141" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#FFFFFF">
        {ru ? '1000 кг · Растения (Продуценты)' : '1000 кг · Өсімдіктер (Продуцент)'}
      </text>
      <text x="198" y="154" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#A7F3D0">
        {ru ? '100% · Первичная биомасса · 6200 Дж' : '100% · Алғашқы биомасса · 6200 Дж'}
      </text>

      {/* Left upward 10% transfer callouts */}
      <path d="M52 142 Q46 116 66 102" fill="none" stroke="#0B7A53" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="69,100 61,100 65,107" fill="#0B7A53" />
      <rect x="14" y="106" width="46" height="17" rx="8.5" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="37" y="117.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#065F46">10% ↑</text>

      <path d="M108 98 Q106 74 128 63" fill="none" stroke="#0B7A53" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="131,61 123,61 127,68" fill="#0B7A53" />
      <rect x="66" y="64" width="46" height="17" rx="8.5" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="89" y="75.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#065F46">10% ↑</text>

      {/* Top Predator label on left */}
      <text x="130" y="48" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#991B1B">
        {ru ? 'Лиса / Волк →' : 'Түлкі / Қасқыр →'}
      </text>

      {/* Right side: -90% Heat loss arrows */}
      <path d="M276 100 Q306 94 328 100" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="3 2" />
      <polygon points="332,100 325,96 325,104" fill="#DC2626" />
      <rect x="334" y="88" width="72" height="25" rx="7" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="370" y="99" textAnchor="middle" fontSize="8" fontWeight="900" fill="#991B1B">−90% 🔥</text>
      <text x="370" y="109" textAnchor="middle" fontSize="6.7" fill="#7F1D1D">
        {ru ? 'тепло и бег' : 'жылуға кетеді'}
      </text>

      <path d="M234 62 Q278 55 328 60" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="3 2" />
      <polygon points="332,60 325,56 325,64" fill="#DC2626" />
      <rect x="334" y="49" width="72" height="25" rx="7" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="370" y="60" textAnchor="middle" fontSize="8" fontWeight="900" fill="#991B1B">−90% 🔥</text>
      <text x="370" y="70" textAnchor="middle" fontSize="6.7" fill="#7F1D1D">
        {ru ? 'дыхание' : 'тыныс алу'}
      </text>

      {/* Bottom 3 Types Strip */}
      <rect x="14" y="172" width="392" height="27" rx="8" fill="#0F241D" />
      <text x="210" y="189" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#FEF3C7">
        {ru
          ? '3 вида пирамид: ЧИСЕЛ · БИОМАССЫ · ЭНЕРГИИ (энергия никогда не перевёрнута!)'
          : '3 түрі: САН · БИОМАССА · ЭНЕРГИЯ (энергия пирамидасы ешқашан төңкерілмейді!)'}
      </text>
    </svg>
  );
}

function artL4T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Свойства экосистемы: гомеостаз, выносливость, устойчивость, самоочищение и сравнение продуктивности тропиков и тундры'
          : 'Экожүйе қасиеттері: гомеостаз, төзімділік, тұрақтылық, өздіктазалану және тропика мен тундра өсімшілдігі'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l4-t5-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l4-t5-river" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l4-t5-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? '4 защитных свойства экосистемы' : 'Экожүйенің 4 қорғаныш қасиеті'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="0.9" />
      <text x="349" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#065F46">
        {ru ? 'У. Кэннон · 1929 г.' : 'У. Кэннон · 1929 ж.'}
      </text>

      {/* 4 Property Cards */}
      {/* 1. Homeostasis */}
      <rect x="14" y="34" width="93" height="118" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <rect x="14" y="34" width="93" height="20" rx="10" fill="#ECFDF5" />
      <text x="60.5" y="47.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#065F46">
        {ru ? 'Гомеостаз' : 'Гомеостаз'}
      </text>
      {/* Balanced scale */}
      <line x1="60.5" y1="96" x2="60.5" y2="66" stroke="#0F241D" strokeWidth="2" />
      <line x1="36" y1="74" x2="85" y2="74" stroke="#0B7A53" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="40" cy="83" r="6" fill="#D1FAE5" stroke="#0B7A53" strokeWidth="1.2" />
      <circle cx="81" cy="83" r="6" fill="#D1FAE5" stroke="#0B7A53" strokeWidth="1.2" />
      <rect x="48" y="96" width="25" height="4" rx="2" fill="#0F241D" />
      <text x="60.5" y="114" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#0F241D">
        {ru ? 'Автопилот' : 'Ішкі автопилот'}
      </text>
      <text x="60.5" y="126" textAnchor="middle" fontSize="6.8" fill="#475569">
        {ru ? 'Держит внутреннее' : 'Тепе-теңдікті'}
      </text>
      <text x="60.5" y="136" textAnchor="middle" fontSize="6.8" fill="#475569">
        {ru ? 'равновесие' : 'ұстап тұру'}
      </text>

      {/* 2. Resistance / Выносливость */}
      <rect x="114" y="34" width="93" height="118" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
      <rect x="114" y="34" width="93" height="20" rx="10" fill="#FEF3C7" />
      <text x="160.5" y="47.5" textAnchor="middle" fontSize="7.9" fontWeight="900" fill="#B45309">
        {ru ? 'Выносливость' : 'Төзімділік'}
      </text>
      {/* Shield deflecting shock */}
      <path d="M144 65 L160.5 60 L177 65 V81 Q160.5 96 144 81 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
      <text x="160.5" y="81" textAnchor="middle" fontSize="11" fontWeight="900" fill="#B45309">🛡</text>
      <text x="160.5" y="114" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#0F241D">
        {ru ? 'Держит удар' : 'Соққыға шыдау'}
      </text>
      <text x="160.5" y="126" textAnchor="middle" fontSize="6.8" fill="#475569">
        {ru ? 'Не ломается под' : 'Құрылымын'}
      </text>
      <text x="160.5" y="136" textAnchor="middle" fontSize="6.8" fill="#475569">
        {ru ? 'нагрузкой' : 'сақтап қалу'}
      </text>

      {/* 3. Resilience / Устойчивость */}
      <rect x="214" y="34" width="93" height="118" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="1.4" />
      <rect x="214" y="34" width="93" height="20" rx="10" fill="#D1FAE5" />
      <text x="260.5" y="47.5" textAnchor="middle" fontSize="7.9" fontWeight="900" fill="#065F46">
        {ru ? 'Устойчивость' : 'Тұрақтылық'}
      </text>
      {/* Sapling regrowing with circular arrow */}
      <path d="M242 92 Q260 98 278 92" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
      <path d="M260.5 92 V70 M260.5 79 Q250 74 251 67 Q258 68 260.5 77 M260.5 76 Q271 71 270 64 Q263 65 260.5 74" fill="#10B981" stroke="#065F46" strokeWidth="1" />
      <path d="M276 68 A16 16 0 0 1 281 84" fill="none" stroke="#0B7A53" strokeWidth="1.5" strokeDasharray="2 2" />
      <text x="260.5" y="114" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#0F241D">
        {ru ? 'Возврат в норму' : 'Қайта қалпына'}
      </text>
      <text x="260.5" y="126" textAnchor="middle" fontSize="6.8" fill="#475569">
        {ru ? 'Лес отрастает' : 'Ауытқудан соң'}
      </text>
      <text x="260.5" y="136" textAnchor="middle" fontSize="6.8" fill="#475569">
        {ru ? 'после пожара' : 'қайта оралу'}
      </text>

      {/* 4. Self-purification / Самоочищение */}
      <rect x="314" y="34" width="92" height="118" rx="10" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.4" />
      <rect x="314" y="34" width="92" height="20" rx="10" fill="#E0F2FE" />
      <text x="360" y="47.5" textAnchor="middle" fontSize="7.7" fontWeight="900" fill="#0369A1">
        {ru ? 'Самоочищение' : 'Өздіктазалану'}
      </text>
      {/* River changing from murky brown -> microbes -> clear blue */}
      <rect x="324" y="72" width="72" height="18" rx="9" fill="url(#l4-t5-river)" />
      <text x="335" y="84" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#FEF3C7">✕</text>
      <text x="360" y="84" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">→</text>
      <text x="385" y="84" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">✓</text>
      <text x="360" y="114" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#0F241D">
        {ru ? 'Очистка реки' : 'Өзенді тазарту'}
      </text>
      <text x="360" y="126" textAnchor="middle" fontSize="6.8" fill="#475569">
        {ru ? 'Бактерии и водор.' : 'Бактерия мен'}
      </text>
      <text x="360" y="136" textAnchor="middle" fontSize="6.8" fill="#475569">
        {ru ? 'разлагают грязь' : 'балдыр ыдыратады'}
      </text>

      {/* Bottom Productivity Benchmark Bar */}
      <rect x="14" y="162" width="392" height="38" rx="9" fill="#0F241D" />
      <text x="26" y="177" fontSize="7.8" fontWeight="800" fill="#A7F3D0">
        {ru ? 'Продуктивность:' : 'Өсімшілдік (өнім):'}
      </text>
      {/* Tropical MAX bar */}
      <rect x="122" y="168" width="154" height="12" rx="6" fill="#10B981" />
      <text x="199" y="177" textAnchor="middle" fontSize="7.3" fontWeight="900" fill="#0F241D">
        {ru ? 'MAX · Тропический лес' : 'MAX · Тропикалық орман'}
      </text>
      {/* Desert/Tundra MIN bar */}
      <rect x="122" y="184" width="34" height="10" rx="5" fill="#F59E0B" />
      <text x="164" y="192" fontSize="7.3" fontWeight="700" fill="#FEF3C7">
        {ru ? 'MIN · Пустыни и тундра' : 'MIN · Шөл мен тундра'}
      </text>
    </svg>
  );
}

function artL4T6(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Эмерджентность как новое свойство целой системы и экологическая сукцессия: озеро, болото, луг, хвойный лес'
          : 'Эмердженттілік (бүтін бөліктер қосындысынан артық) және экологиялық сукцессия: көл, батпақ, шалғын, орман'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l4-t6-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l4-t6-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Эмерджентность и Экологическая сукцессия' : 'Эмердженттілік және Экологиялық сукцессия'}
      </text>
      <rect x="304" y="8" width="102" height="18" rx="9" fill="#0F241D" />
      <text x="355" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#A7F3D0">
        {ru ? '1875 · 1916 гг.' : '1875 · 1916 жж.'}
      </text>

      {/* TOP BAND: EMERGENCE (1 + 1 > 2) */}
      <rect x="14" y="33" width="392" height="58" rx="11" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
      <rect x="22" y="40" width="104" height="44" rx="8" fill="#EDE9FE" />
      <text x="74" y="57" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#6D28D9">
        {ru ? 'Эмерджентность' : 'Эмердженттілік'}
      </text>
      <text x="74" y="71" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#0F241D">1 + 1 &gt; 2</text>

      {/* Individual Trees -> Whole Forest Microclimate */}
      <polygon points="142,74 148,54 154,74" fill="#10B981" />
      <text x="162" y="68" fontSize="10" fontWeight="900" fill="#6D28D9">+</text>
      <polygon points="172,74 178,54 184,74" fill="#059669" />
      <text x="192" y="68" fontSize="10" fontWeight="900" fill="#6D28D9">+</text>
      <polygon points="202,74 208,54 214,74" fill="#0B7A53" />
      <text x="226" y="68" fontSize="11" fontWeight="900" fill="#0F241D">⇒</text>

      <rect x="242" y="40" width="156" height="44" rx="8" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.1" />
      <text x="320" y="55" textAnchor="middle" fontSize="8" fontWeight="800" fill="#065F46">
        {ru ? 'Новое свойство целого!' : 'Бүтіннің жаңа сапасы!'}
      </text>
      <text x="320" y="68" textAnchor="middle" fontSize="7.2" fill="#334155">
        {ru ? 'Целый лес создаёт свой' : 'Жеке тетік емес, бүкіл сағат'}
      </text>
      <text x="320" y="79" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#047857">
        {ru ? 'микроклимат (не сумма частей)' : 'жүреді (жай қосынды емес!)'}
      </text>

      {/* BOTTOM BAND: ECOLOGICAL SUCCESSION (4 Irreversible Stages) */}
      <rect x="14" y="99" width="392" height="101" rx="11" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
      <text x="24" y="114" fontSize="8.6" fontWeight="900" fill="#065F46">
        {ru ? 'Экологическая сукцессия (Ф. Клементс, 1916) · Постепенная НЕОБРАТИМАЯ смена:' : 'Экологиялық сукцессия (Ф. Клементс, 1916) · Біртіндеп ҚАЙТЫМСЫЗ ауысу:'}
      </text>

      {/* Stage 1: Open Lake */}
      <rect x="24" y="122" width="78" height="68" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.1" />
      <path d="M26 154 Q63 148 100 154 L100 176 L26 176 Z" fill="#38BDF8" />
      <path d="M36 161 Q52 158 68 161" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
      <text x="63" y="138" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#0369A1">
        {ru ? '1. Озеро' : '1. Көл'}
      </text>
      <text x="63" y="186" textAnchor="middle" fontSize="6.7" fill="#0C4A6E">
        {ru ? 'Открытая вода' : 'Ашық су'}
      </text>

      <text x="110" y="160" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0B7A53">→</text>

      {/* Stage 2: Marsh / Reeds */}
      <rect x="118" y="122" width="78" height="68" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.1" />
      <rect x="120" y="162" width="74" height="14" fill="#92400E" opacity="0.6" />
      <path d="M134 166 V146 M146 166 V142 M162 166 V145 M176 166 V148" stroke="#0B7A53" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="146" cy="144" rx="2.5" ry="5" fill="#78350F" />
      <ellipse cx="176" cy="150" rx="2.5" ry="5" fill="#78350F" />
      <text x="157" y="138" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#B45309">
        {ru ? '2. Болото' : '2. Батпақ'}
      </text>
      <text x="157" y="186" textAnchor="middle" fontSize="6.7" fill="#78350F">
        {ru ? 'Зарастание илом' : 'Қамыс басады'}
      </text>

      <text x="204" y="160" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0B7A53">→</text>

      {/* Stage 3: Meadow / Birch */}
      <rect x="212" y="122" width="78" height="68" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.1" />
      <rect x="214" y="166" width="74" height="10" fill="#65A30D" />
      <circle cx="238" cy="154" r="9" fill="#34D399" />
      <rect x="237" y="162" width="2.5" height="6" fill="#475569" />
      <circle cx="264" cy="151" r="10" fill="#10B981" />
      <rect x="263" y="160" width="2.5" height="8" fill="#475569" />
      <text x="251" y="138" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#059669">
        {ru ? '3. Луг / Берёзы' : '3. Шалғын'}
      </text>
      <text x="251" y="186" textAnchor="middle" fontSize="6.7" fill="#065F46">
        {ru ? 'Кусты и травы' : 'Шөп пен бұта'}
      </text>

      <text x="298" y="160" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0B7A53">→</text>

      {/* Stage 4: Climax Pine Forest */}
      <rect x="306" y="122" width="88" height="68" rx="8" fill="#D1FAE5" stroke="#065F46" strokeWidth="1.5" />
      <polygon points="318,172 329,141 340,172" fill="#065F46" />
      <polygon points="338,172 350,136 362,172" fill="#0B7A53" />
      <polygon points="359,172 371,142 383,172" fill="#065F46" />
      <text x="350" y="135" textAnchor="middle" fontSize="7.8" fontWeight="900" fill="#065F46">
        {ru ? '4. Лес (климакс)' : '4. Орман (климакс)'}
      </text>
      <text x="350" y="186" textAnchor="middle" fontSize="6.7" fontWeight="800" fill="#065F46">
        {ru ? 'Зрелая экосистема' : 'Тұрақты орман'}
      </text>
    </svg>
  );
}

/* ============================================================================
 * LECTURE 5: Biosphere, Earth Shells, Vernadsky's 4 Substances, Noosphere, Pedosphere & Cycles
 * ============================================================================ */

function artL5T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Вертикальный разрез границ биосферы: озоновый потолок +20-22 км, поверхность жизни 0 м, океан до -11 км и литосфера до -3-4 км'
          : 'Биосфера шекараларының тік қимасы: +20–22 км озон шегі, 0 м өмір беті, −11 км мұхит түбі және −3–4 км литосфера'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l5-t1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="l5-t1-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="36%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <linearGradient id="l5-t1-ocean" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0C4A6E" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l5-t1-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Биосфера — глобальная оболочка жизни' : 'Биосфера — тіршілік қабығы және шектері'}
      </text>
      <rect x="278" y="8" width="128" height="18" rx="9" fill="#0F241D" />
      <text x="342" y="20" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#A7F3D0">
        {ru ? 'Зюсс 1875 · Вернадский' : 'Зюсс 1875 · Вернадский'}
      </text>

      {/* Main Cross-Section Frame */}
      <rect x="14" y="34" width="246" height="164" rx="11" fill="#FFFFFF" stroke="#0F241D" strokeWidth="1.4" />
      {/* Sky & Space top */}
      <path d="M15 45 Q15 35 25 35 H249 Q259 35 259 45 V114 H15 Z" fill="url(#l5-t1-sky)" />

      {/* UV Rays bouncing off Ozone Layer (+20-22 km) */}
      <line x1="16" y1="62" x2="258" y2="62" stroke="#38BDF8" strokeWidth="4" opacity="0.7" />
      <line x1="16" y1="62" x2="258" y2="62" stroke="#E0F2FE" strokeWidth="1.2" strokeDasharray="4 3" />
      {/* UV bounce */}
      <path d="M52 38 L66 58 L78 44" fill="none" stroke="#F43F5E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <text x="146" y="51" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#FDA4AF">
        {ru ? 'Стерильный космос (УФ ✕)' : 'УФ сәулесі өлтіреді (✕)'}
      </text>
      <rect x="74" y="56" width="126" height="14" rx="7" fill="#0369A1" />
      <text x="137" y="65.5" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#E0F2FE">
        {ru ? 'O₃ Озон · потолок +20–22 км' : 'O₃ Озон шегі · +20–22 км'}
      </text>

      {/* Birds & spores in atmosphere */}
      <path d="M84 90 Q89 85 94 90 Q99 85 104 90" fill="none" stroke="#0F241D" strokeWidth="1.4" />
      <text x="58" y="99" fontSize="7" fontWeight="700" fill="#0F241D">
        {ru ? 'Атмосфера' : 'Атмосфера'}
      </text>

      {/* Left half subsurface: Land & Lithosphere (-3..-4 km) */}
      <path d="M15 114 L138 114 L138 197 H25 Q15 197 15 187 Z" fill="#92400E" />
      {/* Deeper sterile bedrock below -4 km */}
      <path d="M15 156 H138 V197 H25 Q15 197 15 187 Z" fill="#475569" />
      {/* Surface forest + mountains */}
      <polygon points="24,114 48,88 72,114" fill="#64748B" />
      <polygon points="80,114 88,97 96,114" fill="#065F46" />
      <polygon points="94,114 103,94 112,114" fill="#10B981" />
      <line x1="15" y1="114" x2="138" y2="114" stroke="#10B981" strokeWidth="3.5" />
      {/* Oil bacteria pocket at -3..-4 km */}
      <ellipse cx="78" cy="144" rx="28" ry="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="1" />
      <circle cx="70" cy="144" r="2" fill="#34D399" />
      <circle cx="80" cy="143" r="2" fill="#34D399" />
      <circle cx="89" cy="145" r="2" fill="#34D399" />
      <text x="76" y="131" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#FEF3C7">
        {ru ? 'Литосфера: −3…4 км' : 'Литосфера: −3…4 км'}
      </text>
      <text x="76" y="176" textAnchor="middle" fontSize="7.1" fill="#CBD5E1">
        {ru ? 'Глубже жизни нет' : 'Одан тереңде тіршілік жоқ'}
      </text>

      {/* Right half subsurface: Deep Ocean down to Mariana Trench (-11 km) */}
      <path d="M138 114 H259 V187 Q259 197 249 197 H138 Z" fill="url(#l5-t1-ocean)" />
      {/* Sunlit 200m surface zone */}
      <rect x="138" y="114" width="121" height="16" fill="#38BDF8" opacity="0.6" />
      <text x="198" y="125" textAnchor="middle" fontSize="6.9" fontWeight="800" fill="#0C4A6E">
        {ru ? '0 м · Плёнка жизни' : '0 м · Өмір қабықшасы'}
      </text>
      {/* Mariana Trench V-canyon */}
      <polygon points="154,197 198,187 244,197" fill="#0F172A" />
      <circle cx="198" cy="182" r="2.2" fill="#34D399" />
      <circle cx="206" cy="184" r="2" fill="#34D399" />
      <text x="198" y="160" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#BAE6FD">
        {ru ? 'Океан до −11 км' : 'Мұхит −11 км дейін'}
      </text>
      <text x="198" y="172" textAnchor="middle" fontSize="6.9" fill="#E0F2FE">
        {ru ? '(Марианская впадина)' : '(Мариан шұңғымасы)'}
      </text>

      {/* Right Summary Panel */}
      <rect x="270" y="34" width="136" height="164" rx="11" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="338" y="50" textAnchor="middle" fontSize="8.6" fontWeight="900" fill="#065F46">
        {ru ? 'Границы биосферы' : 'Биосфера шектері'}
      </text>

      <rect x="279" y="58" width="118" height="29" rx="7" fill="#E0F2FE" />
      <text x="338" y="70" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#0369A1">+20–22 км ↑</text>
      <text x="338" y="81" textAnchor="middle" fontSize="6.9" fill="#0C4A6E">
        {ru ? 'Верхний предел (озон)' : 'Жоғарғы шек (озон)'}
      </text>

      <rect x="279" y="93" width="118" height="29" rx="7" fill="#BAE6FD" />
      <text x="338" y="105" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#0C4A6E">−11 км ↓</text>
      <text x="338" y="116" textAnchor="middle" fontSize="6.9" fill="#0C4A6E">
        {ru ? 'Дно океана (бактерии)' : 'Мұхит түбі (анаэробтар)'}
      </text>

      <rect x="279" y="128" width="118" height="29" rx="7" fill="#FEF3C7" />
      <text x="338" y="140" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#92400E">−3…4 км ↓</text>
      <text x="338" y="151" textAnchor="middle" fontSize="6.9" fill="#78350F">
        {ru ? 'Вглубь земной коры' : 'Литосфера тереңдігі'}
      </text>

      <rect x="279" y="164" width="118" height="26" rx="7" fill="#0F241D" />
      <text x="338" y="175" textAnchor="middle" fontSize="6.9" fontWeight="800" fill="#A7F3D0">
        {ru ? 'Зюсс (1875) = термин' : 'Зюсс (1875) = термин'}
      </text>
      <text x="338" y="185" textAnchor="middle" fontSize="6.9" fontWeight="800" fill="#FEF3C7">
        {ru ? 'Вернадский = учение!' : 'Вернадский = ілім!'}
      </text>
    </svg>
  );
}

function artL5T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Оболочки Земли: ионосфера, стратосфера с озоном, тропосфера, гидросфера, литосфера и распределение массы планеты'
          : 'Жер қабаттары: ионосфера, озонды стратосфера, тропосфера, гидросфера, литосфера және Жер массасының үлесі'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l5-t2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l5-t2-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Слои Земли и Озоновый щит' : 'Жер қабаттары және Озон қалқаны'}
      </text>
      <rect x="290" y="8" width="116" height="18" rx="9" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="348" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0369A1">
        {ru ? 'Зюсс · де Бор · 1902' : 'Зюсс · де Бор · 1902'}
      </text>

      {/* LEFT: Stacked Atmospheric + Surface Shells */}
      <rect x="14" y="34" width="218" height="164" rx="11" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.4" />

      {/* Ionosphere */}
      <rect x="20" y="40" width="206" height="24" rx="6" fill="#1E293B" />
      <text x="28" y="55" fontSize="8" fontWeight="800" fill="#E0F2FE">
        {ru ? 'Ионосфера (до 800 км)' : 'Ионосфера (800 км дейін)'}
      </text>
      <text x="218" y="55" textAnchor="end" fontSize="7.4" fill="#94A3B8">✦</text>

      {/* Stratosphere + Ozone shield */}
      <rect x="20" y="68" width="206" height="32" rx="6" fill="#0369A1" />
      <text x="28" y="81" fontSize="8.2" fontWeight="900" fill="#FFFFFF">
        {ru ? 'Стратосфера (Озон O₃)' : 'Стратосфера (Озон O₃)'}
      </text>
      <text x="28" y="93" fontSize="7" fontWeight="700" fill="#BAE6FD">
        {ru ? 'Озон до 25–30 км → щит от УФ!' : '25–30 км-ге дейін → УФ қалқаны!'}
      </text>
      <rect x="180" y="74" width="38" height="19" rx="9.5" fill="#38BDF8" />
      <text x="199" y="86.5" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#0F241D">O₃</text>

      {/* Troposphere */}
      <rect x="20" y="104" width="206" height="30" rx="6" fill="#BAE6FD" />
      <text x="28" y="117" fontSize="8.2" fontWeight="900" fill="#0C4A6E">
        {ru ? 'Тропосфера (0–12 км)' : 'Тропосфера (10–12 км)'}
      </text>
      <text x="28" y="128" fontSize="7" fontWeight="700" fill="#0369A1">
        {ru ? 'Облака, дождь, вся погода' : 'Бұлт, жаңбыр, ауа райы'}
      </text>
      {/* Cloud icon */}
      <circle cx="195" cy="119" r="6" fill="#FFFFFF" />
      <circle cx="203" cy="117" r="7" fill="#FFFFFF" />
      <circle cx="211" cy="120" r="5.5" fill="#FFFFFF" />

      {/* Hydrosphere */}
      <rect x="20" y="138" width="206" height="25" rx="6" fill="#0284C7" />
      <text x="28" y="153.5" fontSize="8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Гидросфера · 70% поверхности' : 'Гидросфера · Жердің 70%-ы'}
      </text>

      {/* Lithosphere */}
      <rect x="20" y="167" width="206" height="25" rx="6" fill="#92400E" />
      <text x="28" y="182.5" fontSize="8" fontWeight="800" fill="#FEF3C7">
        {ru ? 'Литосфера · твёрдая кора' : 'Литосфера · қатты қабық'}
      </text>

      {/* RIGHT: Earth Interior Mass Wedge */}
      <rect x="240" y="34" width="166" height="164" rx="11" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
      <text x="323" y="50" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#0F241D">
        {ru ? 'Масса Земли по слоям' : 'Жер массасының үлесі'}
      </text>

      {/* Concentric Earth Cutaway (centered at 323, 108) */}
      {/* Outer ultra-thin blue+brown crust */}
      <circle cx="323" cy="100" r="42" fill="#0284C7" />
      <circle cx="323" cy="100" r="40" fill="#78350F" />
      {/* Mantle 67.2% */}
      <circle cx="323" cy="100" r="36" fill="#EA580C" />
      {/* Core 32.3% */}
      <circle cx="323" cy="100" r="19" fill="#FACC15" stroke="#B45309" strokeWidth="1.2" />
      <text x="323" y="103" textAnchor="middle" fontSize="8.2" fontWeight="900" fill="#78350F">32,3%</text>
      <text x="323" y="75" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">67,2%</text>

      {/* Legend pills with exact lecture percentages */}
      <rect x="249" y="147" width="72" height="19" rx="5" fill="#FFEDD5" stroke="#EA580C" strokeWidth="0.9" />
      <text x="285" y="159.5" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#9A3412">
        {ru ? 'Мантия 67,2%' : 'Мантия 67,2%'}
      </text>

      <rect x="326" y="147" width="71" height="19" rx="5" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="0.9" />
      <text x="361.5" y="159.5" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#854D0E">
        {ru ? 'Ядро 32,3%' : 'Ядро 32,3%'}
      </text>

      <rect x="249" y="171" width="148" height="20" rx="6" fill="#0F241D" />
      <text x="323" y="184" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#A7F3D0">
        {ru ? 'Кора 0,48% · Вода 0,02%!' : 'Литосфера 0,48% · Су 0,02%!'}
      </text>
    </svg>
  );
}

function artL5T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Четыре вида вещества биосферы по В.И. Вернадскому: живое, биогенное (уголь и нефть), биокосное (почва и минводы) и косное (магма и гранит)'
          : 'В.И. Вернадский бойынша биосфераның 4 заты: тірі, биогендік (көмір, мұнай), биожанама (топырақ) және жанама (магма, гранит)'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l5-t3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l5-t3-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? '4 вида вещества биосферы (Вернадский)' : 'Вернадскийдің 4 заты (жиі тест сұрағы!)'}
      </text>
      <rect x="294" y="8" width="112" height="18" rx="9" fill="#0F241D" />
      <text x="350" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FEF3C7">
        {ru ? '«Биосфера» · 1926' : '«Биосфера» · 1926 ж.'}
      </text>

      {/* QUADRANT 1: LIVING */}
      <rect x="14" y="34" width="191" height="78" rx="11" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.5" />
      <text x="24" y="50" fontSize="8.8" fontWeight="900" fill="#065F46">
        {ru ? '1. Живое вещество' : '1. Тірі зат'}
      </text>
      {/* Tree + Fox + Microbe */}
      <polygon points="32,88 42,64 52,88" fill="#0B7A53" />
      <rect x="40.5" y="88" width="3" height="7" fill="#78350F" />
      <polygon points="62,89 67,72 72,78 77,72 82,89" fill="#D97706" />
      <circle cx="96" cy="82" r="5" fill="#10B981" stroke="#065F46" strokeWidth="1" />
      <text x="110" y="72" fontSize="7.5" fontWeight="700" fill="#0F241D">
        {ru ? 'Все организмы:' : 'Барлық тірі ағза:'}
      </text>
      <text x="110" y="84" fontSize="7.2" fill="#065F46">
        {ru ? 'растения, звери,' : 'ағаш, жануар,'}
      </text>
      <text x="110" y="95" fontSize="7.2" fill="#065F46">
        {ru ? 'люди, микробы' : 'адам, микроб'}
      </text>

      {/* QUADRANT 2: BIOGENIC */}
      <rect x="215" y="34" width="191" height="78" rx="11" fill="#F1F5F9" stroke="#334155" strokeWidth="1.5" />
      <text x="225" y="50" fontSize="8.8" fontWeight="900" fill="#0F241D">
        {ru ? '2. Биогенное вещество' : '2. Биогендік зат'}
      </text>
      {/* Coal chunk + Black oil drop */}
      <polygon points="232,89 239,71 255,69 264,82 256,92 238,93" fill="#1E293B" stroke="#475569" strokeWidth="1" />
      <path d="M282 67 Q293 81 282 93 Q271 81 282 67 Z" fill="#0F172A" />
      <ellipse cx="279" cy="81" rx="2" ry="4" fill="#64748B" />
      <text x="302" y="71" fontSize="7.5" fontWeight="700" fill="#0F241D">
        {ru ? 'Бывшая жизнь:' : 'Ежелгі ағзадан:'}
      </text>
      <text x="302" y="83" fontSize="7.2" fontWeight="700" fill="#334155">
        {ru ? 'уголь Экибастуза,' : 'Қарағанды көмірі,'}
      </text>
      <text x="302" y="95" fontSize="7.2" fontWeight="700" fill="#334155">
        {ru ? 'нефть Каспия, газ' : 'Каспий мұнайы'}
      </text>

      {/* QUADRANT 3: BIOCOSMIC (EXAM STAR!) */}
      <rect x="14" y="120" width="191" height="78" rx="11" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.1" />
      <text x="24" y="136" fontSize="8.8" fontWeight="900" fill="#92400E">
        {ru ? '3. Биокосное ★' : '3. Биожанама ★'}
      </text>
      <rect x="122" y="125" width="76" height="15" rx="7.5" fill="#DC2626" />
      <text x="160" y="135.5" textAnchor="middle" fontSize="6.9" fontWeight="900" fill="#FFFFFF">
        {ru ? 'ХИТ ЭКЗАМЕНА!' : 'ТЕСТ ХИТІ!'}
      </text>
      {/* Soil slice + mineral water droplet */}
      <rect x="26" y="152" width="38" height="28" rx="4" fill="#78350F" />
      <rect x="26" y="152" width="38" height="8" rx="3" fill="#0B7A53" />
      <circle cx="36" cy="168" r="2.2" fill="#FEF3C7" />
      <circle cx="52" cy="171" r="2.5" fill="#D97706" />
      <path d="M80 154 Q88 166 80 176 Q72 166 80 154 Z" fill="#0284C7" />
      <text x="98" y="158" fontSize="7.8" fontWeight="900" fill="#92400E">
        {ru ? 'ПОЧВА (чернозём)' : 'ТОПЫРАҚ (қаратопырақ)'}
      </text>
      <text x="98" y="170" fontSize="7.1" fontWeight="700" fill="#78350F">
        {ru ? 'и минеральная вода' : 'және Сарыағаш суы'}
      </text>
      <text x="98" y="182" fontSize="7" fill="#475569">
        {ru ? '= живое + неживое!' : '= тірі + өлі қоспасы!'}
      </text>

      {/* QUADRANT 4: INERT / COSMIC */}
      <rect x="215" y="120" width="191" height="78" rx="11" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
      <text x="225" y="136" fontSize="8.8" fontWeight="900" fill="#991B1B">
        {ru ? '4. Косное вещество' : '4. Жанама зат'}
      </text>
      {/* Volcano magma + Granite rock + Meteor */}
      <polygon points="228,184 246,154 264,184" fill="#475569" />
      <path d="M242 158 Q246 149 250 158 Q254 166 246 170 Q238 166 242 158 Z" fill="#EF4444" />
      <polygon points="270,183 277,168 292,171 294,184" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
      <text x="302" y="158" fontSize="7.5" fontWeight="800" fill="#991B1B">
        {ru ? 'Без участия жизни:' : 'Тірі ағзасыз түзілген:'}
      </text>
      <text x="302" y="170" fontSize="7.2" fill="#7F1D1D">
        {ru ? 'магма, гранит,' : 'магма, гранит тас,'}
      </text>
      <text x="302" y="182" fontSize="7.2" fill="#7F1D1D">
        {ru ? 'метеориты, базальт' : 'метеориттер'}
      </text>
    </svg>
  );
}

function artL5T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Три этапа эволюции Земли: добиологический этап, биосфера и ноосфера — сфера разума человека'
          : 'Жер дамуының үш кезеңі: биологиялыққа дейінгі кезең, биосфера және ноосфера — ақыл-ой сферасы'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l5-t4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="50%" stopColor="#ECFDF5" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <radialGradient id="l5-t4-noo" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.06" />
        </radialGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l5-t4-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Ноосфера — 3-й этап · «Сфера разума»' : 'Ноосфера — 3-кезең · «Ақыл-ой сферасы»'}
      </text>
      <rect x="276" y="8" width="130" height="18" rx="9" fill="#0F241D" />
      <text x="341" y="20" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#A7F3D0">
        {ru ? 'Леруа 1927 · Вернадский' : 'Леруа 1927 · Вернадский'}
      </text>

      {/* STAGE 1: Pre-biological fiery Earth */}
      <rect x="14" y="42" width="102" height="120" rx="11" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.3" />
      <text x="65" y="56" textAnchor="middle" fontSize="7.8" fontWeight="900" fill="#991B1B">
        {ru ? '1. Добиологич.' : '1. Тіршілікке дейін'}
      </text>
      <circle cx="65" cy="94" r="24" fill="#991B1B" />
      <path d="M47 90 Q58 84 69 92 Q78 98 84 86" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M51 105 Q64 98 79 107" fill="none" stroke="#EF4444" strokeWidth="2.5" />
      <text x="65" y="135" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#7F1D1D">
        {ru ? 'Без жизни' : 'Тіршілік жоқ'}
      </text>
      <text x="65" y="147" textAnchor="middle" fontSize="6.9" fill="#64748B">
        {ru ? '> 4 млрд лет' : '> 4 млрд жыл'}
      </text>

      {/* Arrow 1 -> 2 */}
      <path d="M119 100 H134 M129 95 L135 100 L129 105" fill="none" stroke="#0F241D" strokeWidth="2.2" strokeLinecap="round" />

      {/* STAGE 2: Biosphere (3.5-4B yrs) */}
      <rect x="138" y="42" width="106" height="120" rx="11" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="191" y="56" textAnchor="middle" fontSize="8" fontWeight="900" fill="#065F46">
        {ru ? '2. Биосфера' : '2. Биосфера'}
      </text>
      <circle cx="191" cy="94" r="25" fill="#0284C7" />
      <path d="M174 84 Q188 78 202 89 Q198 103 184 102 Q173 96 174 84 Z" fill="#10B981" />
      <path d="M196 101 Q208 99 211 108 Q201 114 195 107 Z" fill="#059669" />
      <text x="191" y="135" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#065F46">
        {ru ? 'Эпоха жизни' : 'Тіршілік дәуірі'}
      </text>
      <text x="191" y="147" textAnchor="middle" fontSize="6.9" fill="#475569">
        {ru ? '3,5–4 млрд лет' : '3,5–4 млрд жыл'}
      </text>

      {/* Arrow 2 -> 3 */}
      <path d="M247 100 H262 M257 95 L263 100 L257 105" fill="none" stroke="#0B7A53" strokeWidth="2.4" strokeLinecap="round" />

      {/* STAGE 3: NOOSPHERE (Highlighted) */}
      <rect x="266" y="34" width="140" height="128" rx="12" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="2.2" />
      <circle cx="336" cy="94" r="46" fill="url(#l5-t4-noo)" />
      <rect x="278" y="40" width="116" height="17" rx="8.5" fill="#0B7A53" />
      <text x="336" y="51.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">
        {ru ? '3. НООСФЕРА (Разум)' : '3. НООСФЕРА (Ақыл)'}
      </text>

      {/* Glowing Science/Mind Halo + Green Earth */}
      <circle cx="336" cy="94" r="26" fill="#0284C7" stroke="#065F46" strokeWidth="1.4" />
      <path d="M318 84 Q332 77 348 87 Q345 103 330 103 Q317 97 318 84 Z" fill="#10B981" />
      <path d="M342 102 Q355 99 357 110 Q346 115 340 108 Z" fill="#34D399" />
      {/* Orbiting science/clean-tech ring */}
      <ellipse cx="336" cy="94" rx="38" ry="13" fill="none" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="4 2" transform="rotate(-18 336 94)" />
      {/* Mini Wind Turbine on left of globe */}
      <line x1="286" y1="115" x2="286" y2="95" stroke="#0F241D" strokeWidth="1.6" />
      <path d="M286 95 L280 88 M286 95 L293 91 M286 95 L285 103" stroke="#0B7A53" strokeWidth="1.4" strokeLinecap="round" />
      {/* Mini Satellite / Mind spark on top-right */}
      <rect x="374" y="70" width="12" height="7" rx="1.5" fill="#7C3AED" />
      <line x1="368" y1="73.5" x2="392" y2="73.5" stroke="#0369A1" strokeWidth="2.2" />

      <text x="336" y="137" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#065F46">
        {ru ? 'Наука + гармония с Землёй' : 'Ғылым + табиғат үйлесімі'}
      </text>
      <text x="336" y="150" textAnchor="middle" fontSize="6.9" fill="#0369A1" fontWeight="700">
        {ru ? '«Ноос» = разум (1944)' : '«Ноос» = ақыл-ой (1944)'}
      </text>

      {/* Bottom Kazakhstan & Modern Examples */}
      <rect x="14" y="172" width="392" height="27" rx="8" fill="#0F241D" />
      <text x="210" y="189" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#A7F3D0">
        {ru
          ? 'Шаги к ноосфере: ВИЭ (солнце/ветер), переработка отходов и спасение Северного Арала'
          : 'Ноосфераға қадам: күн-жел энергиясы, қалдықсыз өндіріс, Солтүстік Аралды сақтау'}
      </text>
    </svg>
  );
}

function artL5T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Педосфера толщиной от 20 см до 1 м (чернозём Северного Казахстана) с увеличением трёх фаз почвы: твёрдые частицы, вода и воздух'
          : 'Қалыңдығы 20 см – 1 м педосфера (Солтүстік Қазақстан қаратопырағы) және оның 3 фазасы: қатты бөлшек, су және ауа'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l5-t5-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l5-t5-chernozem" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#451A03" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l5-t5-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Педосфера и «Плёнка жизни» · 3 фазы почвы' : 'Педосфера және «Өмір қабықшасы» · 3 фаза'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.9" />
      <text x="349" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#92400E">
        {ru ? '20 см – 1 м' : '20 см – 1 м'}
      </text>

      {/* LEFT: Soil Cutaway (Northern Kazakhstan Wheat Chernozem) */}
      <rect x="14" y="34" width="194" height="130" rx="11" fill="#E0F2FE" stroke="#78350F" strokeWidth="1.5" />
      {/* Golden wheat stalks on top */}
      {[40, 62, 84, 108, 130, 152].map((wx, i) => (
        <g key={i}>
          <path d={`M${wx} 82 Q${wx - 2} 66 ${wx + 2} 50`} fill="none" stroke="#D97706" strokeWidth="1.8" />
          <ellipse cx={wx + 2} cy="49" rx="3.2" ry="6.5" fill="#F59E0B" />
        </g>
      ))}
      <text x="111" y="45" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#92400E">
        {ru ? 'Пшеница · «Плёнка жизни»' : 'Бидай · «Өмір қабықшасы»'}
      </text>

      {/* Grass surface line */}
      <rect x="15" y="79" width="192" height="6" fill="#10B981" />

      {/* Pedosphere Fertile Chernozem Layer */}
      <rect x="15" y="85" width="192" height="50" fill="url(#l5-t5-chernozem)" />
      {/* Roots inside pedosphere */}
      <path d="M62 85 Q58 106 48 122 M62 85 Q66 108 75 124 M130 85 Q125 104 116 122 M130 85 Q138 106 144 125" fill="none" stroke="#FEF3C7" strokeWidth="1.2" opacity="0.85" />
      {/* Thickness bracket */}
      <path d="M24 88 H20 V132 H24" fill="none" stroke="#FEF3C7" strokeWidth="1.6" />
      <text x="30" y="108" fontSize="8.2" fontWeight="900" fill="#FEF3C7">20 см – 1 м</text>
      <text x="30" y="121" fontSize="7.3" fontWeight="700" fill="#A7F3D0">
        {ru ? 'Педосфера (чернозём)' : 'Педосфера (қаратопырақ)'}
      </text>

      {/* Underlying Bedrock */}
      <path d="M15 135 H207 V154 Q207 163 198 163 H24 Q15 163 15 154 Z" fill="#64748B" />
      <text x="111" y="152" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#E2E8F0">
        {ru ? 'Материнская горная порода' : 'Астыңғы тау жынысы'}
      </text>

      {/* Magnifier zoom cone from pedosphere to right circle */}
      <circle cx="176" cy="110" r="10" fill="none" stroke="#F59E0B" strokeWidth="2" />
      <polygon points="184,102 258,48 258,158 184,118" fill="#FEF3C7" opacity="0.55" />

      {/* RIGHT: Magnified 3 Phases Inside Soil */}
      <circle cx="318" cy="102" r="60" fill="#FFFFFF" stroke="#0F241D" strokeWidth="2.4" />
      {/* Air pore background tint */}
      <circle cx="318" cy="102" r="56" fill="#F8FAFC" />

      {/* Water films around soil grains (blue halos) */}
      <circle cx="294" cy="86" r="20" fill="#BAE6FD" />
      <circle cx="338" cy="84" r="18" fill="#BAE6FD" />
      <circle cx="314" cy="124" r="21" fill="#BAE6FD" />
      <circle cx="351" cy="116" r="14" fill="#BAE6FD" />

      {/* Solid soil grains (dark brown particles) */}
      <path d="M280 86 Q285 71 301 73 Q311 82 304 96 Q291 101 280 86 Z" fill="#78350F" />
      <path d="M326 83 Q333 70 347 74 Q353 85 344 95 Q330 96 326 83 Z" fill="#92400E" />
      <path d="M298 124 Q306 110 322 112 Q331 124 323 137 Q306 139 298 124 Z" fill="#78350F" />
      <circle cx="350" cy="116" r="10" fill="#92400E" />

      {/* Labels inside zoom loupe */}
      <text x="294" y="88" textAnchor="middle" fontSize="7.2" fontWeight="900" fill="#FEF3C7">
        {ru ? '1. Твёрдая' : '1. Қатты'}
      </text>
      <rect x="303" y="96" width="44" height="14" rx="7" fill="#FFFFFF" stroke="#64748B" strokeWidth="0.9" />
      <text x="325" y="105.5" textAnchor="middle" fontSize="6.9" fontWeight="800" fill="#0F241D">
        {ru ? '3. Воздух' : '3. Ауа O₂'}
      </text>
      <rect x="331" y="131" width="42" height="14" rx="7" fill="#0284C7" />
      <text x="352" y="140.5" textAnchor="middle" fontSize="6.9" fontWeight="800" fill="#FFFFFF">
        {ru ? '2. Вода' : '2. Су'}
      </text>

      {/* Bottom Summary Strip */}
      <rect x="14" y="173" width="392" height="26" rx="8" fill="#0F241D" />
      <text x="210" y="189.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#A7F3D0">
        {ru
          ? 'Педосфера = 3 фазы (твёрдая + вода + воздух) · Чернозём Северного Казахстана'
          : 'Педосфера = 3 фаза (қатты + су + ауа) · Солтүстік Қазақстанның бай қаратопырағы'}
      </text>
    </svg>
  );
}

function artL5T6(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Большой геологический круговорот (океан, тучи, горы, река) и малый биотический круговорот внутри него (почва, растение, животное, микробы)'
          : 'Үлкен геологиялық айналым (мұхит, бұлт, тау, өзен) және оның ішіндегі кіші биотикалық айналым (топырақ, өсімдік, жануар, микроб)'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l5-t6-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l5-t6-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Большой (геологический) и Малый (биотический)' : 'Үлкен (геологиялық) және Кіші (биотикалық)'}
      </text>
      <rect x="304" y="8" width="102" height="18" rx="9" fill="#0F241D" />
      <text x="355" y="20" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#A7F3D0">
        {ru ? 'Вернадский · 1926' : 'Вернадский · 1926'}
      </text>

      {/* OUTER LOOP: BIG GEOLOGICAL CYCLE */}
      <rect x="14" y="34" width="392" height="132" rx="22" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" strokeDasharray="7 3" />
      <rect x="114" y="27" width="192" height="16" rx="8" fill="#0369A1" />
      <text x="210" y="38" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#FFFFFF">
        {ru ? 'БОЛЬШОЙ (геологический) · млн лет' : 'ҮЛКЕН (геологиялық) · млн жыл'}
      </text>

      {/* Top-Left: Sun + Ocean Evaporation */}
      <circle cx="44" cy="60" r="11" fill="#F59E0B" />
      <rect x="22" y="122" width="70" height="34" rx="7" fill="#0284C7" />
      <text x="57" y="141" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Океан' : 'Мұхит'}
      </text>
      {/* Evaporation upward arrow */}
      <path d="M52 119 Q46 98 56 80" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="57,76 51,83 59,84" fill="#0284C7" />
      <text x="36" y="101" fontSize="6.9" fontWeight="700" fill="#0369A1">
        {ru ? 'Пар ↑' : 'Бу ↑'}
      </text>

      {/* Top clouds moving right */}
      <g fill="#BAE6FD" stroke="#0284C7" strokeWidth="1">
        <circle cx="88" cy="58" r="8" />
        <circle cx="99" cy="55" r="10" />
        <circle cx="110" cy="58" r="7" />
      </g>
      <path d="M126 57 H296 M291 53 L297 57 L291 61" fill="none" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" />
      <g fill="#94A3B8" stroke="#475569" strokeWidth="1">
        <circle cx="318" cy="58" r="8" />
        <circle cx="329" cy="55" r="10" />
        <circle cx="340" cy="58" r="7" />
      </g>

      {/* Right: Mountains weathering + River returning */}
      <polygon points="322,138 352,82 376,118 388,98 400,138" fill="#92400E" opacity="0.85" />
      <polygon points="352,82 344,96 360,96" fill="#F8FAFC" />
      {/* Rain onto mountains */}
      <path d="M326 68 L324 76 M336 68 L334 76" stroke="#0284C7" strokeWidth="1.6" strokeLinecap="round" />
      <text x="362" y="150" textAnchor="middle" fontSize="7.7" fontWeight="800" fill="#78350F">
        {ru ? 'Горы · породы' : 'Тау · жыныс'}
      </text>

      {/* Bottom geological river return arrow */}
      <path d="M326 156 H100 M105 152 L99 156 L105 160" fill="none" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" />
      <text x="210" y="162" textAnchor="middle" fontSize="6.9" fontWeight="800" fill="#0369A1">
        {ru ? '← Сток рек и разрушение пород обратно в океан' : '← Өзен ағысы мен тау бұзылуы мұхитқа оралады'}
      </text>

      {/* INNER LOOP: SMALL BIOTIC CYCLE (Emerald Oval inside!) */}
      <rect x="108" y="68" width="204" height="78" rx="16" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="2" />
      <text x="210" y="81" textAnchor="middle" fontSize="7.9" fontWeight="900" fill="#065F46">
        {ru ? 'МАЛЫЙ (биотический) · за сезон!' : 'КІШІ (биотикалық) · 1 маусымда!'}
      </text>

      {/* 4 Mini Nodes in Inner Cycle */}
      {/* Soil */}
      <rect x="116" y="106" width="44" height="24" rx="6" fill="#78350F" />
      <text x="138" y="121" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#FEF3C7">
        {ru ? 'Почва' : 'Топырақ'}
      </text>
      {/* Plant */}
      <rect x="167" y="87" width="46" height="22" rx="6" fill="#10B981" />
      <text x="190" y="101" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Растение' : 'Өсімдік'}
      </text>
      {/* Animal */}
      <rect x="225" y="87" width="46" height="22" rx="6" fill="#F59E0B" />
      <text x="248" y="101" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Животное' : 'Жануар'}
      </text>
      {/* Microbes */}
      <rect x="256" y="116" width="48" height="22" rx="6" fill="#7C3AED" />
      <text x="280" y="130" textAnchor="middle" fontSize="7.1" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Микробы' : 'Бактерия'}
      </text>

      {/* Inner connecting arrows */}
      <path d="M148 106 L165 98 M214 98 H224 M262 110 L270 116 M255 129 H163" fill="none" stroke="#065F46" strokeWidth="1.6" strokeLinecap="round" />
      <polygon points="161,129 167,126 167,132" fill="#065F46" />
      <text x="210" y="139" textAnchor="middle" fontSize="6.7" fontWeight="800" fill="#065F46">
        {ru ? 'Осенний лист → перегной → росток' : 'Жапырақ шіріп → қайта қорек'}
      </text>

      {/* Bottom 2-Pill Exam Rule */}
      <rect x="14" y="174" width="191" height="25" rx="7" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1" />
      <text x="109.5" y="190" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#0369A1">
        {ru ? 'Горы, вода, геология → БОЛЬШОЙ' : 'Су, тау, геология → ҮЛКЕН'}
      </text>

      <rect x="215" y="174" width="191" height="25" rx="7" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.2" />
      <text x="310.5" y="190" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#065F46">
        {ru ? 'Участвуют живые → МАЛЫЙ!' : 'Тірі ағза қатысса → КІШІ!'}
      </text>
    </svg>
  );
}

const ART_MAP: Record<string, ArtFn> = {
  'l1-t1': artL1T1,
  'l1-t2': artL1T2,
  'l1-t3': artL1T3,
  'l1-t4': artL1T4,
  'l1-t5': artL1T5,
  'l2-t1': artL2T1,
  'l2-t2': artL2T2,
  'l2-t3': artL2T3,
  'l2-t4': artL2T4,
  'l2-t5': artL2T5,
  'l2-t6': artL2T6,
  'l3-t1': artL3T1,
  'l3-t2': artL3T2,
  'l3-t3': artL3T3,
  'l3-t4': artL3T4,
  'l3-t5': artL3T5,
  'l3-t6': artL3T6,
  'l4-t1': artL4T1,
  'l4-t2': artL4T2,
  'l4-t3': artL4T3,
  'l4-t4': artL4T4,
  'l4-t5': artL4T5,
  'l4-t6': artL4T6,
  'l5-t1': artL5T1,
  'l5-t2': artL5T2,
  'l5-t3': artL5T3,
  'l5-t4': artL5T4,
  'l5-t5': artL5T5,
  'l5-t6': artL5T6,
};

export function renderTermArtPart1(termId: string, lang: StudyLang): ReactNode | null {
  const renderer = ART_MAP[termId];
  return renderer ? renderer(lang === 'ru') : null;
}
