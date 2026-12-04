import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceDetail } from '@/components/sections/ServiceDetail';
import { getService, services } from '@/lib/data/services';

// equipment-for-sale has its own bespoke page (interactive listings)
const DYNAMIC_SLUGS = services.map((s) => s.slug).filter((s) => s !== 'equipment-for-sale');

export function generateStaticParams() {
  return DYNAMIC_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service || params.slug === 'equipment-for-sale') notFound();
  return <ServiceDetail service={service} />;
}
