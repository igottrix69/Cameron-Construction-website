import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal, StaggerGroup, StaggerItem } from '@/components/ui/ScrollReveal';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { CTABanner } from '@/components/sections/CTABanner';
import { featuredServices } from '@/lib/data/content';
import { Handshake, Eye, Hammer, Users2, ShieldCheck, Leaf, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Machinery hire, equipment sales, labour hire, construction, aggregate and concrete solutions — built on trust, transparency and hard work.',
};

const principles = [
  { icon: Handshake, title: 'Trust', body: 'Mutual trust that every project will be completed within time and budget constraints.' },
  { icon: Eye, title: 'Transparency', body: 'Open, honest communication with every stakeholder at every stage.' },
  { icon: Hammer, title: 'Hard Work', body: 'The discipline and effort to deliver results you can rely on.' },
];

const qes = [
  { icon: Award, title: 'Quality', body: 'Quality civil engineering, delivered to the highest standards on every project.' },
  { icon: Leaf, title: 'Environment', body: 'Sensitive habitat identification, land disturbance minimisation and rehabilitation.' },
  { icon: ShieldCheck, title: 'Safety', body: 'An uncompromising commitment to the safety of our people and partners.' },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Trust, Transparency & Hard Work"
        title="Our Services"
        description="Our approach to all projects is based on three principles of any good business: trust, transparency and hard work."
        crumbs={[{ label: 'Services' }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <SectionHeading
              eyebrow="Our approach"
              title="Delivered on three simple principles"
              description="Within our operations, we feel it is important for all stakeholders of any project we are part of to hold a mutual trust that the project will be completed within time and budget constraints."
            />
            <StaggerGroup className="space-y-4">
              {principles.map((p) => (
                <StaggerItem
                  key={p.title}
                  className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-gray-fog p-6"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                    <p.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-mid">{p.body}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </Container>
      </section>

      <ServicesGrid
        eyebrow="Explore our services"
        title="Six capabilities, one trusted partner"
        description="Each service links to a detailed page covering our approach, highlights and how we can help."
      />

      {/* Featured services */}
      <section className="relative overflow-hidden bg-navy-gradient py-20 sm:py-24">
        <div className="absolute inset-0 bp-grid-dark opacity-50" aria-hidden />
        <Container className="relative">
          <SectionHeading
            onDark
            eyebrow="Full civil capability"
            title="Featured civil construction services"
            description="A complete range of civil construction services, backed by our own plant, people and engineering knowledge."
          />
          <StaggerGroup className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {featuredServices.map((s) => (
              <StaggerItem
                key={s}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm font-medium text-navy-100 transition-colors hover:border-sky/40 hover:text-white"
              >
                {s}
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Workforce */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <span className="eyebrow">
                <span className="h-px w-6 bg-orange" aria-hidden />
                Our workforce
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-4xl">
                A strong, stable workforce of 90
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-gray-mid">
                Cameron Construction employs 90 people and maintains a strong record of stable industrial relations. We work
                with government authorities, mining companies, consultants and private businesses across PNG.
              </p>
              <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-gray-fog px-5 py-3 text-sm font-semibold text-navy">
                <Users2 className="h-5 w-5 text-sky" aria-hidden />
                90 employees · stable industrial relations
              </div>
            </ScrollReveal>

            <div className="grid gap-6">
              {qes.map((q) => (
                <ScrollReveal
                  key={q.title}
                  direction="left"
                  className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-gray-fog p-6"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky/15 text-sky">
                    <q.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy">{q.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-mid">{q.body}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <div className="py-12">
        <CTABanner />
      </div>
    </>
  );
}
