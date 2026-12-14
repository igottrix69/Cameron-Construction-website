import type { Metadata } from 'next';
import { MapPin, CalendarDays } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CheckList } from '@/components/ui/CheckList';
import { CTABanner } from '@/components/sections/CTABanner';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { photos } from '@/lib/data/images';

export const metadata: Metadata = {
  title: 'Company Profile',
  description: 'Established in 2002 and based in Lae, Papua New Guinea — a well-respected civil contracting company.',
};

const keyPoints = [
  'Well-respected civil contracting company',
  'High standard of work for all clients',
  'Skilled workforce with expertise in best-practice safety and management systems',
  'Large plant fleet supporting long-term remote projects',
  'Ability to secure repeat work from developers and major civil companies',
  'Strong track record of delivering projects on time and within budget',
];

const peoplePoints = [
  'Senior leadership with 35+ years of experience in PNG',
  'Combined matrix and divisional management system',
  'Ability to match skills and experience to project scope',
];

export default function CompanyProfilePage() {
  return (
    <>
      <PageHero
        eyebrow="Company Profile"
        title="Built in PNG, trusted across PNG"
        description="A well-respected civil contracting company delivering a high standard of work since 2002."
        crumbs={[{ label: 'About Us', href: '/about' }, { label: 'Company Profile' }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <SectionHeading
                eyebrow="Our story"
                title="A high standard of work for every client"
                description="Cameron Construction was established to bring disciplined, high-quality civil construction to projects right across Papua New Guinea."
              />
              <div className="mt-8">
                <CheckList items={keyPoints} />
              </div>
            </div>

            <div className="lg:col-span-2">
              <ScrollReveal direction="left" className="space-y-5">
                <div className="rounded-2xl border border-navy-100 bg-gray-fog p-6">
                  <CalendarDays className="h-6 w-6 text-sky" aria-hidden />
                  <div className="mt-3 font-display text-4xl font-extrabold text-navy">
                    <AnimatedCounter value={2002} plainYear />
                  </div>
                  <p className="mt-1 text-sm font-medium text-gray-mid">Established</p>
                </div>
                <div className="rounded-2xl border border-navy-100 bg-gray-fog p-6">
                  <MapPin className="h-6 w-6 text-orange" aria-hidden />
                  <div className="mt-3 font-display text-xl font-extrabold text-navy">
                    Lae, Papua New Guinea
                  </div>
                  <p className="mt-1 text-sm font-medium text-gray-mid">Morobe Province base</p>
                </div>
                <div className="relative overflow-hidden rounded-2xl shadow-card">
                  <div
                    className="photo-bg aspect-[4/3] w-full"
                    style={{ backgroundImage: `url('${photos.companyProfile}')` }}
                    role="img"
                    aria-label="Plant fleet on a remote PNG project"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" aria-hidden />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy-gradient py-20 sm:py-24">
        <div className="absolute inset-0 bp-grid-dark opacity-50" aria-hidden />
        <Container className="relative">
          <SectionHeading
            onDark
            eyebrow="Our people"
            title="The right people for the right job"
            description="Senior leadership with deep PNG experience, supported by a management system built to match skills to scope."
          />
          <div className="mt-8 max-w-3xl">
            <CheckList items={peoplePoints} onDark />
          </div>
        </Container>
      </section>

      <div className="py-12">
        <CTABanner />
      </div>
    </>
  );
}
