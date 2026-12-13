import { useEffect, useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeIllustrationProps {
  src: string;
  alt: string;
  caption?: string;
  crop?: 'cover' | 'square-center';
  className?: string;
}

export function SafeIllustration({
  src,
  alt,
  caption,
  crop = 'cover',
  className = '',
}: SafeIllustrationProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <figure className={`overflow-hidden rounded-xl border border-[#DCE5E0] bg-[#EDF2F0] ${className}`}>
      <div className="relative w-full h-full overflow-hidden">
        {failed ? (
          <div className="flex h-full min-h-[200px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EDF2F0] via-[#E2ECE7] to-[#D5E4DC] p-6 text-center text-[#355246]">
            <Layers className="h-8 w-8 text-[#0B7A53]" aria-hidden="true" />
            <p className="text-sm font-medium">{alt}</p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ${
              crop === 'square-center' ? 'scale-[1.42] object-center' : 'object-center'
            }`}
          />
        )}
      </div>
      {caption && (
        <figcaption className="border-t border-[#DCE5E0] bg-white px-4 py-2.5 text-xs text-[#4A5F57]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
