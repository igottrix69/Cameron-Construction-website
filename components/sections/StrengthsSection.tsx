import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StaggerGroup, StaggerItem } from '@/components/ui/ScrollReveal';
import { strengths } from '@/lib/data/content';

export function StrengthsSection() {
  return (
    <section className="relative overflow-hidden bg-navy-gradient py-20 sm:py-24">
      <div className="absolute inset-0 bp-grid-dark opacity-50" aria-hidden />
      <div className="absolute inset-0 topo" aria-hidden />
      <Container className="relative">
        <SectionHeading
          onDark
          eyebrow="Why Cameron Construction"
          title="Strengths that deliver results"
          description="Decades of experience, owned equipment and genuine engineering depth — the foundations of work that lasts."
        />
        <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2">
          {strengths.map((s) => (
            <StaggerItem
              key={s.title}
              className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-300 hover:border-sky/40 hover:bg-white/[0.07]"
            >
              <div className="flex items-start gap-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-sky/15 text-sky transition-colors group-hover:bg-orange group-hover:text-white">
                  <s.icon className="h-7 w-7" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-100">{s.body}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
