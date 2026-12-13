import type { ReactNode } from 'react';
import type { StudyLang } from '../../types/ecology';

const FONT = 'system-ui, -apple-system, sans-serif';

export const TERM_ART_PART3_IDS: readonly string[] = [
  'l11-t1',
  'l11-t2',
  'l11-t3',
  'l11-t4',
  'l11-t5',
  'l12-t1',
  'l12-t2',
  'l12-t3',
  'l12-t4',
  'l12-t5',
  'l13-t1',
  'l13-t2',
  'l13-t3',
  'l13-t4',
  'l13-t5',
  'l13-t6',
  'l14-t1',
  'l14-t2',
  'l14-t3',
  'l14-t4',
  'l14-t5',
  'l14-t6',
  'l15-t1',
  'l15-t2',
  'l15-t3',
  'l15-t4',
  'l15-t5',
  'l15-t6',
] as const;

type ArtFn = (ru: boolean) => ReactNode;

/* ============================================================================
 * LECTURE 11: Economic Mechanisms, RK Eco-Laws, Zhasyl Damu, Kyoto & GIS
 * ============================================================================ */

function artL11T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Весы экономических рычагов: штраф для грязного завода и льготы с экофондом для чистого'
          : 'Экономикалық тетіктер таразысы: лас зауытқа айыппұл және таза зауытқа жеңілдік пен экоқор'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l11-t1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l11-t1-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="50%" stopColor="#0F241D" />
          <stop offset="100%" stopColor="#0B7A53" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l11-t1-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? '«Загрязнитель платит» · Кнут и пряник' : '«Ластаушы төлейді» · Экономикалық таразы'}
      </text>
      <rect x="314" y="8" width="92" height="18" rx="9" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="360" y="20" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0369A1">
        {ru ? 'ОЭСР · 1972' : 'ЭЫДҰ · 1972'}
      </text>

      {/* Balance Scale Fulcrum */}
      <path d="M196 154 L210 116 L224 154 Z" fill="#0F241D" />
      <rect x="178" y="153" width="64" height="8" rx="4" fill="#334155" />
      <circle cx="210" cy="116" r="6" fill="#FAFDFB" stroke="#0F241D" strokeWidth="2.5" />

      {/* Tilted Balance Beam (Left heavy/low, Right light/high) */}
      <line x1="92" y1="126" x2="328" y2="104" stroke="url(#l11-t1-beam)" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="92" cy="126" r="4" fill="#DC2626" />
      <circle cx="328" cy="104" r="4" fill="#0B7A53" />

      {/* Left Pan (Dirty Factory + Heavy Fine) */}
      <line x1="92" y1="126" x2="54" y2="147" stroke="#94A3B8" strokeWidth="1.2" />
      <line x1="92" y1="126" x2="130" y2="147" stroke="#94A3B8" strokeWidth="1.2" />
      <path d="M46 147 Q92 158 138 147 Z" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />

      {/* Dirty Factory Silhouette on Left Pan */}
      <rect x="54" y="109" width="44" height="36" rx="2" fill="#475569" />
      <polygon points="54,109 68,99 68,109 82,99 82,109 98,99 98,109" fill="#334155" />
      <rect x="59" y="83" width="8" height="22" fill="#334155" />
      <rect x="72" y="88" width="7" height="17" fill="#475569" />
      {/* Dark smoke puffs */}
      <circle cx="65" cy="76" r="6" fill="#94A3B8" opacity="0.7" />
      <circle cx="74" cy="69" r="8" fill="#64748B" opacity="0.55" />
      <circle cx="86" cy="65" r="9" fill="#DC2626" opacity="0.22" />
      {/* Factory windows */}
      <rect x="60" y="117" width="6" height="6" rx="1" fill="#FEF3C7" />
      <rect x="70" y="117" width="6" height="6" rx="1" fill="#FEF3C7" />
      <rect x="80" y="117" width="6" height="6" rx="1" fill="#FEF3C7" />

      {/* Heavy Red Penalty Weight / Coins */}
      <rect x="103" y="116" width="32" height="29" rx="4" fill="#DC2626" />
      <text x="119" y="129" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
        $$$
      </text>
      <text x="119" y="140" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FEE2E2">
        {ru ? 'ШТРАФ' : 'АЙЫППҰЛ'}
      </text>
      {/* Down arrow */}
      <path d="M32 98 L32 130 M27 125 L32 131 L37 125" stroke="#DC2626" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="16" y="42" width="136" height="20" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="84" y="55" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#991B1B">
        {ru ? 'Высокий налог + штраф ↑' : 'Жоғары салық + айыппұл ↑'}
      </text>

      {/* Right Pan (Green Eco-Factory + Tax Break + Eco-Fund) */}
      <line x1="328" y1="104" x2="290" y2="127" stroke="#94A3B8" strokeWidth="1.2" />
      <line x1="328" y1="104" x2="366" y2="127" stroke="#94A3B8" strokeWidth="1.2" />
      <path d="M282 127 Q328 138 374 127 Z" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.5" />

      {/* Clean Factory */}
      <rect x="292" y="92" width="42" height="33" rx="3" fill="#0B7A53" />
      <rect x="297" y="98" width="9" height="8" rx="1.5" fill="#E0F2FE" />
      <rect x="310" y="98" width="9" height="8" rx="1.5" fill="#E0F2FE" />
      <rect x="323" y="98" width="6" height="8" rx="1.5" fill="#E0F2FE" />
      {/* Solar panel on roof */}
      <polygon points="295,91 317,91 321,84 299,84" fill="#0369A1" stroke="#E0F2FE" strokeWidth="0.8" />
      {/* Scrubber chimney with clean cloud */}
      <rect x="324" y="75" width="7" height="17" rx="2" fill="#10B981" />
      <circle cx="328" cy="68" r="5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.7" />
      <circle cx="335" cy="63" r="4" fill="#ECFDF5" stroke="#10B981" strokeWidth="0.7" />

      {/* Eco-Fund & Tax Incentive Shield */}
      <path d="M342 86 L356 81 L370 86 L370 104 Q356 116 342 104 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
      <text x="356" y="97" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B45309">
        %↓
      </text>
      <text x="356" y="107" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#0B7A53">
        {ru ? 'ФОНД' : 'ҚОР'}
      </text>

      {/* Up arrow */}
      <path d="M388 118 L388 86 M383 91 L388 85 L393 91" stroke="#0B7A53" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="266" y="34" width="138" height="20" rx="10" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="335" y="47" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#065F46">
        {ru ? 'Льготы + Экофонд ↑' : 'Жеңілдік + Экоқор ↑'}
      </text>

      {/* Bottom 2 Resource Categories + 6 Groups */}
      <rect x="14" y="170" width="190" height="30" rx="7" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1" />
      <circle cx="27" cy="185" r="6" fill="#E0F2FE" />
      <text x="27" y="188" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0369A1">3</text>
      <text x="39" y="182" fontSize="8.2" fontWeight="700" fill="#0369A1">
        {ru ? 'Универсальные ресурсы' : 'Әмбебап ресурстар'}
      </text>
      <text x="39" y="194" fontSize="7.8" fill="#475569">
        {ru ? 'Земля · Вода · Воздух' : 'Жер · Су · Ауа'}
      </text>

      <rect x="214" y="170" width="192" height="30" rx="7" fill="#FFFFFF" stroke="#D97706" strokeWidth="1" />
      <circle cx="227" cy="185" r="6" fill="#FEF3C7" />
      <text x="227" y="188" textAnchor="middle" fontSize="8" fontWeight="800" fill="#D97706">6</text>
      <text x="239" y="182" fontSize="8.2" fontWeight="700" fill="#B45309">
        {ru ? 'Специальные · 6 групп' : 'Арнайы · 6 төлем тобы'}
      </text>
      <text x="239" y="194" fontSize="7.8" fill="#475569">
        {ru ? 'Лес · Биоресурсы · Минералы' : 'Орман · Биоресурс · Минерал'}
      </text>
    </svg>
  );
}

function artL11T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Хронология экологического законодательства Казахстана с 1995 по 2003 год'
          : '1995–2003 жылдардағы Қазақстан экологиялық заңнамасының хронологиясы'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l11-t2-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#F0F9FF" />
        </linearGradient>
        <linearGradient id="l11-t2-ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0369A1" />
          <stop offset="50%" stopColor="#0B7A53" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l11-t2-bg)" />

      {/* Title + Gold/Turquoise Accent */}
      <rect x="14" y="10" width="4" height="16" rx="2" fill="#0369A1" />
      <text x="24" y="22" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Экологическое право РК (1995–2003)' : 'ҚР Экологиялық заңнамасы (1995–2003)'}
      </text>
      <rect x="304" y="9" width="102" height="18" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.9" />
      <text x="355" y="21" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#B45309">
        {ru ? 'Якоря: 1997 · 2003' : 'Тірек: 1997 · 2003'}
      </text>

      {/* Flowing Timeline Ribbon */}
      <path
        d="M26 116 C65 116, 84 88, 126 88 C166 88, 174 122, 210 122 C246 122, 254 88, 290 88 C326 88, 342 114, 394 114"
        fill="none"
        stroke="url(#l11-t2-ribbon)"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.22"
      />
      <path
        d="M26 116 C65 116, 84 88, 126 88 C166 88, 174 122, 210 122 C246 122, 254 88, 290 88 C326 88, 342 114, 394 114"
        fill="none"
        stroke="url(#l11-t2-ribbon)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Node 1: 1995 Oil */}
      <circle cx="46" cy="115" r="7" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.4" />
      <path d="M46 111 C49 115, 49 118, 46 118 C43 118, 43 115, 46 111 Z" fill="#0F241D" />
      <line x1="46" y1="122" x2="46" y2="140" stroke="#0369A1" strokeWidth="1.2" strokeDasharray="2 2" />
      <rect x="14" y="140" width="66" height="44" rx="7" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.1" />
      <text x="47" y="155" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369A1">1995</text>
      <text x="47" y="168" textAnchor="middle" fontSize="8" fontWeight="600" fill="#0F241D">
        {ru ? 'О нефти' : 'Мұнай'}
      </text>
      <text x="47" y="179" textAnchor="middle" fontSize="7" fill="#475569">
        {ru ? 'Закон РК' : 'Заңы'}
      </text>

      {/* Node 2: 30.04.1996 Concept + Subsoil */}
      <circle cx="126" cy="88" r="7" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.4" />
      <line x1="126" y1="81" x2="126" y2="68" stroke="#0369A1" strokeWidth="1.2" strokeDasharray="2 2" />
      <rect x="80" y="34" width="92" height="40" rx="7" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.1" />
      <text x="126" y="47" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#0369A1">30.04.1996</text>
      <text x="126" y="59" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#0F241D">
        {ru ? 'Концепция э/б' : 'Эко-тұжырымдама'}
      </text>
      <text x="126" y="69" textAnchor="middle" fontSize="7" fill="#475569">
        {ru ? '+ О недрах' : '+ Жер қойнауы'}
      </text>

      {/* Node 3: 1997 Main Laws (KEY ANCHOR) */}
      <circle cx="210" cy="122" r="10" fill="#0B7A53" stroke="#ECFDF5" strokeWidth="3" />
      <text x="210" y="125" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">★</text>
      <line x1="210" y1="132" x2="210" y2="143" stroke="#0B7A53" strokeWidth="1.6" />
      <rect x="148" y="143" width="124" height="52" rx="8" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.6" />
      <text x="210" y="157" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0B7A53">
        {ru ? '1997 · ЗАКОНЫ' : '1997 · ЗАҢДАР'}
      </text>
      <text x="210" y="170" textAnchor="middle" fontSize="7.8" fontWeight="600" fill="#0F241D">
        {ru ? 'Охрана ОС · ООПТ' : 'ҚОҚ · ЕҚТА туралы'}
      </text>
      <text x="210" y="182" textAnchor="middle" fontSize="7.5" fill="#475569">
        {ru ? '+ Экоэкспертиза' : '+ Экосараптама'}
      </text>

      {/* Node 4: 1998 Radiation / 2002 Air */}
      <circle cx="288" cy="88" r="7" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="2.4" />
      <line x1="288" y1="81" x2="288" y2="70" stroke="#0B7A53" strokeWidth="1.2" strokeDasharray="2 2" />
      <rect x="236" y="34" width="104" height="40" rx="7" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.1" />
      <text x="288" y="47" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#0B7A53">1998 · 2002</text>
      <text x="288" y="59" textAnchor="middle" fontSize="7.8" fontWeight="600" fill="#0F241D">
        {ru ? 'Радиация (1998)' : 'Радиация (1998)'}
      </text>
      <text x="288" y="69" textAnchor="middle" fontSize="7.5" fill="#0369A1">
        {ru ? 'Воздух (2002)' : 'Атм. ауа (2002)'}
      </text>

      {/* Node 5: 2003 — 3 CODICES (Forest, Water, Land) */}
      <circle cx="372" cy="114" r="10" fill="#D97706" stroke="#FEF3C7" strokeWidth="3" />
      <text x="372" y="117" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#FFFFFF">3</text>
      <line x1="372" y1="124" x2="372" y2="136" stroke="#D97706" strokeWidth="1.6" />
      <rect x="292" y="136" width="116" height="62" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
      <text x="350" y="150" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#B45309">
        {ru ? '2003 · 3 КОДЕКСА' : '2003 · 3 КОДЕКС'}
      </text>
      {/* 3 mini colored code books */}
      <rect x="299" y="156" width="32" height="35" rx="3" fill="#0B7A53" />
      <text x="315" y="177" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#FFFFFF">
        {ru ? 'Лес' : 'Орман'}
      </text>
      <rect x="334" y="156" width="32" height="35" rx="3" fill="#0369A1" />
      <text x="350" y="177" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FFFFFF">
        {ru ? 'Вода' : 'Су'}
      </text>
      <rect x="369" y="156" width="32" height="35" rx="3" fill="#D97706" />
      <text x="385" y="177" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#FFFFFF">
        {ru ? 'Земля' : 'Жер'}
      </text>
    </svg>
  );
}

function artL11T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Программа Жасыл даму 2010–2014: три направления, реабилитация полигонов и центр переработки'
          : 'Жасыл даму 2010–2014 бағдарламасы: 3 бағыт, полигондарды оңалту және қалдық орталығы'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l11-t3-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="100%" stopColor="#FAFDFB" />
        </linearGradient>
        <linearGradient id="l11-t3-roof" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0F241D" />
          <stop offset="50%" stopColor="#0B7A53" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l11-t3-bg)" />

      {/* Top Arch / Pediment Banner */}
      <path d="M18 42 L210 12 L402 42 Z" fill="url(#l11-t3-roof)" />
      <rect x="18" y="42" width="384" height="10" rx="2" fill="#0B7A53" />
      <text x="210" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#FFFFFF">
        {ru ? '«ЖАСЫЛ ДАМУ» · 2010–2014' : '«ЖАСЫЛ ДАМУ» · 2010–2014 жж.'}
      </text>

      {/* Pillar 1: Air, Water & Health */}
      <rect x="24" y="56" width="116" height="96" rx="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.3" />
      <rect x="24" y="56" width="116" height="20" rx="8" fill="#E0F2FE" />
      <text x="82" y="69" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0369A1">
        {ru ? '1. Среда и здоровье' : '1. Ауа · Су · Саулық'}
      </text>
      {/* Cloud + Droplet + Heart Leaf icon */}
      <path d="M52 104 Q52 96 60 96 Q64 89 72 93 Q79 93 79 101 Q79 106 72 106 L57 106 Q52 106 52 104 Z" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.2" />
      <path d="M96 89 C102 97, 102 105, 96 105 C90 105, 90 97, 96 89 Z" fill="#0369A1" />
      <path d="M110 104 C112 95, 120 93, 123 93 C122 101, 117 106, 110 104 Z" fill="#10B981" />
      <text x="82" y="124" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#0F241D">
        {ru ? 'Качество воздуха' : 'Ауа мен су сапасы'}
      </text>
      <text x="82" y="137" textAnchor="middle" fontSize="7.6" fill="#475569">
        {ru ? 'и чистой воды' : 'халық денсаулығы'}
      </text>

      {/* Pillar 2: Rehabilitation (Semey, Azgir, Kapustin Yar) */}
      <rect x="152" y="56" width="116" height="96" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.3" />
      <rect x="152" y="56" width="116" height="20" rx="8" fill="#FEF3C7" />
      <text x="210" y="69" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#B45309">
        {ru ? '2. Реабилитация' : '2. Аймақты оңалту'}
      </text>
      {/* Healing desert soil -> green sprout */}
      <path d="M168 109 L196 109 L204 103 L216 109 L252 109" stroke="#D97706" strokeWidth="1.5" fill="none" />
      <circle cx="182" cy="96" r="8" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.1" />
      <text x="182" y="99" textAnchor="middle" fontSize="8.5" fill="#DC2626">☢</text>
      <path d="M196 96 L216 96 M212 92 L217 96 L212 100" stroke="#0B7A53" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Green sprout */}
      <line x1="234" y1="108" x2="234" y2="91" stroke="#0B7A53" strokeWidth="2" />
      <path d="M234 97 C226 94, 224 87, 233 88 Z" fill="#10B981" />
      <path d="M234 94 C242 91, 244 84, 235 86 Z" fill="#0B7A53" />
      <text x="210" y="123" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F241D">
        {ru ? 'Семей · Азгыр' : 'Семей · Азғыр'}
      </text>
      <text x="210" y="136" textAnchor="middle" fontSize="7.4" fill="#475569">
        {ru ? 'Капустин Яр · пустыни' : 'Капустин Яр · шөл'}
      </text>

      {/* Pillar 3: Law & Monitoring */}
      <rect x="280" y="56" width="116" height="96" rx="8" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.3" />
      <rect x="280" y="56" width="116" height="20" rx="8" fill="#ECFDF5" />
      <text x="338" y="69" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#065F46">
        {ru ? '3. Право · Контроль' : '3. Заң · Мониторинг'}
      </text>
      {/* Radar + Document icon */}
      <rect x="302" y="86" width="22" height="24" rx="3" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.3" />
      <line x1="307" y1="93" x2="319" y2="93" stroke="#0B7A53" strokeWidth="1.4" />
      <line x1="307" y1="98" x2="319" y2="98" stroke="#0B7A53" strokeWidth="1.4" />
      <line x1="307" y1="103" x2="315" y2="103" stroke="#10B981" strokeWidth="1.4" />
      <circle cx="356" cy="98" r="11" fill="none" stroke="#0369A1" strokeWidth="1.2" strokeDasharray="3 2" />
      <circle cx="356" cy="98" r="5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.2" />
      <line x1="356" y1="98" x2="365" y2="90" stroke="#0B7A53" strokeWidth="1.8" strokeLinecap="round" />
      <text x="338" y="124" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#0F241D">
        {ru ? 'Законодательство' : 'Заңнаманы жетілдіру'}
      </text>
      <text x="338" y="137" textAnchor="middle" fontSize="7.6" fill="#475569">
        {ru ? 'и экомониторинг' : 'және бақылау'}
      </text>

      {/* Foundation: National Recycling Center «Zhasyl Damu» */}
      <rect x="20" y="160" width="380" height="39" rx="9" fill="#0F241D" />
      {/* Recycling Emblem */}
      <circle cx="48" cy="179" r="13" fill="#0B7A53" />
      <path
        d="M44 173 L52 173 L49 170 M54 177 L50 185 L54 185 M45 184 L41 177 L39 180"
        fill="none"
        stroke="#ECFDF5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="72" y="176" fontSize="9.5" fontWeight="800" fill="#ECFDF5">
        {ru ? 'Наццентр «Жасыл даму» — переработка отходов' : '«Жасыл даму» ұлттық қалдық басқару орталығы'}
      </text>
      <text x="72" y="190" fontSize="8" fill="#A7F3D0">
        {ru
          ? 'Строительство комплексов утилизации и внедрение эко-оборудования'
          : 'Қалдықты қайта өңдеу кешендері мен жасыл технологиялар'}
      </text>
    </svg>
  );
}

