import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { environmentParagraphs } from '@/lib/data/content';
import { photos } from '@/lib/data/images';
import { Leaf, Scale, Users, Briefcase, Recycle, Mountain } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Responsibility',
  description:
    'Environmental preservation, regulatory compliance and genuine community engagement across remote Papua New Guinea.',
};

const commitments = [
  { icon: Leaf, title: 'Environmental preservation', body: 'Preventing pollution and environmental damage to protect PNG’s untouched landscape.' },
  { icon: Scale, title: 'Regulatory compliance', body: 'Complying with the highest level of legislation and regulations available.' },
  { icon: Users, title: 'Community engagement', body: 'Working closely with local communities in remote areas of PNG.' },
  { icon: Briefcase, title: 'Local employment', body: 'Creating employment opportunities for the communities where we work.' },
  { icon: Recycle, title: 'Reduced footprint', body: 'Environmentally responsible processes designed to reduce our footprint.' },
  { icon: Mountain, title: 'Challenging environments', body: 'The capability to work safely in harsh and challenging conditions.' },
];

export default function ResponsibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Responsibility"
        title="Preserving the environment for all stakeholders"
        description="Environmental responsibility is a core brand value — woven into our standard operating procedures on every project."
        crumbs={[{ label: 'About Us', href: '/about' }, { label: 'Responsibility' }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal direction="left" className="relative order-2 lg:order-1">
              <div className="relative overflow-hidden rounded-3xl shadow-card-hover">
                <div
                  className="photo-bg aspect-[4/3] w-full"
                  style={{ backgroundImage: `url('${photos.environment}')` }}
                  role="img"
                  aria-label="Protected PNG rainforest"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent" aria-hidden />
              </div>
            </ScrollReveal>
            <div className="order-1 lg:order-2">
              <SectionHeading
                eyebrow="Our commitment"
                title={'Committed to preserving PNG’s natural environment'}
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-mid">
                {environmentParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-gray-fog py-20 sm:py-24">
        <Container>
          <SectionHeading align="center" eyebrow="How we deliver on it" title="Responsibility in practice" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map((c) => (
              <div
                key={c.title}
                className="group rounded-2xl border border-navy-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky/15 text-sky transition-colors group-hover:bg-orange group-hover:text-white">
                  <c.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-mid">{c.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <div className="py-12">
        <CTABanner
          title="Sustainable construction, delivered responsibly"
          description="Partner with a contractor that protects the environment and the communities it works in."
        />
      </div>
    </>
  );
}
