import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, Leaf, Users, Briefcase } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StatStrip } from '@/components/sections/StatStrip';
import { ValuesGrid } from '@/components/sections/ValuesGrid';
import { CTABanner } from '@/components/sections/CTABanner';
import { values } from '@/lib/data/content';
import { photos } from '@/lib/data/images';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Cameron Construction Services is a civil construction company specialising in construction and aggregate services across Papua New Guinea.',
};

const subPages = [
  { label: 'Company Profile', href: '/about/company-profile', icon: Building2, desc: 'Who we are, established 2002 in Lae.' },
  { label: 'Responsibility', href: '/about/responsibility', icon: Leaf, desc: 'Our environmental and community commitment.' },
  { label: 'Team', href: '/about/team', icon: Users, desc: 'The right people for the right job.' },
  { label: 'Jobs', href: '/about/jobs', icon: Briefcase, desc: 'Current vacancies and how to apply.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A construction partner, not just a contractor"
        description="For almost 20 years we have employed the most experienced and skilled construction team we can find — dedicated to exceeding our clients' expectations."
        crumbs={[{ label: 'About Us' }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal direction="right">
              <span className="eyebrow">
                <span className="h-px w-6 bg-orange" aria-hidden />
                Who we are
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-4xl">
                Choosing a construction partner you can rely on
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-gray-mid">
                <p>
                  Cameron Construction Services is a civil construction company that specialises in construction and
                  aggregate services. For almost 20 years, Cameron Construction has employed the most experienced and
                  skilled construction team we can find. Every member of our team has years of experience in the
                  construction industry.
                </p>
                <p>
                  We are dedicated to exceeding the client&apos;s expectations and committed to preserving the quality
                  and safety of each project. When you choose Cameron Construction, you&apos;re not just choosing a
                  construction company — you&apos;re choosing a construction partner.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-card-hover">
                <div
                  className="photo-bg aspect-[4/3] w-full"
                  style={{ backgroundImage: `url('${photos.about}')` }}
                  role="img"
                  aria-label="Cameron Construction team on site"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-navy-900/70 to-transparent" aria-hidden />
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <StatStrip onDark className="bg-navy-900" />

      {/* Why choose us */}
      <section className="bg-gray-fog py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why choose us"
            title="Optimised performance and accountability"
            description="A firm with the structures, people and discipline to deliver a broad range of mining and civil works."
          />
          <ScrollReveal className="mt-8 max-w-4xl space-y-4 text-base leading-relaxed text-gray-mid">
            <p>
              By choosing Cameron Construction as your contracting partner you can be confident you are working
              alongside a firm with optimised corporate performance and accountability practices. We have in place
              structures, policies and procedures that have been developed by our board of directors and management
              team to ensure operations are conducted safely and efficiently, without compromising output quality or
              environmental guidelines.
            </p>
            <p>
              We pride ourselves on ensuring a collaborative approach with all of our clients, enabling us to
              effectively deliver a broad range of mining and civil works. We tailor each project to our client&apos;s
              needs and unique operating environment to provide a customised and comprehensive solution.
            </p>
          </ScrollReveal>
        </Container>
      </section>

      <ValuesGrid values={values} eyebrow="Our Values" title="Five values that guide every project" />

      {/* Explore sub-pages */}
      <section className="bg-gray-fog py-16">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {subPages.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group rounded-2xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange/30 hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white transition-colors group-hover:bg-orange">
                  <p.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-navy">{p.label}</h3>
                <p className="mt-2 text-sm text-gray-mid">{p.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-orange">
                  Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <div className="py-12">
        <CTABanner />
      </div>
    </>
  );
}
