import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LogoMark } from '@/components/brand/Logo';
import { BlogCard } from '@/components/cards/BlogCard';
import { CTABanner } from '@/components/sections/CTABanner';
import { blogs, formatDate, type Blog } from '@/lib/data/blogs';
import { cn } from '@/lib/utils';

const toneClasses: Record<Blog['tone'], string> = {
  navy: 'from-navy-800 to-navy-950',
  sky: 'from-sky-600 to-navy-900',
  orange: 'from-orange-500 to-navy-900',
};

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const blog = blogs.find((b) => b.slug === params.slug);
  if (!blog) return {};
  return { title: blog.title, description: blog.excerpt };
}

function body(blog: Blog) {
  return [blog.excerpt];
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const blog = blogs.find((b) => b.slug === params.slug);
  if (!blog) notFound();

  const related = blogs.filter((b) => b.slug !== blog.slug).slice(0, 3);
  const paragraphs = body(blog);

  return (
    <>
      {/* Cover hero */}
      <section className={cn('relative overflow-hidden bg-gradient-to-br pt-32 pb-16 sm:pt-36 sm:pb-20', toneClasses[blog.tone])}>
        <div className="absolute inset-0 bp-grid-dark opacity-50" aria-hidden />
        <div className="pointer-events-none absolute -right-10 bottom-0 opacity-15" aria-hidden>
          <LogoMark frame="#FFFFFF" className="h-80 w-80" />
        </div>
        <Container className="relative">
          <Link href="/blogs" className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to all posts
          </Link>
          <span className="mt-6 inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            {blog.category}
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            {blog.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4" aria-hidden /> {blog.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden /> {formatDate(blog.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden /> {blog.readTime} min read
            </span>
          </div>
        </Container>
      </section>

      {/* Article body */}
      <article className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-2xl">
            <p className="font-display text-xl font-semibold leading-relaxed text-navy">{paragraphs[0]}</p>
            <div className="mt-8 rounded-2xl border border-sky/20 bg-sky-50/60 p-6 text-center">
              <p className="text-sm font-medium text-navy">
                Full article coming soon. Contact our team for more information on this topic.
              </p>
            </div>
          </div>
        </Container>
      </article>

      {/* Related */}
      <section className="bg-gray-fog py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-2xl font-extrabold text-navy">More insights</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((b) => (
              <BlogCard key={b.slug} blog={b} />
            ))}
          </div>
        </Container>
      </section>

      <div className="py-12">
        <CTABanner />
      </div>
    </>
  );
}
