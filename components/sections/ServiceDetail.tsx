import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { ScrollReveal, StaggerGroup, StaggerItem } from '@/components/ui/ScrollReveal';
import { CheckList } from '@/components/ui/CheckList';
import { CTABanner } from '@/components/sections/CTABanner';
import { services, type Service } from '@/lib/data/services';
import { photos, type PhotoKey } from '@/lib/data/images';
import { cn } from '@/lib/utils';

const slugToPhoto: Record<string, PhotoKey> = {
  'machinery-hire': 'machineryHire',
  'equipment-for-sale': 'equipment',
  'labour-hire': 'labourHire',
  'construction-services': 'construction',
  'aggregate-services': 'aggregate',
  'concrete-solutions': 'concrete',
};

export function ServiceDetail({ service, children }: { service: Service; children?: React.ReactNode }) {
  const others = services.filter((s) => s.slug !== service.slug);
  const photo = photos[slugToPhoto[service.slug] ?? 'services'];

  return (
    <>
      <PageHero
        eyebrow={service.title}
        title={service.headline}
        description={service.summary}
        crumbs={[{ label: 'Services', href: '/services' }, { label: service.title }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ScrollReveal className="relative overflow-hidden rounded-3xl shadow-card-hover">
                <div
                  className="photo-bg aspect-[16/8] w-full"
                  style={{ backgroundImage: `url('${photo}')` }}
                  role="img"
                  aria-label={service.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent" aria-hidden />
              </ScrollReveal>

              <div className="mt-8 space-y-4 text-base leading-relaxed text-gray-mid">
                {service.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {service.highlights && (
                <div className="mt-10">
                  <h2 className="font-display text-2xl font-bold text-navy">What sets us apart</h2>
                  <StaggerGroup className="mt-6 grid gap-5 sm:grid-cols-2">
                    {service.highlights.map((h) => (
                      <StaggerItem
                        key={h.title}
                        className="rounded-2xl border border-navy-100 bg-gray-fog p-6"
                      >
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky/15 text-sky">
                            <Check className="h-4 w-4" aria-hidden />
                          </span>
                          <h3 className="font-display text-base font-bold text-navy">{h.title}</h3>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-gray-mid">{h.body}</p>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </div>
              )}

              {service.features && (
                <div className="mt-10">
                  <h2 className="font-display text-2xl font-bold text-navy">Core competencies</h2>
                  <div className="mt-6 rounded-2xl border border-navy-100 bg-gray-fog p-7">
                    <CheckList items={service.features} columns={2} />
                  </div>
                </div>
              )}

              {children}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                  <h3 className="font-display text-base font-bold text-navy">Other services</h3>
                  <ul className="mt-4 space-y-1">
                    {others.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-navy-50"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <s.icon className="h-4 w-4 text-sky" aria-hidden />
                            {s.title}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-orange opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={cn('overflow-hidden rounded-2xl bg-navy-gradient p-6 text-white')}>
                  <h3 className="font-display text-lg font-bold">Talk to our team</h3>
                  <p className="mt-2 text-sm text-navy-100">
                    Tell us about your project and we&apos;ll recommend the right solution.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                  >
                    Get in touch <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <div className="py-12">
        <CTABanner />
      </div>
    </>
  );
}