function artL11T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Киотский протокол: торговля квотами CO2 по 15–30 евро за тонну вместо штрафа 100 евро'
          : 'Киото хаттамасы: 100 еуро айыппұлдың орнына 15–30 еуроға CO2 квота саудасы'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l11-t4-bg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="50%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#FEF2F2" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l11-t4-bg)" />

      {/* Title & Base Year */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Киотский протокол (1997) · Биржа CO₂' : 'Киото хаттамасы (1997) · CO₂ биржасы'}
      </text>
      <rect x="294" y="8" width="112" height="18" rx="9" fill="#0F241D" />
      <text x="350" y="20" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#A7F3D0">
        {ru ? 'Базовый год: 2008' : 'Базалық жыл: 2008'}
      </text>

      {/* Left Card: Clean Factory (Surplus Quota Seller) */}
      <rect x="14" y="34" width="132" height="134" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="80" y="49" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0B7A53">
        {ru ? 'Чистый завод' : 'Таза зауыт'}
      </text>
      {/* Clean Factory + Wind Turbine */}
      <rect x="26" y="88" width="38" height="26" rx="2" fill="#0B7A53" />
      <rect x="52" y="75" width="6" height="13" fill="#10B981" />
      <line x1="80" y1="114" x2="80" y2="75" stroke="#0369A1" strokeWidth="2" />
      <path d="M80 75 L73 66 M80 75 L90 73 M80 75 L76 85" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" />
      <circle cx="80" cy="75" r="2.2" fill="#0F241D" />
      {/* Quota Bar (Under Limit) */}
      <rect x="104" y="64" width="26" height="50" rx="3" fill="#F1F5F9" stroke="#CBD5E1" />
      <rect x="104" y="92" width="26" height="22" rx="2" fill="#10B981" />
      <line x1="99" y1="78" x2="135" y2="78" stroke="#0F241D" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="117" y="73" textAnchor="middle" fontSize="7" fontWeight="700" fill="#0B7A53">
        {ru ? 'Излишек' : 'Артық'}
      </text>
      <rect x="24" y="124" width="112" height="34" rx="6" fill="#ECFDF5" />
      <text x="80" y="138" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#065F46">
        {ru ? 'CO₂ ниже лимита' : 'CO₂ лимиттен төмен'}
      </text>
      <text x="80" y="150" textAnchor="middle" fontSize="7.8" fill="#0B7A53">
        {ru ? 'Продаёт квоту →' : 'Квотаны сатады →'}
      </text>

      {/* Center Exchange Mechanism */}
      {/* Top Green Arrow: Quota */}
      <path d="M150 66 L264 66 M258 60 L266 66 L258 72" stroke="#0B7A53" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="166" y="46" width="88" height="16" rx="8" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="0.9" />
      <text x="210" y="57" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0B7A53">
        {ru ? 'Квота CO₂' : 'CO₂ квотасы'}
      </text>

      {/* Center Price Pill */}
      <rect x="160" y="80" width="100" height="44" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
      <text x="210" y="98" textAnchor="middle" fontSize="12" fontWeight="900" fill="#B45309">
        15–30 €/т
      </text>
      <text x="210" y="114" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#78350F">
        {ru ? 'Рыночная цена' : 'Биржа бағасы'}
      </text>

      {/* Bottom Gold Arrow: Euro Payment */}
      <path d="M270 138 L156 138 M162 132 L154 138 L162 144" stroke="#D97706" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="210" y="154" textAnchor="middle" fontSize="8" fontWeight="700" fill="#B45309">
        {ru ? '← Оплата (€)' : '← Қаржы (€)'}
      </text>

      {/* Right Card: Dirty Factory (Over Limit, Avoids 100 €/t Fine) */}
      <rect x="274" y="34" width="132" height="134" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.4" />
      <text x="340" y="49" textAnchor="middle" fontSize="9" fontWeight="800" fill="#DC2626">
        {ru ? 'Грязный завод' : 'Лас зауыт'}
      </text>
      {/* Smoky Factory */}
      <rect x="286" y="88" width="38" height="26" rx="2" fill="#475569" />
      <rect x="292" y="72" width="7" height="16" fill="#334155" />
      <rect x="304" y="76" width="7" height="12" fill="#334155" />
      <circle cx="298" cy="65" r="5.5" fill="#94A3B8" />
      <circle cx="308" cy="61" r="7" fill="#DC2626" opacity="0.3" />
      {/* Quota Bar (Overflow Red) */}
      <rect x="342" y="60" width="26" height="54" rx="3" fill="#FEE2E2" stroke="#DC2626" />
      <rect x="342" y="62" width="26" height="52" rx="2" fill="#DC2626" opacity="0.85" />
      <line x1="337" y1="84" x2="373" y2="84" stroke="#0F241D" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="386" y="76" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#DC2626">CO₂↑</text>

      {/* Avoided 100 EUR Fine Box */}
      <rect x="284" y="124" width="112" height="34" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="340" y="138" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#991B1B">
        {ru ? 'Штраф 100 €/т' : 'Айыппұл 100 €/т'}
      </text>
      <text x="340" y="150" textAnchor="middle" fontSize="7.4" fontWeight="600" fill="#DC2626">
        {ru ? 'Дешевле купить квоту!' : 'Квота сатып алу тиімді!'}
      </text>

      {/* Bottom Warning / Fact Ribbon */}
      <rect x="14" y="176" width="392" height="24" rx="7" fill="#0F241D" />
      <text x="210" y="191" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#ECFDF5">
        {ru
          ? '1,67 млрд т CO₂ снижено · Только парниковые газы (к озону не относится!)'
          : '1,67 млрд т CO₂ азайтылды · Тек парниктік газдар (озон қабаты емес!)'}
      </text>
    </svg>
  );
}

function artL11T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Схема зелёных инвестиций GIS: выручка от квот CO2 проходит через зелёный сейф строго в солнце, ветер и фильтры'
          : 'Жасыл инвестиция сұлбасы GIS: CO2 квота қаржысы қорғалған сейф арқылы тек күн, жел және фильтрлерге жұмсалады'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l11-t5-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l11-t5-vault" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B7A53" />
          <stop offset="100%" stopColor="#0F241D" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l11-t5-bg)" />

      {/* Title */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Схема зелёных инвестиций (GIS)' : 'Жасыл инвестиция сұлбасы (GIS)'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="349" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#065F46">
        {ru ? 'Киото · Статья 17' : 'Киото · 17-бап'}
      </text>

      {/* Left Source: CO2 Quota Revenue */}
      <rect x="16" y="64" width="104" height="72" rx="10" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.4" />
      <circle cx="68" cy="88" r="15" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.2" />
      <text x="68" y="92" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0369A1">CO₂ €</text>
      <text x="68" y="116" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#0F241D">
        {ru ? 'Выручка квот' : 'Квота қаржысы'}
      </text>
      <text x="68" y="128" textAnchor="middle" fontSize="7.4" fill="#475569">
        {ru ? 'Продажа излишков' : 'Артық лимит сату'}
      </text>

      {/* Pipe Left -> Vault */}
      <path d="M120 100 L156 100 M150 95 L157 100 L150 105" stroke="#0B7A53" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* Center Locked Green Vault */}
      <path d="M188 64 C188 46, 224 46, 224 64" fill="none" stroke="#0F241D" strokeWidth="5.5" strokeLinecap="round" />
      <rect x="160" y="62" width="92" height="76" rx="12" fill="url(#l11-t5-vault)" stroke="#10B981" strokeWidth="1.8" />
      {/* Leaf Keyhole inside vault */}
      <circle cx="206" cy="92" r="14" fill="#ECFDF5" />
      <path d="M201 99 C202 88, 211 84, 215 84 C214 94, 208 100, 201 99 Z" fill="#0B7A53" />
      <line x1="200" y1="100" x2="208" y2="91" stroke="#ECFDF5" strokeWidth="1.2" />
      <text x="206" y="120" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'ЦЕЛЕВОЙ СЕЙФ' : 'МАҚСАТТЫ СЕЙФ'}
      </text>
      <text x="206" y="131" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#A7F3D0">
        {ru ? '100% в экологию' : '100% экологияға'}
      </text>

      {/* Blocked Non-Green Diversion Going Down */}
      <line x1="206" y1="138" x2="206" y2="170" stroke="#DC2626" strokeWidth="2" strokeDasharray="3 3" />
      <circle cx="206" cy="156" r="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
      <path d="M202 152 L210 160 M210 152 L202 160" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
      <rect x="136" y="172" width="140" height="24" rx="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="206" y="187" textAnchor="middle" fontSize="8" fontWeight="800" fill="#991B1B">
        {ru ? '✗ Иные расходы запрещены!' : '✗ Басқа мақсатқа тыйым!'}
      </text>

      {/* Branching Verified Pipes Right -> 3 Green Projects */}
      <path d="M252 84 C272 84, 272 54, 294 54" fill="none" stroke="#10B981" strokeWidth="2.4" />
      <path d="M252 100 L294 100" fill="none" stroke="#10B981" strokeWidth="2.4" />
      <path d="M252 116 C272 116, 272 146, 294 146" fill="none" stroke="#10B981" strokeWidth="2.4" />
      <polygon points="291,50 298,54 291,58" fill="#0B7A53" />
      <polygon points="291,96 298,100 291,104" fill="#0B7A53" />
      <polygon points="291,142 298,146 291,150" fill="#0B7A53" />

      {/* Target 1: Solar */}
      <rect x="298" y="34" width="108" height="38" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.2" />
      <circle cx="316" cy="53" r="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.3" />
      <circle cx="316" cy="53" r="4" fill="#D97706" />
      <text x="331" y="50" fontSize="8.5" fontWeight="800" fill="#0F241D">
        {ru ? 'Солнечные СЭС' : 'Күн станциясы'}
      </text>
      <text x="331" y="62" fontSize="7.3" fill="#0B7A53">✓ {ru ? 'Чистая энергия' : 'Таза қуат'}</text>

      {/* Target 2: Wind */}
      <rect x="298" y="81" width="108" height="38" rx="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.2" />
      <line x1="316" y1="112" x2="316" y2="95" stroke="#0369A1" strokeWidth="2" />
      <path d="M316 95 L310 88 M316 95 L324 94 M316 95 L313 103" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" />
      <text x="331" y="97" fontSize="8.5" fontWeight="800" fill="#0F241D">
        {ru ? 'Ветропарки' : 'Жел генераторы'}
      </text>
      <text x="331" y="109" fontSize="7.3" fill="#0B7A53">✓ {ru ? 'Снижение CO₂' : 'CO₂ азайту'}</text>

      {/* Target 3: Filters & Forests */}
      <rect x="298" y="128" width="108" height="38" rx="8" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.2" />
      <rect x="308" y="140" width="16" height="16" rx="3" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.2" />
      <line x1="311" y1="145" x2="321" y2="145" stroke="#0B7A53" strokeWidth="1.2" />
      <line x1="311" y1="149" x2="321" y2="149" stroke="#0B7A53" strokeWidth="1.2" />
      <line x1="311" y1="153" x2="321" y2="153" stroke="#10B981" strokeWidth="1.2" />
      <text x="331" y="144" fontSize="8.5" fontWeight="800" fill="#0F241D">
        {ru ? 'Фильтры · Лес' : 'Фильтр · Орман'}
      </text>
      <text x="331" y="156" fontSize="7.3" fill="#0B7A53">✓ {ru ? 'Газ и очистка' : 'Газға көшу'}</text>
    </svg>
  );
}

/* ============================================================================
 * LECTURE 12: Kazakhstan Risk Map, Saxaul, Energy, 4 Stages & Ecosystem Ring
 * ============================================================================ */

function artL12T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Карта Казахстана и индикатор: около 75% территории в зоне экологического риска, цель экоиндекса 88 баллов'
          : 'Қазақстан картасы мен көрсеткіш: аумақтың шамамен 75%-ы эко-тәуекелде, 2024 жылғы мақсат 88 балл'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l12-t1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
        <clipPath id="l12-t1-kzclip">
          <path d="M26 98 L44 76 L78 72 L106 52 L148 48 L186 56 L222 52 L252 68 L266 94 L250 120 L226 138 L194 146 L160 162 L134 144 L96 140 L72 156 L46 146 L34 122 Z" />
        </clipPath>
      </defs>

      <rect width="420" height="210" fill="url(#l12-t1-bg)" />

      {/* Title */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Экологический риск территории РК' : 'ҚР аумағының эко-тәуекел картасы'}
      </text>
      <rect x="296" y="8" width="110" height="18" rx="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="0.9" />
      <text x="351" y="20" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#991B1B">
        {ru ? 'Концепция · 2006' : 'Тұжырымдама · 2006'}
      </text>

      {/* Stylized Kazakhstan Map Silhouette */}
      <g clipPath="url(#l12-t1-kzclip)">
        {/* ~75% Risk Area (Warm Amber/Red) */}
        <rect x="20" y="45" width="252" height="125" fill="#FDE68A" />
        <path d="M20 92 L195 75 L175 170 L20 170 Z" fill="#FECACA" opacity="0.72" />
        {/* ~25% Stable Mountain / Northern Pockets (Emerald) */}
        <path d="M138 44 L232 44 L218 76 L154 74 Z" fill="#A7F3D0" />
        <path d="M214 114 L270 86 L268 156 L204 152 Z" fill="#6EE7B7" />
      </g>
      <path
        d="M26 98 L44 76 L78 72 L106 52 L148 48 L186 56 L222 52 L252 68 L266 94 L250 120 L226 138 L194 146 L160 162 L134 144 L96 140 L72 156 L46 146 L34 122 Z"
        fill="none"
        stroke="#0F241D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Landmark Hazard Pins on Map */}
      {/* Caspian */}
      <circle cx="48" cy="126" r="4.5" fill="#0369A1" stroke="#FFFFFF" strokeWidth="1.2" />
      <text x="56" y="138" fontSize="7.6" fontWeight="700" fill="#0F241D">
        {ru ? 'Каспий' : 'Каспий'}
      </text>
      {/* Aral */}
      <circle cx="102" cy="134" r="5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.2" />
      <text x="102" y="125" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#991B1B">
        {ru ? 'Арал' : 'Арал'}
      </text>
      {/* Semey */}
      <circle cx="226" cy="84" r="4.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.2" />
      <text x="226" y="75" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#78350F">
        {ru ? 'Семей' : 'Семей'}
      </text>
      {/* Balkhash / Stable SE */}
      <path d="M190 120 Q204 114 218 122" fill="none" stroke="#0369A1" strokeWidth="3.2" strokeLinecap="round" />

      {/* Map Legend */}
      <rect x="18" y="174" width="114" height="22" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="0.9" />
      <circle cx="30" cy="185" r="4" fill="#DC2626" />
      <text x="39" y="188" fontSize="7.8" fontWeight="700" fill="#991B1B">
        {ru ? '~75% зона риска' : '~75% тәуекел аймағы'}
      </text>

      <rect x="140" y="174" width="118" height="22" rx="6" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="0.9" />
      <circle cx="152" cy="185" r="4" fill="#10B981" />
      <text x="161" y="188" fontSize="7.8" fontWeight="700" fill="#065F46">
        {ru ? '~25% стабильные' : '~25% тұрақты'}
      </text>

      {/* Right Panel: 75% Circular Risk Gauge + 88-pt Goal */}
      <rect x="278" y="34" width="128" height="162" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

      {/* Donut Gauge (r=34, circumference ≈ 213.6; 75% = 160.2) */}
      <g transform="translate(342, 86)">
        <circle r="34" fill="none" stroke="#D1FAE5" strokeWidth="11" />
        <circle
          r="34"
          fill="none"
          stroke="#DC2626"
          strokeWidth="11"
          strokeDasharray="160.2 53.4"
          strokeLinecap="round"
          transform="rotate(-90)"
        />
        <text x="0" y="3" textAnchor="middle" fontSize="16" fontWeight="900" fill="#DC2626">
          ~75%
        </text>
        <text x="0" y="16" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#475569">
          {ru ? 'эко-риск' : 'эко-қауіп'}
        </text>
      </g>

      {/* 88-point Index Goal Progress */}
      <line x1="292" y1="136" x2="392" y2="136" stroke="#E2E8F0" strokeWidth="1" />
      <text x="342" y="150" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F241D">
        {ru ? 'Цель индекса (2024)' : '2024 мақсаты (балл)'}
      </text>
      <rect x="292" y="158" width="100" height="12" rx="6" fill="#E2E8F0" />
      <rect x="292" y="158" width="88" height="12" rx="6" fill="#0B7A53" />
      <rect x="292" y="158" width="63" height="12" rx="6" fill="#D97706" />
      <text x="294" y="185" fontSize="8" fontWeight="700" fill="#B45309">63,8</text>
      <text x="342" y="185" textAnchor="middle" fontSize="8" fill="#475569">→</text>
      <text x="392" y="185" textAnchor="end" fontSize="9.5" fontWeight="900" fill="#0B7A53">88</text>
    </svg>
  );
}

function artL12T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Сравнение пустыни: слева целый саксаул удерживает песок корнями, справа после вырубки движутся барханы'
          : 'Шөлді салыстыру: сол жақта сексеуіл тамыры құмды ұстап тұр, оң жақта кесілген соң құм көшеді'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l12-t2-skyL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l12-t2-skyR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEE2E2" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
        <linearGradient id="l12-t2-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      {/* Split Panels */}
      <rect x="0" y="0" width="209" height="210" fill="url(#l12-t2-skyL)" />
      <rect x="211" y="0" width="209" height="210" fill="url(#l12-t2-skyR)" />
      <rect x="208" y="0" width="4" height="210" fill="#FFFFFF" />

      {/* LEFT: Intact Saxaul with Deep Anchor Roots */}
      <rect x="12" y="10" width="184" height="20" rx="10" fill="#0B7A53" />
      <text x="104" y="23" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">
        ✓ {ru ? 'Саксаул — «живой якорь»' : 'Сексеуіл — «тірі бөгет»'}
      </text>

      {/* Calm Ground & Underground Cutaway */}
      <path d="M0 118 Q104 112 208 118 L208 210 L0 210 Z" fill="#FDE68A" />
      <path d="M0 132 Q104 128 208 132 L208 210 L0 210 Z" fill="#D97706" opacity="0.32" />

      {/* Gnarled Saxaul Trunk & Emerald Canopy */}
      <path d="M104 120 Q100 100 94 86 M104 120 Q108 102 118 88 M102 104 Q88 94 78 90 M106 100 Q120 90 130 82" fill="none" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="82" cy="82" r="18" fill="#0B7A53" opacity="0.9" />
      <circle cx="105" cy="72" r="22" fill="#10B981" opacity="0.92" />
      <circle cx="128" cy="80" r="18" fill="#0B7A53" opacity="0.9" />
      <circle cx="96" cy="84" r="14" fill="#065F46" opacity="0.55" />

      {/* Deep Branching Root Network Holding Sand */}
      <path
        d="M104 120 C104 142, 92 162, 66 184 M104 120 C106 146, 118 164, 144 186 M104 128 C84 142, 64 146, 36 158 M104 130 C124 142, 148 150, 174 162 M94 150 C82 164, 78 176, 86 194 M114 152 C122 168, 128 180, 120 196"
        fill="none"
        stroke="#78350F"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* Anchored sand dots */}
      <circle cx="52" cy="144" r="2" fill="#0B7A53" />
      <circle cx="156" cy="146" r="2" fill="#0B7A53" />
      <circle cx="104" cy="172" r="2" fill="#0B7A53" />

      <rect x="20" y="182" width="168" height="20" rx="6" fill="#FFFFFF" opacity="0.92" />
      <text x="104" y="195" textAnchor="middle" fontSize="8" fontWeight="700" fill="#065F46">
        {ru ? 'Корни держат тонны песка' : 'Терең тамыр құмды ұстайды'}
      </text>

      {/* RIGHT: Cut Stump + Moving Sand Dunes */}
      <rect x="224" y="10" width="184" height="20" rx="10" fill="#DC2626" />
      <text x="316" y="23" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">
        ✗ {ru ? 'Вырубка → Опустынивание' : 'Шабу → Шөлейттену ↑'}
      </text>

      {/* Fierce Wind & Dust Arrows */}
      <path d="M224 54 Q266 44 306 54 M300 49 L308 54 L300 59" fill="none" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M242 74 Q292 64 342 74 M336 69 L344 74 L336 79" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="290" cy="63" r="2.2" fill="#D97706" />
      <circle cx="326" cy="60" r="2" fill="#DC2626" />
      <circle cx="358" cy="70" r="2.4" fill="#D97706" />

      {/* Moving Crescent Sand Dunes */}
      <path d="M211 132 Q256 96 308 118 Q356 88 420 116 L420 210 L211 210 Z" fill="url(#l12-t2-sand)" opacity="0.52" />
      <path d="M211 144 Q276 112 346 136 Q384 120 420 132 L420 210 L211 210 Z" fill="#D97706" opacity="0.45" />

      {/* Cut Stump + Dead Roots */}
      <path d="M248 134 L254 114 L268 114 L274 134 Z" fill="#78350F" />
      <ellipse cx="261" cy="114" rx="7" ry="2.5" fill="#FEF3C7" stroke="#78350F" strokeWidth="1" />
      <path d="M261 134 L250 154 M261 134 L272 152" stroke="#78350F" strokeWidth="1.8" strokeDasharray="3 3" />

      {/* Threatened Small Village House Buried by Dune */}
      <rect x="364" y="102" width="28" height="22" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
      <polygon points="360,102 378,89 396,102" fill="#DC2626" />
      <rect x="373" y="110" width="8" height="8" fill="#E0F2FE" />
      <path d="M352 124 Q378 110 406 126" fill="#F59E0B" opacity="0.85" />

      <rect x="228" y="182" width="176" height="20" rx="6" fill="#FFFFFF" opacity="0.92" />
      <text x="316" y="195" textAnchor="middle" fontSize="8" fontWeight="700" fill="#991B1B">
        {ru ? 'Барханы и соляные бури (Арал)' : 'Көшпелі құм мен тұзды шаң (Арал)'}
      </text>
    </svg>
  );
}

