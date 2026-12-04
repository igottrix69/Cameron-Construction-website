import { Leaf } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { LogoMark } from '@/components/brand/Logo';
import { environmentParagraphs } from '@/lib/data/content';
import { photos } from '@/lib/data/images';

export function EnvironmentSection() {
  return (
    <section className="overflow-hidden bg-gray-fog">
      <div className="grid lg:grid-cols-2">
        {/* Visual side */}
        <div className="relative min-h-[320px] overflow-hidden lg:min-h-full">
          <div
            className="photo-bg absolute inset-0"
            style={{ backgroundImage: `url('${photos.environment}')` }}
            role="img"
            aria-label="Lush Papua New Guinea rainforest"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/50 to-navy-900/40" aria-hidden />
          <div className="pointer-events-none absolute right-6 top-6 opacity-20" aria-hidden>
            <LogoMark frame="#FFFFFF" className="h-40 w-40" />
          </div>
          <div className="absolute inset-x-0 bottom-0 p-8 sm:p-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky">
              <Leaf className="h-3.5 w-3.5" aria-hidden />
              Preserving the Environment
            </span>
          </div>
        </div>

        {/* Text side */}
        <div className="flex items-center bg-white px-6 py-16 sm:px-12 lg:px-16">
          <ScrollReveal>
            <span className="eyebrow">
              <span className="h-px w-6 bg-orange" aria-hidden />
              Responsibility
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold leading-[1.15] tracking-tight text-navy sm:text-3xl">
              Cameron Construction is committed to preserving and maintaining the existing environment for all
              stakeholders.
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-gray-mid sm:text-base">
              {environmentParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
