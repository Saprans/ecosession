import { useState } from 'react';

export type StickerId =
  | 'chibi-wave'
  | 'happy-cat'
  | 'pudding-shake'
  | 'angry-cat'
  | 'speed-watch'
  | 'facepalm';

interface StickerVideoProps {
  id: StickerId;
  alt: string;
  className?: string;
  rounded?: string;
}

/**
 * Lightweight, universally compatible animated sticker player.
 * Uses H.264 MP4 first (hardware-decoded 24-30 FPS on iOS Safari, Android, and Desktop)
 * with VP9 WebM fallback and cache-busted URLs so updated smooth encodes load immediately.
 */
const STICKER_MEDIA_VER = '24fps';

export function StickerVideo({
  id,
  alt,
  className = 'w-20 h-20',
  rounded = 'rounded-2xl',
}: StickerVideoProps) {
  const [errored, setErrored] = useState(false);

  if (errored) return null;

  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-label={alt}
      onError={() => setErrored(true)}
      className={`object-cover select-none pointer-events-none bg-[#ECFDF5] ${rounded} ${className}`}
    >
      <source src={`/media/stickers/${id}.mp4?v=${STICKER_MEDIA_VER}`} type="video/mp4" />
      <source
        src={`/media/stickers/${id}.webm?v=${STICKER_MEDIA_VER}`}
        type="video/webm"
        onError={() => setErrored(true)}
      />
    </video>
  );
}
