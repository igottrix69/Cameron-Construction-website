import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Service } from '@/lib/data/services';

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-orange/30 hover:shadow-card-hover"
    >
      <span className="pointer-events-none absolute right-5 top-5 font-display text-5xl font-extrabold text-navy-50 transition-colors group-hover:text-orange/10">
        {String(index + 1).padStart(2, '0')}
      </span>

      <span className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-white transition-colors group-hover:bg-orange">
        <Icon className="h-7 w-7" aria-hidden />
      </span>

      <h3 className="relative mt-6 font-display text-xl font-bold text-navy">{service.title}</h3>
      <p className="relative mt-3 flex-1 text-sm leading-relaxed text-gray-mid">{service.summary}</p>

      <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
        Learn more
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>

      <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-sky to-orange transition-transform duration-300 group-hover:scale-x-100" />
    </Link>
  );
}
