import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { Container } from './Container';
import { LogoMark } from '../brand/Logo';

export type Crumb = { label: string; href?: string };

export function PageHero({
  title,
  eyebrow,
  description,
  crumbs = [],
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-navy-gradient pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div className="absolute inset-0 bp-grid-dark opacity-60" aria-hidden />
      <div className="absolute inset-0 topo" aria-hidden />
      <div
        className="pointer-events-none absolute -right-16 top-1/2 hidden -translate-y-1/2 opacity-[0.07] lg:block"
        aria-hidden
      >
        <LogoMark frame="#FFFFFF" className="h-[22rem] w-[22rem]" />
      </div>

      <Container className="relative">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-navy-200">
            <li>
              <Link href="/" className="inline-flex items-center py-3 transition-colors hover:text-white">
                Home
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={i} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-navy-300" aria-hidden />
                {c.href ? (
                  <Link href={c.href} className="inline-flex items-center py-3 transition-colors hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-white">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {eyebrow && (
          <span className="eyebrow mb-4">
            <span className="h-px w-6 bg-orange" aria-hidden />
            {eyebrow}
          </span>
        )}
        <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-100 text-pretty">
            {description}
          </p>
        )}
      </Container>

      <div className="chevron-sep absolute inset-x-0 bottom-0 h-1.5 opacity-90" aria-hidden />
    </section>
  );
}
