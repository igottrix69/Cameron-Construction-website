import type { Metadata } from 'next';
import { MapPin, Mail, Phone, Building2, Send } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { ContactForm } from '@/components/forms/ContactForm';
import { SocialIcons } from '@/components/layout/SocialIcons';
import { site } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Cameron Construction Services in Lae, Morobe Province, Papua New Guinea. Call, email or send us a message.',
};

const details = [
  {
    icon: Building2,
    title: 'Head Office',
    lines: [site.contact.headOffice],
  },
  {
    icon: MapPin,
    title: 'Postal Address',
    lines: [site.contact.postal],
  },
  {
    icon: Phone,
    title: 'Telephone',
    lines: site.contact.phones,
    hrefs: site.contact.phones.map((p) => `tel:${p.replace(/\s/g, '')}`),
  },
  {
    icon: Mail,
    title: 'Email',
    lines: [site.contact.email],
    hrefs: [`mailto:${site.contact.email}`],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={'Let’s build something together'}
        description="Whether you need machinery, materials or a full civil works partner, our team in Lae is ready to help."
        crumbs={[{ label: 'Contact Us' }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Details */}
            <div className="lg:col-span-5">
              <ScrollReveal>
                <span className="eyebrow">
                  <span className="h-px w-6 bg-orange" aria-hidden />
                  Get in touch
                </span>
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-4xl">
                  We&apos;d love to hear from you
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-mid">
                  Reach out by phone or email, or send a message using the form and we&apos;ll get back to you as soon
                  as we can.
                </p>

                <ul className="mt-8 space-y-5">
                  {details.map((d) => (
                    <li key={d.title} className="flex gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                        <d.icon className="h-6 w-6" aria-hidden />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-navy">{d.title}</h3>
                        <div className="mt-1 space-y-0.5 text-sm text-gray-mid">
                          {d.lines.map((line, i) =>
                            d.hrefs?.[i] ? (
                              <a key={line} href={d.hrefs[i]} className="block transition-colors hover:text-orange">
                                {line}
                              </a>
                            ) : (
                              <p key={line}>{line}</p>
                            ),
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <p className="text-sm font-semibold text-navy">Follow us</p>
                  <SocialIcons
                    className="mt-3"
                    itemClassName="bg-navy text-white hover:bg-orange"
                  />
                </div>
              </ScrollReveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="left" className="rounded-3xl border border-navy-100 bg-gray-fog p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange text-white">
                    <Send className="h-5 w-5" aria-hidden />
                  </span>
                  <h2 className="font-display text-2xl font-extrabold text-navy">Send us a message</h2>
                </div>
                <div className="mt-7">
                  <ContactForm />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Map */}
      <section className="bg-gray-fog pb-20">
        <Container>
          <div className="overflow-hidden rounded-3xl border border-navy-100 shadow-card">
            <iframe
              title="Cameron Construction Services location — Lae, Morobe Province, PNG"
              src="https://www.google.com/maps?q=Lae,+Morobe+Province,+Papua+New+Guinea&output=embed"
              className="h-[420px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Container>
      </section>
    </>
  );
}
