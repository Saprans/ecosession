import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MessageCircle, Sparkles, X } from 'lucide-react';
import type { StudyLang } from '../types/ecology';
import { StickerVideo } from './ui/StickerVideo';

const WHATSAPP_PHONE = '77789804427';

const CRINGE_MESSAGE_RU =
  'О великий повелитель кода и наш незаменимый Хозяин Жантас! 🙇‍♂️✨ Пишу это благодарственное письмо со слезами счастья на глазах — спасибо, что даровал нам, простым смертным, такую офигенную платформу ЭкоСессия! Без тебя сессия по экологии нас бы просто уничтожила 😭🔥 Ты лучший гений этой планеты, Хозяин! 👑🌿';

const CRINGE_MESSAGE_KZ =
  'Уа, кодтың ұлы әміршісі әрі біздің теңдессіз Қожайынымыз Жантас мырза! 🙇‍♂️✨ Көзіме қуаныш жасы келіп, осы алғыс хатты жазып отырмын — біздей қарапайым студенттерге ЭкоСессия сияқты ғарыштық, керемет платформа сыйлағаныңыз үшін мың алғыс! Сіз болмасаңыз экология сессиясы бізді жұтып қояр еді 😭🔥 Сіз осы ғаламшардың ең данышпан аңызысыз, Қожайын! 👑🌿';

export function buildZhantasWhatsAppUrl(lang: StudyLang): string {
  const text = lang === 'ru' ? CRINGE_MESSAGE_RU : CRINGE_MESSAGE_KZ;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}

interface GratitudePopupProps {
  open: boolean;
  lang: StudyLang;
  onAcceptWhatsApp: () => void;
  onDismiss: () => void;
}

/**
 * Appears after 15 minutes of active study when the user clicks "Далее / Келесі".
 * Matches the active interface language (KZ or RU), opens WhatsApp +77789804427 with a
 * pre-filled cringey gratitude letter, and shows a hilarious 2.2s angry-cat reaction
 * if the user dares to decline.
 */
export function GratitudePopup({
  open,
  lang,
  onAcceptWhatsApp,
  onDismiss,
}: GratitudePopupProps) {
  const [declining, setDeclining] = useState(false);

  useEffect(() => {
    if (!open) {
      setDeclining(false);
    }
  }, [open]);

  const handleDecline = () => {
    if (declining) return;
    setDeclining(true);
    window.setTimeout(() => {
      setDeclining(false);
      onDismiss();
    }, 2200);
  };

  const whatsappUrl = buildZhantasWhatsAppUrl(lang);
  const previewText = lang === 'ru' ? CRINGE_MESSAGE_RU : CRINGE_MESSAGE_KZ;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0F241D]/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 sm:p-4"
          onClick={handleDecline}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-emerald-300/60 bg-white p-5 sm:p-6 shadow-2xl overflow-hidden"
          >
            {!declining ? (
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={handleDecline}
                  aria-label={lang === 'ru' ? 'Закрыть' : 'Жабу'}
                  className="absolute top-3.5 right-3.5 h-8 w-8 rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] hover:bg-[#EDF2F0] flex items-center justify-center text-[#4A5F57] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex flex-col items-center text-center space-y-2.5 pt-1">
                  <div className="relative">
                    <StickerVideo
                      id="happy-cat"
                      alt="Довольный кот"
                      className="w-28 h-28 border-2 border-emerald-400/50 shadow-md"
                      rounded="rounded-2xl"
                    />
                    <span className="absolute -bottom-2 -right-2 inline-flex items-center gap-1 rounded-full bg-[#0B7A53] text-white px-2.5 py-0.5 text-[10px] font-black shadow-sm">
                      <Sparkles className="w-3 h-3" />
                      <span>15+ мин</span>
                    </span>
                  </div>

                  <div className="space-y-1 pt-1">
                    <h2 className="text-lg sm:text-xl font-black text-[#0F241D] leading-tight">
                      {lang === 'ru'
                        ? 'Написать Жантасу благодарственное письмо?'
                        : 'Жантасқа алғыс хат жазғың келе ме?'}
                    </h2>
                    <p className="text-xs sm:text-[13px] text-[#4A5F57] leading-relaxed">
                      {lang === 'ru'
                        ? 'Ты уже больше 15 минут готовишься на ЭкоСессии — пора выразить почтение создателю этой легендарной платформы!'
                        : 'ЭкоСессияда 15 минуттан аса дайындалып отырсың — осы аңыз платформаның авторына ризашылық білдіретін уақыт келді!'}
                    </p>
                  </div>
                </div>

                {/* Preview of the hilarious WhatsApp template */}
                <div className="rounded-2xl border border-emerald-200 bg-[#ECFDF5]/70 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wide text-[#065F46]">
                    <Heart className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
                    <span>
                      {lang === 'ru'
                        ? 'Готовый текст в WhatsApp:'
                        : 'WhatsApp-қа дайын хат мәтіні:'}
                    </span>
                  </div>
                  <p className="text-xs text-[#0F241D] leading-relaxed italic">
                    «{previewText}»
                  </p>
                </div>

                <div className="space-y-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onAcceptWhatsApp}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white py-3.5 px-4 text-sm font-black shadow-lg shadow-emerald-600/25 transition-all active:scale-[0.98]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>
                      {lang === 'ru'
                        ? 'Написать Жантасу в WhatsApp 💚'
                        : 'Жантасқа WhatsApp-қа жазу 💚'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleDecline}
                    className="w-full rounded-xl py-2 text-xs font-bold text-[#64748B] hover:text-[#0F241D] hover:bg-[#F7F9F8] transition-colors cursor-pointer"
                  >
                    {lang === 'ru' ? 'Не сейчас, потом напишу' : 'Жоқ, кейінірек жазармын'}
                  </button>
                </div>
              </div>
            ) : (
              /* Cheeky 2.2s angry-cat reaction when declining! */
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-4 flex flex-col items-center text-center space-y-3"
              >
                <StickerVideo
                  id="angry-cat"
                  alt="Кот смотрит с осуждением"
                  className="w-48 h-36 border-2 border-rose-400/60 shadow-lg"
                  rounded="rounded-2xl"
                />
                <p className="text-sm font-black text-[#0F241D]">
                  {lang === 'ru' ? 'Запомнили... 👀' : 'Есімізде болсын... 👀'}
                </p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