function artL12T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Энергетика Казахстана: лидерство по урану №1, уход от угольного дыма к ветру, солнцу и чистой генерации'
          : 'Қазақстан энергетикасы: ураннан №1, көмір түтінінен жел, күн және таза энергияға көшу'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l12-t3-bg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l12-t3-arrow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#0B7A53" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l12-t3-bg)" />

      {/* Title */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Энергопереход РК: Уран · ВИЭ' : 'ҚР энергетикасы: Уран · ЖЭК'}
      </text>
      <rect x="296" y="8" width="110" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="351" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#065F46">
        {ru ? 'Закон о ВИЭ · 2009' : 'ЖЭК Заңы · 2009'}
      </text>

      {/* Top-Left: Uranium #1 Medal */}
      <rect x="16" y="34" width="132" height="72" rx="10" fill="#0F241D" />
      <g transform="translate(48, 70)">
        <ellipse rx="19" ry="7.5" fill="none" stroke="#38BDF8" strokeWidth="1.4" transform="rotate(30)" />
        <ellipse rx="19" ry="7.5" fill="none" stroke="#38BDF8" strokeWidth="1.4" transform="rotate(-30)" />
        <ellipse rx="19" ry="7.5" fill="none" stroke="#10B981" strokeWidth="1.4" transform="rotate(90)" />
        <circle r="5" fill="#FBBF24" />
      </g>
      <rect x="78" y="44" width="58" height="19" rx="9.5" fill="#FEF3C7" />
      <text x="107" y="57" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#B45309">
        {ru ? '№1 в мире' : 'Әлемде №1'}
      </text>
      <text x="107" y="79" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#FFFFFF">
        {ru ? 'УРАН (U)' : 'УРАН (U)'}
      </text>
      <text x="107" y="93" textAnchor="middle" fontSize="7.4" fill="#A7F3D0">
        {ru ? 'Запасы и добыча' : 'Қор және өндіру'}
      </text>

      {/* Bottom-Left: Smoky Coal TPP */}
      <rect x="16" y="116" width="132" height="80" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
      <rect x="28" y="152" width="44" height="28" rx="2" fill="#475569" />
      <rect x="34" y="135" width="8" height="17" fill="#334155" />
      <rect x="48" y="139" width="7" height="13" fill="#334155" />
      <circle cx="42" cy="129" r="5" fill="#94A3B8" />
      <circle cx="53" cy="125" r="7" fill="#64748B" opacity="0.6" />
      <text x="108" y="150" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#334155">
        {ru ? 'Уголь' : 'Көмір'}
      </text>
      <text x="108" y="163" textAnchor="middle" fontSize="7.6" fill="#DC2626">
        {ru ? 'Высокий CO₂' : 'Көп түтін'}
      </text>
      <text x="108" y="177" textAnchor="middle" fontSize="7.2" fill="#475569">
        {ru ? 'Традиц. ТЭЦ' : 'Дәстүрлі ЖЭС'}
      </text>

      {/* Center Transition Arrow */}
      <path d="M156 116 L186 116 L186 105 L206 122 L186 139 L186 128 L156 128 Z" fill="url(#l12-t3-arrow)" />
      <text x="178" y="96" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#0B7A53">
        {ru ? 'Переход' : 'Көшу'}
      </text>

      {/* Right Clean Generation Panel */}
      <rect x="214" y="34" width="192" height="162" rx="12" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
      <rect x="214" y="34" width="192" height="22" rx="12" fill="#ECFDF5" />
      <text x="310" y="48" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#065F46">
        {ru ? 'Чистая генерация и ВИЭ' : 'Таза генерация және ЖЭК'}
      </text>

      {/* Card 1: Wind */}
      <rect x="224" y="64" width="82" height="62" rx="8" fill="#F0F9FF" stroke="#0369A1" strokeWidth="1" />
      <line x1="265" y1="104" x2="265" y2="82" stroke="#0369A1" strokeWidth="2.2" />
      <path d="M265 82 L256 73 M265 82 L276 81 M265 82 L262 93" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" />
      <circle cx="265" cy="82" r="2.2" fill="#0F241D" />
      <text x="265" y="118" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0369A1">
        {ru ? 'Ветер (Жоңғар)' : 'Жел (Жоңғар)'}
      </text>

      {/* Card 2: Solar */}
      <rect x="314" y="64" width="82" height="62" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1" />
      <circle cx="334" cy="79" r="7" fill="#F59E0B" />
      <polygon points="344,102 384,102 378,84 350,84" fill="#0369A1" stroke="#E0F2FE" strokeWidth="0.9" />
      <line x1="364" y1="84" x2="364" y2="102" stroke="#E0F2FE" strokeWidth="0.8" />
      <line x1="347" y1="93" x2="381" y2="93" stroke="#E0F2FE" strokeWidth="0.8" />
      <text x="355" y="118" textAnchor="middle" fontSize="8" fontWeight="800" fill="#B45309">
        {ru ? 'Солнце (Юг)' : 'Күн (Оңтүстік)'}
      </text>

      {/* Card 3: Hydro + Clean Nuclear Potential */}
      <rect x="224" y="134" width="172" height="52" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1" />
      <path d="M236 164 Q244 156 252 164 Q260 172 268 164" fill="none" stroke="#0369A1" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M236 172 Q244 164 252 172 Q260 180 268 172" fill="none" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      <text x="278" y="156" fontSize="8.6" fontWeight="800" fill="#0F241D">
        {ru ? 'ГЭС + потенциал АЭС' : 'Су электр + АЭС әлеуеті'}
      </text>
      <text x="278" y="170" fontSize="7.6" fill="#065F46">
        {ru ? 'Энергонезависимость без дыма' : 'Түтінсіз энерготәуелсіздік'}
      </text>
    </svg>
  );
}

function artL12T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Дорожная карта 4 этапов устойчивого развития РК 2007–2024 по схеме 3–3–6–6 лет'
          : 'ҚР тұрақты дамуының 2007–2024 жж. 3–3–6–6 схемасындағы 4 кезеңдік жол картасы'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l12-t4-bg" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l12-t4-bg)" />

      {/* Title */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? '4 этапа УР РК (2007–2024)' : 'Тұрақты дамудың 4 кезеңі (2007–2024)'}
      </text>
      <rect x="296" y="8" width="110" height="18" rx="9" fill="#0B7A53" />
      <text x="351" y="20" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Схема «3–3–6–6»' : '«3–3–6–6» жүйесі'}
      </text>

      {/* Ascending Curved Arrow Trajectory */}
      <path d="M56 126 Q186 86 356 44" fill="none" stroke="#10B981" strokeWidth="2.2" strokeDasharray="5 4" />
      <polygon points="353,39 363,42 356,50" fill="#0B7A53" />

      {/* Stage 1: 2007–2009 (3 yrs) */}
      <rect x="16" y="132" width="90" height="66" rx="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.4" />
      <rect x="16" y="132" width="90" height="19" rx="8" fill="#F1F5F9" />
      <text x="61" y="144" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#334155">2007–2009</text>
      <circle cx="93" cy="126" r="10" fill="#475569" />
      <text x="93" y="129" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
        {ru ? '3г' : '3ж'}
      </text>
      <text x="61" y="167" textAnchor="middle" fontSize="8.6" fontWeight="800" fill="#0F241D">
        {ru ? 'Подготовка' : 'Дайындық'}
      </text>
      <text x="61" y="180" textAnchor="middle" fontSize="7.4" fill="#475569">
        {ru ? 'Законы и база' : 'Негіз қалау'}
      </text>

      {/* Stage 2: 2010–2012 (3 yrs, Top-50) */}
      <rect x="114" y="106" width="90" height="92" rx="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.5" />
      <rect x="114" y="106" width="90" height="19" rx="8" fill="#E0F2FE" />
      <text x="159" y="118" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0369A1">2010–2012</text>
      <circle cx="191" cy="100" r="10" fill="#0369A1" />
      <text x="191" y="103" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
        {ru ? '3г' : '3ж'}
      </text>
      {/* Top 50 Trophy Pill */}
      <rect x="128" y="132" width="62" height="20" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
      <text x="159" y="145" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#B45309">
        ★ TOP-50
      </text>
      <text x="159" y="168" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#0F241D">
        {ru ? '1-й этап' : '1-кезең'}
      </text>
      <text x="159" y="181" textAnchor="middle" fontSize="7.3" fill="#475569">
        {ru ? 'Вход в 50 стран' : '50 ел қатарына'}
      </text>

      {/* Stage 3: 2013–2018 (6 yrs, Quality of Life) */}
      <rect x="212" y="78" width="92" height="120" rx="8" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
      <rect x="212" y="78" width="92" height="19" rx="8" fill="#ECFDF5" />
      <text x="258" y="90" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0B7A53">2013–2018</text>
      <circle cx="291" cy="72" r="10" fill="#0B7A53" />
      <text x="291" y="75" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
        {ru ? '6л' : '6ж'}
      </text>
      {/* Heart + Leaf Icon */}
      <circle cx="258" cy="116" r="13" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.2" />
      <path d="M252 121 C253 111, 261 108, 265 108 C264 117, 259 122, 252 121 Z" fill="#0B7A53" />
      <text x="258" y="146" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0F241D">
        {ru ? '2-й этап' : '2-кезең'}
      </text>
      <text x="258" y="160" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#065F46">
        {ru ? 'Качество жизни' : 'Өмір сапасы'}
      </text>
      <text x="258" y="173" textAnchor="middle" fontSize="7.2" fill="#475569">
        {ru ? 'Экономия ресурсов' : 'Ресурс үнемдеу'}
      </text>

      {/* Stage 4: 2019–2024 (6 yrs, World Standards) */}
      <rect x="312" y="48" width="94" height="150" rx="9" fill="#0F241D" stroke="#10B981" strokeWidth="1.6" />
      <rect x="312" y="48" width="94" height="20" rx="9" fill="#0B7A53" />
      <text x="359" y="61" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#FFFFFF">2019–2024</text>
      <circle cx="393" cy="42" r="10" fill="#D97706" />
      <text x="393" y="45" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
        {ru ? '6л' : '6ж'}
      </text>
      {/* Globe + 88 pts */}
      <circle cx="359" cy="96" r="17" fill="#0B7A53" stroke="#A7F3D0" strokeWidth="1.4" />
      <ellipse cx="359" cy="96" rx="8" ry="17" fill="none" stroke="#A7F3D0" strokeWidth="1" />
      <line x1="342" y1="96" x2="376" y2="96" stroke="#A7F3D0" strokeWidth="1" />
      <text x="359" y="130" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">
        {ru ? '3-й этап' : '3-кезең'}
      </text>
      <text x="359" y="145" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#A7F3D0">
        {ru ? 'Мировые' : 'Әлемдік'}
      </text>
      <text x="359" y="157" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#A7F3D0">
        {ru ? 'стандарты' : 'стандарттар'}
      </text>
      <rect x="326" y="168" width="66" height="19" rx="9.5" fill="#FEF3C7" />
      <text x="359" y="180" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#B45309">
        {ru ? '88 баллов' : '88 балл'}
      </text>
    </svg>
  );
}

function artL12T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Единый речной бассейн пересекает границы областей внутри кольца экосистемного управления'
          : 'Облыс шекараларын кесіп өтетін біртұтас өзен бассейні және экожүйелік басқару шеңбері'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l12-t5-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l12-t5-river" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l12-t5-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Трансрегиональный экосистемный подход' : 'Трансөңірлік экожүйелік көзқарас'}
      </text>

      {/* Dashed Administrative Borders Across the Basin */}
      <line x1="154" y1="42" x2="154" y2="184" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
      <line x1="268" y1="42" x2="268" y2="184" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
      <text x="92" y="196" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#64748B">
        {ru ? 'Область A' : 'A облысы'}
      </text>
      <text x="211" y="196" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#64748B">
        {ru ? 'Область B' : 'B облысы'}
      </text>
      <text x="330" y="196" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#64748B">
        {ru ? 'Область C' : 'C облысы'}
      </text>

      {/* Unified Ecosystem Governance Ring */}
      <ellipse cx="210" cy="112" rx="184" ry="70" fill="#ECFDF5" fillOpacity="0.45" stroke="#0B7A53" strokeWidth="2.4" />
      <ellipse cx="210" cy="112" rx="178" ry="64" fill="none" stroke="#10B981" strokeWidth="1" strokeDasharray="4 4" />

      {/* Mountains Source on Left */}
      <polygon points="36,124 58,84 80,124" fill="#64748B" />
      <polygon points="58,84 51,97 65,97" fill="#FFFFFF" />
      <polygon points="56,124 76,92 96,124" fill="#475569" />

      {/* Continuous Winding River Crossing Both Borders into Lake Balkhash */}
      <path
        d="M66 122 C110 124, 126 98, 174 106 C220 114, 240 132, 290 114 C316 105, 332 108, 354 114"
        fill="none"
        stroke="#BAE6FD"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M66 122 C110 124, 126 98, 174 106 C220 114, 240 132, 290 114 C316 105, 332 108, 354 114"
        fill="none"
        stroke="url(#l12-t5-river)"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      {/* Lake Balkhash Pool */}
      <ellipse cx="358" cy="116" rx="22" ry="12" fill="#0369A1" stroke="#BAE6FD" strokeWidth="2" />
      <text x="358" y="137" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0369A1">
        {ru ? 'Балхаш' : 'Балқаш'}
      </text>

      {/* Border-ignoring badges */}
      <circle cx="154" cy="104" r="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
      <text x="154" y="107" textAnchor="middle" fontSize="8" fontWeight="900" fill="#B45309">→</text>
      <circle cx="268" cy="121" r="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
      <text x="268" y="124" textAnchor="middle" fontSize="8" fontWeight="900" fill="#B45309">→</text>

      {/* 4 Interdepartmental Integration Nodes Around Ring */}
      {/* Top-Left: Ecology */}
      <rect x="66" y="36" width="112" height="24" rx="12" fill="#0B7A53" />
      <text x="122" y="51" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Экология · Вода' : 'Экология · Су'}
      </text>

      {/* Top-Right: Energy */}
      <rect x="242" y="36" width="112" height="24" rx="12" fill="#0369A1" />
      <text x="298" y="51" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Энергетика' : 'Энергетика'}
      </text>

      {/* Bottom-Left: Agriculture */}
      <rect x="64" y="156" width="116" height="24" rx="12" fill="#D97706" />
      <text x="122" y="171" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Агросектор' : 'Ауыл шаруашылығы'}
      </text>

      {/* Bottom-Right: Society */}
      <rect x="242" y="156" width="116" height="24" rx="12" fill="#0F241D" />
      <text x="300" y="171" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#A7F3D0">
        {ru ? 'Всё общество' : 'Бүкіл қоғам'}
      </text>

      {/* Center Unified Label */}
      <rect x="166" y="76" width="88" height="17" rx="8.5" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1" />
      <text x="210" y="87" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#065F46">
        {ru ? 'Единая экосистема' : 'Біртұтас экожүйе'}
      </text>
    </svg>
  );
}

/* ============================================================================
 * LECTURE 13: Protected Areas (ООПТ / ЕҚТА), Zapovednik, Park, Reserve, UNESCO
 * ============================================================================ */

function artL13T1(ru: boolean): ReactNode {
  const shields = [
    {
      x: 16,
      title: ru ? 'Заповедник' : 'Қорық',
      sub: ru ? 'Строгий' : 'Қатаң',
      bars: 5,
      color: '#0F241D',
      bg: '#ECFDF5',
    },
    {
      x: 96,
      title: ru ? 'Нацпарк' : 'Ұлт. парк',
      sub: ru ? 'Туризм' : 'Туризм',
      bars: 4,
      color: '#0B7A53',
      bg: '#ECFDF5',
    },
    {
      x: 176,
      title: ru ? 'Резерват' : 'Резерват',
      sub: ru ? 'Восстан.' : 'Қалпына',
      bars: 4,
      color: '#0369A1',
      bg: '#E0F2FE',
    },
    {
      x: 256,
      title: ru ? 'Заказник' : 'Қаумал',
      sub: ru ? 'Частичн.' : 'Ішінара',
      bars: 3,
      color: '#10B981',
      bg: '#ECFDF5',
    },
    {
      x: 336,
      title: ru ? 'Памятник' : 'Ескерткіш',
      sub: ru ? 'Объект' : 'Бірегей',
      bars: 2,
      color: '#D97706',
      bg: '#FEF3C7',
    },
  ];

  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? '5 категорий ООПТ Казахстана в виде изумрудных щитов: заповедник, нацпарк, резерват, заказник и памятник природы'
          : 'Қазақстандағы ЕҚТА-ның 5 санаты: қорық, ұлттық парк, резерват, қаумал және табиғат ескерткіші'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l13-t1-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="100%" stopColor="#FAFDFB" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l13-t1-bg)" />

      {/* Title */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? '5 категорий ООПТ (ЕҚТА РК)' : 'ЕҚТА (ООПТ) — 5 негізгі санат'}
      </text>
      <rect x="294" y="8" width="112" height="18" rx="9" fill="#0B7A53" />
      <text x="350" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Закон · 1997 / 2006' : 'Заң · 1997 / 2006'}
      </text>

      {/* 5 Emerald Shield Cards */}
      {shields.map((s, idx) => (
        <g key={idx} transform={`translate(${s.x}, 36)`}>
          {/* Shield Path */}
          <path
            d="M4 8 L36 0 L68 8 L68 78 Q68 106 36 122 Q4 106 4 78 Z"
            fill="#FFFFFF"
            stroke={s.color}
            strokeWidth="1.8"
          />
          <path
            d="M8 11 L36 4 L64 11 L64 76 Q64 101 36 116 Q8 101 8 76 Z"
            fill={s.bg}
            opacity="0.7"
          />

          {/* Unique Icon inside each shield */}
          {idx === 0 && (
            <g transform="translate(36, 36)">
              <path d="M-7 -4 C-7 -12, 7 -12, 7 -4" fill="none" stroke="#0F241D" strokeWidth="2.4" />
              <rect x="-11" y="-4" width="22" height="16" rx="3" fill="#0F241D" />
              <circle cx="0" cy="3" r="2.5" fill="#A7F3D0" />
              <line x1="0" y1="5" x2="0" y2="8.5" stroke="#A7F3D0" strokeWidth="1.8" />
            </g>
          )}
          {idx === 1 && (
            <g transform="translate(36, 38)">
              <polygon points="-16,10 -4,-11 8,10" fill="#0B7A53" />
              <polygon points="-2,10 8,-6 17,10" fill="#10B981" />
              <path d="M-12 10 Q0 4 12 10" fill="none" stroke="#FEF3C7" strokeWidth="2" />
            </g>
          )}
          {idx === 2 && (
            <g transform="translate(36, 36)">
              <circle r="12" fill="none" stroke="#0369A1" strokeWidth="2" strokeDasharray="19 6" />
              <polygon points="8,-10 13,-4 5,-4" fill="#0369A1" />
              <path d="M-4 6 C-3 -2, 4 -4, 7 -4 C6 3, 2 7, -4 6 Z" fill="#10B981" />
            </g>
          )}
          {idx === 3 && (
            <g transform="translate(36, 36)">
              <circle r="11" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.6" />
              <path d="M-6 4 Q0 -8 6 4" fill="none" stroke="#0B7A53" strokeWidth="2" />
              <path d="M-3 -3 L-6 -9 M3 -3 L6 -9" stroke="#0B7A53" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          )}
          {idx === 4 && (
            <g transform="translate(36, 38)">
              <path d="M-15 10 L-10 -9 L-3 -3 L2 -11 L9 -2 L15 10 Z" fill="#D97706" />
              <path d="M-12 10 Q0 3 12 10" fill="#FEF3C7" />
            </g>
          )}

          {/* Shield Title & Regime Sub-label */}
          <text x="36" y="68" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#0F241D">
            {s.title}
          </text>
          <text x="36" y="80" textAnchor="middle" fontSize="7.4" fontWeight="700" fill={s.color}>
            {s.sub}
          </text>

          {/* Strictness Bar Indicator */}
          {[0, 1, 2, 3, 4].map((b) => (
            <rect
              key={b}
              x={15 + b * 9}
              y={88}
              width="6.5"
              height="5"
              rx="1.5"
              fill={b < s.bars ? s.color : '#CBD5E1'}
            />
          ))}
        </g>
      ))}

      {/* Footer: 4 Values of Protected Areas */}
      <rect x="14" y="168" width="392" height="30" rx="8" fill="#0F241D" />
      <text x="210" y="180" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#A7F3D0">
        {ru ? '4 значения ООПТ:' : 'ЕҚТА-ның 4 маңызы:'}
      </text>
      <text x="210" y="192" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#FFFFFF">
        {ru
          ? 'Экологическое · Научное · Экотуризм · Культурно-образовательное'
          : 'Экологиялық · Ғылыми · Әлеуметтік-экотуризм · Мәдени-білім беру'}
      </text>
    </svg>
  );
}

