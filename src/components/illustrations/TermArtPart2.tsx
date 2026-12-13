import type { ReactNode } from 'react';
import type { StudyLang } from '../../types/ecology';

const FONT = 'system-ui, -apple-system, sans-serif';

export const TERM_ART_PART2_IDS: readonly string[] = [
  'l6-t1',
  'l6-t2',
  'l6-t3',
  'l6-t4',
  'l6-t5',
  'l7-t1',
  'l7-t2',
  'l7-t3',
  'l7-t4',
  'l7-t5',
  'l8-t1',
  'l8-t2',
  'l8-t3',
  'l8-t4',
  'l8-t5',
  'l8-t6',
  'l9-t1',
  'l9-t2',
  'l9-t3',
  'l9-t4',
  'l9-t5',
  'l9-t6',
  'l10-t1',
  'l10-t2',
  'l10-t3',
  'l10-t4',
  'l10-t5',
] as const;

type ArtFn = (ru: boolean) => ReactNode;

/* ============================================================================
 * LECTURE 6: Sustainable Development, 3 Pillars, Rio-92, Summits & 5 Levels
 * ============================================================================ */

function artL6T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Мост поколений устойчивого развития 1987 года: Сегодня и Будущие поколения под знаменем доклада Брундтланд'
          : '1987 жылғы тұрақты дамудың ұрпақтар көпірі: Бүгін және Болашақ ұрпақ Брундтланд баяндамасы аясында'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l6-t1-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="65%" stopColor="#ECFDF5" />
          <stop offset="100%" stopColor="#D1FAE5" />
        </linearGradient>
        <linearGradient id="l6-t1-bridge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0369A1" />
          <stop offset="50%" stopColor="#0B7A53" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id="l6-t1-river" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="50%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l6-t1-bg)" />

      {/* Top Brundtland 1987 Banner */}
      <rect x="40" y="9" width="340" height="26" rx="13" fill="#0F241D" />
      <rect x="46" y="13" width="44" height="18" rx="9" fill="#10B981" />
      <text x="68" y="25" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">1987</text>
      <text x="232" y="25" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#ECFDF5">
        {ru ? 'Брундтланд · «Наше общее будущее»' : 'Брундтланд · «Біздің ортақ болашақ»'}
      </text>

      {/* Sun in upper sky */}
      <circle cx="210" cy="59" r="13" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
      <circle cx="210" cy="59" r="7.5" fill="#FBBF24" />

      {/* River & Valley under bridge */}
      <path d="M0 156 Q105 148 210 156 Q315 164 420 154 L420 210 L0 210 Z" fill="#A7F3D0" opacity="0.5" />
      <path d="M138 158 Q210 146 282 158 L308 178 L112 178 Z" fill="url(#l6-t1-river)" opacity="0.85" />
      <path d="M168 166 Q210 160 252 166" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="6 4" />

      {/* Left Bank: Today (2026) */}
      <path d="M0 144 Q62 138 134 148 L120 178 L0 178 Z" fill="#D1FAE5" stroke="#0B7A53" strokeWidth="1" />
      {/* Green city & wind turbine */}
      <rect x="18" y="114" width="18" height="30" rx="2" fill="#0369A1" />
      <rect x="22" y="119" width="4" height="4" fill="#E0F2FE" />
      <rect x="29" y="119" width="4" height="4" fill="#E0F2FE" />
      <rect x="22" y="127" width="4" height="4" fill="#E0F2FE" />
      <rect x="29" y="127" width="4" height="4" fill="#E0F2FE" />
      <rect x="40" y="122" width="22" height="22" rx="2" fill="#0B7A53" />
      {/* Solar roof */}
      <polygon points="41,121 61,121 58,115 44,115" fill="#0284C7" stroke="#BAE6FD" strokeWidth="0.7" />
      {/* Wind turbine */}
      <line x1="78" y1="143" x2="78" y2="108" stroke="#334155" strokeWidth="2" />
      <circle cx="78" cy="108" r="2.2" fill="#0F241D" />
      <path d="M78 108 L78 96 M78 108 L88 114 M78 108 L68 114" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" />
      {/* Today label pill */}
      <rect x="12" y="54" width="106" height="24" rx="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.2" />
      <text x="65" y="65" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#0369A1">
        {ru ? 'Сегодня (2026)' : 'Бүгін (2026)'}
      </text>
      <text x="65" y="74.5" textAnchor="middle" fontSize="7.2" fontWeight="600" fill="#475569">
        {ru ? 'Разумные потребности' : 'Тиімді тұтыну'}
      </text>

      {/* Right Bank: Future Generations */}
      <path d="M286 148 Q358 138 420 144 L420 178 L300 178 Z" fill="#D1FAE5" stroke="#0B7A53" strokeWidth="1" />
      {/* Lush trees & next-gen children silhouettes */}
      <rect x="336" y="128" width="4" height="16" fill="#78350F" />
      <circle cx="338" cy="121" r="11" fill="#10B981" />
      <rect x="357" y="131" width="3.5" height="13" fill="#78350F" />
      <circle cx="359" cy="125" r="8.5" fill="#059669" />
      {/* Parent & child figures */}
      <circle cx="384" cy="122" r="4" fill="#0F241D" />
      <path d="M379 143 L381 128 L387 128 L389 143 Z" fill="#0B7A53" />
      <circle cx="397" cy="128" r="3" fill="#0F241D" />
      <path d="M394 143 L395 132 L399 132 L400 143 Z" fill="#D97706" />
      <line x1="388" y1="133" x2="394" y2="135" stroke="#0F241D" strokeWidth="1.3" strokeLinecap="round" />
      {/* Future label pill */}
      <rect x="298" y="54" width="110" height="24" rx="8" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.2" />
      <text x="353" y="65" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#065F46">
        {ru ? 'Будущие поколения' : 'Болашақ ұрпақ'}
      </text>
      <text x="353" y="74.5" textAnchor="middle" fontSize="7.2" fontWeight="600" fill="#475569">
        {ru ? 'Чистая вода и природа' : 'Таза су мен табиғат'}
      </text>

      {/* Generational Bridge */}
      <path d="M104 142 Q210 92 316 142" fill="none" stroke="url(#l6-t1-bridge)" strokeWidth="7" strokeLinecap="round" />
      <path d="M116 144 Q210 106 304 144" fill="none" stroke="#0F241D" strokeWidth="1.8" strokeDasharray="4 4" />
      {/* Vertical suspension cables */}
      <line x1="146" y1="125" x2="146" y2="144" stroke="#0B7A53" strokeWidth="1.4" />
      <line x1="178" y1="117" x2="178" y2="144" stroke="#0B7A53" strokeWidth="1.4" />
      <line x1="210" y1="115" x2="210" y2="144" stroke="#0B7A53" strokeWidth="1.4" />
      <line x1="242" y1="117" x2="242" y2="144" stroke="#0B7A53" strokeWidth="1.4" />
      <line x1="274" y1="125" x2="274" y2="144" stroke="#0B7A53" strokeWidth="1.4" />
      {/* Bridge deck */}
      <line x1="94" y1="144" x2="326" y2="144" stroke="#0F241D" strokeWidth="3.5" strokeLinecap="round" />

      {/* Center Equilibrium Pill on Bridge */}
      <rect x="144" y="83" width="132" height="22" rx="11" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="210" y="97" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#065F46">
        {ru ? 'Сегодня ↔ Завтра (Баланс)' : 'Бүгін ↔ Ертең (Теңгерім)'}
      </text>

      {/* Bottom Takeaway Bar */}
      <rect x="14" y="182" width="392" height="21" rx="7" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1" />
      <text x="210" y="195.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#0F241D">
        {ru
          ? '100 деревьев срубил → 150 посадил · Жить НЕ в долг у детей и внуков'
          : '100 ағаш кессе → 150 көшет ек · Балалар мен немерелерден қарыз алмау'}
      </text>
    </svg>
  );
}

function artL6T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Три опоры устойчивого развития: храм на трёх колоннах и диаграмма Венна — Экология, Экономика, Социум'
          : 'Тұрақты дамудың үш тірегі: үш бағаналы ғимарат пен Венн диаграммасы — Экология, Экономика, Әлеумет'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l6-t2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#F0F9FF" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l6-t2-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Три опоры (фактора) устойчивого развития' : 'Тұрақты дамудың 3 тірегі (факторы)'}
      </text>
      <rect x="310" y="8" width="96" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="0.9" />
      <text x="358" y="20" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#065F46">
        {ru ? '1987 / 1992 · 3 опоры' : '1987 / 1992 · 3 тірек'}
      </text>

      {/* Left: 3-Pillar Classical Temple */}
      {/* Roof Pediment */}
      <polygon points="18,64 108,34 198,64" fill="#0F241D" />
      <polygon points="32,60 108,40 184,60" fill="#0B7A53" />
      <text x="108" y="57" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'УСТОЙЧИВОСТЬ' : 'ТҰРАҚТЫ ДАМУ'}
      </text>
      <rect x="16" y="64" width="184" height="8" rx="2" fill="#334155" />

      {/* Pillar 1: Ecology */}
      <rect x="28" y="72" width="42" height="78" rx="3" fill="#D1FAE5" stroke="#0B7A53" strokeWidth="1.4" />
      <line x1="36" y1="76" x2="36" y2="146" stroke="#10B981" strokeWidth="0.9" opacity="0.55" />
      <line x1="62" y1="76" x2="62" y2="146" stroke="#10B981" strokeWidth="0.9" opacity="0.55" />
      <circle cx="49" cy="96" r="10" fill="#0B7A53" />
      <path d="M45 99 Q49 88 55 93 Q52 101 45 99 Z" fill="#A7F3D0" />
      <text x="49" y="121" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#065F46">
        {ru ? 'Экология' : 'Экология'}
      </text>
      <text x="49" y="133" textAnchor="middle" fontSize="6.7" fill="#334155">
        {ru ? 'Фильтры' : 'Табиғат'}
      </text>

      {/* Pillar 2: Economy */}
      <rect x="87" y="72" width="42" height="78" rx="3" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.4" />
      <line x1="95" y1="76" x2="95" y2="146" stroke="#38BDF8" strokeWidth="0.9" opacity="0.55" />
      <line x1="121" y1="76" x2="121" y2="146" stroke="#38BDF8" strokeWidth="0.9" opacity="0.55" />
      <circle cx="108" cy="96" r="10" fill="#0369A1" />
      <path d="M102 100 L106 96 L109 98 L114 91" fill="none" stroke="#E0F2FE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <text x="108" y="121" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#0369A1">
        {ru ? 'Экономика' : 'Экономика'}
      </text>
      <text x="108" y="133" textAnchor="middle" fontSize="6.7" fill="#334155">
        {ru ? 'Доход' : 'Өндіріс'}
      </text>

      {/* Pillar 3: Society */}
      <rect x="146" y="72" width="42" height="78" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
      <line x1="154" y1="76" x2="154" y2="146" stroke="#FBBF24" strokeWidth="0.9" opacity="0.55" />
      <line x1="180" y1="76" x2="180" y2="146" stroke="#FBBF24" strokeWidth="0.9" opacity="0.55" />
      <circle cx="167" cy="96" r="10" fill="#D97706" />
      <circle cx="167" cy="93" r="3" fill="#FEF3C7" />
      <path d="M161 102 Q167 96 173 102" fill="none" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
      <text x="167" y="121" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#92400E">
        {ru ? 'Социум' : 'Әлеумет'}
      </text>
      <text x="167" y="133" textAnchor="middle" fontSize="6.7" fill="#334155">
        {ru ? 'Школы' : 'Білім'}
      </text>

      {/* Temple Base */}
      <rect x="16" y="150" width="184" height="8" rx="2" fill="#334155" />
      <rect x="12" y="158" width="192" height="6" rx="2" fill="#0F241D" />

      {/* Right: 3-Circle Venn Intersection */}
      <rect x="214" y="34" width="192" height="130" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
      {/* Top Circle: Ecology */}
      <circle cx="310" cy="76" r="37" fill="#10B981" fillOpacity="0.22" stroke="#0B7A53" strokeWidth="1.6" />
      {/* Bottom-Left Circle: Economy */}
      <circle cx="282" cy="118" r="37" fill="#0284C7" fillOpacity="0.22" stroke="#0369A1" strokeWidth="1.6" />
      {/* Bottom-Right Circle: Society */}
      <circle cx="338" cy="118" r="37" fill="#F59E0B" fillOpacity="0.24" stroke="#D97706" strokeWidth="1.6" />

      {/* Circle Labels */}
      <text x="310" y="55" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#065F46">
        {ru ? 'ЭКОЛОГИЯ' : 'ЭКОЛОГИЯ'}
      </text>
      <text x="270" y="135" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#0369A1">
        {ru ? 'ЭКОНОМИКА' : 'ЭКОНОМИКА'}
      </text>
      <text x="351" y="135" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#B45309">
        {ru ? 'СОЦИУМ' : 'ӘЛЕУМЕТ'}
      </text>

      {/* Glowing Center Core */}
      <circle cx="310" cy="103" r="15" fill="#0F241D" stroke="#FFFFFF" strokeWidth="2" />
      <text x="310" y="101.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#A7F3D0">
        {ru ? 'УР' : 'ТД'}
      </text>
      <text x="310" y="110" textAnchor="middle" fontSize="5.8" fontWeight="700" fill="#FFFFFF">
        {ru ? 'БАЛАНС' : 'ТЕПЕ-ТЕҢ'}
      </text>

      {/* Bottom Rule Strip */}
      <rect x="14" y="175" width="392" height="25" rx="7" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1" />
      <text x="210" y="186" textAnchor="middle" fontSize="8" fontWeight="800" fill="#065F46">
        {ru
          ? 'Убрать любую одну опору — табурет падает!'
          : 'Үш аяқты орындық: бір тірек болмаса — құлайды!'}
      </text>
      <text x="210" y="196.5" textAnchor="middle" fontSize="7.4" fill="#475569">
        {ru
          ? 'Чистый завод: фильтры (эко) + рабочие места (экон) + медицина и школы (соц)'
          : 'Таза зауыт: сүзгі (эко) + жалақы/өнім (экон) + қауіпсіз орта мен білім (әлеумет)'}
      </text>
    </svg>
  );
}

function artL6T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Свиток Саммита Земли в Рио-де-Жанейро 1992 с тремя печатями: Декларация, Консенсус по лесам и Повестка дня 21'
          : '1992 жылғы Рио-де-Жанейро саммитінің үш мөрлі құжаты: Декларация, Орман консенсусы және Күн тәртібі 21'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l6-t3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l6-t3-scroll" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FEF9E7" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l6-t3-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Саммит Земли · Рио-де-Жанейро' : 'Жер саммиті · Рио-де-Жанейро'}
      </text>
      <rect x="276" y="8" width="130" height="18" rx="9" fill="#0369A1" />
      <text x="341" y="20" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#FFFFFF">
        {ru ? '1992 · 178 государств' : '1992 · 178 мемлекет'}
      </text>

      {/* Rolled Scroll Parchment */}
      <rect x="22" y="34" width="376" height="132" rx="12" fill="url(#l6-t3-scroll)" stroke="#D97706" strokeWidth="1.5" />
      {/* Left & Right Scroll Rods */}
      <rect x="14" y="30" width="14" height="140" rx="7" fill="#B45309" stroke="#78350F" strokeWidth="1" />
      <rect x="392" y="30" width="14" height="140" rx="7" fill="#B45309" stroke="#78350F" strokeWidth="1" />

      {/* Scroll Heading & Mini Earth Icon */}
      <circle cx="52" cy="52" r="10" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.2" />
      <path d="M46 50 Q52 46 58 50 Q54 57 46 54 Z" fill="#10B981" />
      <text x="69" y="50" fontSize="9.2" fontWeight="800" fill="#0F241D">
        {ru ? '3 главных документа конференции ООН (Рио-92)' : 'БҰҰ конференциясының 3 басты құжаты (Рио-92)'}
      </text>
      <text x="69" y="61" fontSize="7.6" fill="#64748B">
        {ru ? 'Глобальная дорожная карта сохранения планеты в XXI веке' : 'XXI ғасырда Жерді сақтаудың бүкіләлемдік іс-қимыл жоспары'}
      </text>
      <line x1="40" y1="68" x2="380" y2="68" stroke="#FDE68A" strokeWidth="1.2" />

      {/* Seal 1: Rio Declaration */}
      <rect x="38" y="76" width="104" height="80" rx="8" fill="#F0F9FF" stroke="#0369A1" strokeWidth="1.2" />
      <polygon points="82,112 90,122 98,112" fill="#0284C7" opacity="0.5" />
      <circle cx="90" cy="99" r="15" fill="#0369A1" stroke="#BAE6FD" strokeWidth="2.5" />
      <text x="90" y="102.5" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#FFFFFF">№1</text>
      <text x="90" y="133" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#0369A1">
        {ru ? 'Декларация' : 'Декларация'}
      </text>
      <text x="90" y="145" textAnchor="middle" fontSize="7" fill="#475569">
        {ru ? 'Принципы права' : 'Құқық қағидаты'}
      </text>

      {/* Seal 2: Forest Consensus */}
      <rect x="152" y="76" width="106" height="80" rx="8" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.2" />
      <polygon points="197,112 205,122 213,112" fill="#10B981" opacity="0.5" />
      <circle cx="205" cy="99" r="15" fill="#0B7A53" stroke="#A7F3D0" strokeWidth="2.5" />
      <polygon points="205,89 198,100 212,100" fill="#FFFFFF" />
      <polygon points="205,95 196,106 214,106" fill="#A7F3D0" />
      <rect x="203.5" y="106" width="3" height="4" fill="#FEF3C7" />
      <text x="205" y="133" textAnchor="middle" fontSize="8" fontWeight="800" fill="#065F46">
        {ru ? 'Консенсус лесов' : 'Орман консенсусы'}
      </text>
      <text x="205" y="145" textAnchor="middle" fontSize="7" fill="#475569">
        {ru ? 'Охрана лесов' : 'Орманды қорғау'}
      </text>

      {/* Seal 3: Agenda 21 (Highlighted Focal Seal) */}
      <rect x="268" y="74" width="114" height="84" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      <polygon points="316,113 325,123 334,113" fill="#D97706" opacity="0.55" />
      <circle cx="325" cy="98" r="17" fill="#D97706" stroke="#FFFFFF" strokeWidth="2.5" />
      <text x="325" y="102.5" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#FFFFFF">21</text>
      <text x="325" y="134" textAnchor="middle" fontSize="8.3" fontWeight="900" fill="#92400E">
        {ru ? '«Повестка дня – 21»' : '«Күн тәртібі – 21»'}
      </text>
      <text x="325" y="146" textAnchor="middle" fontSize="7" fontWeight="700" fill="#B45309">
        {ru ? 'Главный план XXI в.' : 'XXI ғ. басты жоспары'}
      </text>

      {/* Bottom RK Context Strip */}
      <rect x="14" y="176" width="392" height="24" rx="7" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1" />
      <text x="210" y="191.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F241D">
        {ru
          ? 'В РК по «Повестке-21»: бассейновые советы (Или-Балхаш), экотуризм и зелёная энергетика'
          : 'ҚР «Күн тәртібі – 21» аясында: Іле-Балқаш қорғау, экотуризм және жасыл энергетика'}
      </text>
    </svg>
  );
}

