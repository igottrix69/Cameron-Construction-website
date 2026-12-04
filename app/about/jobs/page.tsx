import type { Metadata } from 'next';
import { Briefcase, ArrowRight, BellRing } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { CTABanner } from '@/components/sections/CTABanner';

export const metadata: Metadata = {
  title: 'Jobs',
  description: 'Current vacancies at Cameron Construction Services. Register your interest through our recruitment page.',
};

export default function JobsPage() {
  return (
    <>
      <PageHero
        eyebrow="Jobs"
        title="Current vacancies"
        description="We are always interested in hearing from skilled, safety-focused people who want to build their career in PNG."
        crumbs={[{ label: 'About Us', href: '/about' }, { label: 'Jobs' }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-2xl">
            <div className="rounded-3xl border border-navy-100 bg-gray-fog p-10 text-center sm:p-14">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-white">
                <Briefcase className="h-8 w-8" aria-hidden />
              </span>
              <h2 className="mt-6 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                No current vacancies
              </h2>
              <p className="mt-3 text-base leading-relaxed text-gray-mid">
                There are no open positions advertised at the moment. We still welcome expressions of interest —
                register through our recruitment page and we&apos;ll keep your details on file for future
                opportunities.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="/recruitment" variant="primary">
                  Apply via Recruitment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button href="/contact" variant="outline">
                  Contact Us
                </Button>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-sky/20 bg-sky-50/60 p-5">
              <BellRing className="mt-0.5 h-5 w-5 shrink-0 text-sky" aria-hidden />
              <p className="text-sm text-navy">
                <span className="font-semibold">Tip:</span> Submit your CV through the recruitment form and we&apos;ll
                be in touch as soon as a suitable role opens up.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      <div className="py-12">
        <CTABanner
          title="Grow your career with Cameron Construction"
          description="A collaborative team that values safety, hard work and professionalism."
          primary={{ label: 'Join the team', href: '/recruitment' }}
          secondary={{ label: 'Our culture', href: '/recruitment/culture' }}
        />
      </div>
    </>
  );
}
