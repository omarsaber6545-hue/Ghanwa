import { useState } from 'react';
import { Music } from 'lucide-react';

interface SongCoverProps {
  src?: string;
  title: string;
  className?: string;
  eager?: boolean;
}

export function SongCover({
  src,
  title,
  className = '',
  eager = false,
}: SongCoverProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const showImage = Boolean(src && src.trim().length > 0 && failedSrc !== src);

  return (
    <div
      className={`relative aspect-square w-full overflow-hidden bg-gradient-to-br from-[#121d35] via-[#0c1426] to-[#080d1a] ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={`غلاف أغنية ${title}`}
          referrerPolicy="no-referrer"
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setFailedSrc(src ?? null)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center text-[#6BABE9]/45"
        >
          <Music className="h-12 w-12 stroke-[1.5]" />
        </div>
      )}
    </div>
  );
}
