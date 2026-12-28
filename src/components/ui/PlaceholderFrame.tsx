import { Camera, Film } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PlaceholderFrameProps {
  label: string;
  sublabel?: string;
  src?: string | null;
  alt?: string;
  variant?: 'warm' | 'peach' | 'stone' | 'dark' | 'editorial';
  mediaType?: 'photo' | 'film';
  className?: string;
  eager?: boolean;
  hideCenterLabel?: boolean;
  showTempBadge?: boolean;
}

const VARIANT_CLASSES: Record<NonNullable<PlaceholderFrameProps['variant']>, string> = {
  warm: 'bg-gradient-to-br from-[#ede3d8] via-[#dfd0c0] to-[#c9b39d] text-[#2b221c]',
  peach: 'bg-gradient-to-br from-[#f7d9c6] via-[#e9bda2] to-[#c88d6b] text-[#241813]',
  stone: 'bg-gradient-to-br from-[#ece8e6] via-[#dbd5d1] to-[#c2bab4] text-[#171717]',
  dark: 'bg-gradient-to-br from-[#2a211d] via-[#1c1614] to-[#120e0d] text-[#f7e7dc]',
  editorial: 'bg-gradient-to-b from-[#f0eeea] via-[#e4ddd5] to-[#cfc4b8] text-[#171717]',
};

export function PlaceholderFrame({
  label,
  sublabel = 'Client Photography Slot',
  src,
  alt,
  variant = 'warm',
  mediaType = 'photo',
  className,
  eager = false,
  hideCenterLabel = false,
  showTempBadge = false,
}: PlaceholderFrameProps) {
  if (src) {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <img
          src={src}
          alt={alt || label}
          loading={eager ? 'eager' : 'lazy'}
          className={cn('h-full w-full object-cover', className)}
        />
        {showTempBadge && (
          <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-black/55 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm">
            Temp Demo
          </span>
        )}
      </div>
    );
  }

  const Icon = mediaType === 'film' ? Film : Camera;

  return (
    <div
      className={cn(
        'relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-5 text-center select-none',
        VARIANT_CLASSES[variant],
        className,
      )}
      role="img"
      aria-label={alt || label}
    >
      {/* Subtle editorial crosshair / architectural framing lines */}
      <div className="pointer-events-none absolute inset-3 border border-current/15" />
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current/[0.06]" />
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current/[0.06]" />

      {!hideCenterLabel && (
        <div className="relative z-10 flex max-w-[260px] flex-col items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-current/25 bg-white/20 backdrop-blur-sm">
            <Icon className="h-4 w-4 opacity-80" strokeWidth={1.6} />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">
            {sublabel}
          </span>
          <span className="font-serif text-sm font-medium leading-snug opacity-90 sm:text-base">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
