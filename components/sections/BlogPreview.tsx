import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { StaggerGroup, StaggerItem } from '@/components/ui/ScrollReveal';
import { BlogCard } from '@/components/cards/BlogCard';
import { blogs } from '@/lib/data/blogs';

export function BlogPreview() {
  const latest = blogs.slice(0, 3);
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Latest News"
            title="Insights from the field"
            description="Perspectives on construction, machinery, concrete and sustainable practice in Papua New Guinea."
            className="mb-0"
          />
          <Button href="/blogs" variant="outline" className="shrink-0">
            View all posts
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-3">
          {latest.map((blog) => (
            <StaggerItem key={blog.slug} className="h-full">
              <BlogCard blog={blog} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
