import { Container } from '@/components/ui/Container';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { StaggerGroup, StaggerItem } from '@/components/ui/ScrollReveal';
import { stats } from '@/lib/data/content';
import { cn } from '@/lib/utils';

export function StatStrip({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <section className={cn(onDark ? 'bg-navy-900' : 'bg-white', className)}>
      <Container className="py-14">
        <StaggerGroup className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem
              key={s.label}
              className={cn(
                'rounded-2xl border p-6 text-center',
                onDark ? 'border-white/10 bg-white/[0.03]' : 'border-navy-100 bg-gray-fog',
              )}
            >
              <div className={cn('font-display text-4xl font-extrabold tracking-tight sm:text-5xl', onDark ? 'text-white' : 'text-navy')}>
                <AnimatedCounter
                  value={s.value}
                  suffix={s.suffix}
                  plainYear={'format' in s && s.format === 'year'}
                />
              </div>
              <p className={cn('mt-2 text-sm font-medium', onDark ? 'text-navy-100' : 'text-gray-mid')}>
                {s.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
