import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EquipmentExplorer } from '@/components/equipment/EquipmentExplorer';
import { CTABanner } from '@/components/sections/CTABanner';
import { getService } from '@/lib/data/services';
import { ArrowRight, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const service = getService('equipment-for-sale')!;

export const metadata: Metadata = {
  title: service.title,
  description: service.summary,
};

export default function EquipmentForSalePage() {
  return (
    <>
      <PageHero
        eyebrow={service.title}
        title={service.headline}
        description={service.summary}
        crumbs={[{ label: 'Services', href: '/services' }, { label: service.title }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-4 text-base leading-relaxed text-gray-mid">
            {service.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-gray-fog py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Current listings"
            title="Browse available equipment"
            description="Search and filter our current plant and parts. Prices are in Papua New Guinea Kina (K). Click any listing for details."
            className="mb-10"
          />
          <EquipmentExplorer />
        </Container>
      </section>

      {/* Equipment Sales Division promo */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <ScrollReveal className="relative overflow-hidden rounded-3xl border border-navy-100 bg-gray-fog p-8 sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                  <Wrench className="h-3.5 w-3.5" aria-hidden />
                  Equipment Sales Division
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                  Looking for something specific?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-gray-mid">
                  Our Equipment Sales Division carries assorted buckets, hydraulic cylinders, parts, culverts and more
                  beyond the listings above. Tell us what you need and we&apos;ll source it.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button href="/contact" variant="primary">
                    Enquire now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button href="/services/machinery-hire" variant="outline">
                    Prefer to hire?
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {['Dozers', 'Excavators', 'Rollers', 'Trucks', 'Pumps', 'Parts'].map((t) => (
                  <div
                    key={t}
                    className="rounded-xl border border-navy-100 bg-white px-3 py-4 text-center text-sm font-semibold text-navy"
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      <div className="py-12">
        <CTABanner />
      </div>
    </>
  );
}
