import Link from 'next/link';
import { MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { aboutLinks, recruitmentLinks, serviceLinks, site } from '@/lib/data/site';
import { Logo } from '@/components/brand/Logo';
import { SocialIcons } from './SocialIcons';
import { Container } from '@/components/ui/Container';

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group inline-flex items-center gap-1 text-sm text-navy-100 transition-colors hover:text-orange"
            >
              {l.label}
              <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 bp-grid-dark opacity-40" aria-hidden />
      <div className="chevron-sep absolute inset-x-0 top-0 h-1.5" aria-hidden />

      <Container className="relative py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo onDark href="/" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-100">
              A civil construction company based in Lae, Papua New Guinea, specialising in construction
              and aggregate services — delivered safely across PNG since {site.established}.
            </p>
            <SocialIcons
              className="mt-6"
              itemClassName="bg-white/10 text-white hover:bg-orange hover:text-white"
            />
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2">
            <FooterCol title="About Us" links={aboutLinks} />
            <FooterCol title="Services" links={serviceLinks} />
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contact Us</h3>
            <ul className="mt-4 space-y-4 text-sm text-navy-100">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden />
                <span>{site.contact.headOffice}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden />
                <a href={`mailto:${site.contact.email}`} className="transition-colors hover:text-orange">
                  {site.contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden />
                <span className="flex flex-col">
                  {site.contact.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="transition-colors hover:text-orange">
                      {p}
                    </a>
                  ))}
                </span>
              </li>
            </ul>
            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-navy-200">Recruitment</h4>
              <ul className="mt-2 space-y-1.5">
                {recruitmentLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-navy-100 transition-colors hover:text-orange">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-sm text-navy-200 sm:flex-row">
          <p>© {Math.max(new Date().getFullYear(), 2026)} {site.name}. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-navy-300">
            <Link href="/privacy-policy" className="transition-colors hover:text-orange">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-orange">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="transition-colors hover:text-orange">
              Cookie Policy
            </Link>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
