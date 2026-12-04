import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { ValuesGrid } from '@/components/sections/ValuesGrid';
import { CTABanner } from '@/components/sections/CTABanner';
import { cultureValues } from '@/lib/data/content';

export const metadata: Metadata = {
  title: 'Culture',
  description: 'The values that shape how we work at Cameron Construction: commitment, teamwork, innovation, community and candour.',
};

export default function CulturePage() {
  return (
    <>
      <PageHero
        eyebrow="Recruitment · Culture"
        title="A culture built on shared values"
        description="Our values are not words on a wall — they shape how we work with each other, our clients and the communities we operate in."
        crumbs={[{ label: 'Recruitment', href: '/recruitment' }, { label: 'Culture' }]}
      />

      <ValuesGrid
        values={cultureValues}
        eyebrow="Company Values"
        title="What it means to work here"
        description="Five values guide every decision, every project and every interaction."
      />

      <div className="py-12">
        <CTABanner
          title="Like what you see?"
          description="Join a collaborative team that values safety, hard work and professionalism."
          primary={{ label: 'Apply now', href: '/recruitment' }}
          secondary={{ label: 'Current jobs', href: '/about/jobs' }}
        />
      </div>
    </>
  );
}