function artL13T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Государственный природный заповедник: закрытые ворота для хозяйственной деятельности и научная зона с тюльпанами, фламинго и микроскопом'
          : 'Мемлекеттік табиғи қорық: шаруашылық пен туристерге жабық қақпа және қызғалдақ, қоқиқаз бен микроскопты ғылыми аймақ'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l13-t2-bg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FEF2F2" />
          <stop offset="40%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l13-t2-bg)" />

      {/* Title */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Заповедник · Строгий режим' : 'Мемлекеттік қорық · Қатаң режим'}
      </text>
      <rect x="272" y="8" width="134" height="18" rx="9" fill="#0F241D" />
      <text x="339" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#A7F3D0">
        {ru ? '10 в РК · 1926 Аксу-Жабаглы' : 'ҚР: 10 қорық · 1926 ж.'}
      </text>

      {/* Left: Locked Gate Blocking Industry & Mass Tourism */}
      <rect x="16" y="36" width="138" height="132" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.4" />
      <rect x="16" y="36" width="138" height="20" rx="10" fill="#FEE2E2" />
      <text x="85" y="49" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#991B1B">
        {ru ? 'ПОЛНЫЙ ЗАПРЕТ' : 'ТОЛЫҚ ТЫЙЫМ'}
      </text>

      {/* Iron Gate Bars */}
      <g stroke="#64748B" strokeWidth="2.2">
        <line x1="36" y1="66" x2="36" y2="124" />
        <line x1="56" y1="66" x2="56" y2="124" />
        <line x1="76" y1="66" x2="76" y2="124" />
        <line x1="96" y1="66" x2="96" y2="124" />
        <line x1="116" y1="66" x2="116" y2="124" />
        <line x1="134" y1="66" x2="134" y2="124" />
        <line x1="30" y1="74" x2="140" y2="74" />
        <line x1="30" y1="114" x2="140" y2="114" />
      </g>

      {/* Red Padlock & No-Entry Sign on Gate */}
      <circle cx="85" cy="94" r="19" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.8" />
      <line x1="72" y1="81" x2="98" y2="107" stroke="#DC2626" strokeWidth="2.8" />
      {/* Mini Factory & Tent behind prohibition */}
      <rect x="76" y="88" width="12" height="11" fill="#475569" opacity="0.6" />
      <polygon points="88,99 94,88 100,99" fill="#D97706" opacity="0.65" />

      <text x="85" y="140" textAnchor="middle" fontSize="8" fontWeight="700" fill="#991B1B">
        {ru ? '✗ Заводы · Охота' : '✗ Зауыт · Аң аулау'}
      </text>
      <text x="85" y="154" textAnchor="middle" fontSize="8" fontWeight="700" fill="#991B1B">
        {ru ? '✗ Пикники · Туристы' : '✗ Туристер · Мал жаю'}
      </text>

      {/* Shield Boundary Arrow */}
      <path d="M162 56 L176 50 L190 56 L190 120 Q176 140 162 120 Z" fill="#0B7A53" />
      <path d="M170 86 L175 92 L184 80" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right: Protected Wild Science Sanctuary */}
      <rect x="198" y="36" width="208" height="132" rx="10" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.6" />
      <rect x="198" y="36" width="208" height="20" rx="10" fill="#0B7A53" />
      <text x="302" y="49" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#FFFFFF">
        {ru ? '✓ Только наука и мониторинг' : '✓ Тек ғылым және мониторинг'}
      </text>

      {/* Wild Mountain Tulip (Aksu-Zhabagly) */}
      <g transform="translate(236, 122)">
        <line x1="0" y1="16" x2="0" y2="-16" stroke="#0B7A53" strokeWidth="2.5" />
        <path d="M0 10 C-12 2, -14 -8, -4 -6" fill="none" stroke="#10B981" strokeWidth="2.2" />
        <path d="M0 12 C12 4, 14 -6, 4 -4" fill="none" stroke="#10B981" strokeWidth="2.2" />
        <path d="M-9 -16 C-10 -30, 0 -34, 0 -22 C0 -34, 10 -30, 9 -16 C9 -8, -9 -8, -9 -16 Z" fill="#DC2626" />
        <path d="M-4 -17 C-4 -27, 4 -27, 4 -17 Z" fill="#F59E0B" />
      </g>
      <text x="236" y="154" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#065F46">
        {ru ? 'Аксу-Жабаглы' : 'Ақсу-Жабағылы'}
      </text>

      {/* Pink Flamingo in Lake (Korgalzhyn) */}
      <g transform="translate(302, 118)">
        <ellipse cx="0" cy="22" rx="22" ry="5" fill="#BAE6FD" />
        <line x1="-2" y1="4" x2="-2" y2="21" stroke="#EC4899" strokeWidth="1.6" />
        <line x1="3" y1="4" x2="7" y2="14" stroke="#EC4899" strokeWidth="1.6" />
        <ellipse cx="0" cy="-1" rx="11" ry="6.5" fill="#F472B6" />
        <path d="M7 -3 C14 -12, 6 -24, 12 -27 C15 -28, 18 -25, 16 -22" fill="none" stroke="#F472B6" strokeWidth="2.6" strokeLinecap="round" />
        <polygon points="16,-24 21,-22 16,-20" fill="#0F241D" />
      </g>
      <text x="302" y="154" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#0369A1">
        {ru ? 'Коргалжын' : 'Қорғалжын'}
      </text>

      {/* Microscope (Science Zone) */}
      <g transform="translate(368, 112)">
        <rect x="-14" y="18" width="28" height="4" rx="2" fill="#0F241D" />
        <path d="M4 18 C12 10, 12 -4, 3 -10" fill="none" stroke="#0F241D" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="-6" y1="6" x2="10" y2="6" stroke="#0369A1" strokeWidth="2.4" />
        <rect x="-8" y="-18" width="7" height="19" rx="1.5" fill="#0369A1" transform="rotate(24 -4 -8)" />
        <circle cx="5" cy="-7" r="3" fill="#10B981" />
      </g>
      <text x="368" y="154" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#0F241D">
        {ru ? 'Наука' : 'Ғылым'}
      </text>

      {/* Bottom List Ribbon */}
      <rect x="16" y="176" width="390" height="24" rx="7" fill="#0F241D" />
      <text x="211" y="191" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#ECFDF5">
        {ru
          ? 'Алматинский · Наурзум · Маркаколь · Барсакелмес · Устюрт · Алаколь · Каратау'
          : 'Алматы · Наурызым · Марқакөл · Барсакелмес · Үстірт · Батыс Алтай · Алакөл · Қаратау'}
      </text>
    </svg>
  );
}

function artL13T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Национальный природный парк: горы, озеро, экотропа с туристом и охраняемая зона дикой природы'
          : 'Ұлттық табиғи парк: таулар, көл, туристік экосоқпақ және жабайы аңдарды қорғау аймағы'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l13-t3-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l13-t3-lake" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l13-t3-sky)" />

      {/* Sun */}
      <circle cx="364" cy="48" r="16" fill="#FDE68A" />
      <circle cx="364" cy="48" r="10" fill="#F59E0B" />

      {/* Distant Mountain Range (Tian Shan / Burabay) */}
      <polygon points="0,126 68,54 134,126" fill="#475569" />
      <polygon points="68,54 50,75 68,69 85,75" fill="#FFFFFF" />
      <polygon points="88,126 176,42 264,126" fill="#334155" />
      <polygon points="176,42 153,68 176,61 199,68" fill="#FFFFFF" />
      <polygon points="212,126 286,62 356,126" fill="#475569" />
      <polygon points="286,62 270,79 286,74 302,79" fill="#FFFFFF" />

      {/* Alpine Turquoise Lake (Kolsai / Burabay) */}
      <ellipse cx="210" cy="134" rx="140" ry="20" fill="url(#l13-t3-lake)" />
      <line x1="164" y1="132" x2="220" y2="132" stroke="#E0F2FE" strokeWidth="1.5" opacity="0.65" />
      <line x1="186" y1="138" x2="246" y2="138" stroke="#E0F2FE" strokeWidth="1.2" opacity="0.55" />

      {/* Foreground Green Meadows */}
      <path d="M0 132 Q110 120 205 142 Q310 162 420 128 L420 210 L0 210 Z" fill="#10B981" />
      <path d="M0 146 Q128 134 226 156 Q326 176 420 142 L420 210 L0 210 Z" fill="#0B7A53" />

      {/* Pine Trees */}
      {[28, 54, 84, 344, 376, 398].map((tx, i) => (
        <g key={i} transform={`translate(${tx}, ${i < 3 ? 132 : 124})`}>
          <rect x="-2.5" y="0" width="5" height="10" fill="#78350F" />
          <polygon points="0,-24 -12,-4 12,-4" fill="#065F46" />
          <polygon points="0,-16 -14,2 14,2" fill="#0F241D" />
        </g>
      ))}

      {/* Winding Marked Wooden Eco-Trail (Left-Center) */}
      <path d="M52 210 C84 186, 134 180, 152 162 C164 150, 146 142, 166 135" fill="none" stroke="#FEF3C7" strokeWidth="16" strokeLinecap="round" />
      <path d="M52 210 C84 186, 134 180, 152 162 C164 150, 146 142, 166 135" fill="none" stroke="#D97706" strokeWidth="1.8" strokeDasharray="5 4" />

      {/* Stylized Hiker Silhouette with Backpack on Trail */}
      <g transform="translate(114, 164)">
        <circle cx="0" cy="-16" r="4.5" fill="#0F241D" />
        <path d="M-2 -11 L-5 2 M-2 -11 L4 0 M-4 2 L-8 13 M-4 2 L3 13" stroke="#0F241D" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="-10" y="-11" width="6" height="11" rx="2" fill="#D97706" />
        <line x1="5" y1="-2" x2="10" y2="14" stroke="#78350F" strokeWidth="1.6" />
      </g>

      {/* Wooden Trail Signpost */}
      <g transform="translate(166, 158)">
        <line x1="0" y1="0" x2="0" y2="24" stroke="#78350F" strokeWidth="3" />
        <polygon points="-2,2 34,2 40,7 34,12 -2,12" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.1" />
        <text x="17" y="9.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#78350F">
          {ru ? 'Экотропа' : 'Соқпақ'}
        </text>
      </g>

      {/* Right Protected Wildlife Zone (Dashed Border + Gazelle/Kulan) */}
      <rect x="242" y="138" width="164" height="58" rx="10" fill="#0F241D" fillOpacity="0.82" stroke="#A7F3D0" strokeWidth="1.2" strokeDasharray="4 3" />
      {/* Gazelle / Kulan Silhouette */}
      <g transform="translate(278, 168)">
        <ellipse cx="0" cy="0" rx="12" ry="6" fill="#FDE68A" />
        <path d="M8 -3 L14 -13 L19 -12" fill="none" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
        <path d="M13 -14 L10 -20 M15 -14 L17 -20" stroke="#F59E0B" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="-8" y1="4" x2="-10" y2="16" stroke="#FDE68A" strokeWidth="2" />
        <line x1="7" y1="4" x2="9" y2="16" stroke="#FDE68A" strokeWidth="2" />
      </g>
      <text x="348" y="160" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Охрана + Отдых' : 'Қорғау + Туризм'}
      </text>
      <text x="348" y="173" textAnchor="middle" fontSize="7.4" fill="#A7F3D0">
        {ru ? 'Кольсай · Бурабай' : 'Көлсай · Бурабай'}
      </text>
      <text x="348" y="185" textAnchor="middle" fontSize="7.4" fill="#A7F3D0">
        {ru ? 'Чарын · Алтын-Емель' : 'Шарын · Алтын-Емел'}
      </text>

      {/* Header Overlay Banner */}
      <rect x="12" y="10" width="234" height="24" rx="12" fill="#FFFFFF" fillOpacity="0.92" />
      <text x="24" y="25" fontSize="10.2" fontWeight="800" fill="#0F241D">
        {ru ? 'Национальный парк · 10 в РК' : 'Ұлттық табиғи парк · 10 парк'}
      </text>
      <rect x="266" y="10" width="142" height="24" rx="12" fill="#0B7A53" />
      <text x="337" y="25" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
        {ru ? '1-й: Баянаул (1985)' : '1-ші: Баянауыл (1985)'}
      </text>
    </svg>
  );
}

function artL13T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Государственный природный резерват: активное восстановление нарушенных земель в живой тугайный лес с туранским тигром и сайгаками'
          : 'Мемлекеттік табиғи резерват: бүлінген жерді қалпына келтіріп, тоғай мен Тұран жолбарысы және ақбөкенді жандандыру'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l13-t4-bg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="48%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l13-t4-bg)" />

      {/* Title */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Природный резерват · Возрождение' : 'Табиғи резерват · Қалпына келтіру'}
      </text>
      <rect x="304" y="8" width="102" height="18" rx="9" fill="#0B7A53" />
      <text x="355" y="20" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#FFFFFF">
        {ru ? '4 резервата РК' : 'ҚР: 4 резерват'}
      </text>

      {/* Left: Damaged / Degraded Land */}
      <rect x="14" y="34" width="128" height="132" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.3" />
      <rect x="14" y="34" width="128" height="20" rx="10" fill="#FEF3C7" />
      <text x="78" y="47" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#B45309">
        {ru ? 'Нарушенная среда' : 'Бұзылған аумақ'}
      </text>
      {/* Cracked dry earth & stump */}
      <path d="M22 126 L134 126 L134 156 L22 156 Z" fill="#FDE68A" />
      <path d="M36 128 L46 142 L40 152 M88 128 L78 140 L86 153 M112 130 L120 144" stroke="#B45309" strokeWidth="1.3" fill="none" />
      {/* Dead tree stump & dry branches */}
      <path d="M46 126 L50 106 L62 106 L66 126 Z" fill="#78350F" />
      <path d="M98 126 L98 96 M98 106 L86 96 M98 102 L112 92" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
      <text x="78" y="76" textAnchor="middle" fontSize="8" fill="#92400E">
        {ru ? 'Истощённая степь' : 'Тозған жер мен орман'}
      </text>

      {/* Center: Active Restoration Circular Emblem */}
      <g transform="translate(198, 100)">
        <circle r="36" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="2" />
        <path d="M-24 -6 A25 25 0 0 1 20 -15" fill="none" stroke="#0B7A53" strokeWidth="3" strokeLinecap="round" />
        <polygon points="18,-21 26,-13 15,-10" fill="#0B7A53" />
        <path d="M24 6 A25 25 0 0 1 -20 15" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
        <polygon points="-18,21 -26,13 -15,10" fill="#10B981" />
        {/* Rising green sapling in center */}
        <line x1="0" y1="14" x2="0" y2="-10" stroke="#065F46" strokeWidth="2.5" />
        <path d="M0 0 C-12 -3, -14 -13, -2 -11 Z" fill="#10B981" />
        <path d="M0 -3 C12 -6, 14 -16, 2 -14 Z" fill="#0B7A53" />
      </g>
      <text x="198" y="152" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#0B7A53">
        {ru ? 'ВОССТАНОВЛЕНИЕ' : 'ҚАЛПЫНА КЕЛТІРУ'}
      </text>

      {/* Arrow Center -> Right */}
      <path d="M238 100 L256 100 M251 95 L257 100 L251 105" stroke="#0B7A53" strokeWidth="2.4" fill="none" strokeLinecap="round" />

      {/* Right: Revived Tugai Forest + Turan Tiger / Saiga */}
      <rect x="262" y="34" width="144" height="132" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.5" />
      <rect x="262" y="34" width="144" height="20" rx="10" fill="#0B7A53" />
      <text x="334" y="47" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Живой тугай и фауна' : 'Жанданған тоғай мен аң'}
      </text>

      {/* Lush River & Forest Backdrop */}
      <path d="M266 130 Q334 120 402 130 L402 162 L266 162 Z" fill="#A7F3D0" />
      <path d="M266 144 Q334 136 402 146 L402 162 L266 162 Z" fill="#0369A1" opacity="0.28" />
      {/* Lush Trees */}
      <circle cx="288" cy="96" r="16" fill="#0B7A53" />
      <rect x="285" y="110" width="6" height="18" fill="#78350F" />
      <circle cx="316" cy="88" r="18" fill="#10B981" />
      <rect x="313" y="104" width="6" height="24" fill="#78350F" />
      <circle cx="384" cy="96" r="15" fill="#0B7A53" />
      <rect x="381" y="109" width="6" height="19" fill="#78350F" />

      {/* Stylized Turan Tiger Silhouette */}
      <g transform="translate(342, 126)">
        <ellipse cx="0" cy="0" rx="16" ry="7.5" fill="#F59E0B" />
        <circle cx="15" cy="-5" r="6" fill="#F59E0B" />
        {/* Tiger stripes */}
        <line x1="-6" y1="-6" x2="-4" y2="2" stroke="#0F241D" strokeWidth="1.6" />
        <line x1="0" y1="-7" x2="2" y2="2" stroke="#0F241D" strokeWidth="1.6" />
        <line x1="6" y1="-6" x2="7" y2="1" stroke="#0F241D" strokeWidth="1.6" />
        <path d="M-15 -1 Q-25 -10 -22 -16" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="-10" y1="5" x2="-12" y2="15" stroke="#D97706" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="8" y1="5" x2="10" y2="15" stroke="#D97706" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <text x="334" y="155" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#065F46">
        {ru ? 'Туранский тигр · Сайгак' : 'Тұран жолбарысы · Ақбөкен'}
      </text>

      {/* Bottom 4 Named Reserves from Lecture */}
      <rect x="14" y="174" width="392" height="26" rx="8" fill="#0F241D" />
      <text x="210" y="190" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#A7F3D0">
        {ru
          ? '4 резервата: Иле-Балхаш · Алтын Дала · Иргиз-Тургай · Акжайык'
          : '4 резерват: Іле-Балқаш · Алтын Дала · Ырғыз-Торғай · Ақжайық'}
      </text>
    </svg>
  );
}

function artL13T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Заказник с частичным запретом охоты и памятники природы Казахстана: Чарынский каньон и Поющий бархан'
          : 'Қаумал (аң аулауға ішінара шектеу) және Қазақстан табиғат ескерткіштері: Шарын шатқалы мен Әншіқұм'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l13-t5-bgL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="100%" stopColor="#FAFDFB" />
        </linearGradient>
        <linearGradient id="l13-t5-bgR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="208" height="210" fill="url(#l13-t5-bgL)" />
      <rect x="212" y="0" width="208" height="210" fill="url(#l13-t5-bgR)" />
      <rect x="208" y="0" width="4" height="210" fill="#FFFFFF" />

      {/* LEFT PANEL: Заказник / Қаумал (Partial Restriction) */}
      <rect x="14" y="10" width="180" height="22" rx="11" fill="#0B7A53" />
      <text x="104" y="24" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Заказник (Қаумал)' : 'Қаумал (Заказник)'}
      </text>

      {/* Meadow with Protected Animal */}
      <path d="M14 148 Q104 134 194 148 L194 176 L14 176 Z" fill="#A7F3D0" />
      {/* Marmot / Deer Wildlife Icon */}
      <g transform="translate(104, 128)">
        <ellipse cx="0" cy="0" rx="14" ry="8" fill="#78350F" />
        <circle cx="13" cy="-8" r="5.5" fill="#78350F" />
        <path d="M12 -13 L8 -21 M15 -13 L19 -21" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="-8" y1="6" x2="-10" y2="18" stroke="#78350F" strokeWidth="2.4" />
        <line x1="8" y1="6" x2="10" y2="18" stroke="#78350F" strokeWidth="2.4" />
      </g>

      {/* Top-Left Green Partial Allowance Pill */}
      <rect x="18" y="44" width="84" height="44" rx="8" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.3" />
      <circle cx="34" cy="60" r="8" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.4" />
      <path d="M30 60 L33 63 L38 56" fill="none" stroke="#0B7A53" strokeWidth="1.8" strokeLinecap="round" />
      <text x="68" y="62" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#065F46">
        {ru ? 'Сенокос' : 'Шөп шабу'}
      </text>
      <text x="60" y="79" textAnchor="middle" fontSize="7.2" fill="#475569">
        {ru ? 'Частично можно' : 'Ішінара рұқсат'}
      </text>

      {/* Top-Right Red No-Hunting Sign */}
      <rect x="108" y="44" width="84" height="44" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.3" />
      <circle cx="126" cy="60" r="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
      <line x1="120" y1="54" x2="132" y2="66" stroke="#DC2626" strokeWidth="1.8" />
      <circle cx="126" cy="60" r="3.5" fill="none" stroke="#991B1B" strokeWidth="1" />
      <text x="163" y="62" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#991B1B">
        {ru ? 'Охота ✗' : 'Аң ату ✗'}
      </text>
      <text x="150" y="79" textAnchor="middle" fontSize="7.2" fill="#DC2626">
        {ru ? 'Охрана видов' : 'Жеке түр қорғау'}
      </text>

      <rect x="14" y="176" width="180" height="24" rx="7" fill="#0F241D" />
      <text x="104" y="191" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#A7F3D0">
        {ru ? 'Частичные ограничения ради видов' : 'Жеке түрлер үшін ішінара шектеу'}
      </text>

      {/* RIGHT PANEL: Natural Monuments (Charyn Canyon + Singing Dune) */}
      <rect x="226" y="10" width="180" height="22" rx="11" fill="#D97706" />
      <text x="316" y="24" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Памятники природы' : 'Табиғат ескерткіштері'}
      </text>

      {/* Charyn Canyon Red-Terracotta Layered Spires */}
      <g transform="translate(226, 44)">
        <path d="M0 116 L12 52 L28 60 L38 30 L52 46 L62 24 L78 58 L92 116 Z" fill="#C2410C" />
        <path d="M12 52 L28 60 L38 30 L42 116 L0 116 Z" fill="#EA580C" />
        {/* Horizontal geological strata lines */}
        <line x1="8" y1="74" x2="78" y2="74" stroke="#FDE68A" strokeWidth="1.2" opacity="0.65" />
        <line x1="4" y1="92" x2="84" y2="92" stroke="#FDE68A" strokeWidth="1.2" opacity="0.65" />
        {/* Charyn river glint */}
        <path d="M62 116 Q78 104 92 116" fill="#0284C7" />
      </g>
      <text x="268" y="171" textAnchor="middle" fontSize="8" fontWeight="800" fill="#9A3412">
        {ru ? 'Чарын' : 'Шарын'}
      </text>

      {/* Singing Dune (Әншіқұм) Golden Crest + Soundwave Arcs */}
      <g transform="translate(310, 44)">
        <path d="M-4 116 Q38 48 64 54 Q84 58 98 116 Z" fill="#F59E0B" />
        <path d="M64 54 Q76 74 98 116 L46 116 Q56 76 64 54 Z" fill="#D97706" />
        {/* Soundwave arcs singing from crest */}
        <path d="M56 44 Q64 36 72 44" fill="none" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M50 36 Q64 24 78 36" fill="none" stroke="#0369A1" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
        <path d="M44 28 Q64 12 84 28" fill="none" stroke="#0369A1" strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />
      </g>
      <text x="366" y="171" textAnchor="middle" fontSize="8" fontWeight="800" fill="#B45309">
        {ru ? 'Поющий бархан' : 'Әншіқұм'}
      </text>

      <rect x="226" y="176" width="180" height="24" rx="7" fill="#0F241D" />
      <text x="316" y="191" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FDE68A">
        {ru ? 'Бектауата · Кокшетау · Гумбольдт' : 'Бектауата · Көкшетау · Гумбольдт'}
      </text>
    </svg>
  );
}