function artL6T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Четырёхступенчатая лестница саммитов ООН: 1987 Брундтланд, 1992 Рио, 2000 Нью-Йорк, 2002 Йоханнесбург'
          : 'БҰҰ саммиттерінің төрт сатылы баспалдағы: 1987 Брундтланд, 1992 Рио, 2000 Нью-Йорк, 2002 Йоханнесбург'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l6-t4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="l6-t4-arrow" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#0369A1" />
          <stop offset="100%" stopColor="#0B7A53" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l6-t4-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Лестница глобальных саммитов ООН' : 'БҰҰ ғаламдық саммиттер баспалдағы'}
      </text>
      <rect x="284" y="8" width="122" height="18" rx="9" fill="#0F241D" />
      <text x="345" y="20" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#A7F3D0">
        1987 → 1992 → 2000 → 2002
      </text>

      {/* Ascending diagonal trend line */}
      <path d="M34 152 L382 54" fill="none" stroke="url(#l6-t4-arrow)" strokeWidth="2.4" strokeDasharray="5 4" opacity="0.45" />
      <polygon points="386,52 374,50 378,61" fill="#0B7A53" opacity="0.7" />

      {/* Step 1: 1987 */}
      <rect x="16" y="148" width="90" height="44" rx="5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.4" />
      <rect x="16" y="148" width="90" height="16" rx="5" fill="#0369A1" />
      <text x="61" y="159.5" textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#FFFFFF">1987</text>
      <text x="61" y="174.5" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Брундтланд' : 'Брундтланд'}
      </text>
      <text x="61" y="185.5" textAnchor="middle" fontSize="7" fill="#475569">
        {ru ? 'Идея · Доклад' : 'Идея · Баяндама'}
      </text>
      <text x="61" y="141" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#0369A1">
        {ru ? '① Определение' : '① Анықтама'}
      </text>

      {/* Step 2: 1992 */}
      <rect x="114" y="116" width="92" height="76" rx="5" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.4" />
      <rect x="114" y="116" width="92" height="16" rx="5" fill="#0B7A53" />
      <text x="160" y="127.5" textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#FFFFFF">1992</text>
      <text x="160" y="144" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#065F46">
        {ru ? 'Рио-де-Жанейро' : 'Рио-де-Жанейро'}
      </text>
      <text x="160" y="156" textAnchor="middle" fontSize="7.2" fill="#334155">
        {ru ? '«Повестка – 21»' : '«Күн тәртібі – 21»'}
      </text>
      <text x="160" y="168" textAnchor="middle" fontSize="6.9" fill="#64748B">
        {ru ? '3 документа' : '3 құжат'}
      </text>
      <text x="160" y="109" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#0B7A53">
        {ru ? '② План на век' : '② Ғасыр жоспары'}
      </text>

      {/* Step 3: 2000 */}
      <rect x="214" y="84" width="92" height="108" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
      <rect x="214" y="84" width="92" height="16" rx="5" fill="#D97706" />
      <text x="260" y="95.5" textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#FFFFFF">2000</text>
      <text x="260" y="113" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#92400E">
        {ru ? 'Нью-Йорк' : 'Нью-Йорк'}
      </text>
      <text x="260" y="125" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#B45309">
        {ru ? 'Миллениум' : 'Мыңжылдық'}
      </text>
      <text x="260" y="138" textAnchor="middle" fontSize="6.9" fill="#475569">
        {ru ? 'Чистая вода,' : 'Таза су,'}
      </text>
      <text x="260" y="148" textAnchor="middle" fontSize="6.9" fill="#475569">
        {ru ? 'борьба с бедностью' : 'кедейлікті азайту'}
      </text>
      <text x="260" y="77" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#B45309">
        {ru ? '③ Цели ООН' : '③ Мақсаттар'}
      </text>

      {/* Step 4: 2002 */}
      <rect x="314" y="52" width="92" height="140" rx="5" fill="#0F241D" stroke="#10B981" strokeWidth="1.6" />
      <rect x="314" y="52" width="92" height="18" rx="5" fill="#10B981" />
      <text x="360" y="64.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#FFFFFF">2002</text>
      <text x="360" y="84" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#A7F3D0">
        {ru ? 'Йоханнесбург' : 'Йоханнесбург'}
      </text>
      <text x="360" y="96" textAnchor="middle" fontSize="7.1" fill="#E2E8F0">
        {ru ? 'ЮАР · Саммит УР' : 'ОАР · ТД саммиті'}
      </text>
      <line x1="326" y1="106" x2="394" y2="106" stroke="#10B981" strokeWidth="0.8" opacity="0.5" />
      <text x="360" y="120" textAnchor="middle" fontSize="7.1" fontWeight="700" fill="#FEF3C7">
        {ru ? 'Проверка итогов' : 'Нәтиже тексеру'}
      </text>
      <rect x="322" y="130" width="76" height="46" rx="6" fill="#065F46" />
      <text x="360" y="144" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#FFFFFF">
        {ru ? 'РК · 2004–2015' : 'ҚР · 2004–2015'}
      </text>
      <text x="360" y="156" textAnchor="middle" fontSize="6.7" fill="#D1FAE5">
        {ru ? 'Концепция' : 'Экоқауіпсіздік'}
      </text>
      <text x="360" y="166" textAnchor="middle" fontSize="6.7" fill="#D1FAE5">
        {ru ? 'экобезопасности' : 'тұжырымдамасы'}
      </text>
      <text x="360" y="45" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#065F46">
        {ru ? '④ Действие' : '④ Іске асыру'}
      </text>

      {/* Bottom baseline */}
      <line x1="12" y1="195" x2="408" y2="195" stroke="#0F241D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function artL6T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? '5 концентрических уровней управления устойчивым развитием и бассейновые советы Казахстана: Балхаш-Алаколь и Нура-Сарысу'
          : 'Тұрақты дамудың 5 концентрлі басқару деңгейі және Қазақстанның бассейндік кеңестері: Балқаш-Алакөл мен Нұра-Сарысу'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l6-t5-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l6-t5-river" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l6-t5-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? '5 уровней УР и Бассейновые советы РК' : 'ТД-ның 5 деңгейі және Бассейндік кеңестер'}
      </text>
      <rect x="294" y="8" width="112" height="18" rx="9" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="350" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0369A1">
        {ru ? 'Водный кодекс 2003' : 'Су кодексі · 2003'}
      </text>

      {/* Left: 5 Concentric Governance Rings */}
      <circle cx="114" cy="118" r="82" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.4" />
      <circle cx="114" cy="124" r="66" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
      <circle cx="114" cy="130" r="50" fill="#D1FAE5" stroke="#0B7A53" strokeWidth="1.2" />
      <circle cx="114" cy="136" r="34" fill="#6EE7B7" stroke="#065F46" strokeWidth="1.2" />
      <circle cx="114" cy="142" r="18" fill="#0F241D" />

      {/* Clean Stacked Ring Labels */}
      <text x="114" y="51" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0C4A6E">
        {ru ? '5. Глобальный' : '5. Глобалдық'}
      </text>
      <text x="114" y="72" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0369A1">
        {ru ? '4. Международный' : '4. Халықаралық'}
      </text>
      <text x="114" y="93" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#065F46">
        {ru ? '3. Национальный' : '3. Ұлттық'}
      </text>
      <text x="114" y="114" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#064E3B">
        {ru ? '2. Регион.' : '2. Аймақ'}
      </text>
      <text x="114" y="140" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#A7F3D0">1</text>
      <text x="114" y="149" textAnchor="middle" fontSize="6.4" fontWeight="700" fill="#FFFFFF">
        {ru ? 'Локал.' : 'Локал'}
      </text>

      {/* Right: Kazakhstan Basin Councils Card */}
      <rect x="212" y="36" width="194" height="162" rx="11" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.3" />
      <rect x="212" y="36" width="194" height="24" rx="11" fill="#0B7A53" />
      <rect x="212" y="48" width="194" height="12" fill="#0B7A53" />
      <text x="309" y="52" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Бассейновые советы РК' : 'ҚР Бассейндік кеңестері'}
      </text>

      {/* Stylized River Basin Wave */}
      <path d="M226 84 C256 72, 286 96, 316 82 C340 72, 360 80, 384 82" fill="none" stroke="url(#l6-t5-river)" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="382" cy="82" rx="14" ry="8" fill="#0369A1" stroke="#BAE6FD" strokeWidth="1.5" />

      {/* Basin Badge 1: Balkhash-Alakol */}
      <rect x="224" y="98" width="170" height="26" rx="7" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.1" />
      <circle cx="238" cy="111" r="6" fill="#0369A1" />
      <path d="M235 112 Q238 107 241 112 Q238 115 235 112 Z" fill="#FFFFFF" />
      <text x="250" y="109.5" fontSize="8.3" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Балхаш-Алакольский' : 'Балқаш-Алакөл'}
      </text>
      <text x="250" y="119.5" fontSize="6.9" fill="#475569">
        {ru ? 'Общая охрана рек и озёр' : 'Өзен-көлді ортақ басқару'}
      </text>

      {/* Basin Badge 2: Nura-Sarysu */}
      <rect x="224" y="130" width="170" height="26" rx="7" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.1" />
      <circle cx="238" cy="143" r="6" fill="#0B7A53" />
      <path d="M235 144 Q238 139 241 144 Q238 147 235 144 Z" fill="#FFFFFF" />
      <text x="250" y="141.5" fontSize="8.3" fontWeight="800" fill="#065F46">
        {ru ? 'Нура-Сарысуский' : 'Нұра-Сарысу'}
      </text>
      <text x="250" y="151.5" fontSize="6.9" fill="#475569">
        {ru ? 'Единый совет вне границ областей' : 'Облыс шекарасынан тыс кеңес'}
      </text>

      {/* Eco-Bridge Footer */}
      <rect x="224" y="164" width="170" height="24" rx="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
      <text x="309" y="179" textAnchor="middle" fontSize="7.7" fontWeight="800" fill="#92400E">
        {ru ? 'РК — «эко-мост» Евразии · 5 ≠ 3!' : 'ҚР — Еуразия «эко-көпірі» · 5 ≠ 3!'}
      </text>
    </svg>
  );
}

/* ============================================================================
 * LECTURE 7: Natural Resources, Renewal Clocks, Nature Use, Minerals & Soil
 * ============================================================================ */

function artL7T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Сравнение неисчерпаемых ресурсов (солнце, ветер, течение воды, геотерма) и исчерпаемых ресурсов (нефть, уголь, руда)'
          : 'Таусылмайтын (күн, жел, ағын су, жер жылуы) және таусылатын (мұнай, көмір, кен) қорларды салыстыру'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l7-t1-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="l7-t1-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#FEE2E2" />
        </linearGradient>
      </defs>

      <rect width="210" height="210" fill="url(#l7-t1-left)" />
      <rect x="210" width="210" height="210" fill="url(#l7-t1-right)" />
      <line x1="210" y1="0" x2="210" y2="178" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Left Header: Inexhaustible */}
      <rect x="14" y="10" width="182" height="22" rx="11" fill="#0B7A53" />
      <text x="105" y="24" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">
        {ru ? '∞ НЕИСЧЕРПАЕМЫЕ' : '∞ ТАУСЫЛМАЙТЫН'}
      </text>

      {/* Right Header: Exhaustible */}
      <rect x="224" y="10" width="182" height="22" rx="11" fill="#B45309" />
      <text x="315" y="24" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">
        {ru ? '▾ ИСЧЕРПАЕМЫЕ' : '▾ ТАУСЫЛАТЫН'}
      </text>

      {/* Center VS badge */}
      <circle cx="210" cy="21" r="11" fill="#0F241D" stroke="#FFFFFF" strokeWidth="2" />
      <text x="210" y="24" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#FFFFFF">VS</text>

      {/* Left 2x2 Icons */}
      {/* Sun */}
      <rect x="16" y="42" width="86" height="62" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.1" />
      <circle cx="59" cy="66" r="10" fill="#FBBF24" stroke="#D97706" strokeWidth="1.4" />
      <path d="M59 50 V53 M59 79 V82 M43 66 H46 M72 66 H75 M48 55 L50 57 M68 75 L70 77 M70 55 L68 57 M50 75 L48 77" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
      <text x="59" y="96" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#0F241D">
        {ru ? 'Солнце' : 'Күн энергиясы'}
      </text>

      {/* Wind Turbine */}
      <rect x="110" y="42" width="86" height="62" rx="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.1" />
      <line x1="153" y1="84" x2="153" y2="62" stroke="#334155" strokeWidth="2.2" />
      <path d="M153 62 L153 49 M153 62 L164 69 M153 62 L142 69" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
      <circle cx="153" cy="62" r="2.4" fill="#0F241D" />
      <text x="153" y="96" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#0F241D">
        {ru ? 'Ветер' : 'Жел күші'}
      </text>

      {/* Flowing River */}
      <rect x="16" y="110" width="86" height="62" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.1" />
      <path d="M28 134 Q44 125 59 134 Q74 143 90 134" fill="none" stroke="#0284C7" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M28 144 Q44 135 59 144 Q74 153 90 144" fill="none" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
      <text x="59" y="164" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#0F241D">
        {ru ? 'Течение рек' : 'Ағын су'}
      </text>

      {/* Geothermal */}
      <rect x="110" y="110" width="86" height="62" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.1" />
      <path d="M124 149 Q153 141 182 149 L182 154 L124 154 Z" fill="#78350F" />
      <path d="M143 144 Q140 135 144 126 M153 144 Q150 133 154 122 M163 144 Q160 135 164 126" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
      <text x="153" y="164" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0F241D">
        {ru ? 'Геотерма' : 'Жер жылуы'}
      </text>

      {/* Right: Exhaustible Resources */}
      {/* Oil Derrick */}
      <rect x="224" y="42" width="182" height="44" rx="8" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.1" />
      <path d="M242 80 L252 48 L262 80 M245 70 L259 70 M248 60 L256 60" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M274 56 Q280 66 274 71 Q268 66 274 56 Z" fill="#0F172A" />
      <text x="292" y="61" fontSize="8.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Нефть и газ' : 'Мұнай мен газ'}
      </text>
      <text x="292" y="74" fontSize="7.4" fill="#64748B">
        {ru ? 'Конечные запасы недр' : 'Жер асты қоры шектеулі'}
      </text>

      {/* Coal & Ore Row */}
      <rect x="224" y="92" width="88" height="80" rx="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.1" />
      {/* Coal pile */}
      <polygon points="240,140 256,115 272,126 284,118 298,140" fill="#334155" />
      <polygon points="248,140 264,122 280,140" fill="#0F172A" />
      <text x="268" y="155" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#0F241D">
        {ru ? 'Уголь' : 'Көмір'}
      </text>
      <text x="268" y="166" textAnchor="middle" fontSize="6.9" fill="#64748B">
        {ru ? 'Сгорает навсегда' : 'Жанып бітеді'}
      </text>

      <rect x="318" y="92" width="88" height="80" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.1" />
      {/* Metallic Ore Crystal */}
      <polygon points="362,108 380,121 374,140 350,140 344,121" fill="#D97706" stroke="#92400E" strokeWidth="1.2" />
      <polygon points="362,108 370,124 354,124" fill="#FDE68A" opacity="0.8" />
      <text x="362" y="155" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#0F241D">
        {ru ? 'Руды · Лес' : 'Кен · Орман'}
      </text>
      <text x="362" y="166" textAnchor="middle" fontSize="6.9" fill="#64748B">
        {ru ? 'Имеют предел' : 'Таусылу шегі бар'}
      </text>

      {/* Bottom Nuance Alert */}
      <rect x="14" y="180" width="392" height="22" rx="7" fill="#0F241D" />
      <text x="210" y="194" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#FEF3C7">
        {ru
          ? 'Нюанс: вода планеты в круговороте неисчерпаема, но ЧИСТАЯ пресная вода истощается!'
          : 'Маңызды: су айналымда таусылмайды, бірақ ТАЗА ішетін су ластанудан тез азаяды!'}
      </text>
    </svg>
  );
}

function artL7T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Три таймера скорости восстановления ресурсов: возобновимые за сезон, относительно возобновимые за 100–300 лет, невозобновимые за миллионы лет'
          : 'Қорлардың қалпына келу жылдамдығының 3 сағаты: толатын 1 маусым, салыстырмалы толатын 100–300 жыл, толмайтын миллион жыл'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l7-t2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#FFFBEB" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l7-t2-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Скорость восстановления ресурсов' : 'Ресурстардың қалпына келу сағаттары'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
      <text x="349" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#92400E">
        {ru ? 'Ловушка на тесте!' : 'Емтихан тұзағы!'}
      </text>

      {/* Card 1: Renewable (Fast Clock) */}
      <rect x="14" y="36" width="124" height="162" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
      <rect x="14" y="36" width="124" height="22" rx="10" fill="#0B7A53" />
      <rect x="14" y="48" width="124" height="10" fill="#0B7A53" />
      <text x="76" y="51" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Возобновимые' : 'Орны толатын'}
      </text>
      {/* Fast Green Clock */}
      <circle cx="76" cy="92" r="24" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.5" />
      <path d="M76 68 A24 24 0 1 1 54 102" fill="none" stroke="#0B7A53" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="76" y1="92" x2="76" y2="78" stroke="#0F241D" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="76" y1="92" x2="88" y2="96" stroke="#0B7A53" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="76" cy="92" r="2.5" fill="#0F241D" />
      {/* Time Pill */}
      <rect x="32" y="123" width="88" height="18" rx="9" fill="#D1FAE5" />
      <text x="76" y="135" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#065F46">
        {ru ? '1 сезон – годы' : '1 маусым – жыл'}
      </text>
      {/* Sprout icon + text */}
      <path d="M76 164 V152 M76 156 Q69 149 65 153 Q69 159 76 156 M76 155 Q83 148 87 152 Q83 158 76 155" fill="#10B981" stroke="#065F46" strokeWidth="1" />
      <text x="76" y="177" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#0F241D">
        {ru ? 'Растения · Животные' : 'Өсімдік · Жануар'}
      </text>
      <text x="76" y="189" textAnchor="middle" fontSize="6.9" fill="#64748B">
        {ru ? 'Успевают вырасти' : 'Тез көбейеді'}
      </text>

      {/* Card 2: Relatively Renewable (Slow Clock - Highlighted Trap!) */}
      <rect x="148" y="34" width="124" height="166" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
      <rect x="148" y="34" width="124" height="24" rx="10" fill="#D97706" />
      <rect x="148" y="47" width="124" height="11" fill="#D97706" />
      <text x="210" y="50" textAnchor="middle" fontSize="8.1" fontWeight="900" fill="#FFFFFF">
        {ru ? 'Относит. возобнов.' : 'Салыстырмалы'}
      </text>
      {/* Slow Amber Clock */}
      <circle cx="210" cy="92" r="24" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="6 3" />
      <line x1="210" y1="92" x2="210" y2="77" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="210" y1="92" x2="221" y2="87" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="210" cy="92" r="2.5" fill="#92400E" />
      {/* Time Pill */}
      <rect x="164" y="123" width="92" height="18" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
      <text x="210" y="135" textAnchor="middle" fontSize="8.3" fontWeight="900" fill="#92400E">
        {ru ? '100 – 300 лет!' : '100 – 300 жыл!'}
      </text>
      {/* Pine + Soil profile mini icon */}
      <polygon points="196,149 189,161 203,161" fill="#0B7A53" />
      <rect x="194.5" y="161" width="3" height="4" fill="#78350F" />
      <rect x="212" y="153" width="22" height="5" rx="1" fill="#451A03" />
      <rect x="212" y="158" width="22" height="6" rx="1" fill="#92400E" />
      <text x="210" y="178" textAnchor="middle" fontSize="8.1" fontWeight="900" fill="#92400E">
        {ru ? 'Почва · Лес' : 'Топырақ · Орман'}
      </text>
      <text x="210" y="190" textAnchor="middle" fontSize="6.9" fontWeight="700" fill="#B45309">
        {ru ? '1 см чернозёма = 300 л' : '1 см қаратопырақ = 300 ж'}
      </text>

      {/* Card 3: Non-renewable (Locked Hourglass) */}
      <rect x="282" y="36" width="124" height="162" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.5" />
      <rect x="282" y="36" width="124" height="22" rx="10" fill="#DC2626" />
      <rect x="282" y="48" width="124" height="10" fill="#DC2626" />
      <text x="344" y="51" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Невозобновимые' : 'Орны толмайтын'}
      </text>
      {/* Stopped Hourglass */}
      <circle cx="344" cy="92" r="24" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
      <path d="M333 78 H355 L344 92 L355 106 H333 L344 92 Z" fill="#FFFFFF" stroke="#991B1B" strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points="337,104 351,104 344,96" fill="#DC2626" />
      {/* Time Pill */}
      <rect x="298" y="123" width="92" height="18" rx="9" fill="#FEE2E2" />
      <text x="344" y="135" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#991B1B">
        {ru ? 'Миллионы лет' : 'Миллион жыл'}
      </text>
      {/* Ore/Oil icons */}
      <rect x="331" y="150" width="12" height="14" rx="2" fill="#334155" />
      <polygon points="354,150 362,157 358,164 350,164 346,157" fill="#D97706" />
      <text x="344" y="177" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#0F241D">
        {ru ? 'Нефть · Руды · Уголь' : 'Мұнай · Кен · Көмір'}
      </text>
      <text x="344" y="189" textAnchor="middle" fontSize="6.9" fill="#64748B">
        {ru ? 'Сгорело — навсегда' : 'Бітсе — қайта толмайды'}
      </text>
    </svg>
  );
}

