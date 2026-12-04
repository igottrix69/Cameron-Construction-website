import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { LogoMark } from '@/components/brand/Logo';

export function CTABanner({
  title = 'Ready to build with a partner you can trust?',
  description = 'From machinery hire to full civil works, our team is ready to deliver your project safely, on time and on budget.',
  primary = { label: 'Contact Us', href: '/contact' },
  secondary = { label: 'Our Services', href: '/services' },
}: {
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden">
      <Container className="py-6">
        <ScrollReveal className="relative overflow-hidden rounded-3xl bg-navy-gradient px-6 py-14 sm:px-12 lg:px-16 lg:py-16">
          <div className="absolute inset-0 bp-grid-dark opacity-50" aria-hidden />
          <div
            className="pointer-events-none absolute -right-10 -top-10 opacity-[0.08]"
            aria-hidden
          >
            <LogoMark frame="#FFFFFF" className="h-72 w-72" />
          </div>
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-lg text-navy-100">{description}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button href={primary.href} variant="primary" size="lg">
                {primary.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button href={secondary.href} variant="white" size="lg">
                {secondary.label}
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
