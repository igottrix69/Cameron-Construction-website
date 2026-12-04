import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  onDark?: boolean;
  className?: string;
  withText?: boolean;
  href?: string | null;
};

export function LogoMark({ frame = '#1B2D4F', className }: { frame?: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      role="img"
      aria-label="Cameron Construction Services"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Navy chevron frame */}
      <polygon points="16,14 42,14 42,114 16,114 4,64" fill={frame} />
      <polygon points="34,14 108,14 90,40 34,40" fill={frame} />
      <polygon points="34,88 108,88 90,114 34,114" fill={frame} />
      {/* Cyan + orange accent stripes */}
      <polygon points="54,49 106,49 95,66 43,66" fill="#3FA9D6" />
      <polygon points="43,71 95,71 106,88 54,88" fill="#E8582A" />
    </svg>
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
          <span className="mt-0.5 font-display text-[0.7rem] font-bold uppercase tracking-[0.35em] text-orange">
            Services
          </span>
        </span>
      )}
    </span>
  );

  if (href === null) return content;
  return (
    <Link href={href} aria-label="Cameron Construction Services — home" className="inline-flex">
      {content}
    </Link>
  );
}