function artL13T6(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Всемирное наследие ЮНЕСКО Сарыарка: фламинго Коргалжына и сосны Наурзума, связанные с целью ЦУР ООН 15'
          : 'ЮНЕСКО Сарыарқа мұрасы: Қорғалжын қоқиқаздары мен Наурызым қарағайлары және БҰҰ ТДМ 15-мақсаты'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l13-t6-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l13-t6-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'ЮНЕСКО «Сарыарка» и ЦУР ООН №15' : 'ЮНЕСКО «Сарыарқа» және БҰҰ ТДМ 15'}
      </text>

      {/* Left UNESCO World Heritage Medallion Card */}
      <rect x="14" y="32" width="234" height="164" rx="12" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.5" />
      {/* UNESCO Pediment Header */}
      <rect x="14" y="32" width="234" height="36" rx="12" fill="#0369A1" />
      {/* Temple Columns Icon */}
      <g transform="translate(36, 50)" fill="#FFFFFF">
        <polygon points="-13,-7 0,-13 13,-7" />
        <rect x="-10" y="-5" width="2.5" height="9" />
        <rect x="-4" y="-5" width="2.5" height="9" />
        <rect x="2" y="-5" width="2.5" height="9" />
        <rect x="8" y="-5" width="2.5" height="9" />
        <rect x="-13" y="5" width="26" height="2.2" />
      </g>
      <text x="60" y="48" fontSize="9.8" fontWeight="900" fill="#FFFFFF">
        {ru ? 'UNESCO · САРЫАРКА' : 'UNESCO · САРЫАРҚА'}
      </text>
      <text x="60" y="60" fontSize="7.6" fontWeight="600" fill="#BAE6FD">
        {ru ? 'Всемирное наследие · с 2008 г.' : 'Дүниежүзілік мұра · 2008 ж.'}
      </text>

      {/* Sub-Vignette A: Korgalzhyn Flamingos */}
      <rect x="24" y="76" width="103" height="108" rx="8" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <ellipse cx="75" cy="142" rx="40" ry="9" fill="#0284C7" opacity="0.35" />
      {/* Pair of Pink Flamingos */}
      <g transform="translate(60, 122)">
        <line x1="0" y1="2" x2="0" y2="20" stroke="#EC4899" strokeWidth="1.6" />
        <ellipse cx="0" cy="-2" rx="9" ry="5.5" fill="#F472B6" />
        <path d="M6 -4 C12 -12, 5 -22, 11 -25" fill="none" stroke="#F472B6" strokeWidth="2.4" strokeLinecap="round" />
        <polygon points="11,-26 16,-24 11,-22" fill="#0F241D" />
      </g>
      <g transform="translate(88, 127)">
        <line x1="0" y1="2" x2="0" y2="16" stroke="#EC4899" strokeWidth="1.4" />
        <ellipse cx="0" cy="-1" rx="7.5" ry="4.5" fill="#F472B6" />
        <path d="M-5 -3 C-10 -10, -4 -18, -9 -20" fill="none" stroke="#F472B6" strokeWidth="2.1" strokeLinecap="round" />
      </g>
      <text x="75" y="164" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Коргалжын' : 'Қорғалжын'}
      </text>
      <text x="75" y="176" textAnchor="middle" fontSize="7.2" fill="#0369A1">
        {ru ? 'Фламинго · Тенгиз' : 'Қоқиқаз · Теңіз'}
      </text>

      {/* Sub-Vignette B: Nauryzum Steppe Pines */}
      <rect x="135" y="76" width="103" height="108" rx="8" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="0.9" />
      <path d="M135 144 Q186 134 238 144 L238 152 L135 152 Z" fill="#A7F3D0" />
      {/* 3 Steppe Pines */}
      {[160, 186, 212].map((px, i) => (
        <g key={i} transform={`translate(${px}, ${i === 1 ? 138 : 142})`}>
          <rect x="-2.5" y="-12" width="5" height="16" fill="#78350F" />
          <polygon points="0,-42 -13,-20 13,-20" fill="#0B7A53" />
          <polygon points="0,-30 -15,-10 15,-10" fill="#065F46" />
        </g>
      ))}
      <text x="186" y="164" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#065F46">
        {ru ? 'Наурзум' : 'Наурызым'}
      </text>
      <text x="186" y="176" textAnchor="middle" fontSize="7.2" fill="#0B7A53">
        {ru ? 'Степные сосны' : 'Дала қарағайы'}
      </text>

      {/* Link Connector */}
      <line x1="248" y1="114" x2="278" y2="114" stroke="#0B7A53" strokeWidth="2.4" strokeDasharray="4 3" />
      <circle cx="263" cy="114" r="5" fill="#10B981" />

      {/* Right Official-Style UN SDG #15 Emblem */}
      <rect x="278" y="32" width="128" height="164" rx="12" fill="#0B7A53" stroke="#065F46" strokeWidth="1.6" />
      <text x="292" y="64" fontSize="28" fontWeight="900" fill="#FFFFFF">15</text>
      <text x="334" y="49" fontSize="7.8" fontWeight="800" fill="#ECFDF5">
        {ru ? 'ЦУР ООН' : 'БҰҰ ТДМ'}
      </text>
      <text x="334" y="60" fontSize="7.5" fill="#A7F3D0">
        {ru ? '2015 г.' : '2015 ж.'}
      </text>

      {/* SDG 15 Iconic White Tree + 3 Flying Birds + Ground Bars */}
      <g transform="translate(342, 118)">
        {/* Tree Canopy & Trunk */}
        <circle cx="0" cy="-16" r="15" fill="#FFFFFF" />
        <circle cx="-11" cy="-9" r="10" fill="#FFFFFF" />
        <circle cx="11" cy="-9" r="10" fill="#FFFFFF" />
        <rect x="-3" y="-6" width="6" height="24" fill="#FFFFFF" />
        {/* 3 Birds */}
        <path d="M18 -26 Q22 -30 26 -26 M26 -16 Q30 -20 34 -16 M14 -34 Q17 -37 20 -34" fill="none" stroke="#ECFDF5" strokeWidth="1.8" strokeLinecap="round" />
        {/* Horizon Ground Lines */}
        <rect x="-34" y="20" width="68" height="4" rx="2" fill="#FFFFFF" />
        <rect x="-34" y="28" width="68" height="3.5" rx="1.8" fill="#A7F3D0" />
      </g>

      <text x="342" y="168" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Экосистемы суши' : 'Құрлық экожүйесі'}
      </text>
      <text x="342" y="182" textAnchor="middle" fontSize="7.4" fill="#A7F3D0">
        {ru ? 'Леса · Степи · ООПТ' : 'Орман · Дала · Қорық'}
      </text>
    </svg>
  );
}

/* ============================================================================
 * LECTURE 14: Urbanization, Heat Island, SDG 11, Almaty Basin, Circular & Smart
 * ============================================================================ */

function artL14T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? '3 типа роста городов при урбанизации: внутреннее уплотнение, горизонтальное расширение и рост пригородов-спутников'
          : 'Урбандалу кезіндегі қала кеңеюінің 3 түрі: ішкі тығыздалу, көлденең кеңею және серіктес қала маңының өсуі'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l14-t1-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#F0F9FF" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l14-t1-bg)" />

      {/* Title */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Урбанизация · 3 формы роста города' : 'Урбандалу · Қала өсуінің 3 түрі'}
      </text>
      <rect x="298" y="8" width="108" height="18" rx="9" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="352" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0369A1">
        {ru ? 'И. Серда · 1867' : 'И. Серда · 1867'}
      </text>

      {/* PANEL 1: Vertical Infill (Уплотнение / Ішкі тығыздалу) */}
      <rect x="14" y="34" width="124" height="164" rx="10" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.4" />
      <rect x="14" y="34" width="124" height="20" rx="10" fill="#E0F2FE" />
      <text x="76" y="47" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#0369A1">
        {ru ? '1. Уплотнение ↑' : '1. Ішкі тығыздалу ↑'}
      </text>
      {/* Fixed boundary dashed box */}
      <rect x="26" y="64" width="100" height="86" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeDasharray="3 3" />
      {/* Old low buildings */}
      <rect x="32" y="122" width="18" height="24" fill="#94A3B8" />
      <rect x="102" y="124" width="18" height="22" fill="#94A3B8" />
      {/* New tall infill skyscrapers squeezed in center */}
      <rect x="54" y="84" width="20" height="62" rx="1.5" fill="#0369A1" />
      <rect x="78" y="76" width="20" height="70" rx="1.5" fill="#0B7A53" />
      {/* Windows */}
      {[90, 100, 110, 120, 130].map((wy) => (
        <g key={wy} fill="#E0F2FE">
          <rect x="58" y={wy} width="4" height="4" />
          <rect x="66" y={wy} width="4" height="4" />
          <rect x="82" y={wy - 6} width="4" height="4" />
          <rect x="90" y={wy - 6} width="4" height="4" />
        </g>
      ))}
      {/* Upward growth arrows */}
      <path d="M64 80 L64 68 M60 72 L64 67 L68 72" stroke="#0369A1" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M88 73 L88 65 M84 69 L88 64 L92 69" stroke="#0B7A53" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <text x="76" y="168" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#0F241D">
        {ru ? 'Точечная застройка' : 'Бос жерге зәулім үй'}
      </text>
      <text x="76" y="182" textAnchor="middle" fontSize="7.2" fill="#475569">
        {ru ? 'Рост вверх внутри' : 'Қала ішінде биіктеу'}
      </text>

      {/* PANEL 2: Horizontal Sprawl (Көлденең кеңею / Вширь) */}
      <rect x="148" y="34" width="124" height="164" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
      <rect x="148" y="34" width="124" height="20" rx="10" fill="#FEF3C7" />
      <text x="210" y="47" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#B45309">
        {ru ? '2. Вширь ← →' : '2. Көлденең кеңею'}
      </text>
      {/* Concentric expanding rings */}
      <circle cx="210" cy="108" r="40" fill="#ECFDF5" stroke="#D97706" strokeWidth="1.3" strokeDasharray="4 3" />
      <circle cx="210" cy="108" r="26" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.3" />
      <circle cx="210" cy="108" r="13" fill="#D97706" />
      {/* Outward expansion arrows */}
      <path d="M210 80 L210 64 M206 69 L210 63 L214 69" stroke="#B45309" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M210 136 L210 150 M206 146 L210 151 L214 146" stroke="#B45309" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M182 108 L166 108 M171 104 L165 108 L171 112" stroke="#B45309" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M238 108 L254 108 M249 104 L255 108 L249 112" stroke="#B45309" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <text x="210" y="168" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#0F241D">
        {ru ? 'Расширение границ' : 'Шекараның жайылуы'}
      </text>
      <text x="210" y="182" textAnchor="middle" fontSize="7.2" fill="#475569">
        {ru ? 'Захват полей вокруг' : 'Жаңа аудандар қосу'}
      </text>

      {/* PANEL 3: Suburban Satellites (Қала маңы / Пригороды) */}
      <rect x="282" y="34" width="124" height="164" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <rect x="282" y="34" width="124" height="20" rx="10" fill="#ECFDF5" />
      <text x="344" y="47" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#065F46">
        {ru ? '3. Пригороды' : '3. Қала маңы өсуі'}
      </text>
      {/* Transit Spokes */}
      <line x1="344" y1="108" x2="310" y2="78" stroke="#10B981" strokeWidth="1.8" strokeDasharray="3 2" />
      <line x1="344" y1="108" x2="380" y2="82" stroke="#10B981" strokeWidth="1.8" strokeDasharray="3 2" />
      <line x1="344" y1="108" x2="314" y2="140" stroke="#10B981" strokeWidth="1.8" strokeDasharray="3 2" />
      <line x1="344" y1="108" x2="378" y2="138" stroke="#10B981" strokeWidth="1.8" strokeDasharray="3 2" />
      {/* Core Metropolis */}
      <circle cx="344" cy="108" r="17" fill="#0F241D" />
      <rect x="336" y="100" width="6" height="14" fill="#A7F3D0" />
      <rect x="344" y="96" width="7" height="18" fill="#10B981" />
      {/* 4 Satellite Suburb Nodes */}
      {[
        { cx: 308, cy: 76 },
        { cx: 382, cy: 80 },
        { cx: 312, cy: 141 },
        { cx: 380, cy: 139 },
      ].map((sat, i) => (
        <g key={i}>
          <circle cx={sat.cx} cy={sat.cy} r="10" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.5" />
          <polygon points={`${sat.cx - 5},${sat.cy + 1} ${sat.cx},${sat.cy - 4} ${sat.cx + 5},${sat.cy + 1}`} fill="#0B7A53" />
          <rect x={sat.cx - 3.5} y={sat.cy + 1} width="7" height="4.5" fill="#0B7A53" />
        </g>
      ))}
      <text x="344" y="168" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#0F241D">
        {ru ? 'Города-спутники' : 'Серіктес аудандар'}
      </text>
      <text x="344" y="182" textAnchor="middle" fontSize="7.2" fill="#0B7A53">
        {ru ? 'Каскелен · Косшы' : 'Қаскелең · Қосшы'}
      </text>
    </svg>
  );
}

function artL14T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'График городского острова тепла: пик +38°C над бетонным центром города и падение до +29°C над зелёным парком'
          : 'Қалалық жылу аралының графигі: бетон орталықта +38°C шарықтап, жасыл саябақта +29°C дейін төмендеуі'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l14-t2-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF2F2" />
          <stop offset="55%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l14-t2-curve" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0B7A53" />
          <stop offset="48%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#0B7A53" />
        </linearGradient>
        <linearGradient id="l14-t2-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DC2626" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l14-t2-bg)" />

      {/* Title */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Городской остров тепла' : 'Қалалық жылу аралы'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="0.9" />
      <text x="349" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#991B1B">
        {ru ? 'Л. Ховард · 1818' : 'Л. Ховард · 1818'}
      </text>

      {/* Y-Axis Temperature Scale */}
      <line x1="42" y1="42" x2="42" y2="178" stroke="#94A3B8" strokeWidth="1.2" />
      {[
        { y: 50, lbl: '38°C', col: '#DC2626' },
        { y: 82, lbl: '33°C', col: '#D97706' },
        { y: 114, lbl: '29°C', col: '#0B7A53' },
      ].map((t) => (
        <g key={t.lbl}>
          <line x1="38" y1={t.y} x2="404" y2={t.y} stroke="#CBD5E1" strokeWidth="0.8" strokeDasharray="3 3" />
          <text x="35" y={t.y + 3} textAnchor="end" fontSize="8" fontWeight="800" fill={t.col}>
            {t.lbl}
          </text>
        </g>
      ))}

      {/* Shimmering Heat Waves Over Downtown */}
      <path d="M180 112 Q176 100 182 88 M206 106 Q202 94 208 82 M232 112 Q228 100 234 88" fill="none" stroke="#DC2626" strokeWidth="1.4" opacity="0.45" strokeLinecap="round" />

      {/* Temperature Bell Curve Area + Stroke */}
      <path
        d="M44 114 C90 114, 128 104, 158 78 C180 58, 194 50, 210 50 C226 50, 240 58, 262 78 C292 104, 330 114, 400 114 L400 178 L44 178 Z"
        fill="url(#l14-t2-fill)"
      />
      <path
        d="M44 114 C90 114, 128 104, 158 78 C180 58, 194 50, 210 50 C226 50, 240 58, 262 78 C292 104, 330 114, 400 114"
        fill="none"
        stroke="url(#l14-t2-curve)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Peak +38°C Callout */}
      <circle cx="210" cy="50" r="5.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
      <rect x="174" y="29" width="72" height="17" rx="8.5" fill="#DC2626" />
      <text x="210" y="40.5" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#FFFFFF">
        +38°C 🔥
      </text>

      {/* Cool Park Dip +29°C Callout */}
      <circle cx="352" cy="114" r="5" fill="#0B7A53" stroke="#FFFFFF" strokeWidth="2" />
      <rect x="316" y="88" width="72" height="18" rx="9" fill="#0B7A53" />
      <text x="352" y="100" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#FFFFFF">
        +29°C (−9°)
      </text>

      {/* Left Suburb +29°C Dot */}
      <circle cx="76" cy="114" r="4.5" fill="#0B7A53" stroke="#FFFFFF" strokeWidth="1.8" />

      {/* Ground Urban Transect Skyline (y=130..180) */}
      {/* Ground Strip */}
      <rect x="42" y="175" width="90" height="6" fill="#10B981" />
      <rect x="132" y="175" width="156" height="6" fill="#334155" />
      <rect x="288" y="175" width="118" height="6" fill="#10B981" />

      {/* Left Countryside Trees & Cottage */}
      <circle cx="64" cy="162" r="10" fill="#10B981" />
      <rect x="62" y="168" width="4" height="7" fill="#78350F" />
      <rect x="86" y="162" width="18" height="13" fill="#CBD5E1" />
      <polygon points="84,162 95,153 106,162" fill="#0B7A53" />
      <circle cx="118" cy="164" r="8" fill="#0B7A53" />

      {/* Center Concrete High-Rise Downtown */}
      <rect x="142" y="146" width="18" height="29" fill="#64748B" />
      <rect x="164" y="128" width="22" height="47" fill="#475569" />
      <rect x="190" y="116" width="24" height="59" fill="#334155" />
      <rect x="218" y="124" width="22" height="51" fill="#475569" />
      <rect x="244" y="140" width="20" height="35" fill="#64748B" />
      <rect x="268" y="152" width="14" height="23" fill="#94A3B8" />
      {/* Warm windows */}
      {[124, 134, 144, 154, 164].map((wy) => (
        <g key={wy} fill="#FEF3C7" opacity="0.85">
          <rect x="195" y={wy} width="4" height="4" />
          <rect x="204" y={wy} width="4" height="4" />
        </g>
      ))}

      {/* Right Lush Green Park & Pond */}
      <circle cx="308" cy="158" r="12" fill="#0B7A53" />
      <rect x="306" y="167" width="4" height="8" fill="#78350F" />
      <circle cx="332" cy="154" r="14" fill="#10B981" />
      <rect x="330" y="166" width="4" height="9" fill="#78350F" />
      <ellipse cx="362" cy="173" rx="16" ry="4" fill="#0284C7" />
      <circle cx="386" cy="158" r="11" fill="#0B7A53" />
      <rect x="384" y="167" width="4" height="8" fill="#78350F" />

      {/* Bottom Zone Labels */}
      <text x="86" y="196" textAnchor="middle" fontSize="8" fontWeight="700" fill="#065F46">
        {ru ? 'Пригород' : 'Қала сырты'}
      </text>
      <text x="210" y="196" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#991B1B">
        {ru ? 'Бетон + Асфальт (Центр)' : 'Бетон + Асфальт (Орталық)'}
      </text>
      <text x="348" y="196" textAnchor="middle" fontSize="8" fontWeight="700" fill="#065F46">
        {ru ? 'Зелёный парк' : 'Жасыл саябақ'}
      </text>
    </svg>
  );
}