function artL7T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Двое ворот: открытые ворота общего природопользования без лицензии и КПП специального природопользования с гослицензией'
          : 'Екі қақпа: рұқсатсыз тегін жалпы табиғатты пайдалану және мемлекеттік лицензиялы арнайы пайдалану бекеті'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l7-t3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="50%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l7-t3-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Общее vs Специальное природопользование' : 'Жалпы және Арнайы табиғатты пайдалану'}
      </text>
      <rect x="302" y="8" width="104" height="18" rx="9" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="354" y="20" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#0369A1">
        {ru ? 'Закон РК · 1997' : 'ҚР Заңы · 1997'}
      </text>

      {/* Left Card: Open Park Gate (General Use) */}
      <rect x="14" y="34" width="190" height="164" rx="11" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
      <rect x="24" y="42" width="170" height="22" rx="11" fill="#0B7A53" />
      <text x="109" y="56" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'ОБЩЕЕ (Свободно)' : 'ЖАЛПЫ (Еркін)'}
      </text>

      {/* Open Archway Park Gate */}
      <path d="M52 132 V88 A57 32 0 0 1 166 88 V132" fill="none" stroke="#0B7A53" strokeWidth="4.5" />
      <rect x="46" y="128" width="12" height="8" rx="2" fill="#065F46" />
      <rect x="160" y="128" width="12" height="8" rx="2" fill="#065F46" />
      {/* Open Park Scene Inside Arch */}
      <path d="M62 126 Q109 118 156 126 L156 134 L62 134 Z" fill="#BAE6FD" />
      <circle cx="84" cy="96" r="10" fill="#10B981" />
      <rect x="82.5" y="106" width="3" height="15" fill="#78350F" />
      {/* Breeze waves */}
      <path d="M104 92 Q118 87 132 92 M108 100 Q122 95 138 100" fill="none" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
      {/* Sun */}
      <circle cx="140" cy="84" r="5" fill="#FBBF24" />
      {/* Free Badge */}
      <rect x="34" y="142" width="150" height="19" rx="9.5" fill="#D1FAE5" />
      <text x="109" y="154.5" textAnchor="middle" fontSize="8" fontWeight="800" fill="#065F46">
        {ru ? '✓ Бесплатно · Без лицензии' : '✓ Тегін · Рұқсат қажет емес'}
      </text>
      <text x="109" y="175" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#334155">
        {ru ? 'Дышать воздухом, купаться,' : 'Ауамен демалу, өзенде шомылу,'}
      </text>
      <text x="109" y="187" textAnchor="middle" fontSize="7.6" fill="#64748B">
        {ru ? 'пить воду из колодца' : 'ауыл құдығынан су ішу'}
      </text>

      {/* Right Card: Licensed Checkpoint (Special Use) */}
      <rect x="216" y="34" width="190" height="164" rx="11" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
      <rect x="226" y="42" width="170" height="22" rx="11" fill="#B45309" />
      <text x="311" y="56" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'СПЕЦИАЛЬНОЕ (КПП)' : 'АРНАЙЫ (Лицензия)'}
      </text>

      {/* Checkpoint Booth & Striped Boom Gate */}
      <rect x="232" y="88" width="28" height="44" rx="3" fill="#334155" />
      <rect x="237" y="95" width="18" height="12" rx="1.5" fill="#FEF3C7" />
      {/* Boom Barrier */}
      <line x1="260" y1="112" x2="346" y2="112" stroke="#DC2626" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="260" y1="112" x2="346" y2="112" stroke="#FFFFFF" strokeWidth="5.5" strokeDasharray="8 8" />
      <rect x="342" y="108" width="8" height="24" rx="2" fill="#475569" />

      {/* License Document Stamp Card */}
      <rect x="356" y="76" width="38" height="48" rx="4" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
      <line x1="362" y1="86" x2="388" y2="86" stroke="#B45309" strokeWidth="1.5" />
      <line x1="362" y1="93" x2="386" y2="93" stroke="#94A3B8" strokeWidth="1.3" />
      <line x1="362" y1="100" x2="382" y2="100" stroke="#94A3B8" strokeWidth="1.3" />
      <circle cx="375" cy="113" r="6" fill="#DC2626" />
      <text x="375" y="116" textAnchor="middle" fontSize="7" fontWeight="900" fill="#FFFFFF">★</text>

      {/* Industrial icons behind gate */}
      <path d="M276 105 L283 80 L290 105" fill="none" stroke="#475569" strokeWidth="1.8" />
      <rect x="304" y="88" width="26" height="17" rx="2" fill="#0369A1" />
      <path d="M312 88 V78 H324" fill="none" stroke="#0369A1" strokeWidth="2.5" />

      {/* Permit Badge */}
      <rect x="234" y="142" width="154" height="19" rx="9.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.9" />
      <text x="311" y="154.5" textAnchor="middle" fontSize="8" fontWeight="800" fill="#92400E">
        {ru ? '★ Гослицензия и лимиты' : '★ Мемл. рұқсат пен лимит'}
      </text>
      <text x="311" y="175" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#334155">
        {ru ? 'Добыча недр, рубка леса,' : 'Кен өндіру, орман кесу,'}
      </text>
      <text x="311" y="187" textAnchor="middle" fontSize="7.6" fill="#64748B">
        {ru ? 'промводозабор из Иртыша' : 'Ертістен зауытқа су тарту'}
      </text>
    </svg>
  );
}

function artL7T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Минеральный пьедестал Казахстана: 99 из 105 элементов таблицы Менделеева, 1 место в мире по цинку, вольфраму и бариту'
          : 'Қазақстанның минералды тұғыры: Менделеев кестесінің 105-інен 99 элемент, әлемде 1-орын — мырыш, вольфрам, барит'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l7-t4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
        <linearGradient id="l7-t4-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l7-t4-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Минеральные рекорды Казахстана' : 'Қазақстанның минералды байлығы'}
      </text>
      <rect x="294" y="8" width="112" height="18" rx="9" fill="#0F241D" />
      <text x="350" y="20" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#FDE68A">
        {ru ? 'Код №1: Ц · В · Б' : '№1 үштік: М · В · Б'}
      </text>

      {/* Left: Mendeleev Periodic Table 99/105 Badge */}
      <rect x="14" y="34" width="136" height="134" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="82" y="51" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#065F46">
        {ru ? 'Таблица Менделеева' : 'Менделеев кестесі'}
      </text>
      <text x="82" y="76" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0B7A53">
        99<tspan fontSize="12" fill="#64748B">/105</tspan>
      </text>

      {/* Mini Periodic Grid (10x4 = 40 cells representing 99/105 mostly filled) */}
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((col) => {
          const idx = row * 10 + col;
          const missing = idx === 38 || idx === 39;
          return (
            <rect
              key={`${row}-${col}`}
              x={24 + col * 11.6}
              y={86 + row * 11}
              width="9.4"
              height="8.8"
              rx="1.5"
              fill={missing ? '#E2E8F0' : idx < 10 ? '#F59E0B' : '#10B981'}
            />
          );
        }),
      )}
      <text x="82" y="144" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#0F241D">
        {ru ? '70 разведано · >60 добыча' : '70 барланған · 60+ өндіріс'}
      </text>
      <text x="82" y="157" textAnchor="middle" fontSize="7" fill="#64748B">
        {ru ? 'Школа К.И. Сатпаева' : 'Қ.И. Сәтбаев мектебі'}
      </text>

      {/* Right: Olympic Mineral Podium */}
      {/* #2 Silver Left */}
      <rect x="164" y="96" width="76" height="72" rx="6" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.4" />
      <circle cx="202" cy="84" r="11" fill="#94A3B8" stroke="#FFFFFF" strokeWidth="2" />
      <text x="202" y="88" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#FFFFFF">#2</text>
      <text x="202" y="114" textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#1E293B">Ag · Pb · Cr</text>
      <text x="202" y="128" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#334155">
        {ru ? 'Серебро' : 'Күміс'}
      </text>
      <text x="202" y="140" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#334155">
        {ru ? 'Свинец' : 'Қорғасын'}
      </text>
      <text x="202" y="152" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#334155">
        {ru ? 'Хром' : 'Хром'}
      </text>

      {/* #1 Gold Center (Tallest) */}
      <rect x="244" y="64" width="84" height="104" rx="6" fill="url(#l7-t4-gold)" stroke="#B45309" strokeWidth="1.6" />
      <circle cx="286" cy="52" r="13" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
      <text x="286" y="56.5" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">#1</text>
      <rect x="256" y="74" width="60" height="16" rx="8" fill="#0F241D" />
      <text x="286" y="85" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#FDE68A">
        {ru ? 'Ц · В · Б' : 'М · В · Б'}
      </text>
      <text x="286" y="106" textAnchor="middle" fontSize="9.6" fontWeight="900" fill="#FFFFFF">Zn · W · Ba</text>
      <text x="286" y="124" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FEF3C7">
        {ru ? 'Цинк' : 'Мырыш'}
      </text>
      <text x="286" y="137" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FEF3C7">
        {ru ? 'Вольфрам' : 'Вольфрам'}
      </text>
      <text x="286" y="150" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FEF3C7">
        {ru ? 'Барит' : 'Барит'}
      </text>

      {/* #3 Bronze Right */}
      <rect x="332" y="114" width="74" height="54" rx="6" fill="#FFEDD5" stroke="#C2410C" strokeWidth="1.4" />
      <circle cx="369" cy="102" r="10.5" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />
      <text x="369" y="106" textAnchor="middle" fontSize="9" fontWeight="900" fill="#FFFFFF">#3</text>
      <text x="369" y="131" textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#9A3412">Cu · CaF₂</text>
      <text x="369" y="145" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#7C2D12">
        {ru ? 'Медь' : 'Мыс'}
      </text>
      <text x="369" y="157" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#7C2D12">
        {ru ? 'Флюорит' : 'Флюорит'}
      </text>

      {/* Bottom Summary Ribbon */}
      <rect x="14" y="176" width="392" height="24" rx="7" fill="#FFFFFF" stroke="#D97706" strokeWidth="1" />
      <text x="210" y="191.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F241D">
        {ru
          ? 'В СНГ №1 по хрому и свинцу · В мире: #4 молибден · #6 золото'
          : 'ТМД-да #1 хром мен қорғасын · Әлемде: #4 молибден · #6 алтын'}
      </text>
    </svg>
  );
}

function artL7T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Профиль чернозёма по Докучаеву и расчёт запасов Ремезова: азот и фосфор на 250 лет, калий на 3000 лет урожая пшеницы'
          : 'Докучаев бойынша қаратопырақ кесіндісі және Ремезов есебі: азот пен фосфор 250 жылға, калий 3000 жыл бидай өніміне жетеді'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l7-t5-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l7-t5-humus" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#291A11" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="#FAFDFB" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Плодородие почв · Чернозём' : 'Топырақ құнарлылығы · Қаратопырақ'}
      </text>
      <rect x="272" y="8" width="134" height="18" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.9" />
      <text x="339" y="20" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#92400E">
        {ru ? 'Докучаев 1883 · Ремезов' : 'Докучаев 1883 · Ремезов'}
      </text>

      {/* Left: Deep Chernozem Soil Profile Cutaway */}
      <rect x="14" y="34" width="164" height="164" rx="10" fill="url(#l7-t5-sky)" stroke="#78350F" strokeWidth="1.4" />
      {/* Golden Wheat Stalks */}
      {[42, 66, 94, 122, 148].map((x) => (
        <g key={x}>
          <path d={`M${x} 76 Q${x - 3} 58 ${x + 2} 44`} fill="none" stroke="#0B7A53" strokeWidth="1.6" />
          <ellipse cx={x + 2} cy="45" rx="3.2" ry="7" fill="#F59E0B" stroke="#B45309" strokeWidth="0.7" />
        </g>
      ))}
      {/* Green turf */}
      <rect x="15" y="74" width="162" height="7" fill="#10B981" />
      {/* Horizon A: Rich Dark Chernozem */}
      <rect x="15" y="81" width="162" height="58" fill="url(#l7-t5-humus)" />
      {/* White/tan root tendrils */}
      <path d="M42 81 Q38 100 47 118 M66 81 Q72 104 61 124 M94 81 Q90 105 99 126 M122 81 Q128 98 118 116" fill="none" stroke="#D6D3D1" strokeWidth="1" opacity="0.65" />
      <text x="96" y="106" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FEF3C7">
        {ru ? 'ЧЕРНОЗЁМ (Гумус)' : 'ҚАРАТОПЫРАҚ (Гумус)'}
      </text>
      <text x="96" y="120" textAnchor="middle" fontSize="7" fill="#FDE68A">
        {ru ? '«Царь почв» — Докучаев' : 'Басты байлық — Докучаев'}
      </text>
      {/* Horizon B: Transition */}
      <rect x="15" y="139" width="162" height="30" fill="#92400E" />
      <text x="96" y="157" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#FEF3C7">
        {ru ? 'Переходный слой' : 'Өтпелі қабат'}
      </text>
      {/* Horizon C: Bedrock */}
      <path d="M15 169 H177 V188 Q177 197 168 197 H24 Q15 197 15 188 Z" fill="#CBD5E1" />
      <text x="96" y="186" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#475569">
        {ru ? 'Материнская порода' : 'Аналық тау жынысы'}
      </text>

      {/* Right Top: Remezov Nutrient Reserve Tanks */}
      <rect x="190" y="34" width="216" height="94" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.3" />
      <text x="202" y="50" fontSize="8.6" fontWeight="800" fill="#0F241D">
        {ru ? 'Запасы в чернозёме (Н.П. Ремезов)' : 'Қаратопырақ қоры (Н.П. Ремезов)'}
      </text>

      {/* N + P Tank: 250 yrs */}
      <text x="202" y="70" fontSize="8.2" fontWeight="800" fill="#0369A1">N + P</text>
      <rect x="242" y="60" width="152" height="15" rx="4" fill="#E0F2FE" />
      <rect x="242" y="60" width="52" height="15" rx="4" fill="#0284C7" />
      <text x="301" y="70.5" fontSize="8.2" fontWeight="800" fill="#0C4A6E">
        {ru ? '250 лет пшеницы' : '250 жыл бидай'}
      </text>

      {/* K Tank: 3000 yrs */}
      <text x="202" y="96" fontSize="8.2" fontWeight="800" fill="#B45309">K</text>
      <rect x="242" y="86" width="152" height="17" rx="4" fill="#FEF3C7" />
      <rect x="242" y="86" width="146" height="17" rx="4" fill="#D97706" />
      <text x="315" y="97.5" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#FFFFFF">
        {ru ? '3000 лет (Калий!)' : '3000 жыл (Калий!)'}
      </text>

      <text x="298" y="118" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#475569">
        {ru ? 'Серозём: слаб для картофеля → идеален для хлопка' : 'Сұр топырақ: картопқа әлсіз → мақтаға тамаша'}
      </text>

      {/* Right Bottom: Natural vs Effective Fertility */}
      <rect x="190" y="136" width="104" height="62" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.2" />
      <text x="242" y="152" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#065F46">
        {ru ? 'Естественное' : 'Табиғи'}
      </text>
      <text x="242" y="166" textAnchor="middle" fontSize="7.1" fill="#334155">
        {ru ? 'Природный запас' : 'Табиғаттың өзі'}
      </text>
      <text x="242" y="178" textAnchor="middle" fontSize="7.1" fill="#334155">
        {ru ? 'без обработки' : 'түзген қоры'}
      </text>
      <text x="242" y="191" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#0B7A53">
        {ru ? '(Потенциал)' : '(Потенциал)'}
      </text>

      <rect x="302" y="136" width="104" height="62" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
      <text x="354" y="152" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#92400E">
        {ru ? 'Эффективное' : 'Жасанды (тиімді)'}
      </text>
      <text x="354" y="166" textAnchor="middle" fontSize="7.1" fill="#334155">
        {ru ? 'Полив + удобрения' : 'Суару + тыңайтқыш'}
      </text>
      <text x="354" y="178" textAnchor="middle" fontSize="7.1" fill="#334155">
        {ru ? '+ агротехника' : '+ агротехника'}
      </text>
      <text x="354" y="191" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#B45309">
        {ru ? '(Реальный урожай)' : '(Нақты өнім)'}
      </text>
    </svg>
  );
}

/* ============================================================================
 * LECTURE 8: Hydrosphere, pH/ZShK, 5 Pollutions, Heavy Metals, WWTP & Aral
 * ============================================================================ */

