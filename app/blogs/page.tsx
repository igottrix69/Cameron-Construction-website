import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { BlogList } from '@/components/sections/BlogList';
import { CTABanner } from '@/components/sections/CTABanner';

export const metadata: Metadata = {
  title: 'Blogs',
  description:
    'Insights on construction, machinery, concrete and sustainable practice in Papua New Guinea from Cameron Construction.',
};

export default function BlogsPage() {
  return (
    <>
      <PageHero
        eyebrow="Latest News"
        title="Insights from the field"
        description="Perspectives on construction, machinery, concrete and sustainable practice across Papua New Guinea."
        crumbs={[{ label: 'Blogs' }]}
      />

      <section className="bg-gray-fog py-20 sm:py-24">
        <Container>
          <BlogList />
        </Container>
      </section>

      <div className="py-12">
        <CTABanner />
      </div>
    </>
  );
}