function artL14T3(ru: boolean): ReactNode {
  const indicators = [
    { x: 54, y: 54, label: ru ? 'Воздух' : 'Ауа', col: '#0369A1', icon: 'air' },
    { x: 54, y: 94, label: ru ? 'Вода' : 'Су', col: '#0284C7', icon: 'water' },
    { x: 54, y: 134, label: ru ? 'Парки' : 'Саябақ', col: '#0B7A53', icon: 'park' },
    { x: 54, y: 174, label: ru ? 'Отходы' : 'Қалдық', col: '#10B981', icon: 'waste' },
    { x: 366, y: 54, label: ru ? 'ВИЭ' : 'ЖЭК', col: '#D97706', icon: 'energy' },
    { x: 366, y: 94, label: ru ? 'Транспорт' : 'Көлік', col: '#0B7A53', icon: 'bus' },
    { x: 366, y: 134, label: ru ? 'Шум (дБ)' : 'Шу (дБ)', col: '#475569', icon: 'noise' },
    { x: 366, y: 174, label: 'CO₂', col: '#DC2626', icon: 'co2' },
  ];

  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Устойчивый город ЦУР ООН 11 в окружении 8 индикаторов: воздух, вода, парки, отходы, ВИЭ, транспорт, шум и CO2'
          : 'БҰҰ ТДМ 11 Тұрақты қала белгісі және 8 көрсеткіші: ауа, су, саябақ, қалдық, ЖЭК, көлік, шу және CO2'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l14-t3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="50%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l14-t3-bg)" />

      {/* Title */}
      <text x="210" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Устойчивый город (ЦУР №11) · 8 индикаторов' : 'Тұрақты қала (ТДМ 11) · 8 көрсеткіш'}
      </text>

      {/* Connecting Spokes from Center Badge to 8 Circular Indicators */}
      {indicators.map((ind, i) => (
        <line
          key={i}
          x1="210"
          y1="114"
          x2={ind.x < 210 ? ind.x + 56 : ind.x - 56}
          y2={ind.y}
          stroke={ind.col}
          strokeWidth="1.3"
          strokeDasharray="3 3"
          opacity="0.65"
        />
      ))}

      {/* Center Official-Style SDG #11 Twin-Tower Badge */}
      <rect x="154" y="52" width="112" height="124" rx="14" fill="#D97706" stroke="#B45309" strokeWidth="1.8" />
      <text x="166" y="84" fontSize="28" fontWeight="900" fill="#FFFFFF">11</text>
      <text x="206" y="69" fontSize="8" fontWeight="800" fill="#FEF3C7">
        {ru ? 'ЦУР ООН' : 'БҰҰ ТДМ'}
      </text>
      <text x="206" y="80" fontSize="7.4" fill="#FFFFFF">
        {ru ? '2015–2030' : '2015–2030'}
      </text>
      {/* Twin Towers + Eco-Homes Silhouette inside Badge */}
      <g transform="translate(210, 134)" fill="#FFFFFF">
        <rect x="-36" y="-8" width="14" height="22" rx="1" />
        <polygon points="-38,-8 -29,-16 -20,-8" />
        <rect x="-18" y="-26" width="16" height="40" rx="1" />
        <rect x="2" y="-34" width="18" height="48" rx="1" />
        <rect x="24" y="-14" width="14" height="28" rx="1" />
        {/* Windows */}
        <rect x="-14" y="-20" width="3.5" height="4" fill="#D97706" />
        <rect x="-8" y="-20" width="3.5" height="4" fill="#D97706" />
        <rect x="-14" y="-12" width="3.5" height="4" fill="#D97706" />
        <rect x="-8" y="-12" width="3.5" height="4" fill="#D97706" />
        <rect x="6" y="-28" width="4" height="4.5" fill="#D97706" />
        <rect x="12" y="-28" width="4" height="4.5" fill="#D97706" />
        <rect x="6" y="-19" width="4" height="4.5" fill="#D97706" />
        <rect x="12" y="-19" width="4" height="4.5" fill="#D97706" />
      </g>
      <text x="210" y="164" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
        {ru ? '5 принципов города' : 'Қаланың 5 қағидасы'}
      </text>

      {/* 8 Clean Indicator Pills with Circular Icons */}
      {indicators.map((ind, i) => {
        const isLeft = ind.x < 210;
        const boxX = isLeft ? 14 : 300;
        const iconCx = isLeft ? 30 : 390;
        const textX = isLeft ? 48 : 372;
        return (
          <g key={i}>
            <rect x={boxX} y={ind.y - 14} width="106" height="28" rx="14" fill="#FFFFFF" stroke={ind.col} strokeWidth="1.2" />
            <circle cx={iconCx} cy={ind.y} r="10.5" fill={ind.col} />
            {/* Crisp mini icon */}
            {ind.icon === 'air' && (
              <path d={`M${iconCx - 5} ${ind.y - 2} Q${iconCx} ${ind.y - 5} ${iconCx + 5} ${ind.y - 2} M${iconCx - 4} ${ind.y + 3} Q${iconCx + 1} ${ind.y} ${iconCx + 5} ${ind.y + 3}`} stroke="#FFFFFF" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            )}
            {ind.icon === 'water' && (
              <path d={`M${iconCx} ${ind.y - 6} C${iconCx + 5} ${ind.y}, ${iconCx + 5} ${ind.y + 6}, ${iconCx} ${ind.y + 6} C${iconCx - 5} ${ind.y + 6}, ${iconCx - 5} ${ind.y}, ${iconCx} ${ind.y - 6} Z`} fill="#FFFFFF" />
            )}
            {ind.icon === 'park' && (
              <g fill="#FFFFFF">
                <polygon points={`${iconCx},${ind.y - 6} ${iconCx - 5},${ind.y + 2} ${iconCx + 5},${ind.y + 2}`} />
                <rect x={iconCx - 1.2} y={ind.y + 2} width="2.4" height="4" />
              </g>
            )}
            {ind.icon === 'waste' && (
              <circle cx={iconCx} cy={ind.y} r="4.5" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeDasharray="8 3" />
            )}
            {ind.icon === 'energy' && (
              <polygon points={`${iconCx + 1},${ind.y - 6} ${iconCx - 4},${ind.y + 1} ${iconCx},${ind.y + 1} ${iconCx - 1},${ind.y + 6} ${iconCx + 4},${ind.y - 1} ${iconCx},${ind.y - 1}`} fill="#FFFFFF" />
            )}
            {ind.icon === 'bus' && (
              <rect x={iconCx - 5} y={ind.y - 4} width="10" height="7" rx="1.5" fill="#FFFFFF" />
            )}
            {ind.icon === 'noise' && (
              <path d={`M${iconCx - 4} ${ind.y} L${iconCx - 1} ${ind.y - 4} L${iconCx + 1} ${ind.y + 4} L${iconCx + 4} ${ind.y}`} fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
            )}
            {ind.icon === 'co2' && (
              <text x={iconCx} y={ind.y + 3} textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#FFFFFF">CO₂</text>
            )}
            <text
              x={textX}
              y={ind.y + 3.5}
              textAnchor={isLeft ? 'start' : 'end'}
              fontSize="8.6"
              fontWeight="800"
              fill="#0F241D"
            >
              {ind.label}
            </text>
          </g>
        );
      })}

      {/* Bottom Memory Cue */}
      <text x="210" y="198" textAnchor="middle" fontSize="8" fontWeight="700" fill="#475569">
        {ru ? '«11» как два небоскрёба = Устойчивые города' : '«11» — екі зәулім үй = Тұрақты қалалар'}
      </text>
    </svg>
  );
}

function artL14T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Разрез межгорной котловины Алматы: горы запирают смог над плотной застройкой, а зелёный пояс пропускает горный ветер'
          : 'Алматының тауаралық ойпаты: тау доғасы биік үйлерде смогін қамап тұр, ал жасыл белдеу тау самалын өткізеді'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l14-t4-sky" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="50%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l14-t4-smog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#78350F" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#D97706" stopOpacity="0.12" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l14-t4-sky)" />

      {/* Title */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Котловина Алматы и Зелёный пояс' : 'Алматы ойпаты және Жасыл белдеу'}
      </text>

      {/* Intermontane Basin Arc (Ile Alatau Mountains on Both Sides) */}
      <path d="M0 176 L0 56 L48 34 L108 118 L142 152 L286 152 L322 114 L374 36 L420 62 L420 176 Z" fill="#475569" />
      {/* Snow Caps */}
      <polygon points="48,34 26,64 48,56 68,66" fill="#FFFFFF" />
      <polygon points="374,36 350,68 374,59 396,69" fill="#FFFFFF" />
      {/* Basin Floor */}
      <rect x="0" y="168" width="420" height="42" fill="#0F241D" />

      {/* LEFT SIDE OF BASIN: Smog Inversion Trap Over Dense High-Rises */}
      <ellipse cx="164" cy="116" rx="74" ry="26" fill="url(#l14-t4-smog)" />
      {/* Thermal Inversion Lid Line */}
      <path d="M98 95 Q164 82 230 96" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 3" />
      <rect x="108" y="66" width="112" height="18" rx="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
      <text x="164" y="78" textAnchor="middle" fontSize="8" fontWeight="800" fill="#991B1B">
        {ru ? 'Ловушка смога' : 'Смог қақпаны'}
      </text>

      {/* Dense High-Rise Wall Blocking Airflow */}
      <rect x="114" y="128" width="18" height="40" fill="#334155" />
      <rect x="136" y="114" width="22" height="54" fill="#1E293B" />
      <rect x="162" y="120" width="20" height="48" fill="#334155" />
      <rect x="186" y="112" width="22" height="56" fill="#1E293B" />
      {/* Blocked Wind Bouncing Back */}
      <path d="M84 114 Q102 114 108 124 Q104 134 90 132" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
      <polygon points="92,128 84,132 92,136" fill="#DC2626" />

      {/* RIGHT SIDE OF BASIN: Green Belt Wind Corridor & Clean Air */}
      {/* Mountain Breeze Sweeping Down Smoothly */}
      <path d="M352 74 Q324 108 294 116 Q266 122 238 118" fill="none" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" />
      <polygon points="242,113 232,118 242,123" fill="#0284C7" />
      <path d="M362 94 Q332 126 300 132 Q272 136 248 134" fill="none" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="252,129 242,134 252,139" fill="#10B981" />

      <rect x="242" y="66" width="114" height="18" rx="9" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1" />
      <text x="299" y="78" textAnchor="middle" fontSize="8" fontWeight="800" fill="#065F46">
        {ru ? 'Горный бриз + парки' : 'Тау самалы + белдеу'}
      </text>

      {/* Low Green-Roof Houses + Lush Tree Belt */}
      <rect x="234" y="148" width="24" height="20" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1" />
      <rect x="233" y="145" width="26" height="4" rx="2" fill="#10B981" />
      {/* Green Belt Trees */}
      {[272, 290, 308, 326].map((tx, i) => (
        <g key={i} transform={`translate(${tx}, 158)`}>
          <rect x="-2" y="0" width="4" height="10" fill="#78350F" />
          <circle cx="0" cy="-6" r="9.5" fill={i % 2 === 0 ? '#0B7A53' : '#10B981'} />
        </g>
      ))}

      {/* Bottom Comparison Strip */}
      <text x="112" y="186" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#FCA5A5">
        {ru ? 'Тауаралық ойпат: слабый ветер' : 'Тауаралық ойпат: жел әлсіз'}
      </text>
      <text x="112" y="199" textAnchor="middle" fontSize="7.4" fill="#CBD5E1">
        {ru ? 'Плотная застройка запирает выхлоп' : 'Тығыз үйлер түтінді бөгейді'}
      </text>
      <line x1="216" y1="174" x2="216" y2="202" stroke="#334155" strokeWidth="1.2" />
      <text x="318" y="186" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#A7F3D0">
        {ru ? 'Решение: зелёные коридоры' : 'Шешім: жасыл инфрақұрылым'}
      </text>
      <text x="318" y="199" textAnchor="middle" fontSize="7.4" fill="#CBD5E1">
        {ru ? 'Зелёный пояс Астаны (1997) · Газ ТЭЦ' : 'Астана Жасыл белдеуі (1997) · Электробус'}
      </text>
    </svg>
  );
}

function artL14T5(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Циркулярная экономика: замкнутый цикл создания, использования, сортировки и переработки с компостированием против перечёркнутой свалки'
          : 'Айналымды экономика: өндіру, қолдану, сұрыптау және қайта өңдеу мен компосттау тұйық циклі және сызылған қоқыс полигоны'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l14-t5-bg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="68%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#FEF2F2" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l14-t5-bg)" />

      {/* Title */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Циркулярная экономика · ТБО · Компост' : 'Айналымды экономика · ҚТҚ · Компост'}
      </text>

      {/* LEFT/CENTER: Closed Green Loop (cx=146, cy=114) */}
      {/* 4 Curved Directional Loop Arcs */}
      <path d="M168 62 A54 54 0 0 1 198 92" fill="none" stroke="#0B7A53" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="193,90 200,98 203,88" fill="#0B7A53" />

      <path d="M198 136 A54 54 0 0 1 168 166" fill="none" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="171,161 163,168 173,171" fill="#0369A1" />

      <path d="M124 166 A54 54 0 0 1 94 136" fill="none" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="99,138 92,130 89,140" fill="#10B981" />

      <path d="M94 92 A54 54 0 0 1 124 62" fill="none" stroke="#0B7A53" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="121,67 129,60 119,57" fill="#0B7A53" />

      {/* Center Core Badge */}
      <circle cx="146" cy="114" r="30" fill="#0F241D" stroke="#10B981" strokeWidth="2" />
      <text x="146" y="111" textAnchor="middle" fontSize="11" fontWeight="900" fill="#A7F3D0">
        {ru ? '0% ТБО' : '0% ҚТҚ'}
      </text>
      <text x="146" y="124" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#FFFFFF">
        {ru ? 'По кругу' : 'Тұйық цикл'}
      </text>

      {/* Station 1 (Top): Make */}
      <rect x="106" y="34" width="80" height="28" rx="8" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.3" />
      <text x="146" y="51" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#065F46">
        {ru ? '1. Создать' : '1. Өндіру'}
      </text>

      {/* Station 2 (Right): Use & Repair */}
      <rect x="192" y="96" width="84" height="36" rx="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.3" />
      <text x="234" y="112" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#0369A1">
        {ru ? '2. Долгое' : '2. Ұзақ'}
      </text>
      <text x="234" y="124" textAnchor="middle" fontSize="7.4" fill="#475569">
        {ru ? 'использование' : 'пайдалану'}
      </text>

      {/* Station 3 (Bottom): Sort (3 colored bins) */}
      <rect x="96" y="166" width="100" height="34" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.3" />
      <rect x="106" y="176" width="8" height="12" rx="1.5" fill="#0369A1" />
      <rect x="117" y="176" width="8" height="12" rx="1.5" fill="#D97706" />
      <rect x="128" y="176" width="8" height="12" rx="1.5" fill="#0B7A53" />
      <text x="166" y="182" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#0F241D">
        {ru ? '3. Сортировка' : '3. Сұрыптау'}
      </text>
      <text x="166" y="193" textAnchor="middle" fontSize="7" fill="#475569">
        {ru ? 'Пластик·Бумага' : 'Пластик·Қағаз'}
      </text>

      {/* Station 4 (Left): Recycle & Compost */}
      <rect x="14" y="92" width="86" height="44" rx="8" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.4" />
      <text x="57" y="109" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#065F46">
        {ru ? '4. Переработка' : '4. Қайта өңдеу'}
      </text>
      <text x="57" y="122" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#0B7A53">
        {ru ? '+ Компост 🌱' : '+ Компост 🌱'}
      </text>
      <text x="57" y="131" textAnchor="middle" fontSize="6.7" fill="#475569">
        {ru ? 'органика→почва' : 'органика→тыңайт.'}
      </text>

      {/* RIGHT PANEL: Crossed-Out Linear Landfill */}
      <line x1="286" y1="36" x2="286" y2="196" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 3" />

      <rect x="296" y="38" width="110" height="158" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.4" />
      <rect x="296" y="38" width="110" height="20" rx="10" fill="#FEE2E2" />
      <text x="351" y="51" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#991B1B">
        {ru ? '✗ Свалка (старое)' : '✗ Полигон (ескі)'}
      </text>

      {/* Grey-Brown Trash Pile Silhouette */}
      <path d="M308 144 Q326 106 352 102 Q378 106 396 144 Z" fill="#94A3B8" />
      <path d="M318 144 Q342 114 366 122 Q382 128 390 144 Z" fill="#64748B" />
      {/* Stink lines */}
      <path d="M336 96 Q333 88 338 82 M352 92 Q349 84 354 78 M368 96 Q365 88 370 82" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />

      {/* Bold Red Cross-Out Overlay */}
      <circle cx="351" cy="118" r="28" fill="none" stroke="#DC2626" strokeWidth="4" />
      <line x1="331" y1="98" x2="371" y2="138" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />

      <text x="351" y="164" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#991B1B">
        {ru ? 'Купил → Выбросил' : 'Алды → Тастады'}
      </text>
      <text x="351" y="177" textAnchor="middle" fontSize="7.2" fill="#475569">
        {ru ? 'Рост полигонов' : 'Қоқыс таулары өсуі'}
      </text>
      <text x="351" y="189" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#DC2626">
        {ru ? 'Отказ от свалок!' : 'Қалдықсыз қала!'}
      </text>
    </svg>
  );
}