function artL8T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Резервуар гидросферы 100 литров: 97% солёный океан, 2.5% пресная вода (85% во льдах, 0.04% в реках) и отражение солнца Альбедо'
          : 'Гидросфераның 100 литр қоры: 97% тұзды мұхит, 2.5% тұщы су (85% мұздықта, 0.04% өзенде) және Альбедо күн шағылысуы'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l8-t1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l8-t1-ocean" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0C4A6E" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l8-t1-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Гидросфера (1,4 млрд км³) и Альбедо' : 'Гидросфера қоры (1,4 млрд км³) және Альбедо'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="349" y="20" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#0369A1">
        {ru ? 'Зюсс · Ламберт' : 'Зюсс · Ламберт'}
      </text>

      {/* Left: 100L Hydrosphere Tank */}
      <rect x="16" y="38" width="96" height="134" rx="9" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.8" />
      {/* 2.5% Freshwater thin top layer */}
      <rect x="18" y="40" width="92" height="12" rx="4" fill="#7DD3FC" />
      <text x="64" y="49" textAnchor="middle" fontSize="7.4" fontWeight="900" fill="#0C4A6E">
        {ru ? '2,5% пресная' : '2,5% тұщы'}
      </text>
      {/* 97% Salty Ocean Fill */}
      <rect x="18" y="53" width="92" height="117" rx="6" fill="url(#l8-t1-ocean)" />
      <path d="M22 65 Q42 59 64 65 Q86 71 106 65" fill="none" stroke="#BAE6FD" strokeWidth="1.5" opacity="0.6" />
      <text x="64" y="106" textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFFFFF">97%</text>
      <text x="64" y="122" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#BAE6FD">
        {ru ? 'Солёный океан' : 'Тұзды мұхит'}
      </text>
      <text x="64" y="156" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#E0F2FE">
        {ru ? '100 л = вся Земля' : '100 л = бүкіл Жер'}
      </text>

      {/* Callout Magnifier for 2.5% Freshwater (28 млн км³) */}
      <line x1="112" y1="46" x2="128" y2="58" stroke="#0284C7" strokeWidth="1.4" strokeDasharray="3 2" />
      <rect x="128" y="38" width="122" height="134" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.3" />
      <text x="189" y="53" textAnchor="middle" fontSize="8.1" fontWeight="800" fill="#0369A1">
        {ru ? 'Пресная (28 млн км³)' : 'Тұщы (28 млн км³)'}
      </text>

      {/* Iceberg 85% */}
      <polygon points="146,104 166,68 184,82 198,64 218,104" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
      <polygon points="166,68 176,104 146,104" fill="#E0F2FE" />
      <text x="189" y="118" textAnchor="middle" fontSize="9" fontWeight="900" fill="#0C4A6E">
        {ru ? '85% — Ледники' : '85% — Мұздықтар'}
      </text>

      {/* Tiny 0.04% River Drop */}
      <rect x="138" y="128" width="102" height="36" rx="7" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.2" />
      <path d="M153 137 Q160 148 153 155 Q146 148 153 137 Z" fill="#0EA5E9" />
      <text x="196" y="145" textAnchor="middle" fontSize="10" fontWeight="900" fill="#065F46">0,04%</text>
      <text x="196" y="157" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#0B7A53">
        {ru ? 'Реки (2 ложки!)' : 'Өзендер (2 қасық!)'}
      </text>

      {/* Right: Albedo Solar Reflection Box */}
      <rect x="262" y="38" width="144" height="134" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.3" />
      <text x="334" y="53" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#92400E">
        {ru ? 'Альбедо (Отражение)' : 'Альбедо (Шағылысу)'}
      </text>
      {/* Sun */}
      <circle cx="334" cy="70" r="9" fill="#FBBF24" stroke="#D97706" strokeWidth="1.2" />

      {/* Left surface: Snow (High Albedo) */}
      <rect x="272" y="124" width="56" height="16" rx="3" fill="#F0F9FF" stroke="#38BDF8" strokeWidth="1.2" />
      <path d="M324 76 L300 122" stroke="#F59E0B" strokeWidth="1.8" />
      <path d="M300 122 L282 84 M278 90 L282 83 L289 88" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="300" y="135" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#0369A1">
        {ru ? 'Снег' : 'Қар/Мұз'}
      </text>
      <text x="300" y="153" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#0B7A53">
        {ru ? 'Высокое ↑' : 'Жоғары ↑'}
      </text>
      <text x="300" y="164" textAnchor="middle" fontSize="6.7" fill="#64748B">
        {ru ? 'Отражает' : 'Шағылысады'}
      </text>

      {/* Right surface: Dark Asphalt (Low Albedo) */}
      <rect x="340" y="124" width="56" height="16" rx="3" fill="#334155" />
      <path d="M344 76 L366 122" stroke="#F59E0B" strokeWidth="1.8" />
      <path d="M366 122 L382 104" stroke="#DC2626" strokeWidth="1.4" strokeDasharray="3 2" />
      <path d="M358 118 Q361 112 358 106 M372 118 Q375 112 372 106" fill="none" stroke="#DC2626" strokeWidth="1.6" />
      <text x="368" y="135" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Асфальт' : 'Асфальт'}
      </text>
      <text x="368" y="153" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#DC2626">
        {ru ? 'Низкое ↓' : 'Төмен ↓'}
      </text>
      <text x="368" y="164" textAnchor="middle" fontSize="6.7" fill="#64748B">
        {ru ? 'Нагрев ↑' : 'Қатты қызады'}
      </text>

      {/* Bottom RK Fact */}
      <rect x="14" y="179" width="392" height="22" rx="7" fill="#0F241D" />
      <text x="210" y="193" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#BAE6FD">
        {ru
          ? 'Водный кодекс РК (1993): в Казахстане 11 000 рек и 2 724 горных ледника'
          : 'ҚР Су кодексі (1993): Қазақстанда 11 000 өзен және 2 724 тау мұздығы бар'}
      </text>
    </svg>
  );
}

function artL8T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Лабораторная шкала качества воды: норма pH 6.5–8.5, сухой остаток до 1000 мг/л и формула сумма C/ПДК меньше или равна 1'
          : 'Су сапасының зертханалық шкаласы: pH 6.5–8.5 нормасы, құрғақ қалдық ≤ 1000 мг/л және ЗШК формуласы C/ШРК қосындысы ≤ 1'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l8-t2-ph" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="28%" stopColor="#F59E0B" />
          <stop offset="48%" stopColor="#10B981" />
          <stop offset="62%" stopColor="#059669" />
          <stop offset="78%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="#FAFDFB" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Нормы питьевой воды: pH · ШРК (ПДК) · ЗШК' : 'Ішетін су нормасы: pH · ШРК · ЗШК'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="0.9" />
      <text x="349" y="20" textAnchor="middle" fontSize="7.9" fontWeight="800" fill="#065F46">
        {ru ? 'Лаб. контроль воды' : 'Зертхана бақылауы'}
      </text>

      {/* Top Panel: pH Rainbow Gauge */}
      <rect x="14" y="34" width="392" height="68" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
      <text x="26" y="49" fontSize="8.4" fontWeight="800" fill="#0F241D">
        {ru ? 'Шкала кислотности pH (0 — 14)' : 'Қышқылдық шкаласы pH (0 — 14)'}
      </text>
      <rect x="26" y="57" width="368" height="16" rx="8" fill="url(#l8-t2-ph)" />

      {/* Safe Green Zone Highlight Box (6.5 to 8.5 on 0..14 scale: x = 26 + 368*(6.5/14) = 197 to 26 + 368*(8.5/14) = 249) */}
      <rect x="195" y="52" width="56" height="26" rx="5" fill="none" stroke="#0F241D" strokeWidth="2.2" />
      <rect x="172" y="81" width="102" height="16" rx="8" fill="#0B7A53" />
      <text x="223" y="92" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">
        {ru ? 'НОРМА: 6,5 – 8,5' : 'НОРМА: 6,5 – 8,5'}
      </text>

      {/* pH tick labels */}
      <text x="30" y="88" fontSize="7.5" fontWeight="700" fill="#DC2626">{ru ? '0 · Кислота' : '0 · Қышқыл'}</text>
      <text x="392" y="88" textAnchor="end" fontSize="7.5" fontWeight="700" fill="#6D28D9">{ru ? 'Щёлочь · 14' : 'Сілті · 14'}</text>

      {/* Bottom-Left: Physical-Chemical Limits */}
      <rect x="14" y="110" width="182" height="88" rx="10" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.3" />
      <rect x="14" y="110" width="182" height="21" rx="10" fill="#0369A1" />
      <rect x="14" y="121" width="182" height="10" fill="#0369A1" />
      <text x="105" y="124" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Показатели чистоты' : 'Тазалық көрсеткіштері'}
      </text>

      {/* 3 crisp metric rows */}
      <circle cx="29" cy="145" r="4" fill="#0284C7" />
      <text x="39" y="148" fontSize="8" fontWeight="700" fill="#0F241D">
        {ru ? 'Сухой остаток:' : 'Құрғақ қалдық:'}
      </text>
      <text x="186" y="148" textAnchor="end" fontSize="8.2" fontWeight="900" fill="#0369A1">≤ 1000 мг/л</text>

      <circle cx="29" cy="165" r="4" fill="#10B981" />
      <text x="39" y="168" fontSize="8" fontWeight="700" fill="#0F241D">
        {ru ? 'Запах и вкус:' : 'Иісі мен дәмі:'}
      </text>
      <text x="186" y="168" textAnchor="end" fontSize="8.2" fontWeight="900" fill="#0B7A53">
        {ru ? '≤ 2 балла' : '≤ 2 балл'}
      </text>

      <circle cx="29" cy="185" r="4" fill="#D97706" />
      <text x="39" y="188" fontSize="8" fontWeight="700" fill="#0F241D">
        {ru ? 'Растворённый O₂:' : 'Еріген оттегі O₂:'}
      </text>
      <text x="186" y="188" textAnchor="end" fontSize="8.2" fontWeight="900" fill="#B45309">
        {ru ? 'до 4 мг/л' : '4 мг/л дейін'}
      </text>

      {/* Bottom-Right: ZShK Sum Formula */}
      <rect x="206" y="110" width="200" height="88" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.4" />
      <rect x="206" y="110" width="200" height="21" rx="10" fill="#0F241D" />
      <rect x="206" y="121" width="200" height="10" fill="#0F241D" />
      <text x="306" y="124" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#A7F3D0">
        {ru ? 'Правило ЗШК (Несколько ядов)' : 'ЗШК ережесі (Бірнеше зат)'}
      </text>

      {/* Formula Pill */}
      <rect x="220" y="138" width="172" height="22" rx="6" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.1" />
      <text x="306" y="152.5" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#065F46">
        {ru ? 'Σ (Cᵢ / ПДКᵢ) ≤ 1' : 'Σ (Cᵢ / ШРКᵢ) ≤ 1'}
      </text>

      {/* Concrete Danger Visual: 0.6 + 0.6 = 1.2 > 1 */}
      <rect x="220" y="167" width="52" height="13" rx="3" fill="#F59E0B" />
      <text x="246" y="176.5" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#FFFFFF">0,6</text>
      <text x="278" y="177" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#475569">+</text>
      <rect x="284" y="167" width="52" height="13" rx="3" fill="#EF4444" />
      <text x="310" y="176.5" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#FFFFFF">0,6</text>
      <text x="366" y="176.5" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#DC2626">= 1,2 &gt; 1 ✕</text>
      <text x="306" y="192" textAnchor="middle" fontSize="7" fontWeight="700" fill="#991B1B">
        {ru ? 'Каждый в норме, но вместе — пить нельзя!' : 'Жеке нормада, бірақ қосындысы > 1 — у!'}
      </text>
    </svg>
  );
}

function artL8T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? '5 видов загрязнения вод с выделением теплового загрязнения от ТЭС и АЭС, убивающего растворённый кислород'
          : 'Су ластануының 5 түрі: ЖЭС пен АЭС ыстық суынан еріген оттегінің азайып, балыққа қауіп төндіретін жылулық ластануы'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l8-t3-hot" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="45%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="#FAFDFB" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? '5 видов загрязнения гидросферы' : 'Су ластануының 5 негізгі түрі'}
      </text>
      <rect x="294" y="8" width="112" height="18" rx="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="0.9" />
      <text x="350" y="20" textAnchor="middle" fontSize="7.9" fontWeight="800" fill="#991B1B">
        {ru ? 'Фокус: №5 Тепловое' : 'Назар: №5 Жылулық'}
      </text>

      {/* Top Row: 4 Hazard Tiles */}
      {/* 1. Mechanical */}
      <rect x="14" y="32" width="93" height="58" rx="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />
      <circle cx="32" cy="50" r="10" fill="#F1F5F9" stroke="#64748B" strokeWidth="1" />
      <circle cx="29" cy="49" r="2.2" fill="#64748B" />
      <rect x="33" y="47" width="4" height="4" rx="0.8" fill="#94A3B8" />
      <circle cx="31" cy="54" r="1.8" fill="#475569" />
      <text x="48" y="49" fontSize="7.5" fontWeight="800" fill="#334155">1.</text>
      <text x="60" y="72" textAnchor="middle" fontSize="7.9" fontWeight="800" fill="#0F241D">
        {ru ? 'Механическое' : 'Механикалық'}
      </text>
      <text x="60" y="83" textAnchor="middle" fontSize="6.7" fill="#64748B">
        {ru ? 'Песок, мусор' : 'Құм, қоқыс'}
      </text>

      {/* 2. Chemical */}
      <rect x="114" y="32" width="93" height="58" rx="8" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.2" />
      <circle cx="132" cy="50" r="10" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1" />
      <path d="M129 44 H135 L137 55 H127 Z" fill="#7C3AED" />
      <text x="148" y="49" fontSize="7.5" fontWeight="800" fill="#6D28D9">2.</text>
      <text x="160" y="72" textAnchor="middle" fontSize="7.9" fontWeight="800" fill="#0F241D">
        {ru ? 'Химическое' : 'Химиялық'}
      </text>
      <text x="160" y="83" textAnchor="middle" fontSize="6.7" fill="#64748B">
        {ru ? 'Нефть, яды' : 'Мұнай, улар'}
      </text>

      {/* 3. Biological */}
      <rect x="214" y="32" width="93" height="58" rx="8" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.2" />
      <circle cx="232" cy="50" r="10" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <circle cx="232" cy="50" r="4.5" fill="#10B981" />
      <circle cx="226" cy="46" r="1.5" fill="#065F46" />
      <circle cx="238" cy="53" r="1.5" fill="#065F46" />
      <text x="248" y="49" fontSize="7.5" fontWeight="800" fill="#065F46">3.</text>
      <text x="260" y="72" textAnchor="middle" fontSize="7.9" fontWeight="800" fill="#0F241D">
        {ru ? 'Биологическое' : 'Биологиялық'}
      </text>
      <text x="260" y="83" textAnchor="middle" fontSize="6.7" fill="#64748B">
        {ru ? 'Бактерии, вирусы' : 'Бактерия, вирус'}
      </text>

      {/* 4. Radioactive */}
      <rect x="314" y="32" width="92" height="58" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.2" />
      <circle cx="332" cy="50" r="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
      <circle cx="332" cy="50" r="2.2" fill="#92400E" />
      <path d="M332 46 L328 42 A6 6 0 0 1 336 42 Z" fill="#D97706" />
      <path d="M328 52 L324 55 A6 6 0 0 1 326 48 Z" fill="#D97706" />
      <path d="M336 52 L340 55 A6 6 0 0 0 338 48 Z" fill="#D97706" />
      <text x="348" y="49" fontSize="7.5" fontWeight="800" fill="#B45309">4.</text>
      <text x="360" y="72" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Радиоактивное' : 'Радиоактивті'}
      </text>
      <text x="360" y="83" textAnchor="middle" fontSize="6.7" fill="#64748B">
        {ru ? 'Изотопы' : 'Изотоптар'}
      </text>

      {/* Bottom Spotlight Hero Card: 5. Thermal Pollution */}
      <rect x="14" y="98" width="392" height="102" rx="11" fill="#FFF7ED" stroke="#DC2626" strokeWidth="1.8" />
      <rect x="24" y="106" width="166" height="19" rx="9.5" fill="#DC2626" />
      <text x="107" y="118.5" textAnchor="middle" fontSize="8.3" fontWeight="900" fill="#FFFFFF">
        {ru ? '5. ТЕПЛОВОЕ ЗАГРЯЗНЕНИЕ' : '5. ЖЫЛУЛЫҚ ЛАСТАНУ'}
      </text>

      {/* TPP / NPP Cooling Tower on Left */}
      <path d="M28 188 L36 136 H58 L66 188 Z" fill="#475569" />
      <ellipse cx="47" cy="136" rx="11" ry="3.5" fill="#94A3B8" />
      {/* Steam puffs */}
      <circle cx="47" cy="128" r="5" fill="#CBD5E1" opacity="0.8" />
      <circle cx="54" cy="123" r="4" fill="#E2E8F0" />
      <text x="47" y="168" textAnchor="middle" fontSize="7.4" fontWeight="900" fill="#FFFFFF">
        {ru ? 'ТЭС/АЭС' : 'ЖЭС/АЭС'}
      </text>

      {/* Hot Discharge Pipe */}
      <rect x="64" y="156" width="34" height="10" fill="#991B1B" />
      <path d="M98 161 H118" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />

      {/* River Body Turning from Hot Red-Orange to Blue */}
      <rect x="108" y="146" width="286" height="44" rx="8" fill="url(#l8-t3-hot)" />
      {/* Temperature Badge */}
      <rect x="116" y="152" width="54" height="17" rx="8.5" fill="#FFFFFF" />
      <text x="143" y="163.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#DC2626">T° ↑↑</text>

      {/* Escaping O2 Bubbles flying OUT of hot water */}
      <circle cx="204" cy="144" r="5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.2" />
      <circle cx="218" cy="132" r="6" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.2" />
      <circle cx="234" cy="122" r="4.5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.2" />
      <path d="M210 156 L210 116 M205 122 L210 115 L215 122" fill="none" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="236" y="106" width="156" height="22" rx="7" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1" />
      <text x="314" y="120" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Растворённый O₂ уходит (↓↓)' : 'Еріген O₂ ұшып кетеді (↓↓)'}
      </text>

      {/* Stressed Fish & Green Algae Bloom in River */}
      <ellipse cx="268" cy="170" rx="14" ry="6.5" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.2" />
      <polygon points="282,170 291,164 291,176" fill="#FDE68A" stroke="#92400E" strokeWidth="1" />
      <text x="261" y="172" fontSize="7" fontWeight="900" fill="#DC2626">✕</text>

      {/* Green Algae Cluster */}
      <circle cx="336" cy="161" r="6.5" fill="#4ADE80" opacity="0.85" />
      <circle cx="350" cy="166" r="7.5" fill="#22C55E" opacity="0.85" />
      <circle cx="366" cy="160" r="6.5" fill="#16A34A" opacity="0.85" />
      <text x="334" y="184" textAnchor="middle" fontSize="7.1" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Рыба гибнет · Цветение' : 'Балық тұншығады · Балдыр'}
      </text>
    </svg>
  );
}

