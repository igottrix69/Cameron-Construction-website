import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { CheckList } from '@/components/ui/CheckList';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { CTABanner } from '@/components/sections/CTABanner';
import { photos } from '@/lib/data/images';
import { Network, Target, UserCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Team',
  description: '35 years of combined experience and a management system built to match the right people to the right job.',
};

const teamPoints = [
  '35 years combined experience in the construction industry',
  'Combined matrix and divisional management system',
  'Right people for the right job philosophy',
  'Skills matching to project scope and outcomes',
];

const highlights = [
  { icon: Network, title: 'Matrix & divisional management', body: 'A structure that keeps projects coordinated and accountable from site to boardroom.' },
  { icon: Target, title: 'Skills matched to scope', body: 'We match experience and capability to the exact demands of each project.' },
  { icon: UserCheck, title: 'Right people, right job', body: 'The foundation of consistent, high-quality delivery.' },
];

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Team"
        title="The right people for the right job"
        description="Our team brings decades of combined experience and a management system designed to put the right expertise on every project."
        crumbs={[{ label: 'About Us', href: '/about' }, { label: 'Team' }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Our people"
                title="Experience that shows up on site"
                description={'A combined matrix and divisional management system lets us match skills and experience precisely to each project’s scope and outcomes.'}
              />
              <div className="mt-8">
                <CheckList items={teamPoints} />
              </div>
              <div className="mt-10 flex gap-10">
                <div>
                  <div className="font-display text-5xl font-extrabold text-navy">
                    <AnimatedCounter value={35} suffix="+" />
                  </div>
                  <p className="mt-1 text-sm font-medium text-gray-mid">Years combined experience</p>
                </div>
                <div>
                  <div className="font-display text-5xl font-extrabold text-navy">
                    <AnimatedCounter value={90} />
                  </div>
                  <p className="mt-1 text-sm font-medium text-gray-mid">Skilled employees</p>
                </div>
              </div>
            </div>

            <ScrollReveal direction="left" className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-card-hover">
                <div
                  className="photo-bg aspect-[4/5] w-full"
                  style={{ backgroundImage: `url('${photos.team}')` }}
                  role="img"
                  aria-label="Cameron Construction team"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/75 via-transparent to-transparent" aria-hidden />
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-gray-fog py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-2xl border border-navy-100 bg-white p-7 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                  <h.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-mid">{h.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <div className="py-12">
        <CTABanner
          title="Want to join our team?"
          description="We value the people who work with us. Explore current opportunities and apply today."
          primary={{ label: 'View Recruitment', href: '/recruitment' }}
          secondary={{ label: 'Current Jobs', href: '/about/jobs' }}
        />
      </div>
    </>
  );
}
