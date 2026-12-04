import { Hero } from '@/components/sections/Hero';
import { QualitySection } from '@/components/sections/QualitySection';
import { StrengthsSection } from '@/components/sections/StrengthsSection';
import { StatStrip } from '@/components/sections/StatStrip';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { EnvironmentSection } from '@/components/sections/EnvironmentSection';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { CTABanner } from '@/components/sections/CTABanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <QualitySection />
      <StrengthsSection />
      <StatStrip />
      <ServicesGrid />
      <EnvironmentSection />
      <BlogPreview />
      <div className="py-12">
        <CTABanner />
      </div>
    </>
  );
}
