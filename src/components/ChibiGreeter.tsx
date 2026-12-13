import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { StudyLang } from '../types/ecology';
import { StickerVideo } from './ui/StickerVideo';

interface ChibiGreeterProps {
  userId: string;
  displayName: string;
  lang: StudyLang;
  onShown?: (isFirstVisit: boolean) => void;
}

const SPOTS = [
  'bottom-20 md:bottom-6 right-3 sm:right-6',
  'bottom-20 md:bottom-6 left-3 sm:left-6',
  'top-16 md:top-28 right-3 sm:right-6',
  'bottom-36 md:bottom-24 right-3 sm:right-8',
] as const;

const RETURN_PHRASES_KZ = [
  'Сәлем! Қайта оралдың ба? Бүгін кемі 2 дәріс жабайық 👋',
  'Экология оңай ғой — бастысы 13 тұзаққа түспе! 🌿',
  'Сессиядан қорықпа, бірге бәрін жаттап тастаймыз ✨',
  'Қиын термин кездессе — суретіне қара, бірден еске түседі! 💡',
];

const RETURN_PHRASES_RU = [
  'Привет! С возвращением — давай сегодня закроем пару лекций 👋',
  'Экология не страшная — главное не попасться на 13 ловушек! 🌿',
  'Сессия в кармане, просто двигайся шаг за шагом ✨',
  'Если термин сложный — смотри схему рядом, запомнится мигом! 💡',
];

/**
 * Cute waving chibi catgirl mascot.
 * - First visit after account login: 100% appearance chance in a random non-blocking screen spot.
 * - Subsequent page reloads / visits: 25% random appearance chance in a random spot.
 */
export function ChibiGreeter({ userId, displayName, lang, onShown }: ChibiGreeterProps) {
  const [state, setState] = useState<{
    visible: boolean;
    spotClass: string;
    isFirst: boolean;
    phraseIdx: number;
  }>(() => {
    if (typeof window === 'undefined') {
      return { visible: false, spotClass: SPOTS[0], isFirst: false, phraseIdx: 0 };
    }
    const key = `ecosess_chibi_seen_${userId}`;
    let seenBefore = false;
    try {
      seenBefore = window.localStorage.getItem(key) === '1';
      if (!seenBefore) {
        window.localStorage.setItem(key, '1');
      }
    } catch {
      // ignore storage errors
    }

    const shouldAppear = !seenBefore || Math.random() < 0.25;
    const spotClass = SPOTS[Math.floor(Math.random() * SPOTS.length)];
    const phraseIdx = Math.floor(Math.random() * RETURN_PHRASES_KZ.length);
    return {
      visible: shouldAppear,
      spotClass,
      isFirst: !seenBefore,
      phraseIdx,
    };
  });

  // Report appearance once to sticker telemetry (guarded against React StrictMode double-effect)
  const reportedRef = useRef(false);
  useEffect(() => {
    if (state.visible && !reportedRef.current) {
      reportedRef.current = true;
      onShown?.(state.isFirst);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Gently auto-dismiss after 14 seconds so she never permanently obscures UI
  useEffect(() => {
    if (!state.visible) return;
    const timer = window.setTimeout(() => {
      setState((prev) => ({ ...prev, visible: false }));
    }, 14_000);
    return () => window.clearTimeout(timer);
  }, [state.visible]);

  const firstName = displayName.split(' ')[0] || displayName;
  const greeting = state.isFirst
    ? lang === 'ru'
      ? `Привет, ${firstName}! Добро пожаловать в ЭкоСессию — закроем сессию легко 👋✨`
      : `Сәлем, ${firstName}! ЭкоСессияға қош келдің — сессияны бірге оңай жабамыз 👋✨`
    : lang === 'ru'
      ? RETURN_PHRASES_RU[state.phraseIdx]
      : RETURN_PHRASES_KZ[state.phraseIdx];

  return (
    <AnimatePresence>
      {state.visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.82, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className={`fixed z-40 max-w-[270px] sm:max-w-[300px] ${state.spotClass}`}
        >
          <div className="relative rounded-2xl border-2 border-[#0B7A53]/35 bg-white/95 backdrop-blur-md p-2.5 pr-3 shadow-xl shadow-emerald-950/15 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setState((prev) => ({ ...prev, visible: false }))}
              aria-label={lang === 'ru' ? 'Скрыть приветствие' : 'Жабу'}
              className="absolute -top-2 -right-2 h-6 w-6 rounded-full border border-[#DCE5E0] bg-white text-[#4A5F57] hover:text-[#0F241D] hover:bg-[#F7F9F8] shadow-xs flex items-center justify-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <StickerVideo
              id="chibi-wave"
              alt="Приветствие ЭкоСессии"
              className="w-16 h-16 shrink-0 border border-emerald-200/80"
              rounded="rounded-xl"
            />

            <div className="min-w-0 space-y-0.5">
              <div className="text-[10px] font-extrabold uppercase tracking-wide text-[#0B7A53]">
                {state.isFirst
                  ? lang === 'ru'
                    ? 'Добро пожаловать!'
                    : 'Қош келдің!'
                  : lang === 'ru'
                    ? 'ЭкоСессия на связи'
                    : 'ЭкоСессия сәлем жолдады'}
              </div>
              <p className="text-[11.5px] sm:text-xs font-bold text-[#0F241D] leading-snug">
                {greeting}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
