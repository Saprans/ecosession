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
 * Uses dual WebM + H.264 MP4 sources with muted/loop/playsInline so every sticker
 * animates smoothly on iOS Safari, Android Chrome, and Desktop without wasting bandwidth
 * (only fetched when mounted).
 */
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
      preload="metadata"
      aria-label={alt}
      onError={() => setErrored(true)}
      className={`object-cover select-none pointer-events-none bg-[#ECFDF5] ${rounded} ${className}`}
    >
      <source src={`/media/stickers/${id}.webm`} type="video/webm" />
      <source src={`/media/stickers/${id}.mp4`} type="video/mp4" />
    </video>
  );
}