function artL8T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Таблица 4 — тяжёлые металлы: ртуть Hg поражает нервы и обмен веществ, свинец Pb вызывает общее отравление, кадмий Cd бьёт по костям и нервам'
          : '4-кесте — ауыр металдар: сынап Hg жүйке мен зат алмасуды, қорғасын Pb жалпы улануды, кадмий Cd сүйек пен жүйкені зақымдайды'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l8-t4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF2F2" />
          <stop offset="100%" stopColor="#FAFDFB" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l8-t4-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Тяжёлые металлы · Таблица 4 (Токсины)' : 'Ауыр металдар · 4-кесте (Улану)'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#DC2626" />
      <text x="349" y="20" textAnchor="middle" fontSize="7.9" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Накапливаются!' : 'Ағзада жиналады!'}
      </text>

      {/* Card 1: Mercury (Hg) */}
      <rect x="14" y="34" width="124" height="164" rx="10" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
      <rect x="24" y="42" width="38" height="34" rx="6" fill="#7C3AED" />
      <text x="43" y="61" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF">Hg</text>
      <text x="43" y="72" textAnchor="middle" fontSize="6.5" fill="#EDE9FE">80</text>
      <text x="69" y="56" fontSize="9.4" fontWeight="900" fill="#0F241D">
        {ru ? 'Ртуть' : 'Сынап'}
      </text>
      <text x="69" y="69" fontSize="7.2" fontWeight="700" fill="#7C3AED">
        {ru ? 'Минамата 1956' : 'Минамата 1956'}
      </text>

      {/* Thermometer icon */}
      <rect x="26" y="86" width="100" height="28" rx="6" fill="#F5F3FF" />
      <rect x="38" y="96" width="54" height="7" rx="3.5" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.2" />
      <circle cx="38" cy="99.5" r="5.5" fill="#DC2626" />
      <rect x="42" y="98" width="32" height="3" fill="#DC2626" />
      <text x="108" y="102.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="#5B21B6">
        {ru ? 'Лампы' : 'Шам'}
      </text>

      {/* Target organs */}
      <rect x="24" y="122" width="104" height="44" rx="7" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="76" y="137" textAnchor="middle" fontSize="8" fontWeight="900" fill="#991B1B">
        {ru ? '• Нервная система' : '• Жүйке жүйесі'}
      </text>
      <text x="76" y="150" textAnchor="middle" fontSize="8" fontWeight="800" fill="#991B1B">
        {ru ? '+ Обмен веществ' : '+ Зат алмасу'}
      </text>
      <text x="76" y="161" textAnchor="middle" fontSize="6.7" fill="#7F1D1D">
        {ru ? 'Рыба → человек' : 'Балық → адам'}
      </text>
      <text x="76" y="185" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#64748B">
        {ru ? 'Пары очень опасны!' : 'Буы аса қауіпті!'}
      </text>

      {/* Card 2: Lead (Pb) */}
      <rect x="148" y="34" width="124" height="164" rx="10" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <rect x="158" y="42" width="38" height="34" rx="6" fill="#334155" />
      <text x="177" y="61" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF">Pb</text>
      <text x="177" y="72" textAnchor="middle" fontSize="6.5" fill="#CBD5E1">82</text>
      <text x="202" y="56" fontSize="9.2" fontWeight="900" fill="#0F241D">
        {ru ? 'Свинец' : 'Қорғасын'}
      </text>
      <text x="202" y="69" fontSize="7" fontWeight="700" fill="#475569">
        {ru ? 'ВКО · Авто' : 'ШҚО · Авто'}
      </text>

      {/* Pipe & Battery icon */}
      <rect x="160" y="86" width="100" height="28" rx="6" fill="#F1F5F9" />
      <rect x="170" y="95" width="32" height="9" rx="2" fill="#64748B" />
      <line x1="170" y1="93" x2="202" y2="106" stroke="#DC2626" strokeWidth="2" />
      <rect x="214" y="92" width="22" height="16" rx="2" fill="#1E293B" />
      <text x="225" y="103" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#FEF3C7">+ −</text>

      {/* Target organs */}
      <rect x="158" y="122" width="104" height="44" rx="7" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="210" y="138" textAnchor="middle" fontSize="8" fontWeight="900" fill="#991B1B">
        {ru ? '⚠ Общее отравление' : '⚠ Жалпы улану'}
      </text>
      <text x="210" y="151" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#7F1D1D">
        {ru ? 'Весь организм' : 'Бүкіл ағзаны улайды'}
      </text>
      <text x="210" y="161" textAnchor="middle" fontSize="6.7" fill="#7F1D1D">
        {ru ? 'Запрещён в бензине' : 'Бензинде тыйымды'}
      </text>
      <text x="210" y="185" textAnchor="middle" fontSize="7.1" fontWeight="700" fill="#475569">
        {ru ? 'Убран из водопровода' : 'Құбырдан алынды'}
      </text>

      {/* Card 3: Cadmium (Cd) */}
      <rect x="282" y="34" width="124" height="164" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
      <rect x="292" y="42" width="38" height="34" rx="6" fill="#D97706" />
      <text x="311" y="61" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF">Cd</text>
      <text x="311" y="72" textAnchor="middle" fontSize="6.5" fill="#FEF3C7">48</text>
      <text x="336" y="56" fontSize="9.4" fontWeight="900" fill="#0F241D">
        {ru ? 'Кадмий' : 'Кадмий'}
      </text>
      <text x="336" y="69" fontSize="7" fontWeight="700" fill="#B45309">
        {ru ? 'Итай-Итай' : 'Итай-Итай'}
      </text>

      {/* Cookware Pan Prohibited icon */}
      <rect x="294" y="86" width="100" height="28" rx="6" fill="#FEF3C7" />
      <ellipse cx="322" cy="100" rx="14" ry="7" fill="#92400E" />
      <line x1="336" y1="100" x2="352" y2="100" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
      <line x1="308" y1="91" x2="338" y2="109" stroke="#DC2626" strokeWidth="2.2" />
      <text x="373" y="102.5" textAnchor="middle" fontSize="7" fontWeight="800" fill="#92400E">
        {ru ? 'Посуда' : 'Ыдыс'}
      </text>

      {/* Target organs: Bones + Nerves */}
      <rect x="292" y="122" width="104" height="44" rx="7" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.2" />
      {/* Mini bone graphic */}
      <path d="M303 136 H319" stroke="#991B1B" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="303" cy="134" r="2.2" fill="#991B1B" />
      <circle cx="303" cy="138" r="2.2" fill="#991B1B" />
      <circle cx="319" cy="134" r="2.2" fill="#991B1B" />
      <circle cx="319" cy="138" r="2.2" fill="#991B1B" />
      <text x="357" y="139" textAnchor="middle" fontSize="8.6" fontWeight="900" fill="#991B1B">
        {ru ? 'КОСТИ!' : 'СҮЙЕК!'}
      </text>
      <text x="344" y="152" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#991B1B">
        {ru ? '+ Нервная система' : '+ Жүйке жүйесі'}
      </text>
      <text x="344" y="162" textAnchor="middle" fontSize="6.7" fontWeight="700" fill="#7F1D1D">
        {ru ? 'Запомни: К–Кости' : 'Есте сақта: Сүйек!'}
      </text>
      <text x="344" y="185" textAnchor="middle" fontSize="7.1" fontWeight="700" fill="#92400E">
        {ru ? 'Убран из покрытия' : 'Ыдыс жабынынан алынды'}
      </text>
    </svg>
  );
}

function artL8T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Четырёхэтапная схема очистки сточных вод: решётки 25–40 градусов, отстойник, фильтр с кварцевым песком и антрацитом, биологическая и УФ очистка'
          : 'Ағынды суды тазартудың 4 кезеңі: 25–40 градустық торшалар, тұндырғыш, кварц құмы мен антрацит фильтрі, био-бактерия және УФ дезинфекция'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l8-t5-flow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#78716C" />
          <stop offset="35%" stopColor="#64748B" />
          <stop offset="70%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="#FAFDFB" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? '4 этапа очистки сточных вод' : 'Ағынды суды тазартудың 4 кезеңі'}
      </text>
      <rect x="278" y="8" width="128" height="18" rx="9" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="342" y="20" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#0369A1">
        {ru ? 'От крупного к мелкому' : 'Іріден ұсаққа қарай'}
      </text>

      {/* Connecting Pipeline Bar Behind Tanks */}
      <rect x="14" y="100" width="392" height="12" rx="6" fill="url(#l8-t5-flow)" opacity="0.35" />

      {/* Stage 1: Angled Grate 25-40° */}
      <rect x="14" y="42" width="88" height="128" rx="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.4" />
      <rect x="14" y="42" width="88" height="20" rx="9" fill="#475569" />
      <rect x="14" y="52" width="88" height="10" fill="#475569" />
      <text x="58" y="55" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FFFFFF">
        {ru ? '① Решётка' : '① Торша'}
      </text>
      {/* Dirty water basin + angled bars */}
      <rect x="22" y="72" width="72" height="52" rx="4" fill="#D6D3D1" />
      <line x1="48" y1="122" x2="68" y2="74" stroke="#0F172A" strokeWidth="3.5" />
      <line x1="56" y1="122" x2="76" y2="74" stroke="#334155" strokeWidth="2.2" />
      {/* Angle arc */}
      <path d="M48 122 H68" stroke="#DC2626" strokeWidth="1.2" strokeDasharray="2 2" />
      <text x="58" y="139" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#DC2626">25–40°</text>
      <text x="58" y="152" textAnchor="middle" fontSize="7" fontWeight="700" fill="#334155">
        {ru ? 'Крупный мусор' : 'Ірі қоқысты'}
      </text>
      <text x="58" y="162" textAnchor="middle" fontSize="6.7" fill="#64748B">
        {ru ? 'Процеживание' : 'сүзіп ұстайды'}
      </text>

      {/* Arrow 1->2 */}
      <path d="M104 106 H112 M109 102 L113 106 L109 110" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Stage 2: Settling Tank / Hydrocyclone */}
      <rect x="115" y="42" width="88" height="128" rx="9" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.4" />
      <rect x="115" y="42" width="88" height="20" rx="9" fill="#0369A1" />
      <rect x="115" y="52" width="88" height="10" fill="#0369A1" />
      <text x="159" y="55" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FFFFFF">
        {ru ? '② Отстойник' : '② Тұндырғыш'}
      </text>
      {/* Settling basin with conical bottom */}
      <polygon points="123,74 195,74 195,108 159,124 123,108" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
      {/* Settling particles */}
      <polygon points="138,112 180,112 159,123" fill="#78350F" />
      <path d="M148 84 V104 M159 82 V106 M170 84 V104" stroke="#78350F" strokeWidth="1.3" strokeDasharray="2 2" />
      <text x="159" y="139" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Осаждение ↓' : 'Түбіне шөгу ↓'}
      </text>
      <text x="159" y="152" textAnchor="middle" fontSize="7" fontWeight="700" fill="#334155">
        {ru ? 'Гидроциклон' : 'Гидроциклон'}
      </text>
      <text x="159" y="162" textAnchor="middle" fontSize="6.7" fill="#64748B">
        {ru ? 'Центрифуга' : 'Центрифуга'}
      </text>

      {/* Arrow 2->3 */}
      <path d="M205 106 H213 M210 102 L214 106 L210 110" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Stage 3: Quartz Sand & Anthracite Filter */}
      <rect x="216" y="42" width="88" height="128" rx="9" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
      <rect x="216" y="42" width="88" height="20" rx="9" fill="#D97706" />
      <rect x="216" y="52" width="88" height="10" fill="#D97706" />
      <text x="260" y="55" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FFFFFF">
        {ru ? '③ Фильтр' : '③ Фильтрлеу'}
      </text>
      {/* Multi-layer filter */}
      <rect x="224" y="72" width="72" height="16" fill="#7DD3FC" />
      <rect x="224" y="88" width="72" height="18" fill="#FDE68A" />
      <text x="260" y="100" textAnchor="middle" fontSize="6.7" fontWeight="800" fill="#92400E">
        {ru ? 'Кварц. песок' : 'Кварц құмы'}
      </text>
      <rect x="224" y="106" width="72" height="18" fill="#334155" />
      <text x="260" y="118" textAnchor="middle" fontSize="6.7" fontWeight="800" fill="#F8FAFC">
        {ru ? 'Антрацит' : 'Антрацит'}
      </text>
      <text x="260" y="139" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#B45309">
        {ru ? 'Мелкие взвеси' : 'Ұсақ бөлшек'}
      </text>
      <text x="260" y="152" textAnchor="middle" fontSize="7" fontWeight="700" fill="#334155">
        {ru ? '+ Химия' : '+ Химиялық'}
      </text>
      <text x="260" y="162" textAnchor="middle" fontSize="6.7" fill="#64748B">
        {ru ? 'Коагуляция' : 'Тазарту'}
      </text>

      {/* Arrow 3->4 */}
      <path d="M306 106 H314 M311 102 L315 106 L311 110" fill="none" stroke="#0B7A53" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Stage 4: Biological Bacteria & UV Disinfection */}
      <rect x="317" y="42" width="89" height="128" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.6" />
      <rect x="317" y="42" width="89" height="20" rx="9" fill="#0B7A53" />
      <rect x="317" y="52" width="89" height="10" fill="#0B7A53" />
      <text x="361" y="55" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FFFFFF">
        {ru ? '④ Био + УФ' : '④ Био + УФ'}
      </text>
      {/* Sparkling Blue Basin + Bio Bacteria + UV Rays */}
      <rect x="325" y="72" width="73" height="52" rx="4" fill="#E0F2FE" stroke="#0EA5E9" strokeWidth="1" />
      {/* UV Lamp */}
      <rect x="336" y="75" width="51" height="5" rx="2.5" fill="#7C3AED" />
      <path d="M344 82 L341 92 M361 82 V93 M378 82 L381 92" stroke="#8B5CF6" strokeWidth="1.4" strokeDasharray="2 2" />
      {/* Active sludge bacteria */}
      <ellipse cx="345" cy="108" rx="7" ry="4" fill="#10B981" />
      <ellipse cx="366" cy="112" rx="8" ry="4.5" fill="#059669" />
      <ellipse cx="381" cy="103" rx="6" ry="3.5" fill="#10B981" />
      <text x="361" y="139" textAnchor="middle" fontSize="8" fontWeight="900" fill="#065F46">
        {ru ? 'Чистая вода ✓' : 'Таза су ✓'}
      </text>
      <text x="361" y="152" textAnchor="middle" fontSize="7" fontWeight="700" fill="#0B7A53">
        {ru ? 'Активный ил' : 'Белсенді лай'}
      </text>
      <text x="361" y="162" textAnchor="middle" fontSize="6.7" fill="#475569">
        {ru ? 'УФ / хлор' : 'УФ / хлорлау'}
      </text>

      {/* Bottom Memory Strip */}
      <rect x="14" y="178" width="392" height="23" rx="7" fill="#0F241D" />
      <text x="210" y="192.5" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#A7F3D0">
        {ru
          ? 'Запомни цифры: угол решёток 25–40° · фильтр = кварцевый песок + антрацит · ил (1914)'
          : 'Есте сақта: торша бұрышы 25–40° · фильтр = кварц құмы + антрацит · белсенді лай (1914)'}
      </text>
    </svg>
  );
}

function artL8T6(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Водоёмкость выплавки металлов: чугун 200, медь 500, алюминий 1500 кубометров на тонну, и падение уровня Аральского моря на 14.7 метра'
          : 'Металлургияның су шығыны: шойын 200, мыс 500, алюминий 1500 текше метр және Арал теңізі деңгейінің 14.7 метрге төмендеуі'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l8-t6-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#FFFBEB" />
        </linearGradient>
        <linearGradient id="l8-t6-al" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l8-t6-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Водоёмкость металлов и Кризис Арала' : 'Металлургия су шығыны және Арал дағдарысы'}
      </text>
      <rect x="308" y="8" width="98" height="18" rx="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="0.9" />
      <text x="357" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#991B1B">
        {ru ? 'Арал: −14,7 м' : 'Арал: −14,7 м'}
      </text>

      {/* Left Panel: Vertical Metal Water Bars (per 1 ton) */}
      <rect x="14" y="34" width="204" height="138" rx="10" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.3" />
      <text x="116" y="49" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Расход воды на 1 т металла (м³)' : '1 т металл өндіруге су (м³)'}
      </text>
      <line x1="26" y1="146" x2="206" y2="146" stroke="#94A3B8" strokeWidth="1.2" />

      {/* Bar 1: Iron 200 m3 (height = 14px) */}
      <rect x="36" y="130" width="42" height="16" rx="3" fill="#64748B" />
      <text x="57" y="124" textAnchor="middle" fontSize="8.6" fontWeight="900" fill="#334155">200</text>
      <text x="57" y="159" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#334155">
        {ru ? 'Чугун' : 'Шойын'}
      </text>

      {/* Bar 2: Copper 500 m3 (height = 36px) */}
      <rect x="95" y="110" width="42" height="36" rx="3" fill="#D97706" />
      <text x="116" y="104" textAnchor="middle" fontSize="8.6" fontWeight="900" fill="#B45309">500</text>
      <text x="116" y="159" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#92400E">
        {ru ? 'Медь' : 'Мыс'}
      </text>

      {/* Bar 3: Aluminum 1500 m3 (height = 84px) */}
      <rect x="154" y="62" width="42" height="84" rx="4" fill="url(#l8-t6-al)" />
      <text x="175" y="58" textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#0369A1">1500</text>
      <text x="175" y="96" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#E0F2FE">
        {ru ? 'Бассейн!' : 'Бассейн!'}
      </text>
      <text x="175" y="159" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#0369A1">
        {ru ? 'Алюминий' : 'Алюминий'}
      </text>

      {/* Right Panel: Aral Sea Receding Shore Profile */}
      <rect x="228" y="34" width="178" height="138" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.3" />
      <text x="317" y="49" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#92400E">
        {ru ? 'Аральское море (с 1961 г.)' : 'Арал теңізі (1961 жылдан)'}
      </text>

      {/* Original 1960 Waterline */}
      <line x1="238" y1="74" x2="396" y2="74" stroke="#0284C7" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="242" y="69" fontSize="7.2" fontWeight="800" fill="#0369A1">1960</text>

      {/* Dry Salty Seabed Slope */}
      <path d="M238 74 L298 118 L396 138 L396 162 L238 162 Z" fill="#FDE68A" />
      {/* Remaining Receded Water Pool on Right */}
      <path d="M312 118 H396 V142 L312 118 Z" fill="#0EA5E9" />
      <rect x="312" y="118" width="84" height="22" fill="#0284C7" opacity="0.85" />
      <text x="354" y="132" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Остаток воды' : 'Қалған су'}
      </text>

      {/* Stranded Rusting Boat on Dry Salt Bed */}
      <path d="M254 106 L282 106 L276 114 L258 114 Z" fill="#78350F" />
      <rect x="266" y="96" width="6" height="10" fill="#B45309" />

      {/* Vertical Drop Arrow -14.7 m */}
      <path d="M324 76 V114 M319 109 L324 115 L329 109" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="332" y="84" width="58" height="20" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="361" y="97" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#991B1B">−14,7 м</text>

      {/* Horizontal Shoreline Retreat Label */}
      <text x="317" y="156" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#92400E">
        {ru ? 'Берег отступил на 100–120 км →' : 'Жағалау 100–120 км шегінді →'}
      </text>

      {/* Bottom Human Body Water Note */}
      <rect x="14" y="179" width="392" height="22" rx="7" fill="#0F241D" />
      <text x="210" y="193" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#BAE6FD">
        {ru
          ? 'Человек = 75% воды (растения 90%) · Потеря 10–20% воды смертельна · 200 < 500 < 1500'
          : 'Адам ағзасы = 75% су (өсімдік 90%) · 10–20% жоғалту өлімге әкеледі · 200 < 500 < 1500'}
      </text>
    </svg>
  );
}

/* ============================================================================
 * LECTURE 9: Dry Air, Greenhouse/Acid Rain, PDK/PDV, Scrubbers, ESP & SZZ
 * ============================================================================ */

function artL9T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Кольцевая диаграмма сухого воздуха (78.09% азота, 20.95% кислорода, 0.93% аргона, 0.03% CO2) и уравнение фотосинтеза'
          : 'Құрғақ ауа диаграммасы (78.09% азот, 20.95% оттегі, 0.93% аргон, 0.03% CO2) және жасыл жапырақтағы фотосинтез теңдеуі'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l9-t1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l9-t1-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#065F46" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l9-t1-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Состав сухого воздуха (Табл. 5) и Фотосинтез' : 'Құрғақ ауа құрамы (5-кесте) және Фотосинтез'}
      </text>
      <rect x="296" y="8" width="110" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="0.9" />
      <text x="351" y="20" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#065F46">
        {ru ? 'Лавуазье · 1774' : 'Лавуазье · 1774'}
      </text>

      {/* Left: Dry Air Donut Chart (r=42, C=263.89) */}
      <rect x="14" y="34" width="194" height="138" rx="10" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.2" />
      <g transform="rotate(-90 76 102)">
        {/* N2: 78.09% -> 206.07 */}
        <circle cx="76" cy="102" r="42" fill="none" stroke="#0284C7" strokeWidth="18" strokeDasharray="206.07 264" strokeDashoffset="0" />
        {/* O2: 20.95% -> 55.28 */}
        <circle cx="76" cy="102" r="42" fill="none" stroke="#10B981" strokeWidth="18" strokeDasharray="55.28 264" strokeDashoffset="-206.07" />
        {/* Ar: 0.93% -> 2.45 */}
        <circle cx="76" cy="102" r="42" fill="none" stroke="#F59E0B" strokeWidth="18" strokeDasharray="2.5 264" strokeDashoffset="-261.35" />
      </g>
      {/* Tiny CO2 red highlight marker at 12 o'clock */}
      <circle cx="76" cy="60" r="3" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1" />

      <text x="76" y="99" textAnchor="middle" fontSize="8.2" fontWeight="900" fill="#0F241D">
        {ru ? 'Сухой' : 'Құрғақ'}
      </text>
      <text x="76" y="110" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0369A1">
        {ru ? 'воздух' : 'ауа'}
      </text>

      {/* Donut Legend */}
      <rect x="132" y="54" width="8" height="8" rx="2" fill="#0284C7" />
      <text x="144" y="61" fontSize="8.2" fontWeight="900" fill="#0C4A6E">N₂ 78,09%</text>

      <rect x="132" y="76" width="8" height="8" rx="2" fill="#10B981" />
      <text x="144" y="83" fontSize="8.2" fontWeight="900" fill="#065F46">O₂ 20,95%</text>

      <rect x="132" y="98" width="8" height="8" rx="2" fill="#F59E0B" />
      <text x="144" y="105" fontSize="8.1" fontWeight="800" fill="#B45309">Ar 0,93%</text>

      <rect x="132" y="120" width="8" height="8" rx="2" fill="#DC2626" />
      <text x="144" y="127" fontSize="8.1" fontWeight="900" fill="#DC2626">CO₂ 0,03%</text>

      <text x="111" y="162" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#475569">
        {ru ? 'Азота почти в 4 раза больше O₂!' : 'Азот оттегіден ~4 есе көп!'}
      </text>

      {/* Right: Glowing Green Leaf & Photosynthesis Equation */}
      <rect x="218" y="34" width="188" height="138" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.3" />
      <text x="312" y="50" textAnchor="middle" fontSize="8.6" fontWeight="800" fill="#065F46">
        {ru ? 'Фотосинтез (Ингенхауз, 1779)' : 'Фотосинтез (Ингенхауз, 1779)'}
      </text>

      {/* Sun + Leaf Illustration */}
      <circle cx="250" cy="74" r="10" fill="#FBBF24" stroke="#D97706" strokeWidth="1.2" />
      <text x="250" y="77" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#78350F">+Q</text>
      <path d="M264 76 L282 82" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 2" />

      {/* Leaf */}
      <path d="M286 96 C294 64, 338 58, 360 72 C352 104, 314 110, 286 96 Z" fill="url(#l9-t1-leaf)" />
      <path d="M284 97 C308 88, 330 82, 354 74" fill="none" stroke="#A7F3D0" strokeWidth="1.5" strokeLinecap="round" />
      <text x="378" y="76" fontSize="8" fontWeight="900" fill="#0B7A53">O₂ ↑</text>

      {/* Balanced Equation Box */}
      <rect x="228" y="114" width="168" height="36" rx="7" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.2" />
      <text x="312" y="128.5" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#0F241D">
        6CO₂ + 6H₂O + Q
      </text>
      <text x="312" y="143" textAnchor="middle" fontSize="8.6" fontWeight="900" fill="#065F46">
        → C₆H₁₂O₆ + 6O₂
      </text>
      <text x="312" y="163" textAnchor="middle" fontSize="7.1" fontWeight="700" fill="#475569">
        {ru ? '100 млрд т органики / год' : 'Жылына 100 млрд т органика'}
      </text>

      {/* Bottom City Smog Alert */}
      <rect x="14" y="179" width="392" height="22" rx="7" fill="#0F241D" />
      <text x="210" y="193" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#FEF3C7">
        {ru
          ? 'В городах 60% загрязнения воздуха даёт автотранспорт · Водяной пар: 0–4%'
          : 'Қала ауасы ластануының 60%-ы — автокөлік · Су буы: 0–4%'}
      </text>
    </svg>
  );
}

