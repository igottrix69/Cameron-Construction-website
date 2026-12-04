import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { RecruitmentForm } from '@/components/forms/RecruitmentForm';
import { CTABanner } from '@/components/sections/CTABanner';
import { Users, Hammer, ShieldCheck, Award, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Recruitment',
  description:
    'Join the Cameron Construction team. A collaborative experience built on teamwork, hard work, safety and professionalism.',
};

const tags = [
  { icon: Users, label: 'Teamwork' },
  { icon: Hammer, label: 'Hard Work' },
  { icon: ShieldCheck, label: 'Safety' },
  { icon: Award, label: 'Professionalism' },
];

export default function RecruitmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Join the Cameron Construction team"
        description="Working for Cameron Construction Services is a collaborative experience. We value the people employed and contracted by our company — and safety and environmentally sustainable practices are paramount to our business."
        crumbs={[{ label: 'Recruitment' }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left: values + culture link */}
            <div className="lg:col-span-5">
              <ScrollReveal>
                <span className="eyebrow">
                  <span className="h-px w-6 bg-orange" aria-hidden />
                  What we value
                </span>
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-4xl">
                  Build your career with us
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-gray-mid">
                  We&apos;re looking for people who share our commitment to doing great work, safely, as one team.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  {tags.map((t) => (
                    <div
                      key={t.label}
                      className="flex items-center gap-3 rounded-2xl border border-navy-100 bg-gray-fog p-4"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                        <t.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="font-display text-sm font-bold text-navy">{t.label}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/recruitment/culture"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-orange"
                >
                  Learn about our culture
                  <ArrowRight className="h-4 w-4 transition-transform hover:translate-x-1" />
                </Link>
              </ScrollReveal>
            </div>

            {/* Right: application form */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="left" className="rounded-3xl border border-navy-100 bg-gray-fog p-7 sm:p-9">
                <h2 className="font-display text-2xl font-extrabold text-navy">Application form</h2>
                <p className="mt-2 text-sm text-gray-mid">
                  Tell us a little about yourself and upload your CV. Fields marked <span className="text-orange">*</span> are required.
                </p>
                <div className="mt-7">
                  <RecruitmentForm />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      <div className="py-12">
        <CTABanner
          title="Not ready to apply yet?"
          description="Learn more about the values and culture that make Cameron Construction a great place to work."
          primary={{ label: 'Our culture', href: '/recruitment/culture' }}
          secondary={{ label: 'Contact Us', href: '/contact' }}
        />
      </div>
    </>
  );
}