function artL14T6(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Умный город с датчиками воздуха, умным светофором и фонарём, а также рекультивация свалки в зелёный парк'
          : 'Ақылды қала (бағдаршам, ауа датчигі, ақылды шам) және ескі полигонды жасыл саябаққа айналдыру рекультивациясы'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l14-t6-bgL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F241D" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="l14-t6-bgR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      {/* Left Half: Smart City Dark Digital Overlay */}
      <rect x="0" y="0" width="212" height="210" fill="url(#l14-t6-bgL)" />
      {/* Right Half: Soil Recultivation Light Nature Panel */}
      <rect x="212" y="0" width="208" height="210" fill="url(#l14-t6-bgR)" />
      <rect x="210" y="0" width="3" height="210" fill="#10B981" />

      {/* LEFT: SMART CITY */}
      <rect x="12" y="10" width="186" height="22" rx="11" fill="#0B7A53" />
      <text x="105" y="24" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Smart City · Цифровой мозг' : 'Smart City · Ақылды қала'}
      </text>

      {/* IoT Dashed Network Arcs */}
      <path d="M52 84 Q106 44 162 84" fill="none" stroke="#38BDF8" strokeWidth="1.4" strokeDasharray="4 3" />
      <path d="M52 84 L106 72 L162 84" fill="none" stroke="#10B981" strokeWidth="1.2" opacity="0.7" />
      {/* Central Cloud Hub */}
      <rect x="82" y="42" width="48" height="18" rx="9" fill="#0369A1" stroke="#38BDF8" strokeWidth="1" />
      <text x="106" y="54" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#FFFFFF">IoT DATA</text>

      {/* Street Floor */}
      <rect x="12" y="156" width="188" height="8" rx="2" fill="#334155" />

      {/* 1. Smart Traffic Light */}
      <line x1="46" y1="156" x2="46" y2="112" stroke="#94A3B8" strokeWidth="3" />
      <rect x="37" y="84" width="18" height="34" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
      <circle cx="46" cy="92" r="3.2" fill="#DC2626" opacity="0.45" />
      <circle cx="46" cy="101" r="3.2" fill="#F59E0B" opacity="0.45" />
      <circle cx="46" cy="110" r="3.6" fill="#10B981" />
      <text x="46" y="178" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#E0F2FE">
        {ru ? 'Светофор' : 'Бағдаршам'}
      </text>
      <text x="46" y="190" textAnchor="middle" fontSize="6.7" fill="#94A3B8">
        {ru ? 'без пробок' : 'кептеліссіз'}
      </text>

      {/* 2. Air Quality Sensor Tower (PM2.5) */}
      <line x1="106" y1="156" x2="106" y2="106" stroke="#94A3B8" strokeWidth="2.8" />
      <rect x="92" y="88" width="28" height="22" rx="4" fill="#0369A1" stroke="#BAE6FD" strokeWidth="1.2" />
      <text x="106" y="102" textAnchor="middle" fontSize="7.4" fontWeight="900" fill="#FFFFFF">PM2.5</text>
      <path d="M96 82 Q106 74 116 82" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
      <text x="106" y="178" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#A7F3D0">
        {ru ? 'Датчик воздуха' : 'Ауа датчигі'}
      </text>
      <text x="106" y="190" textAnchor="middle" fontSize="6.7" fill="#94A3B8">
        {ru ? 'онлайн-карта' : 'онлайн бақылау'}
      </text>

      {/* 3. Smart Dimming LED Lamp */}
      <path d="M166 156 L166 94 Q166 86 156 86" fill="none" stroke="#94A3B8" strokeWidth="2.6" strokeLinecap="round" />
      <polygon points="150,90 162,90 172,134 140,134" fill="#FDE68A" opacity="0.24" />
      <rect x="148" y="84" width="14" height="5" rx="2" fill="#FBBF24" />
      <text x="166" y="178" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#FEF3C7">
        {ru ? 'LED свет' : 'Ақылды шам'}
      </text>
      <text x="166" y="190" textAnchor="middle" fontSize="6.7" fill="#94A3B8">
        {ru ? 'экономия кВт' : 'ток үнемдеу'}
      </text>

      {/* RIGHT: SOIL RECULTIVATION (Landfill -> Park) */}
      <rect x="224" y="10" width="184" height="22" rx="11" fill="#0369A1" />
      <text x="316" y="24" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Рекультивация почв' : 'Топырақ рекультивациясы'}
      </text>

      {/* Bottom Stage: Old Polluted Landfill Layer */}
      <rect x="224" y="138" width="182" height="30" rx="6" fill="#64748B" />
      <path d="M234 150 L256 146 L278 154 L304 148 L332 156 L360 148 L394 154" stroke="#94A3B8" strokeWidth="1.5" fill="none" />
      <text x="315" y="159" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FEF3C7">
        {ru ? 'Старый полигон / промзона' : 'Ескі полигон / лас топырақ'}
      </text>

      {/* Upward Healing Transformation Arrows */}
      <path d="M266 136 L266 116 M261 122 L266 115 L271 122" stroke="#0B7A53" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M316 136 L316 116 M311 122 L316 115 L321 122" stroke="#0B7A53" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M366 136 L366 116 M361 122 L366 115 L371 122" stroke="#0B7A53" strokeWidth="2.4" fill="none" strokeLinecap="round" />

      {/* Top Stage: Restored Clean Park with Fertile Soil */}
      <rect x="224" y="96" width="182" height="14" rx="4" fill="#78350F" opacity="0.75" />
      <rect x="224" y="91" width="182" height="8" rx="4" fill="#10B981" />
      {/* Park Trees + Bench */}
      <g transform="translate(254, 84)">
        <rect x="-2.5" y="-4" width="5" height="12" fill="#78350F" />
        <circle cx="0" cy="-14" r="13" fill="#0B7A53" />
      </g>
      <g transform="translate(292, 82)">
        <rect x="-2.5" y="-4" width="5" height="14" fill="#78350F" />
        <circle cx="0" cy="-16" r="15" fill="#10B981" />
      </g>
      {/* Cute Park Bench */}
      <rect x="320" y="81" width="22" height="4" rx="1" fill="#D97706" />
      <line x1="323" y1="85" x2="323" y2="91" stroke="#0F241D" strokeWidth="2" />
      <line x1="339" y1="85" x2="339" y2="91" stroke="#0F241D" strokeWidth="2" />
      <g transform="translate(374, 84)">
        <rect x="-2.5" y="-4" width="5" height="12" fill="#78350F" />
        <circle cx="0" cy="-13" r="12" fill="#0B7A53" />
      </g>

      <rect x="224" y="176" width="182" height="24" rx="7" fill="#0F241D" />
      <text x="315" y="191" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#A7F3D0">
        {ru ? 'Очистка грунта → Сквер (Экокодекс 2021)' : 'Топырақты емдеу → Саябақ (2021)'}
      </text>
    </svg>
  );
}

/* ============================================================================
 * LECTURE 15: Paris 2015, Invasive/Microplastic, Law, 6 Orgs, Conventions, GIS
 * ============================================================================ */

function artL15T1(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Термометр глобального потепления с порогами Парижского соглашения 2015 года (+2°C и цель +1,5°C) и парниковыми газами CO2, CH4, N2O'
          : '2015 жылғы Париж келісімінің +2°C шегі мен +1,5°C мақсаты көрсетілген термометр және CO2, CH4, N2O парниктік газдары'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l15-t1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF2F2" />
          <stop offset="45%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="l15-t1-mercury" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#0B7A53" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
        <radialGradient id="l15-t1-earth" cx="50%" cy="20%" r="75%">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0C4A6E" />
        </radialGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l15-t1-bg)" />

      {/* Title */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Парижское соглашение (2015) · Климат' : 'Париж келісімі (2015) · Парниктік газдар'}
      </text>
      <rect x="292" y="8" width="114" height="18" rx="9" fill="#0F241D" />
      <text x="349" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#A7F3D0">
        {ru ? 'COP21 · 190+ стран' : 'COP21 · 190+ ел'}
      </text>

      {/* Left: Glass Laboratory Thermometer */}
      <rect x="42" y="38" width="22" height="118" rx="11" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
      <circle cx="53" cy="166" r="19" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
      {/* Mercury Column */}
      <rect x="47" y="64" width="12" height="96" rx="6" fill="url(#l15-t1-mercury)" />
      <circle cx="53" cy="166" r="14" fill="#DC2626" />
      {/* Scale Ticks */}
      {[56, 70, 84, 98, 112, 126, 140].map((ty) => (
        <line key={ty} x1="34" y1={ty} x2="41" y2={ty} stroke="#64748B" strokeWidth="1.2" />
      ))}

      {/* Red +2.0°C Danger Threshold Line */}
      <line x1="66" y1="62" x2="188" y2="62" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="4 3" />
      <rect x="76" y="42" width="112" height="20" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.2" />
      <text x="132" y="55" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#991B1B">
        {ru ? 'Предел < +2,0°C' : 'Шек < +2,0°C'}
      </text>

      {/* Amber/Emerald +1.5°C Paris Target Line */}
      <line x1="66" y1="98" x2="188" y2="98" stroke="#D97706" strokeWidth="2.2" />
      <rect x="76" y="78" width="112" height="20" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
      <text x="132" y="91" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#B45309">
        {ru ? 'Цель: +1,5°C ★' : 'Мақсат: +1,5°C ★'}
      </text>

      {/* Pre-industrial Base Reference */}
      <line x1="66" y1="138" x2="178" y2="138" stroke="#0B7A53" strokeWidth="1.4" strokeDasharray="3 3" />
      <text x="80" y="133" fontSize="7.6" fontWeight="700" fill="#065F46">
        {ru ? '0°C (до индустриал.)' : '0°C (базалық деңгей)'}
      </text>

      {/* RK 2060 Carbon Neutral Pill */}
      <rect x="82" y="156" width="106" height="32" rx="8" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.1" />
      <text x="135" y="170" textAnchor="middle" fontSize="8" fontWeight="800" fill="#065F46">
        {ru ? 'Казахстан 2060' : 'Қазақстан 2060'}
      </text>
      <text x="135" y="182" textAnchor="middle" fontSize="7.2" fill="#0B7A53">
        {ru ? 'Углерод. нейтральность' : 'Көміртек бейтараптығы'}
      </text>

      {/* Right: Earth Horizon + Greenhouse Dome + 3 GHG Bubbles */}
      <rect x="198" y="34" width="208" height="162" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

      {/* Translucent Greenhouse Atmospheric Shell */}
      <path d="M214 176 A90 90 0 0 1 390 176" fill="#FEF3C7" fillOpacity="0.45" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
      {/* Curved Earth Horizon */}
      <path d="M228 194 A82 64 0 0 1 376 194 Z" fill="url(#l15-t1-earth)" />
      {/* Green Continent Shapes on Earth */}
      <path d="M254 172 Q278 158 300 170 Q290 184 264 186 Z" fill="#10B981" />
      <path d="M318 164 Q344 162 356 178 Q338 186 320 180 Z" fill="#0B7A53" />

      {/* Trapped Infrared Heat Arrows Bouncing Back */}
      <path d="M286 156 L278 134 L294 146" fill="none" stroke="#DC2626" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M322 156 L330 134 L314 146" fill="none" stroke="#DC2626" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* 3 Greenhouse Gas Molecule Bubbles */}
      {/* CO2 (Largest) */}
      <circle cx="256" cy="74" r="26" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
      <text x="256" y="75" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#991B1B">CO₂</text>
      <text x="256" y="88" textAnchor="middle" fontSize="5.8" fontWeight="700" fill="#DC2626">
        {ru ? 'Углекислый' : 'Көмірқышқыл'}
      </text>

      {/* CH4 (Medium) */}
      <circle cx="320" cy="68" r="20" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
      <text x="320" y="70" textAnchor="middle" fontSize="11" fontWeight="900" fill="#B45309">CH₄</text>
      <text x="320" y="81" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#92400E">
        {ru ? 'Метан' : 'Метан'}
      </text>

      {/* N2O (Right) */}
      <circle cx="372" cy="96" r="18" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.8" />
      <text x="372" y="98" textAnchor="middle" fontSize="10.2" fontWeight="900" fill="#0369A1">N₂O</text>
      <text x="372" y="108" textAnchor="middle" fontSize="6.4" fontWeight="700" fill="#0C4A6E">
        {ru ? 'Азот' : 'Азот'}
      </text>

      <text x="302" y="120" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#78350F">
        {ru ? 'Парниковый купол' : 'Парниктік күмбез'}
      </text>
    </svg>
  );
}

function artL15T2(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Две угрозы: инвазивный вид вытесняет местный вид и пластиковая бутылка распадается на микропластик внутри рыбы'
          : 'Екі заманауи қауіп: инвазиялық түр жергілікті түрді ығыстыруы және пластик бөтелкенің балық ішіндегі микропластикке айналуы'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l15-t2-bgL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF2F2" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l15-t2-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="45%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="208" height="210" fill="url(#l15-t2-bgL)" />
      <rect x="212" y="0" width="208" height="210" fill="url(#l15-t2-sea)" />
      <rect x="208" y="0" width="4" height="210" fill="#FFFFFF" />

      {/* LEFT PANEL: Aggressive Invasive Species Pushing Native Out */}
      <rect x="12" y="10" width="184" height="22" rx="11" fill="#DC2626" />
      <text x="104" y="24" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Инвазивный вид (1958)' : 'Инвазиялық түр (1958)'}
      </text>

      {/* Habitat Arena */}
      <rect x="16" y="42" width="176" height="122" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

      {/* Aggressive Red Spiky Invader Expanding Rightward */}
      <g transform="translate(68, 102)">
        <path
          d="M0 -34 L9 -18 L28 -24 L18 -6 L36 2 L17 11 L26 28 L8 18 L-2 34 L-11 18 L-29 24 L-19 6 L-36 -2 L-18 -11 L-27 -27 L-9 -18 Z"
          fill="#DC2626"
          opacity="0.88"
        />
        <circle cx="-6" cy="-5" r="3" fill="#FFFFFF" />
        <circle cx="8" cy="-5" r="3" fill="#FFFFFF" />
        <path d="M-9 7 Q1 1 11 7" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <text x="64" y="154" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#991B1B">
        {ru ? 'Чужеродный ↑' : 'Бөгде түр ↑'}
      </text>

      {/* Aggressive Red Push Arrows */}
      <path d="M108 92 L134 92 M129 87 L135 92 L129 97" stroke="#DC2626" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M108 112 L134 112 M129 107 L135 112 L129 117" stroke="#DC2626" strokeWidth="2.4" fill="none" strokeLinecap="round" />

      {/* Delicate Native Plant/Species Crowded into Corner */}
      <rect x="139" y="54" width="46" height="96" rx="8" fill="#ECFDF5" stroke="#10B981" strokeDasharray="3 2" />
      <g transform="translate(162, 114)">
        <line x1="0" y1="16" x2="0" y2="-10" stroke="#0B7A53" strokeWidth="2.2" />
        <path d="M0 4 C-10 0, -12 -10, -2 -8 Z" fill="#10B981" />
        <path d="M0 -2 C10 -6, 12 -14, 2 -12 Z" fill="#0B7A53" />
        <circle cx="0" cy="-14" r="5" fill="#F59E0B" />
      </g>
      <text x="162" y="144" textAnchor="middle" fontSize="7" fontWeight="700" fill="#065F46">
        {ru ? 'Местный ↓' : 'Жерг. ↓'}
      </text>

      <rect x="14" y="174" width="180" height="24" rx="7" fill="#0F241D" />
      <text x="104" y="189" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#FCA5A5">
        {ru ? 'Вытесняет местную флору и фауну' : 'Жергілікті түрлерді ығыстырады'}
      </text>

      {/* RIGHT PANEL: Plastic Bottle -> Microplastics Inside Fish */}
      <rect x="224" y="10" width="184" height="22" rx="11" fill="#0369A1" />
      <text x="316" y="24" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Микропластик (2004)' : 'Микропластик (2004)'}
      </text>

      {/* Ocean Wave Surface */}
      <path d="M212 66 Q244 58 276 66 Q308 74 340 66 Q372 58 420 66" fill="none" stroke="#0284C7" strokeWidth="2.2" />

      {/* Floating Crushed Plastic Bottle on Water Surface */}
      <g transform="translate(262, 56) rotate(-18)">
        <rect x="-20" y="-8" width="32" height="16" rx="4" fill="#FFFFFF" fillOpacity="0.88" stroke="#0369A1" strokeWidth="1.4" />
        <rect x="12" y="-4" width="7" height="8" rx="1.5" fill="#DC2626" />
        <line x1="-10" y1="-8" x2="-10" y2="8" stroke="#BAE6FD" strokeWidth="1.2" />
        <line x1="2" y1="-8" x2="2" y2="8" stroke="#BAE6FD" strokeWidth="1.2" />
      </g>
      <text x="356" y="55" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0C4A6E">
        {ru ? 'Пластик распадается' : 'Пластик үгітіледі'}
      </text>

      {/* Falling Microplastic Particles (< 5 mm) */}
      <path d="M270 74 L276 96 M272 91 L276 97 L281 91" stroke="#DC2626" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {[
        { cx: 256, cy: 84, col: '#DC2626' },
        { cx: 268, cy: 92, col: '#F59E0B' },
        { cx: 286, cy: 86, col: '#DC2626' },
        { cx: 294, cy: 98, col: '#F59E0B' },
        { cx: 264, cy: 104, col: '#EC4899' },
        { cx: 282, cy: 108, col: '#DC2626' },
      ].map((dot, i) => (
        <circle key={i} cx={dot.cx} cy={dot.cy} r="2.6" fill={dot.col} />
      ))}

      {/* Swimming Fish with Highlighted Microplastics Inside Belly */}
      <g transform="translate(324, 134)">
        {/* Fish Tail & Body */}
        <polygon points="36,0 56,-17 52,0 56,17" fill="#0F241D" />
        <path d="M-40 0 C-24 -22, 16 -22, 40 0 C16 22, -24 22, -40 0 Z" fill="#FFFFFF" stroke="#0F241D" strokeWidth="2" />
        {/* Fish Eye & Gill */}
        <circle cx="-24" cy="-4" r="3" fill="#0F241D" />
        <path d="M-12 -11 Q-8 0 -12 11" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
        {/* Magnified Stomach Showing Microplastic Specks */}
        <ellipse cx="6" cy="2" rx="15" ry="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.3" strokeDasharray="3 2" />
        <circle cx="0" cy="0" r="2.2" fill="#DC2626" />
        <circle cx="7" cy="4" r="2.3" fill="#F59E0B" />
        <circle cx="12" cy="-1" r="2" fill="#DC2626" />
        <circle cx="4" cy="-4" r="1.9" fill="#EC4899" />
      </g>

      <rect x="224" y="174" width="184" height="24" rx="7" fill="#0F241D" />
      <text x="316" y="189" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#BAE6FD">
        {ru ? 'Океан → Рыба → Пищевая цепь (<5 мм)' : 'Мұхит → Балық → Адам ағзасы (<5 мм)'}
      </text>
    </svg>
  );
}

function artL15T3(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Три принципа международного экоправа: Предотвращение, Предосторожность при неопределённости и CBDR'
          : 'Халықаралық экоқұқықтың 3 қағидаты: Алдын алу, Сақтық қағидасы және Ортақ бірақ сараланған жауапкершілік'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l15-t3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#F0F9FF" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l15-t3-bg)" />

      {/* Header */}
      <text x="16" y="21" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Принципы международного экоправа' : 'Халықаралық экоқұқық қағидалары'}
      </text>
      <rect x="308" y="8" width="98" height="18" rx="9" fill="#0B7A53" />
      <text x="357" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
        {ru ? 'Рио · 1992 г.' : 'Рио · 1992 ж.'}
      </text>

      {/* SHIELD 1: Prevention (Stop Known Harm) */}
      <g transform="translate(14, 34)">
        <path d="M4 12 L62 0 L120 12 L120 112 Q120 148 62 166 Q4 148 4 112 Z" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.8" />
        <path d="M10 16 L62 6 L114 16 L114 42 L10 42 Z" fill="#ECFDF5" />
        <text x="62" y="31" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#065F46">
          {ru ? '1. Предотвращение' : '1. Алдын алу'}
        </text>
        {/* Visual: Known Red Hazard Arrow Blocked by Emerald Wall */}
        <line x1="20" y1="76" x2="54" y2="76" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />
        <polygon points="52,70 62,76 52,82" fill="#DC2626" />
        <rect x="64" y="54" width="8" height="44" rx="4" fill="#0B7A53" />
        {/* Safe Leaf behind wall */}
        <path d="M84 86 C85 70, 96 66, 102 66 C100 80, 93 88, 84 86 Z" fill="#10B981" />
        <text x="62" y="114" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F241D">
          {ru ? 'Не допускать' : 'Дәлелденген'}
        </text>
        <text x="62" y="126" textAnchor="middle" fontSize="7.6" fill="#475569">
          {ru ? 'известный вред' : 'зиянды тоқтату'}
        </text>
        <text x="62" y="144" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#0B7A53">
          {ru ? 'До катастрофы!' : 'Алдын ала қорғау!'}
        </text>
      </g>

      {/* SHIELD 2: Precaution (Shield Even Under "?" Uncertainty) */}
      <g transform="translate(148, 34)">
        <path d="M4 12 L62 0 L120 12 L120 112 Q120 148 62 166 Q4 148 4 112 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
        <path d="M10 16 L62 6 L114 16 L114 42 L10 42 Z" fill="#E0F2FE" />
        <text x="62" y="31" textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#0369A1">
          {ru ? '2. Предосторожность' : '2. Сақтық (15-қағ.)'}
        </text>
        {/* Visual: Sky Protective Umbrella over "?" Uncertainty Cloud */}
        <circle cx="62" cy="59" r="11" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
        <text x="62" y="63" textAnchor="middle" fontSize="12" fontWeight="900" fill="#B45309">?</text>
        {/* Umbrella Shield Arc */}
        <path d="M28 84 Q62 62 96 84 Z" fill="#0369A1" />
        <path d="M62 84 L62 98 Q62 103 56 102" fill="none" stroke="#0F241D" strokeWidth="2.2" strokeLinecap="round" />
        <text x="62" y="116" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0369A1">
          {ru ? 'Даже без 100%' : 'Толық дәлел'}
        </text>
        <text x="62" y="128" textAnchor="middle" fontSize="7.6" fill="#0F241D">
          {ru ? 'научных данных!' : 'болмаса да қорғау!'}
        </text>
        <text x="62" y="146" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#0369A1">
          {ru ? 'Принцип 15 Рио' : 'Precautionary'}
        </text>
      </g>

      {/* SHIELD 3: CBDR (Common But Differentiated Responsibilities) */}
      <g transform="translate(282, 34)">
        <path d="M4 12 L62 0 L120 12 L120 112 Q120 148 62 166 Q4 148 4 112 Z" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.8" />
        <path d="M10 16 L62 6 L114 16 L114 42 L10 42 Z" fill="#FEF3C7" />
        <text x="62" y="31" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#B45309">
          {ru ? '3. Принцип CBDR' : '3. Сараланған (CBDR)'}
        </text>
        {/* Visual: Shared Globe Supported by Scaled Weight Bars */}
        <circle cx="62" cy="64" r="15" fill="#0369A1" stroke="#BAE6FD" strokeWidth="1.4" />
        <path d="M52 60 Q60 54 68 62 Q62 72 54 68 Z" fill="#10B981" />
        {/* Scaled Support Bars */}
        <rect x="28" y="84" width="28" height="18" rx="3" fill="#0F241D" />
        <text x="42" y="96" textAnchor="middle" fontSize="7" fontWeight="800" fill="#FEF3C7">
          {ru ? 'Развит.' : 'Дамыған'}
        </text>
        <rect x="68" y="91" width="28" height="11" rx="3" fill="#10B981" />
        <text x="82" y="99" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#FFFFFF">
          {ru ? 'Развив.' : 'Өзге ел'}
        </text>
        <text x="62" y="116" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F241D">
          {ru ? 'Общая планета,' : 'Ортақ жауапты,'}
        </text>
        <text x="62" y="128" textAnchor="middle" fontSize="7.6" fill="#475569">
          {ru ? 'разная нагрузка' : 'үлесі сараланған'}
        </text>
        <text x="62" y="146" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#B45309">
          {ru ? 'Принцип 7 Рио' : 'Рио · 7-қағидат'}
        </text>
      </g>
    </svg>
  );
}

