import { CheckCircle2 } from 'lucide-react';
import { StaggerGroup, StaggerItem } from './ScrollReveal';
import { cn } from '@/lib/utils';

export function CheckList({
  items,
  columns = 1,
  onDark = false,
}: {
  items: string[];
  columns?: 1 | 2;
  onDark?: boolean;
}) {
  return (
    <StaggerGroup className={cn('grid gap-x-8 gap-y-3', columns === 2 && 'sm:grid-cols-2')}>
      {items.map((item) => (
        <StaggerItem key={item} className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky" aria-hidden />
          <span className={cn('text-sm leading-relaxed', onDark ? 'text-navy-100' : 'text-navy')}>{item}</span>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