function artL9T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Слева парниковый эффект с одеялом CO2, удерживающим ИК-тепло (+2.5°C); справа кислотный дождь из выбросов SO2 и NOx (А. Смит)'
          : 'Сол жақта инфрақызыл жылуды ұстайтын CO2 парниктік эффектісі (+2.5°C); оң жақта SO2 және NOx газдарынан қышқыл жаңбыр (А. Смит)'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l9-t2-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#FEE2E2" />
        </linearGradient>
        <linearGradient id="l9-t2-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
      </defs>

      <rect width="210" height="210" fill="url(#l9-t2-left)" />
      <rect x="210" width="210" height="210" fill="url(#l9-t2-right)" />
      <line x1="210" y1="0" x2="210" y2="210" stroke="#CBD5E1" strokeWidth="1.5" />

      {/* LEFT HALF: Greenhouse Effect */}
      <rect x="14" y="10" width="182" height="21" rx="10.5" fill="#DC2626" />
      <text x="105" y="23.5" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Парниковый эффект (Фурье)' : 'Парниктік эффект (Фурье)'}
      </text>

      {/* Sun */}
      <circle cx="42" cy="54" r="11" fill="#FBBF24" stroke="#D97706" strokeWidth="1.3" />
      {/* Translucent CO2 Glass Blanket Dome */}
      <path d="M18 112 Q105 56 192 112" fill="none" stroke="#0284C7" strokeWidth="10" opacity="0.28" strokeLinecap="round" />
      <path d="M18 112 Q105 56 192 112" fill="none" stroke="#0369A1" strokeWidth="1.8" strokeDasharray="5 3" />
      <rect x="70" y="68" width="70" height="16" rx="8" fill="#0369A1" />
      <text x="105" y="79" textAnchor="middle" fontSize="7.8" fontWeight="900" fill="#FFFFFF">
        {ru ? 'CO₂ слой' : 'CO₂ қабаты'}
      </text>

      {/* Incoming Sun Ray passes through */}
      <path d="M51 64 L82 152 M77 146 L83 153 L86 144" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Bouncing Trapped IR Heat Arrows */}
      <path d="M96 154 L120 96 L142 150 M136 144 L143 151 L146 142" fill="none" stroke="#DC2626" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="142" y="114" fontSize="7.6" fontWeight="900" fill="#991B1B">ИК</text>

      {/* Earth Curve */}
      <path d="M14 166 Q105 144 196 166 L196 178 L14 178 Z" fill="#10B981" stroke="#065F46" strokeWidth="1.2" />

      {/* Thermometer +2.5°C Badge */}
      <rect x="146" y="42" width="48" height="22" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.2" />
      <text x="170" y="56" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#DC2626">+2,5°C</text>

      <rect x="14" y="182" width="182" height="20" rx="6" fill="#FFFFFF" stroke="#DC2626" strokeWidth="0.9" />
      <text x="105" y="195" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#991B1B">
        {ru ? 'Свет входит → ИК-тепло заперто!' : 'Күн кіреді → ИК-жылу шықпайды!'}
      </text>

      {/* RIGHT HALF: Acid Rain (A. Smith) */}
      <rect x="224" y="10" width="182" height="21" rx="10.5" fill="#B45309" />
      <text x="315" y="23.5" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Кислотный дождь (А. Смит)' : 'Қышқыл жаңбыр (А. Смит)'}
      </text>

      {/* Coal Factory Stack */}
      <rect x="228" y="132" width="38" height="36" rx="2" fill="#475569" />
      <rect x="234" y="106" width="10" height="26" fill="#334155" />
      <rect x="249" y="112" width="9" height="20" fill="#334155" />
      <text x="247" y="156" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#FFFFFF">
        {ru ? 'ТЭС' : 'ЖЭС'}
      </text>

      {/* SO2 / NOx Rising Plumes */}
      <path d="M240 104 C244 84, 266 78, 286 72" fill="none" stroke="#64748B" strokeWidth="4" strokeLinecap="round" strokeDasharray="5 4" />
      <rect x="230" y="66" width="60" height="17" rx="8.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
      <text x="260" y="77.5" textAnchor="middle" fontSize="7.8" fontWeight="900" fill="#92400E">SO₂ + NOₓ</text>

      {/* Dark Acidic Cloud */}
      <path d="M300 76 Q300 58 320 58 Q330 46 350 52 Q368 46 376 60 Q392 62 390 76 Q390 88 372 88 H312 Q298 88 300 76 Z" fill="#475569" stroke="#1E293B" strokeWidth="1.2" />
      <text x="345" y="75" textAnchor="middle" fontSize="7.7" fontWeight="900" fill="#FDE68A">H₂SO₄ / HNO₃</text>

      {/* Acid Rain Drops */}
      {[312, 328, 344, 360, 376].map((x, idx) => (
        <path
          key={x}
          d={`M${x} ${96 + (idx % 2) * 10} L${x - 4} ${112 + (idx % 2) * 10}`}
          stroke="#DC2626"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}
      {[320, 338, 356, 372].map((x) => (
        <path key={`b-${x}`} d={`M${x} 122 L${x - 3} 134`} stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
      ))}

      {/* Yellowing Damaged Trees & Weathered Ground */}
      <rect x="224" y="166" width="182" height="12" fill="#D97706" opacity="0.35" />
      {/* Damaged Tree 1 */}
      <rect x="314" y="152" width="4" height="16" fill="#78350F" />
      <polygon points="316,132 304,154 328,154" fill="#EAB308" stroke="#A16207" strokeWidth="1" />
      {/* Damaged Tree 2 */}
      <rect x="348" y="150" width="4" height="18" fill="#78350F" />
      <polygon points="350,128 337,152 363,152" fill="#CA8A04" stroke="#854D0E" strokeWidth="1" />
      {/* Eroded monument */}
      <rect x="374" y="142" width="18" height="26" rx="2" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
      <path d="M377 148 L384 154 L380 162" fill="none" stroke="#DC2626" strokeWidth="1.2" />

      <rect x="224" y="182" width="182" height="20" rx="6" fill="#FFFFFF" stroke="#B45309" strokeWidth="0.9" />
      <text x="315" y="195" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#92400E">
        {ru ? 'SO₂ + NOₓ + влага → гибнет лес' : 'SO₂ + NOₓ + ылғал → орман сарғаяды'}
      </text>
    </svg>
  );
}

function artL9T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Сравнение ПДВ из заводской трубы ШРШ = Kp(ШРК − Cф) и ПДК на высоте дыхания человека 2 метра по Рязанову 1949 года'
          : 'Зауыт мұржасынан ШРШ = Kp(ШРК − Cф) шығарынды лимиті мен адам бойы 2 м биіктігіндегі ШРК (Рязанов, 1949) салыстыруы'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l9-t3-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="80%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#D1FAE5" />
        </linearGradient>
        <linearGradient id="l9-t3-plume" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#64748B" stopOpacity="0.8" />
          <stop offset="60%" stopColor="#94A3B8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l9-t3-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'ШРШ (ПДВ) трубы vs ШРК (ПДК) у земли' : 'Зауыт ШРШ-сы vs Ауадағы ШРК (2 м)'}
      </text>
      <rect x="282" y="8" width="124" height="18" rx="9" fill="#0F241D" />
      <text x="344" y="20" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#A7F3D0">
        {ru ? 'В.А. Рязанов · 1949' : 'В.А. Рязанов · 1949'}
      </text>

      {/* Ground Line */}
      <rect x="0" y="168" width="420" height="42" fill="#ECFDF5" />
      <line x1="0" y1="168" x2="420" y2="168" stroke="#0B7A53" strokeWidth="1.8" />

      {/* Left: Factory & Tall Smokestack */}
      <rect x="18" y="128" width="58" height="40" rx="2" fill="#475569" />
      <rect x="25" y="138" width="10" height="10" rx="1" fill="#FEF3C7" />
      <rect x="42" y="138" width="10" height="10" rx="1" fill="#FEF3C7" />
      <polygon points="36,128 42,60 54,60 60,128" fill="#334155" />
      <rect x="40" y="68" width="16" height="6" fill="#DC2626" />
      <rect x="39" y="82" width="18" height="6" fill="#DC2626" />

      {/* Dispersion Plume */}
      <path d="M54 62 C110 46, 210 74, 336 124 L336 164 C210 132, 118 92, 54 74 Z" fill="url(#l9-t3-plume)" />

      {/* Main Formula Box above Plume (ShRSh / PDV) */}
      <rect x="86" y="34" width="194" height="42" rx="9" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.6" />
      <text x="183" y="49" textAnchor="middle" fontSize="8" fontWeight="800" fill="#991B1B">
        {ru ? 'ЛИМИТ ВЫБРОСА ИЗ ТРУБЫ (ПДВ / ШРШ)' : 'ТРУБАДАН ШЫҒАРЫНДЫ ЛИМИТІ (ШРШ)'}
      </text>
      <text x="183" y="68" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#0F241D">
        {ru ? 'ШРШ = Kp(ПДК − Cф)' : 'ШРШ = Kp(ШРК − Cф)'}
      </text>
      <line x1="86" y1="56" x2="58" y2="62" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 2" />

      {/* Ambient Background Cф Pill in Middle */}
      <rect x="146" y="114" width="114" height="32" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
      <text x="203" y="127" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#92400E">
        {ru ? 'Фон города: Cф' : 'Қала фоны: Cф'}
      </text>
      <text x="203" y="139" textAnchor="middle" fontSize="7" fill="#B45309">
        {ru ? 'Cф ↑ → ШРШ ↓' : 'Cф жоғары → ШРШ ↓'}
      </text>

      {/* Right: Human Silhouette at 2m Breathing Zone */}
      {/* 2m vertical green shaded layer */}
      <rect x="292" y="112" width="114" height="56" rx="6" fill="#D1FAE5" fillOpacity="0.55" stroke="#0B7A53" strokeWidth="1.2" strokeDasharray="4 3" />

      {/* Human Silhouette */}
      <circle cx="336" cy="123" r="6.5" fill="#0F241D" />
      <path d="M328 148 L330 131 H342 L344 148 H340 L339 167 H333 L332 148 Z" fill="#0B7A53" />

      {/* 2m Caliper Dimension */}
      <line x1="308" y1="114" x2="308" y2="166" stroke="#065F46" strokeWidth="1.8" />
      <line x1="303" y1="114" x2="313" y2="114" stroke="#065F46" strokeWidth="1.8" />
      <line x1="303" y1="166" x2="313" y2="166" stroke="#065F46" strokeWidth="1.8" />
      <rect x="295" y="132" width="26" height="16" rx="4" fill="#065F46" />
      <text x="308" y="143" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#FFFFFF">2 м</text>

      {/* ShRK Shield Badge */}
      <rect x="352" y="120" width="48" height="40" rx="7" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
      <text x="376" y="136" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#065F46">
        {ru ? 'ПДК' : 'ШРК'}
      </text>
      <text x="376" y="148" textAnchor="middle" fontSize="6.7" fontWeight="700" fill="#475569">
        {ru ? 'в воздухе' : 'ауада'}
      </text>
      <text x="376" y="156" textAnchor="middle" fontSize="6.4" fontWeight="700" fill="#0B7A53">
        {ru ? 'дыхания' : 'тыныс алу'}
      </text>

      {/* Bottom Mnemonic Strip */}
      <rect x="14" y="177" width="392" height="24" rx="7" fill="#0F241D" />
      <text x="210" y="192" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#ECFDF5">
        {ru
          ? 'К = Концентрация (на высоте 2 м) · В/Ш = Выброс из трубы · 4 класса опасности'
          : 'К = Концентрация (2 м адам бойы) · Ш = Шығарынды (труба) · Қауіптіліктің 4 тобы'}
      </text>
    </svg>
  );
}

function artL9T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Сравнение в разрезе: сухой циклон с вихрем (70–80%, пыль 10–30 мкм) и мокрый скруббер Вентури (96–98%, пыль 1–2 мкм, образует шлам)'
          : 'Салыстыру кесіндісі: құрғақ циклон құйыны (70–80%, 10–30 мкм) және ылғал Вентури скруббері (96–98%, 1–2 мкм, шлам түзеді)'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l9-t4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#F0F9FF" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l9-t4-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Сухой циклон vs Мокрый скруббер Вентури' : 'Құрғақ циклон vs Ылғал Вентури скруббері'}
      </text>
      <rect x="298" y="8" width="108" height="18" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.9" />
      <text x="352" y="20" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#92400E">
        {ru ? 'Жалюзийный: 600°C' : 'Жалюздік: 600°C'}
      </text>

      {/* LEFT: Dry Cyclone Cutaway */}
      <rect x="14" y="34" width="190" height="164" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
      <rect x="24" y="42" width="170" height="20" rx="10" fill="#D97706" />
      <text x="109" y="55" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Сухой циклон · 70–80%' : 'Құрғақ циклон · 70–80%'}
      </text>

      {/* Cyclone Cylinder + Cone */}
      <path d="M44 74 H98 V110 L79 148 H63 L44 110 Z" fill="#FFFBEB" stroke="#78350F" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Inlet pipe left */}
      <rect x="24" y="79" width="22" height="10" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
      {/* Top clean outlet pipe */}
      <rect x="64" y="64" width="14" height="22" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.2" />
      {/* Vortex spiral lines */}
      <path d="M50 84 Q88 90 52 100 Q84 106 58 118 Q78 124 66 136" fill="none" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
      {/* Clean air upward arrow */}
      <path d="M71 96 V69 M67 74 L71 68 L75 74" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Dust bin */}
      <rect x="57" y="148" width="28" height="14" rx="2" fill="#78350F" />
      <text x="71" y="158" textAnchor="middle" fontSize="6.6" fontWeight="800" fill="#FEF3C7">
        {ru ? 'Пыль' : 'Шаң'}
      </text>

      {/* Cyclone specs */}
      <rect x="110" y="74" width="84" height="32" rx="7" fill="#FEF3C7" />
      <text x="152" y="88" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#92400E">70–80%</text>
      <text x="152" y="100" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#B45309">10–30 мкм</text>

      <text x="152" y="124" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#065F46">
        {ru ? '✓ Без воды' : '✓ Су керек емес'}
      </text>
      <text x="152" y="137" textAnchor="middle" fontSize="7.4" fill="#475569">
        {ru ? '✓ Простой, дешёвый' : '✓ Арзан, қарапайым'}
      </text>
      <text x="152" y="151" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#B45309">
        {ru ? 'Крупная пыль' : 'Ірі шаңға ғана'}
      </text>
      <text x="109" y="186" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#64748B">
        {ru ? 'Центробежный вихрь (Морс, 1885)' : 'Ортадан тепкіш құйын (Морс, 1885)'}
      </text>

      {/* RIGHT: Wet Venturi Scrubber Cutaway */}
      <rect x="216" y="34" width="190" height="164" rx="10" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.5" />
      <rect x="226" y="42" width="170" height="20" rx="10" fill="#0369A1" />
      <text x="311" y="55" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Скруббер Вентури · 96–98%' : 'Вентури скруббері · 96–98%'}
      </text>

      {/* Hourglass Venturi Throat */}
      <path d="M236 74 H284 L268 104 L286 144 H234 L252 104 Z" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Water Spray Nozzles in Throat */}
      <line x1="230" y1="104" x2="250" y2="104" stroke="#0284C7" strokeWidth="3" />
      <line x1="290" y1="104" x2="270" y2="104" stroke="#0284C7" strokeWidth="3" />
      {/* Fine mist droplets */}
      <circle cx="256" cy="108" r="2" fill="#0284C7" />
      <circle cx="264" cy="108" r="2" fill="#0284C7" />
      <circle cx="260" cy="116" r="2.2" fill="#0369A1" />
      <circle cx="253" cy="123" r="2" fill="#0284C7" />
      <circle cx="267" cy="124" r="2" fill="#0284C7" />
      <circle cx="260" cy="132" r="2.5" fill="#0C4A6E" />
      {/* Sludge tray below */}
      <rect x="234" y="144" width="52" height="18" rx="3" fill="#78350F" />
      <text x="260" y="156" textAnchor="middle" fontSize="7" fontWeight="900" fill="#FEF3C7">
        {ru ? 'ШЛАМ!' : 'ШЛАМ!'}
      </text>

      {/* Venturi Specs */}
      <rect x="302" y="74" width="94" height="32" rx="7" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="349" y="88" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#065F46">96–98%</text>
      <text x="349" y="100" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#0B7A53">1–2 мкм</text>

      {/* Sludge Warning Box */}
      <rect x="302" y="114" width="94" height="48" rx="7" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.2" />
      <text x="349" y="128" textAnchor="middle" fontSize="7.4" fontWeight="900" fill="#991B1B">
        {ru ? '⚠ Минус: ШЛАМ' : '⚠ Кемшілік: ШЛАМ'}
      </text>
      <text x="349" y="140" textAnchor="middle" fontSize="6.9" fill="#7F1D1D">
        {ru ? 'Загрязняет воду!' : 'Суды ластайды!'}
      </text>
      <text x="349" y="152" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#065F46">
        {ru ? '✓ Для горячих газов' : '✓ Ыстық газға'}
      </text>
      <text x="311" y="186" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#64748B">
        {ru ? 'Водяной туман в горловине (1797)' : 'Тар мойында сумен шаю (1797)'}
      </text>
    </svg>
  );
}

