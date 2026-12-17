import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  onDark?: boolean;
  className?: string;
  withText?: boolean;
  href?: string | null;
};

// The official Cameron Construction emblem (white mark, transparent background).
// `frame` is kept for call-site API compatibility; the artwork is the supplied
// white emblem, used throughout on dark backgrounds.
export function LogoMark({ frame, className }: { frame?: string; className?: string }) {
  void frame;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/cc-emblem.png"
      alt=""
      aria-hidden
      draggable={false}
      className={cn('object-contain', className)}
    />
  );
}

export function Logo({ onDark = false, className, withText = true, href = '/' }: LogoProps) {
  const frame = onDark ? '#FFFFFF' : '#1B2D4F';
  const textMain = onDark ? 'text-white' : 'text-navy';

  const content = (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <LogoMark frame={frame} className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
      {withText && (
        <span className="flex flex-col leading-none">
          <span className={cn('font-display text-base font-extrabold tracking-tight sm:text-lg', textMain)}>
            CAMERON CONSTRUCTION
          </span>
          <span className="mt-0.5 font-display text-xs font-bold uppercase tracking-[0.35em] text-orange">
            Services
          </span>
        </span>
      )}
    </span>
  );

  if (href === null) return content;
  return (
    <Link href={href} aria-label="Cameron Construction Services — home" className="inline-flex min-h-[44px] items-center">
      {content}
    </Link>
  );
}
