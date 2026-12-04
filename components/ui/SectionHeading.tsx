import { cn } from '@/lib/utils';
import { ScrollReveal } from './ScrollReveal';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  onDark = false,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  onDark?: boolean;
  className?: string;
}) {
  return (
    <ScrollReveal
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <span className={cn('eyebrow', align === 'center' && 'justify-center')}>
          <span className="h-px w-6 bg-orange" aria-hidden />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.6rem]',
          onDark ? 'text-white' : 'text-navy',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-5 text-lg leading-relaxed text-pretty',
            onDark ? 'text-navy-100' : 'text-gray-mid',
          )}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