function artL9T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Электрофильтр с ударной ионизацией 99%+ и двухступенчатый каскад очистки: от 1000 к 200 и до 8 мг/м³ (общий КПД 99.2%)'
          : 'Соққылық иондалулы электрофильтр (99%+) және 2 сатылы каскад ағыны: 1000 → 200 → 8 мг/м³ (жалпы ПК = 99.2%)'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l9-t5-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l9-t5-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Электрофильтр (99%+) и Каскад очистки' : 'Электрофильтр (99%+) және Каскад формуласы'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#0B7A53" />
      <text x="349" y="20" textAnchor="middle" fontSize="7.9" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Коттрелл · 1907' : 'Коттрелл · 1907'}
      </text>

      {/* TOP HALF: Electrostatic Precipitator Cutaway */}
      <rect x="14" y="32" width="392" height="84" rx="10" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.4" />
      <text x="26" y="47" fontSize="8.3" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Электрофильтр · Ударная ионизация' : 'Электрофильтр · Соққылық иондалу'}
      </text>
      <rect x="312" y="37" width="84" height="17" rx="8.5" fill="#D1FAE5" stroke="#0B7A53" strokeWidth="1" />
      <text x="354" y="48.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#065F46">
        {ru ? 'КПД ≥ 99%+' : 'ПӘК ≥ 99%+'}
      </text>

      {/* Chamber Interior */}
      <rect x="64" y="54" width="240" height="52" rx="4" fill="#F8FAFC" stroke="#475569" strokeWidth="1.4" />
      {/* Top & Bottom Positive (+) Collection Plates */}
      <rect x="74" y="55" width="220" height="7" fill="#DC2626" />
      <rect x="74" y="98" width="220" height="7" fill="#DC2626" />
      <text x="94" y="61" fontSize="7.5" fontWeight="900" fill="#FFFFFF">+ + + + + + + + + + + + +</text>
      <text x="94" y="104" fontSize="7.5" fontWeight="900" fill="#FFFFFF">+ + + + + + + + + + + + +</text>

      {/* Central Negative (-) Corona Electrode Wire */}
      <line x1="72" y1="80" x2="296" y2="80" stroke="#0369A1" strokeWidth="2.4" strokeDasharray="6 3" />
      {[106, 156, 206, 256].map((x) => (
        <g key={x}>
          <circle cx={x} cy="80" r="6" fill="#0369A1" />
          <text x={x} y="83" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#FFFFFF">−</text>
        </g>
      ))}

      {/* Charged Dust Particles Deflected to (+) Plates */}
      <path d="M126 76 Q136 68 144 63" fill="none" stroke="#D97706" strokeWidth="1.5" />
      <circle cx="145" cy="63" r="2.6" fill="#78350F" />
      <path d="M174 84 Q186 92 195 97" fill="none" stroke="#D97706" strokeWidth="1.5" />
      <circle cx="196" cy="97" r="2.6" fill="#78350F" />
      <path d="M224 76 Q236 68 245 63" fill="none" stroke="#D97706" strokeWidth="1.5" />
      <circle cx="246" cy="63" r="2.6" fill="#78350F" />

      {/* Dirty Gas Input Left -> Clean Gas Output Right */}
      <text x="38" y="77" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#64748B">
        {ru ? 'Грязный' : 'Лас газ'}
      </text>
      <path d="M24 84 H58 M53 80 L59 84 L53 88" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <text x="355" y="77" textAnchor="middle" fontSize="7.8" fontWeight="900" fill="#0B7A53">
        {ru ? 'Чистый газ ✓' : 'Таза газ ✓'}
      </text>
      <path d="M310 84 H392 M386 80 L393 84 L386 88" fill="none" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* BOTTOM HALF: 2-Stage Cascade Flow (1000 -> 200 -> 8 mg/m3) */}
      <rect x="14" y="124" width="392" height="76" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="26" y="139" fontSize="8.3" fontWeight="800" fill="#0F241D">
        {ru ? '2-ступенчатый каскад очистки (пример задачи):' : '2 сатылы каскад ағыны (есеп мысалы):'}
      </text>

      {/* Node 1: 1000 */}
      <rect x="24" y="146" width="66" height="24" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.2" />
      <text x="57" y="161" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#991B1B">1000 мг/м³</text>

      <path d="M92 158 H102" stroke="#475569" strokeWidth="1.8" />
      {/* Box 1: Cyclone 80% */}
      <rect x="103" y="144" width="62" height="28" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
      <text x="134" y="156" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#92400E">
        {ru ? 'Циклон' : 'Циклон'}
      </text>
      <text x="134" y="167" textAnchor="middle" fontSize="8" fontWeight="900" fill="#D97706">80%</text>

      <path d="M167 158 H177" stroke="#475569" strokeWidth="1.8" />
      {/* Node 2: 200 */}
      <rect x="178" y="146" width="58" height="24" rx="6" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.2" />
      <text x="207" y="161" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#9A3412">200 мг/м³</text>

      <path d="M238 158 H248" stroke="#475569" strokeWidth="1.8" />
      {/* Box 2: Venturi 96% */}
      <rect x="249" y="144" width="64" height="28" rx="6" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.2" />
      <text x="281" y="156" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Вентури' : 'Вентури'}
      </text>
      <text x="281" y="167" textAnchor="middle" fontSize="8" fontWeight="900" fill="#0369A1">96%</text>

      <path d="M315 158 H326" stroke="#0B7A53" strokeWidth="2" />
      {/* Final Output: 8 mg/m3 */}
      <rect x="327" y="144" width="70" height="28" rx="7" fill="#0B7A53" />
      <text x="362" y="157" textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#FFFFFF">8 мг/м³</text>
      <text x="362" y="167" textAnchor="middle" fontSize="6.7" fontWeight="800" fill="#A7F3D0">ПК = 99,2%</text>

      {/* Formula Footer */}
      <text x="210" y="191" textAnchor="middle" fontSize="8.1" fontWeight="800" fill="#0F241D">
        {ru
          ? 'ПКобщ = 1 − (1 − ПК₁)(1 − ПК₂) = 1 − (0,2 × 0,04) = 0,992 (99,2%)'
          : 'ПКқос = 1 − (1 − ПК₁)(1 − ПК₂) = 1 − (0,2 × 0,04) = 0,992 (99,2%)'}
      </text>
    </svg>
  );
}

function artL9T6(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Санитарно-защитная зона с деревьями между заводом и жилым городом, горизонтальное рассеивание ветром и вертикальное температурой'
          : 'Зауыт пен тұрғын үй арасындағы ағашты санитарлық-қорғау белдемі, желмен горизонталды және температурамен вертикалды сейілу'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l9-t6-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="75%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#D1FAE5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l9-t6-sky)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Санитарно-защитная зона (СЗЗ) и Рассеивание' : 'Санитарлық-қорғау белдемі (СЗЗ) және Сейілу'}
      </text>

      {/* Dispersion Arrows in Sky */}
      {/* Vertical: Temperature Gradient */}
      <rect x="82" y="30" width="124" height="22" rx="7" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.1" />
      <path d="M95 47 V35 M91 39 L95 34 L99 39" fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="152" y="44" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#9A3412">
        {ru ? 'Вертикаль = T° (тепло)' : 'Вертикал = ТЕМПЕРАТУРА'}
      </text>

      {/* Horizontal: Wind */}
      <rect x="218" y="30" width="188" height="22" rx="7" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.1" />
      <path d="M228 41 H250 M245 37 L251 41 L245 45" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="328" y="44" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Горизонталь = ВЕТЕР →' : 'Горизонтал сейілу = ЖЕЛ →'}
      </text>

      {/* Ground Strip */}
      <rect x="0" y="162" width="420" height="14" fill="#CBD5E1" />

      {/* LEFT: Industrial Factory (Organized Stack + Unorganized Open Heap) */}
      <rect x="16" y="114" width="66" height="48" rx="2" fill="#475569" />
      <rect x="24" y="76" width="11" height="38" fill="#334155" />
      <rect x="40" y="88" width="10" height="26" fill="#334155" />
      <circle cx="32" cy="67" r="7" fill="#94A3B8" opacity="0.65" />
      <circle cx="44" cy="62" r="8" fill="#94A3B8" opacity="0.45" />
      {/* Open dust pile (unorganized) */}
      <polygon points="84,162 98,142 114,162" fill="#78716C" />
      <text x="49" y="138" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'ЗАВОД' : 'ЗАУЫТ'}
      </text>
      <text x="49" y="150" textAnchor="middle" fontSize="6.5" fill="#CBD5E1">
        {ru ? 'Труба = орг.' : 'Труба = ұйым.'}
      </text>
      <text x="99" y="136" textAnchor="middle" fontSize="6.3" fontWeight="800" fill="#78350F">
        {ru ? 'Карьер' : 'Карьер'}
      </text>

      {/* CENTER: Green Sanitary Protection Zone (SZZ) */}
      <rect x="122" y="64" width="144" height="98" rx="9" fill="#DCFCE7" stroke="#0B7A53" strokeWidth="1.8" strokeDasharray="5 3" />
      <rect x="136" y="70" width="116" height="19" rx="9.5" fill="#0B7A53" />
      <text x="194" y="82.5" textAnchor="middle" fontSize="8.3" fontWeight="900" fill="#FFFFFF">
        {ru ? 'ЗЕЛЁНАЯ СЗЗ (БУФЕР)' : 'ЖАСЫЛ СЗЗ БЕЛДЕМІ'}
      </text>

      {/* Dense Multi-Layer Tree Forest Belt */}
      {[140, 162, 184, 206, 228, 248].map((x, idx) => (
        <g key={x}>
          <rect x={x - 2} y="142" width="4" height="19" fill="#78350F" />
          <circle cx={x} cy={idx % 2 === 0 ? 131 : 135} r={idx % 2 === 0 ? 12 : 10} fill={idx % 2 === 0 ? '#0B7A53' : '#10B981'} />
        </g>
      ))}

      {/* Prohibition Badge: No Homes / Schools */}
      <rect x="128" y="96" width="132" height="19" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="194" y="108.5" textAnchor="middle" fontSize="7.1" fontWeight="900" fill="#991B1B">
        {ru ? '✕ Нет домов и школ!' : '✕ Үй, мектеп салуға тыйым!'}
      </text>

      {/* RIGHT: Clean City Apartments & School */}
      <rect x="282" y="96" width="38" height="66" rx="3" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.4" />
      <rect x="288" y="104" width="8" height="8" rx="1" fill="#BAE6FD" />
      <rect x="304" y="104" width="8" height="8" rx="1" fill="#BAE6FD" />
      <rect x="288" y="118" width="8" height="8" rx="1" fill="#BAE6FD" />
      <rect x="304" y="118" width="8" height="8" rx="1" fill="#BAE6FD" />
      <rect x="288" y="132" width="8" height="8" rx="1" fill="#BAE6FD" />
      <rect x="304" y="132" width="8" height="8" rx="1" fill="#BAE6FD" />

      <rect x="328" y="110" width="36" height="52" rx="3" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <rect x="334" y="118" width="8" height="8" rx="1" fill="#D1FAE5" />
      <rect x="348" y="118" width="8" height="8" rx="1" fill="#D1FAE5" />
      <rect x="334" y="132" width="8" height="8" rx="1" fill="#D1FAE5" />
      <rect x="348" y="132" width="8" height="8" rx="1" fill="#D1FAE5" />

      <rect x="372" y="124" width="34" height="38" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.3" />
      <text x="389" y="145" textAnchor="middle" fontSize="6.7" fontWeight="800" fill="#92400E">
        {ru ? 'Школа' : 'Мектеп'}
      </text>
      <rect x="286" y="72" width="114" height="17" rx="8.5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1" />
      <text x="343" y="83.5" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Жилой город ✓' : 'Тұрғын аймақ ✓'}
      </text>

      {/* Bottom RK Cities Risk Strip */}
      <rect x="14" y="180" width="392" height="22" rx="7" fill="#0F241D" />
      <text x="210" y="194" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#A7F3D0">
        {ru
          ? 'Зоны риска РК: Усть-Каменогорск (Pb/As) · Караганда (795 кг/чел) · Алматы (горы запирают смог)'
          : 'ҚР қауіпті қалалары: Өскемен (Pb/As) · Қарағанды (795 кг/адам) · Алматы (тау желді бөгейді)'}
      </text>
    </svg>
  );
}

/* ============================================================================
 * LECTURE 10: RPT Sankey, Genuine Savings, Eco-Speedometer, 70-78-80 & Crisis
 * ============================================================================ */

function artL10T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Диаграмма Санки энергоэффективности Казахстана (2005): вход 94.85 ГВт делится на 29.4 ГВт полезного продукта (31%) и 65.45 ГВт потерь, целевой порог устойчивого развития 53%'
          : 'Қазақстанның 2005 жылғы РПТ Санки диаграммасы: 94.85 ГВт кіріс 29.4 ГВт пайдалы өнім (31%) мен 65.45 ГВт ысырапқа бөлінеді, тұрақты даму шегі 53%'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l10-t1-useful" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0369A1" />
          <stop offset="100%" stopColor="#0B7A53" />
        </linearGradient>
        <linearGradient id="l10-t1-waste" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#64748B" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="#FAFDFB" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'РПТ Казахстана (2005) · Поток энергии (ГВт)' : 'Қазақстан РПТ (2005) · Энергия ағыны (ГВт)'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="0.9" />
      <text x="349" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#065F46">
        {ru ? 'РК: 31% → Цель 53%' : 'ҚР: 31% → Мақсат 53%'}
      </text>

      {/* Sankey Input Block (Left) */}
      <rect x="16" y="40" width="90" height="96" rx="8" fill="#1E293B" />
      <text x="61" y="72" textAnchor="middle" fontSize="8" fontWeight="700" fill="#94A3B8">
        {ru ? 'ЗАТРАЧЕНО' : 'ЖҰМСАЛДЫ'}
      </text>
      <text x="61" y="92" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#FFFFFF">94,85</text>
      <text x="61" y="106" textAnchor="middle" fontSize="9" fontWeight="800" fill="#BAE6FD">
        {ru ? 'ГВт (100%)' : 'ГВт (100%)'}
      </text>
      <text x="61" y="124" textAnchor="middle" fontSize="7.2" fill="#CBD5E1">
        {ru ? 'База 2005 г.' : '2005 ж. базасы'}
      </text>

      {/* Upper Sankey Ribbon: Useful 31% (29.4 GW) */}
      <path d="M106 42 C164 42, 186 38, 250 38 V68 C186 68, 164 72, 106 72 Z" fill="url(#l10-t1-useful)" opacity="0.88" />
      <rect x="250" y="36" width="156" height="36" rx="8" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.6" />
      <text x="328" y="51" textAnchor="middle" fontSize="10" fontWeight="900" fill="#065F46">
        29,4 ГВт · 31%
      </text>
      <text x="328" y="64" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#0B7A53">
        {ru ? '✓ Полезный продукт (РПТ)' : '✓ Пайдалы өнім (РПТ)'}
      </text>

      {/* Lower Sankey Ribbon: Wasted 69% (65.45 GW) */}
      <path d="M106 72 C164 72, 186 80, 250 80 V138 C186 138, 164 134, 106 134 Z" fill="url(#l10-t1-waste)" opacity="0.86" />
      <rect x="250" y="78" width="156" height="62" rx="8" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
      <text x="328" y="102" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#991B1B">
        65,45 ГВт · 69%
      </text>
      <text x="328" y="117" textAnchor="middle" fontSize="8" fontWeight="800" fill="#DC2626">
        {ru ? '✕ Потери и отходы' : '✕ Ысырап пен шығын'}
      </text>
      <text x="328" y="130" textAnchor="middle" fontSize="7" fill="#7F1D1D">
        {ru ? 'Износ ТЭЦ и теплосетей' : 'Ескі зауыт пен жылу желісі'}
      </text>

      {/* Bottom RPT Benchmark Scale with 53% SD Target Line */}
      <rect x="14" y="148" width="392" height="52" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
      <text x="26" y="162" fontSize="7.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Мировые ориентиры РПТ (%):' : 'РПТ әлемдік салыстырмасы (%):'}
      </text>

      {/* Scale Track (0%..60% mapped to x=28..388 -> 6px per 1%) */}
      <rect x="28" y="170" width="360" height="8" rx="4" fill="#E2E8F0" />
      <rect x="28" y="170" width="186" height="8" rx="4" fill="#0284C7" />
      {/* 53% SD Target Dashed Vertical Line: x = 28 + 53*6 = 346 */}
      <line x1="346" y1="158" x2="346" y2="195" stroke="#0B7A53" strokeWidth="2" strokeDasharray="3 2" />

      {/* Markers: World 24% (172), RK 31% (214), Japan 36% (244), Goal 43% (286), SD 53% (346) */}
      <circle cx="172" cy="174" r="4" fill="#64748B" />
      <text x="172" y="191" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#475569">
        {ru ? 'Мир 24%' : 'Әлем 24%'}
      </text>

      <circle cx="214" cy="174" r="5" fill="#0369A1" stroke="#FFFFFF" strokeWidth="1.5" />
      <text x="214" y="191" textAnchor="middle" fontSize="7.6" fontWeight="900" fill="#0369A1">
        {ru ? 'РК 31%' : 'ҚР 31%'}
      </text>

      <circle cx="250" cy="174" r="4" fill="#D97706" />
      <text x="256" y="191" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#B45309">
        {ru ? 'Яп. 36%' : 'Жап. 36%'}
      </text>

      <circle cx="294" cy="174" r="4" fill="#10B981" />
      <text x="296" y="191" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#065F46">
        {ru ? 'Цель 43%' : 'Мақс. 43%'}
      </text>

      <circle cx="346" cy="174" r="5" fill="#0B7A53" stroke="#FFFFFF" strokeWidth="1.5" />
      <text x="364" y="164" textAnchor="middle" fontSize="7.8" fontWeight="900" fill="#065F46">
        {ru ? 'УР 53%' : 'ТД 53%'}
      </text>
    </svg>
  );
}

function artL10T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Горизонтальный график индекса истинных сбережений Всемирного банка ШЖИ: Казахстан −25.5, Россия −4.4, Норвегия +14.8'
          : 'Дүниежүзілік банктің Шынайы жинақтау индексі (ШЖИ) графигі: Қазақстан −25.5, Ресей −4.4, Норвегия +14.8'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l10-t2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#FEF2F2" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l10-t2-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'ШЖИ — Индекс истинных сбережений' : 'ШЖИ — Шынайы жинақтау индексі'}
      </text>
      <rect x="276" y="8" width="130" height="18" rx="9" fill="#0369A1" />
      <text x="341" y="20" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Всемирный банк (WB)' : 'Дүниежүзілік банк'}
      </text>

      {/* Main Chart Card */}
      <rect x="14" y="34" width="392" height="134" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

      {/* Zero Vertical Axis at x=250 (scale: 5.5 px per unit -> -25.5 = -140px to x=110; -4.4 = -24px to x=226; +14.8 = +81px to x=331) */}
      <rect x="26" y="42" width="224" height="114" fill="#FEF2F2" opacity="0.45" />
      <rect x="250" y="42" width="144" height="114" fill="#ECFDF5" opacity="0.55" />
      <line x1="250" y1="40" x2="250" y2="160" stroke="#0F241D" strokeWidth="2" />

      <text x="138" y="53" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#991B1B">
        {ru ? '← ИСТОЩЕНИЕ КАПИТАЛА (−)' : '← ТАБИҒАТ САРҚЫЛУЫ (−)'}
      </text>
      <text x="322" y="53" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#065F46">
        {ru ? 'НАКОПЛЕНИЕ (+) →' : 'ЖИНАҚТАУ (+) →'}
      </text>
      <text x="250" y="166" textAnchor="middle" fontSize="7.8" fontWeight="900" fill="#0F241D">0</text>

      {/* Row 1: Norway +14.8 */}
      <text x="242" y="78" textAnchor="end" fontSize="8.6" fontWeight="800" fill="#065F46">
        {ru ? 'Норвегия' : 'Норвегия'}
      </text>
      <rect x="250" y="64" width="84" height="20" rx="4" fill="#0B7A53" />
      <text x="340" y="78" fontSize="9.5" fontWeight="900" fill="#065F46">+14,8</text>
      <text x="292" y="77" textAnchor="middle" fontSize="6.9" fontWeight="700" fill="#D1FAE5">
        {ru ? 'Фонд будущего' : 'Болашақ қоры'}
      </text>

      {/* Row 2: Russia -4.4 */}
      <text x="258" y="109" fontSize="8.4" fontWeight="800" fill="#B45309">
        {ru ? 'Россия (РФ)' : 'Ресей (РФ)'}
      </text>
      <rect x="224" y="95" width="26" height="20" rx="4" fill="#F59E0B" />
      <text x="218" y="109" textAnchor="end" fontSize="9" fontWeight="900" fill="#B45309">−4,4</text>

      {/* Row 3: Kazakhstan -25.5 */}
      <text x="258" y="140" fontSize="9" fontWeight="900" fill="#991B1B">
        {ru ? 'Казахстан (РК)' : 'Қазақстан (ҚР)'}
      </text>
      <rect x="104" y="126" width="146" height="22" rx="4" fill="#DC2626" />
      <text x="98" y="141" textAnchor="end" fontSize="10" fontWeight="900" fill="#DC2626">−25,5</text>
      <text x="177" y="140" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#FEF2F2">
        {ru ? 'Сырьевое истощение!' : 'Шикізаттың сарқылуы!'}
      </text>

      {/* Bottom Formula Pill */}
      <rect x="14" y="176" width="392" height="25" rx="7" fill="#0F241D" />
      <text x="210" y="191.5" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#FEF3C7">
        {ru
          ? 'ШЖИ = Валовые сбережения − Истощение нефти/недр − Ущерб природе (РК в МИНУСЕ!)'
          : 'ШЖИ = Жалпы жинақ − Шикізат сарқылуы − Экологиялық зиян (ҚР ТЕРІС мәнде!)'}
      </text>
    </svg>
  );
}

