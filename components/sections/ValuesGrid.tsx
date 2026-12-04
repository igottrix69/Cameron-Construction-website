import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StaggerGroup, StaggerItem } from '@/components/ui/ScrollReveal';
import type { Value } from '@/lib/data/content';
import { cn } from '@/lib/utils';

export function ValuesGrid({
  values,
  eyebrow = 'Our Values',
  title = 'The principles behind our work',
  description,
  onDark = false,
}: {
  values: Value[];
  eyebrow?: string;
  title?: string;
  description?: string;
  onDark?: boolean;
}) {
  return (
    <section className={cn('py-20 sm:py-24', onDark ? 'bg-navy-950' : 'bg-white')}>
      <Container>
        <SectionHeading align="center" onDark={onDark} eyebrow={eyebrow} title={title} description={description} />
        <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <StaggerItem
              key={v.title + i}
              className={cn(
                'group relative overflow-hidden rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1',
                onDark
                  ? 'border-white/10 bg-white/[0.04] hover:border-sky/40'
                  : 'border-navy-100 bg-gray-fog hover:border-orange/30 hover:bg-white hover:shadow-card-hover',
              )}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-white transition-colors group-hover:bg-orange">
                <v.icon className="h-7 w-7" aria-hidden />
              </span>
              <h3 className={cn('mt-5 font-display text-xl font-bold', onDark ? 'text-white' : 'text-navy')}>
                {v.title}
              </h3>
              <p className={cn('mt-3 text-sm leading-relaxed', onDark ? 'text-navy-100' : 'text-gray-mid')}>
                {v.body}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
