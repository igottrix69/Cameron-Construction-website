import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { photos } from '@/lib/data/images';

const points = [
  'Structures, policies and procedures set by our board and management',
  'Operations conducted safely and efficiently',
  'No compromise on output quality or environmental guidelines',
];

export function QualitySection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal direction="right">
            <span className="eyebrow">
              <span className="h-px w-6 bg-orange" aria-hidden />
              Quality & Safety
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-4xl">
              We have a genuine commitment to quality and safety
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-mid">
              At Cameron Construction, we have in place structures, policies and procedures developed by our
              board of directors and management team to ensure that operations are conducted safely and
              efficiently, without compromising output quality or environmental guidelines.
            </p>
            <ul className="mt-6 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-navy">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky" aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="/about" variant="secondary">
                Learn More
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-card-hover">
              <div
                className="photo-bg aspect-[4/3] w-full"
                style={{ backgroundImage: `url('${photos.quality}')` }}
                role="img"
                aria-label="Construction site illustrating safety-first operations"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy-900/70 via-navy-900/10 to-transparent" aria-hidden />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-orange px-6 py-5 text-white shadow-card-hover sm:block">
              <div className="font-display text-3xl font-extrabold leading-none">Safety</div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-white/90">
                Our top priority
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