function artL10T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Спидометр Индекса экологической устойчивости по 76 параметрам Йеля и Колумбии: Казахстан 63.8 балла (70 место), цель — лидеры 88 баллов'
          : 'Йель және Колумбия университеттерінің 76 параметрлі экологиялық тұрақтылық спидометрі: Қазақстан 63.8 балл (70-орын), мақсат — көшбасшылар 88 балл'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l10-t3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l10-t3-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Индекс экологической устойчивости (ESI)' : 'Экологиялық тұрақтылық индексі (ESI)'}
      </text>
      <rect x="274" y="8" width="132" height="18" rx="9" fill="#0F241D" />
      <text x="340" y="20" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#A7F3D0">
        {ru ? 'Йель + Колумбия · 76' : 'Йель + Колумбия · 76'}
      </text>

      {/* Left: 100-Point Semicircular Speedometer (cx=142, cy=138, r=76) */}
      <rect x="14" y="34" width="256" height="164" rx="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

      {/* 3 Colored Speedometer Arcs: Red 0..40, Amber 40..70, Emerald 70..100 */}
      {/* 0=(66,138), 40=(118.5,65.7), 70=(186.7,76.5), 100=(218,138) */}
      <path d="M66 138 A76 76 0 0 1 118.5 65.7" fill="none" stroke="#EF4444" strokeWidth="16" strokeLinecap="butt" />
      <path d="M118.5 65.7 A76 76 0 0 1 186.7 76.5" fill="none" stroke="#F59E0B" strokeWidth="16" strokeLinecap="butt" />
      <path d="M186.7 76.5 A76 76 0 0 1 218 138" fill="none" stroke="#10B981" strokeWidth="16" strokeLinecap="butt" />

      {/* Tick Labels */}
      <text x="51" y="142" textAnchor="middle" fontSize="8" fontWeight="800" fill="#DC2626">0</text>
      <text x="142" y="51" textAnchor="middle" fontSize="8" fontWeight="800" fill="#64748B">50</text>
      <text x="233" y="142" textAnchor="middle" fontSize="8" fontWeight="800" fill="#065F46">100</text>

      {/* Target Marker at 88: rim=(212.7, 110.0) */}
      <line x1="201" y1="115" x2="221" y2="106" stroke="#065F46" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="216" y="84" width="44" height="18" rx="6" fill="#0B7A53" />
      <text x="238" y="96" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#FFFFFF">88 ★</text>

      {/* Climb Arrow from 63.8 to 88 outside rim */}
      <path d="M178 60 A86 86 0 0 1 215 98" fill="none" stroke="#0B7A53" strokeWidth="2.2" strokeDasharray="4 3" />
      <polygon points="218,101 219,92 210,97" fill="#0B7A53" />

      {/* Amber Needle pointing to Kazakhstan 63.8: tip=(167.2, 83.6) */}
      <line x1="142" y1="138" x2="167" y2="84" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
      <circle cx="142" cy="138" r="8" fill="#0F241D" stroke="#FBBF24" strokeWidth="2.5" />

      {/* Clean Readout Below Pivot (Zero Needle Overlap) */}
      <text x="142" y="164" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#B45309">63,8 / 100</text>
      <rect x="76" y="170" width="132" height="20" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
      <text x="142" y="183" textAnchor="middle" fontSize="8.2" fontWeight="900" fill="#92400E">
        {ru ? 'Казахстан · 70-е место' : 'Қазақстан · 70-орын'}
      </text>

      {/* Right Info Cards Stack */}
      <rect x="280" y="34" width="126" height="50" rx="9" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.2" />
      <text x="343" y="50" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#0369A1">
        {ru ? '76 параметров' : '76 параметр'}
      </text>
      <text x="343" y="63" textAnchor="middle" fontSize="7" fill="#475569">
        {ru ? 'Экосистемы · Здоровье' : 'Экожүйе · Денсаулық'}
      </text>
      <text x="343" y="75" textAnchor="middle" fontSize="7" fill="#475569">
        {ru ? 'Эко-стресс · ВЭФ' : 'Эко-күйзеліс · ДЭФ'}
      </text>

      <rect x="280" y="92" width="126" height="48" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="343" y="108" textAnchor="middle" fontSize="8.3" fontWeight="900" fill="#065F46">
        {ru ? 'Лидеры: 87–88' : 'Көшбасшылар: 87–88'}
      </text>
      <text x="343" y="121" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#0B7A53">
        {ru ? 'Н. Зеландия · Швеция' : 'Ж. Зеландия · Швеция'}
      </text>
      <text x="343" y="132" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#0B7A53">
        {ru ? 'Финляндия' : 'Финляндия'}
      </text>

      <rect x="280" y="148" width="126" height="50" rx="9" fill="#0F241D" />
      <text x="343" y="165" textAnchor="middle" fontSize="8" fontWeight="800" fill="#A7F3D0">
        {ru ? 'Цель РК (2024):' : 'ҚР мақсаты (2024):'}
      </text>
      <text x="343" y="181" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FFFFFF">
        63,8 → 88
      </text>
      <text x="343" y="192" textAnchor="middle" fontSize="6.9" fontWeight="700" fill="#FDE68A">
        {ru ? '+24,2 балла роста' : '+24,2 балл өсім'}
      </text>
    </svg>
  );
}

function artL10T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Лесенка рейтингов Казахстана 70–78–80 (Эко 63.8, Качество жизни 1.17, ИРЧП 80-е) и рост продолжительности жизни с 65.9 до 73 лет'
          : 'Қазақстанның 70–78–80 рейтинг баспалдағы (Эко 63.8, Өмір сапасы 1.17, АӘДИ 80-орын) және өмір ұзақтығының 65.9-дан 73 жасқа өсуі'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l10-t4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l10-t4-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Рейтинги РК «70 — 78 — 80» и Демография' : 'ҚР «70 — 78 — 80» рейтингі және Демография'}
      </text>
      <rect x="304" y="8" width="102" height="18" rx="9" fill="#0F241D" />
      <text x="355" y="20" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#FDE68A">
        70 · 78 · 80
      </text>

      {/* Left: 70 — 78 — 80 RK Rating Staircase */}
      {/* Step 70 (Top-Left) */}
      <rect x="14" y="36" width="184" height="46" rx="9" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
      <rect x="22" y="44" width="44" height="30" rx="7" fill="#0B7A53" />
      <text x="44" y="64" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#FFFFFF">70</text>
      <text x="74" y="55" fontSize="8.4" fontWeight="800" fill="#065F46">
        {ru ? 'Эко-устойчивость' : 'Эко-тұрақтылық'}
      </text>
      <text x="74" y="68" fontSize="7.4" fontWeight="700" fill="#475569">
        {ru ? '63,8 балла · Йель/Колумбия' : '63,8 балл · Йель/Колумбия'}
      </text>

      {/* Step 78 (Middle-Stepped) */}
      <rect x="30" y="90" width="194" height="48" rx="9" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.5" />
      <rect x="38" y="99" width="44" height="30" rx="7" fill="#0369A1" />
      <text x="60" y="119" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#FFFFFF">78</text>
      <text x="90" y="109" fontSize="8.4" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Качество жизни (Дубна)' : 'Өмір сапасы (Дубна)'}
      </text>
      <text x="90" y="121" fontSize="7.6" fontWeight="900" fill="#0369A1">
        {ru ? 'РК: 1,17' : 'ҚР: 1,17'}
        <tspan fontWeight="600" fill="#64748B">{ru ? ' · РФ 1,57 · Норв 3,83' : ' · РФ 1,57 · Норв 3,83'}</tspan>
      </text>

      {/* Step 80 (Bottom-Stepped) */}
      <rect x="46" y="146" width="194" height="48" rx="9" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
      <rect x="54" y="155" width="44" height="30" rx="7" fill="#D97706" />
      <text x="76" y="175" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#FFFFFF">80</text>
      <text x="106" y="166" fontSize="8.4" fontWeight="800" fill="#92400E">
        {ru ? 'ИРЧП / АӘДИ (ПРООН)' : 'АӘДИ (БҰҰДБ, 1990)'}
      </text>
      <text x="106" y="179" fontSize="7.4" fill="#475569">
        {ru ? 'Человеческий потенциал' : 'Адам әлеуетінің дамуы'}
      </text>

      {/* Right: Lifespan Growth Arrow & Demographic Targets */}
      <rect x="252" y="36" width="154" height="158" rx="11" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <rect x="252" y="36" width="154" height="23" rx="11" fill="#0B7A53" />
      <rect x="252" y="48" width="154" height="11" fill="#0B7A53" />
      <text x="329" y="51" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Рост жизни · Цель 2024' : 'Өмір жасы · Мақсат 2024'}
      </text>

      {/* Rising Curve 65.9 -> 73 */}
      <path d="M270 118 Q312 114 374 78" fill="none" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="380,74 369,75 375,84" fill="#0B7A53" />

      <circle cx="274" cy="117" r="5" fill="#D97706" />
      <text x="278" y="105" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#B45309">65,9</text>
      <text x="278" y="131" textAnchor="middle" fontSize="6.9" fontWeight="700" fill="#64748B">2005</text>

      <circle cx="374" cy="78" r="5.5" fill="#0B7A53" stroke="#FFFFFF" strokeWidth="1.5" />
      <text x="366" y="101" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#065F46">
        {ru ? '73 года' : '73 жас'}
      </text>
      <text x="366" y="113" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#0B7A53">
        {ru ? '(Япония ~80)' : '(Жапония ~80)'}
      </text>

      {/* Demographic Target Pills */}
      <rect x="262" y="139" width="64" height="22" rx="6" fill="#E0F2FE" />
      <text x="294" y="153" textAnchor="middle" fontSize="8.2" fontWeight="900" fill="#0369A1">
        {ru ? '18 млн' : '18 млн'}
      </text>

      <rect x="332" y="139" width="64" height="22" rx="6" fill="#ECFDF5" />
      <text x="364" y="153" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#065F46">
        {ru ? '≥22 / 1000' : 'Туу ≥22'}
      </text>

      <rect x="262" y="166" width="134" height="20" rx="6" fill="#FEF3C7" />
      <text x="329" y="179" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#92400E">
        {ru ? 'Разрыв М/Ж: 11 → 7,5 лет' : 'Ер/Әйел Δ: 11 → 7,5 жыл'}
      </text>
    </svg>
  );
}

function artL10T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Круговая диаграмма мирового потребления пресной воды (сельское хозяйство около 70%) и 4 категории отходов: опасные, токсичные, радиоактивные, смешанные'
          : 'Әлемдік су тұтыну диаграммасы (ауыл шаруашылығы ~70%) және қалдықтардың 4 санаты: қауіпті, уландырғыш, радиоактивті, аралас'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l10-t5-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#FFFBEB" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l10-t5-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="10.8" fontWeight="800" fill="#0F241D">
        {ru ? 'Водный кризис и 4 категории отходов' : 'Су дағдарысы және Қалдықтың 4 санаты'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#DC2626" />
      <text x="349" y="20" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FFFFFF">
        {ru ? '>1 млрд в дефиците' : '>1 млрд адам тапшы'}
      </text>

      {/* Left Panel: Global Water Consumption Pie (r=42, C=263.89) */}
      <rect x="14" y="34" width="194" height="164" rx="10" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.3" />
      <text x="111" y="49" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Кто тратит пресную воду?' : 'Таза суды кім көп жұмсайды?'}
      </text>

      {/* Donut Chart */}
      <g transform="rotate(-90 76 106)">
        {/* Agriculture ~70%: 184.7 */}
        <circle cx="76" cy="106" r="42" fill="none" stroke="#0B7A53" strokeWidth="18" strokeDasharray="184.7 264" strokeDashoffset="0" />
        {/* Industry ~20%: 52.8 */}
        <circle cx="76" cy="106" r="42" fill="none" stroke="#0284C7" strokeWidth="18" strokeDasharray="52.8 264" strokeDashoffset="-184.7" />
        {/* Domestic ~10%: 26.4 */}
        <circle cx="76" cy="106" r="42" fill="none" stroke="#F59E0B" strokeWidth="18" strokeDasharray="26.4 264" strokeDashoffset="-237.5" />
      </g>
      <text x="76" y="103" textAnchor="middle" fontSize="12" fontWeight="900" fill="#065F46">~70%</text>
      <text x="76" y="114" textAnchor="middle" fontSize="6.7" fontWeight="800" fill="#0B7A53">
        {ru ? 'Полив полей' : 'Ауыл шар.'}
      </text>

      {/* Legend */}
      <rect x="132" y="70" width="8" height="8" rx="2" fill="#0B7A53" />
      <text x="144" y="77" fontSize="7.6" fontWeight="900" fill="#065F46">
        {ru ? 'Агро ~70%' : 'Ауыл ш. 70%'}
      </text>
      <rect x="132" y="92" width="8" height="8" rx="2" fill="#0284C7" />
      <text x="144" y="99" fontSize="7.4" fontWeight="700" fill="#0369A1">
        {ru ? 'Заводы 20%' : 'Өндіріс 20%'}
      </text>
      <rect x="132" y="114" width="8" height="8" rx="2" fill="#F59E0B" />
      <text x="144" y="121" fontSize="7.4" fontWeight="700" fill="#B45309">
        {ru ? 'Быт 10%' : 'Тұрмыс 10%'}
      </text>

      {/* Region Alert */}
      <rect x="24" y="166" width="174" height="22" rx="7" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1" />
      <text x="111" y="180" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0C4A6E">
        {ru ? '28+ стран · Главный регион: АЗИЯ' : '28+ ел · Басты құрлық: АЗИЯ'}
      </text>

      {/* Right Panel: 4 Waste Hazard Categories (2x2 Grid) */}
      <rect x="216" y="34" width="190" height="164" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.3" />
      <text x="311" y="49" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#92400E">
        {ru ? '4 категории отходов' : 'Қалдықтардың 4 санаты'}
      </text>

      {/* 1. Hazardous */}
      <rect x="225" y="57" width="82" height="54" rx="8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.2" />
      <polygon points="266,64 256,82 276,82" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" strokeLinejoin="round" />
      <text x="266" y="79" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#FFFFFF">!</text>
      <text x="266" y="96" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#9A3412">
        {ru ? '1. Опасные' : '1. Қауіпті'}
      </text>
      <text x="266" y="106" textAnchor="middle" fontSize="6.4" fill="#64748B">
        {ru ? 'Взрыв/огонь' : 'Өрт/жарылыс'}
      </text>

      {/* 2. Toxic */}
      <rect x="315" y="57" width="82" height="54" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
      <circle cx="356" cy="72" r="9" fill="#DC2626" />
      <circle cx="353" cy="71" r="1.8" fill="#FFFFFF" />
      <circle cx="359" cy="71" r="1.8" fill="#FFFFFF" />
      <line x1="352" y1="77" x2="360" y2="77" stroke="#FFFFFF" strokeWidth="1.5" />
      <text x="356" y="96" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#991B1B">
        {ru ? '2. Токсичные' : '2. Уландырғыш'}
      </text>
      <text x="356" y="106" textAnchor="middle" fontSize="6.4" fill="#64748B">
        {ru ? 'Химия, яды' : 'Химиялық у'}
      </text>

      {/* 3. Radioactive */}
      <rect x="225" y="117" width="82" height="54" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
      <circle cx="266" cy="133" r="9" fill="#FBBF24" stroke="#92400E" strokeWidth="1" />
      <circle cx="266" cy="133" r="2.2" fill="#0F241D" />
      <path d="M266 130 L262 126 A6 6 0 0 1 270 126 Z" fill="#0F241D" />
      <path d="M263 135 L259 138 A6 6 0 0 1 261 131 Z" fill="#0F241D" />
      <path d="M269 135 L273 138 A6 6 0 0 0 271 131 Z" fill="#0F241D" />
      <text x="266" y="156" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#92400E">
        {ru ? '3. Радиоакт.' : '3. Радиоактивті'}
      </text>
      <text x="266" y="166" textAnchor="middle" fontSize="6.4" fill="#64748B">
        {ru ? 'АЭС, руды' : 'АЭС, изотоп'}
      </text>

      {/* 4. Mixed */}
      <rect x="315" y="117" width="82" height="54" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.2" />
      <rect x="344" y="125" width="11" height="15" rx="2" fill="#64748B" />
      <rect x="357" y="128" width="11" height="12" rx="2" fill="#7C3AED" />
      <text x="356" y="156" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#5B21B6">
        {ru ? '4. Смешанные' : '4. Аралас'}
      </text>
      <text x="356" y="166" textAnchor="middle" fontSize="6.4" fill="#64748B">
        {ru ? 'Сложный состав' : 'Күрделі құрам'}
      </text>

      {/* Solution micro-footer */}
      <text x="311" y="188" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#065F46">
        {ru ? '✓ Капельный полив · Переработка' : '✓ Тамшылатып суару · Қайта өңдеу'}
      </text>
    </svg>
  );
}

/* ============================================================================
 * DISPATCHER
 * ============================================================================ */

const ART_MAP: Record<string, ArtFn> = {
  'l6-t1': artL6T1,
  'l6-t2': artL6T2,
  'l6-t3': artL6T3,
  'l6-t4': artL6T4,
  'l6-t5': artL6T5,
  'l7-t1': artL7T1,
  'l7-t2': artL7T2,
  'l7-t3': artL7T3,
  'l7-t4': artL7T4,
  'l7-t5': artL7T5,
  'l8-t1': artL8T1,
  'l8-t2': artL8T2,
  'l8-t3': artL8T3,
  'l8-t4': artL8T4,
  'l8-t5': artL8T5,
  'l8-t6': artL8T6,
  'l9-t1': artL9T1,
  'l9-t2': artL9T2,
  'l9-t3': artL9T3,
  'l9-t4': artL9T4,
  'l9-t5': artL9T5,
  'l9-t6': artL9T6,
  'l10-t1': artL10T1,
  'l10-t2': artL10T2,
  'l10-t3': artL10T3,
  'l10-t4': artL10T4,
  'l10-t5': artL10T5,
};

export function renderTermArtPart2(termId: string, lang: StudyLang): ReactNode | null {
  const fn = ART_MAP[termId];
  return fn ? fn(lang === 'ru') : null;
}