function artL15T4(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? '6 международных экологических организаций: ЮНЕП, ЮНЕСКО, WWF, IUCN Красная книга, WMO и GEF'
          : '6 халықаралық экологиялық ұйым: ЮНЕП, ЮНЕСКО, WWF, IUCN Қызыл кітабы, WMO және GEF қоры'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l15-t4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l15-t4-bg)" />

      {/* Title */}
      <text x="16" y="20" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? '6 мировых экологических организаций' : '6 халықаралық экологиялық ұйым'}
      </text>

      {/* ROW 1 */}
      {/* Tile 1: UNEP (1972) */}
      <rect x="14" y="29" width="126" height="80" rx="10" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.4" />
      <circle cx="42" cy="56" r="16" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.4" />
      {/* UN Globe + Leaf Emblem */}
      <circle cx="42" cy="56" r="8" fill="none" stroke="#0369A1" strokeWidth="1.2" />
      <path d="M32 63 Q42 70 52 63" fill="none" stroke="#0B7A53" strokeWidth="2" strokeLinecap="round" />
      <path d="M39 58 C40 51, 45 50, 47 50 C46 56, 43 59, 39 58 Z" fill="#10B981" />
      <text x="66" y="51" fontSize="10.5" fontWeight="900" fill="#0369A1">UNEP</text>
      <text x="66" y="63" fontSize="7.6" fontWeight="700" fill="#475569">ЮНЕП · 1972</text>
      <text x="77" y="86" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0F241D">
        {ru ? 'Главный эколог ООН' : 'БҰҰ бас экологы'}
      </text>
      <text x="77" y="99" textAnchor="middle" fontSize="7.1" fill="#475569">
        {ru ? 'Стокгольм · координатор' : 'Стокгольм · үйлестіруші'}
      </text>

      {/* Tile 2: UNESCO */}
      <rect x="147" y="29" width="126" height="80" rx="10" fill="#FFFFFF" stroke="#0B7A53" strokeWidth="1.4" />
      <circle cx="175" cy="56" r="16" fill="#ECFDF5" stroke="#0B7A53" strokeWidth="1.4" />
      {/* Temple Columns Icon */}
      <g transform="translate(175, 57)" fill="#0B7A53">
        <polygon points="-10,-6 0,-11 10,-6" />
        <rect x="-8" y="-4" width="2.2" height="8" />
        <rect x="-3" y="-4" width="2.2" height="8" />
        <rect x="2" y="-4" width="2.2" height="8" />
        <rect x="7" y="-4" width="2.2" height="8" />
        <rect x="-10" y="5" width="20" height="2" />
      </g>
      <text x="197" y="51" fontSize="9.8" fontWeight="900" fill="#0B7A53">UNESCO</text>
      <text x="197" y="63" fontSize="7.6" fontWeight="700" fill="#475569">ЮНЕСКО</text>
      <text x="210" y="86" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0F241D">
        {ru ? 'Наследие · Биосфера' : 'Мұра · Резерваттар'}
      </text>
      <text x="210" y="99" textAnchor="middle" fontSize="7.1" fill="#475569">
        {ru ? 'Сарыарка · наука' : 'Сарыарқа · білім'}
      </text>

      {/* Tile 3: WWF (Panda) */}
      <rect x="280" y="29" width="126" height="80" rx="10" fill="#FFFFFF" stroke="#0F241D" strokeWidth="1.4" />
      {/* Stylized Panda Face */}
      <g transform="translate(308, 56)">
        <circle cx="-10" cy="-10" r="5" fill="#0F241D" />
        <circle cx="10" cy="-10" r="5" fill="#0F241D" />
        <circle cx="0" cy="0" r="13" fill="#FFFFFF" stroke="#0F241D" strokeWidth="1.6" />
        <ellipse cx="-5" cy="-2" rx="3.5" ry="4.5" fill="#0F241D" transform="rotate(-15 -5 -2)" />
        <ellipse cx="5" cy="-2" rx="3.5" ry="4.5" fill="#0F241D" transform="rotate(15 5 -2)" />
        <circle cx="-4.5" cy="-2.5" r="1.1" fill="#FFFFFF" />
        <circle cx="4.5" cy="-2.5" r="1.1" fill="#FFFFFF" />
        <ellipse cx="0" cy="4.5" rx="2.6" ry="1.8" fill="#0F241D" />
      </g>
      <text x="332" y="51" fontSize="11" fontWeight="900" fill="#0F241D">WWF</text>
      <text x="332" y="63" fontSize="7.6" fontWeight="700" fill="#475569">1961</text>
      <text x="343" y="86" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0F241D">
        {ru ? 'Дикая природа' : 'Жабайы табиғат'}
      </text>
      <text x="343" y="99" textAnchor="middle" fontSize="7.1" fill="#475569">
        {ru ? 'Охрана редких зверей' : 'Аңдарды қорғау қоры'}
      </text>

      {/* ROW 2 */}
      {/* Tile 4: IUCN (Red Book) */}
      <rect x="14" y="117" width="126" height="82" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.5" />
      <circle cx="42" cy="145" r="16" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.4" />
      {/* Open Red Book Icon */}
      <path d="M32 140 Q37 137 42 141 Q47 137 52 140 L52 152 Q47 149 42 153 Q37 149 32 152 Z" fill="#DC2626" />
      <line x1="42" y1="141" x2="42" y2="153" stroke="#FFFFFF" strokeWidth="1.4" />
      <text x="66" y="140" fontSize="10.5" fontWeight="900" fill="#DC2626">IUCN</text>
      <text x="66" y="152" fontSize="7.6" fontWeight="700" fill="#991B1B">МСОП · 1948</text>
      <text x="77" y="175" textAnchor="middle" fontSize="8.3" fontWeight="900" fill="#991B1B">
        {ru ? 'Красная книга!' : 'Қызыл кітап!'}
      </text>
      <text x="77" y="188" textAnchor="middle" fontSize="7.1" fill="#475569">
        {ru ? 'Барс · Сайгак (список)' : 'Қар барысы · Ақбөкен'}
      </text>

      {/* Tile 5: WMO (Weather & Climate) */}
      <rect x="147" y="117" width="126" height="82" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.4" />
      <circle cx="175" cy="145" r="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" />
      {/* Sun + Cloud Icon */}
      <circle cx="180" cy="140" r="5" fill="#F59E0B" />
      <path d="M164 150 Q164 144 170 144 Q173 139 179 143 Q184 143 184 149 Q184 152 179 152 L168 152 Q164 152 164 150 Z" fill="#0369A1" />
      <text x="199" y="140" fontSize="10.5" fontWeight="900" fill="#0284C7">WMO</text>
      <text x="199" y="152" fontSize="7.6" fontWeight="700" fill="#475569">ВМО · 1950</text>
      <text x="210" y="175" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0F241D">
        {ru ? 'Погода и климат' : 'Ауа райы · Климат'}
      </text>
      <text x="210" y="188" textAnchor="middle" fontSize="7.1" fill="#475569">
        {ru ? 'Метеорология мира' : 'Метео-бақылау'}
      </text>

      {/* Tile 6: GEF (Global Environment Facility Funding) */}
      <rect x="280" y="117" width="126" height="82" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
      <circle cx="308" cy="145" r="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
      <circle cx="308" cy="145" r="10.5" fill="#0B7A53" />
      <text x="308" y="149.5" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#FEF3C7">$</text>
      <text x="332" y="140" fontSize="10.8" fontWeight="900" fill="#B45309">GEF</text>
      <text x="332" y="152" fontSize="7.6" fontWeight="700" fill="#78350F">ГЭФ · 1991</text>
      <text x="343" y="175" textAnchor="middle" fontSize="8.2" fontWeight="900" fill="#B45309">
        {ru ? 'Фонд грантов ($)' : 'Қаржы / Грант қоры'}
      </text>
      <text x="343" y="188" textAnchor="middle" fontSize="7.1" fill="#475569">
        {ru ? 'Финансы экопроектам' : 'Экожоба қаржыландыру'}
      </text>
    </svg>
  );
}

function artL15T5(ru: boolean): ReactNode {
  const nodes = [
    {
      x: 42,
      above: true,
      year: '1971',
      name: ru ? 'Рамсар' : 'Рамсар',
      topic: ru ? 'Болота' : 'Батпақтар',
      col: '#0284C7',
      bg: '#E0F2FE',
    },
    {
      x: 109,
      above: false,
      year: '1989',
      name: ru ? 'Базель' : 'Базель',
      topic: ru ? 'Опасн. отходы' : 'Қауіпті қалдық',
      col: '#DC2626',
      bg: '#FEE2E2',
    },
    {
      x: 176,
      above: true,
      year: '1992',
      name: ru ? 'Рио' : 'Рио',
      topic: ru ? 'Климат + Био' : 'Климат + Био',
      col: '#0B7A53',
      bg: '#ECFDF5',
    },
    {
      x: 243,
      above: false,
      year: '1994',
      name: 'UNCCD',
      topic: ru ? 'Опустынив.' : 'Шөлейттену',
      col: '#D97706',
      bg: '#FEF3C7',
    },
    {
      x: 310,
      above: true,
      year: '1997',
      name: ru ? 'Киото' : 'Киото',
      topic: ru ? 'Квоты CO₂' : 'CO₂ квотасы',
      col: '#0369A1',
      bg: '#E0F2FE',
    },
    {
      x: 377,
      above: false,
      year: '2015',
      name: ru ? 'Париж' : 'Париж',
      topic: '< 2°C (1,5°)',
      col: '#0F241D',
      bg: '#ECFDF5',
    },
  ];

  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Лента времени 6 ключевых международных конвенций: Рамсар 1971, Базель 1989, Рио 1992, UNCCD 1994, Киото 1997 и Париж 2015'
          : '6 басты халықаралық конвенция хронологиясы: Рамсар 1971, Базель 1989, Рио 1992, UNCCD 1994, Киото 1997 және Париж 2015'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l15-t5-bg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="50%" stopColor="#FAFDFB" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l15-t5-spine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="35%" stopColor="#DC2626" />
          <stop offset="65%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#0B7A53" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l15-t5-bg)" />

      {/* Title */}
      <text x="16" y="20" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? 'Ключевые эко-конвенции (1971–2015)' : 'Негізгі конвенциялар (1971–2015)'}
      </text>
      <rect x="314" y="7" width="92" height="17" rx="8.5" fill="#0F241D" />
      <text x="360" y="18.5" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#A7F3D0">
        {ru ? '6 вех ООН' : '6 басты шарт'}
      </text>

      {/* Main Horizontal Timeline Spine */}
      <line x1="20" y1="112" x2="402" y2="112" stroke="url(#l15-t5-spine)" strokeWidth="4.5" strokeLinecap="round" />
      <polygon points="398,106 408,112 398,118" fill="#0B7A53" />

      {/* 6 Alternating Illustrated Convention Cards */}
      {nodes.map((n, i) => {
        const cardY = n.above ? 32 : 134;
        const stemY1 = n.above ? 104 : 120;
        const stemY2 = n.above ? 90 : 134;
        const cardW = 78;
        const cardX = Math.max(6, Math.min(414 - cardW, n.x - cardW / 2));
        const cx = cardX + cardW / 2;

        return (
          <g key={i}>
            {/* Connector Stem */}
            <line x1={n.x} y1={stemY1} x2={n.x} y2={stemY2} stroke={n.col} strokeWidth="1.6" />
            {/* Spine Node Circle */}
            <circle cx={n.x} cy="112" r="8" fill="#FFFFFF" stroke={n.col} strokeWidth="2.6" />
            <circle cx={n.x} cy="112" r="3" fill={n.col} />

            {/* Card */}
            <rect x={cardX} y={cardY} width={cardW} height="58" rx="8" fill="#FFFFFF" stroke={n.col} strokeWidth="1.3" />
            <rect x={cardX} y={cardY} width={cardW} height="17" rx="8" fill={n.bg} />
            <text x={cx} y={cardY + 11.5} textAnchor="middle" fontSize="8.8" fontWeight="900" fill={n.col}>
              {n.year}
            </text>

            {/* Mini Topic Icon inside card */}
            {i === 0 && (
              <path d={`M${cx - 8} ${cardY + 26} Q${cx} ${cardY + 22} ${cx + 8} ${cardY + 26}`} fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
            )}
            {i === 1 && (
              <rect x={cx - 6} y={cardY + 21} width="12" height="7" rx="1.5" fill="#DC2626" />
            )}
            {i === 2 && (
              <circle cx={cx} cy={cardY + 25} r="4.5" fill="#10B981" />
            )}
            {i === 3 && (
              <path d={`M${cx - 9} ${cardY + 28} Q${cx} ${cardY + 20} ${cx + 9} ${cardY + 28} Z`} fill="#D97706" />
            )}
            {i === 4 && (
              <rect x={cx - 10} y={cardY + 20} width="20" height="8" rx="4" fill="#0369A1" />
            )}
            {i === 5 && (
              <rect x={cx - 8} y={cardY + 22} width="16" height="5" rx="2.5" fill="#DC2626" />
            )}

            <text x={cx} y={cardY + 41} textAnchor="middle" fontSize="8.6" fontWeight="800" fill="#0F241D">
              {n.name}
            </text>
            <text x={cx} y={cardY + 52.5} textAnchor="middle" fontSize="7.3" fontWeight="700" fill={n.col}>
              {n.topic}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function artL15T6(ru: boolean): ReactNode {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-full block"
      role="img"
      aria-label={
        ru
          ? 'Карта 4 трансграничных рек Казахстана (Жайык, Сырдарья, Или, Иртыш), Кокаральская плотина Северного Арала и спутник ГИС'
          : 'Қазақстанның 4 трансшекаралық өзені (Жайық, Сырдария, Іле, Ертіс), Солтүстік Арал Көкарал бөгеті және ГАЖ спутнигі'
      }
      style={{ fontFamily: FONT }}
    >
      <defs>
        <linearGradient id="l15-t6-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="l15-t6-radar" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      <rect width="420" height="210" fill="url(#l15-t6-bg)" />

      {/* Title */}
      <text x="16" y="20" fontSize="11" fontWeight="800" fill="#0F241D">
        {ru ? '4 трансграничные реки · Арал · ГИС' : '4 трансшекаралық өзен · Арал · ГАЖ'}
      </text>

      {/* Stylized Kazakhstan Map Silhouette */}
      <path
        d="M24 106 L44 76 L92 70 L132 48 L192 44 L244 56 L296 52 L334 72 L352 104 L330 138 L296 156 L248 166 L202 184 L166 160 L114 156 L82 176 L46 164 L32 134 Z"
        fill="#FFFFFF"
        stroke="#0B7A53"
        strokeWidth="1.8"
        strokeDasharray="6 3"
        strokeLinejoin="round"
      />

      {/* GIS Satellite Scanning Radar Cone from Top-Right */}
      <polygon points="368,46 210,124 294,148" fill="url(#l15-t6-radar)" />

      {/* 1. ZHAIYK / URAL RIVER (West -> Caspian) */}
      <ellipse cx="44" cy="148" rx="14" ry="22" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1" />
      <path d="M58 40 C58 72, 54 96, 48 128" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="44,122 48,131 53,122" fill="#0284C7" />
      <rect x="14" y="42" width="60" height="16" rx="8" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="44" y="53" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0369A1">
        {ru ? '1. Жайык' : '1. Жайық'}
      </text>

      {/* 2. SYRDARYA RIVER + NORTH ARAL SAVED BY KOKARAL DAM (2005) */}
      {/* Pale Dry South Aral */}
      <ellipse cx="122" cy="154" rx="14" ry="9" fill="#FDE68A" stroke="#D97706" strokeWidth="1" strokeDasharray="2 2" />
      {/* Revived Bright Blue North Aral */}
      <ellipse cx="126" cy="134" rx="16" ry="9" fill="#0284C7" stroke="#E0F2FE" strokeWidth="1.2" />
      {/* Kokaral Dam Wall Between North & South Aral */}
      <line x1="111" y1="144" x2="141" y2="144" stroke="#0F241D" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="113" y1="144" x2="139" y2="144" stroke="#FBBF24" strokeWidth="1.4" strokeDasharray="3 2" />
      {/* Syrdarya Flowing NW into North Aral */}
      <path d="M196 192 C178 172, 160 156, 140 138" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="138,143 136,134 145,137" fill="#0284C7" />
      <rect x="86" y="106" width="84" height="16" rx="8" fill="#0F241D" />
      <text x="128" y="117" textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#FDE68A">
        {ru ? 'Кокарал (2005) ★' : 'Көкарал (2005) ★'}
      </text>
      <rect x="132" y="182" width="76" height="16" rx="8" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="170" y="193" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0369A1">
        {ru ? '2. Сырдарья' : '2. Сырдария'}
      </text>

      {/* 3. ILI RIVER -> LAKE BALKHASH (SE from China) */}
      <path d="M236 130 Q260 120 282 132" fill="none" stroke="#0284C7" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M358 148 C332 146, 304 144, 276 134" fill="none" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="282,131 273,133 279,139" fill="#0369A1" />
      <rect x="292" y="156" width="60" height="16" rx="8" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="322" y="167" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0369A1">
        {ru ? '3. Или' : '3. Іле'}
      </text>

      {/* 4. IRTYSH RIVER (NE Transboundary Flow) */}
      <path d="M342 98 C314 90, 282 70, 246 36" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="244,42 243,33 252,37" fill="#0284C7" />
      <rect x="220" y="64" width="66" height="16" rx="8" fill="#E0F2FE" stroke="#0369A1" strokeWidth="0.9" />
      <text x="253" y="75" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#0369A1">
        {ru ? '4. Иртыш' : '4. Ертіс'}
      </text>

      {/* Orbiting GIS Satellite (Top-Right) */}
      <g transform="translate(368, 42) rotate(-25)">
        {/* Solar Wings */}
        <rect x="-32" y="-7" width="22" height="14" rx="2" fill="#0369A1" stroke="#BAE6FD" strokeWidth="1" />
        <rect x="10" y="-7" width="22" height="14" rx="2" fill="#0369A1" stroke="#BAE6FD" strokeWidth="1" />
        <line x1="-21" y1="-7" x2="-21" y2="7" stroke="#BAE6FD" strokeWidth="0.8" />
        <line x1="21" y1="-7" x2="21" y2="7" stroke="#BAE6FD" strokeWidth="0.8" />
        {/* Core Body */}
        <rect x="-10" y="-9" width="20" height="18" rx="3" fill="#0F241D" stroke="#10B981" strokeWidth="1.4" />
        {/* Dish Antenna */}
        <path d="M-5 9 Q0 16 5 9" fill="none" stroke="#D97706" strokeWidth="2" />
      </g>
      <rect x="334" y="68" width="76" height="24" rx="7" fill="#0B7A53" />
      <text x="372" y="79" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">
        {ru ? 'ГИС / GIS' : 'ГАЖ / GIS'}
      </text>
      <text x="372" y="89" textAnchor="middle" fontSize="6.7" fill="#A7F3D0">
        {ru ? 'Спутники · 1963' : 'Спутник · 1963'}
      </text>

      {/* Bottom Compact Summary Pill */}
      <rect x="218" y="182" width="190" height="20" rx="7" fill="#0F241D" />
      <text x="313" y="195" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#A7F3D0">
        {ru ? 'Северный Арал спасён · Договоры с соседями' : 'Солтүстік Арал құтқарылды · Көршілермен келісім'}
      </text>
    </svg>
  );
}

const ART_MAP: Record<string, ArtFn> = {
  'l11-t1': artL11T1,
  'l11-t2': artL11T2,
  'l11-t3': artL11T3,
  'l11-t4': artL11T4,
  'l11-t5': artL11T5,
  'l12-t1': artL12T1,
  'l12-t2': artL12T2,
  'l12-t3': artL12T3,
  'l12-t4': artL12T4,
  'l12-t5': artL12T5,
  'l13-t1': artL13T1,
  'l13-t2': artL13T2,
  'l13-t3': artL13T3,
  'l13-t4': artL13T4,
  'l13-t5': artL13T5,
  'l13-t6': artL13T6,
  'l14-t1': artL14T1,
  'l14-t2': artL14T2,
  'l14-t3': artL14T3,
  'l14-t4': artL14T4,
  'l14-t5': artL14T5,
  'l14-t6': artL14T6,
  'l15-t1': artL15T1,
  'l15-t2': artL15T2,
  'l15-t3': artL15T3,
  'l15-t4': artL15T4,
  'l15-t5': artL15T5,
  'l15-t6': artL15T6,
};

export function renderTermArtPart3(termId: string, lang: StudyLang): ReactNode | null {
  const fn = ART_MAP[termId];
  return fn ? fn(lang === 'ru') : null;
}
