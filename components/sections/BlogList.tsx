'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BlogCard } from '@/components/cards/BlogCard';
import { StaggerGroup, StaggerItem } from '@/components/ui/ScrollReveal';
import { blogs } from '@/lib/data/blogs';
import { cn } from '@/lib/utils';

const PAGE_SIZE = 6;

export function BlogList() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(blogs.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const current = blogs.slice(start, start + PAGE_SIZE);

  function goTo(p: number) {
    setPage(p);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <div>
      <StaggerGroup key={page} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {current.map((blog) => (
          <StaggerItem key={blog.slug} className="h-full">
            <BlogCard blog={blog} />
          </StaggerItem>
        ))}
      </StaggerGroup>

      {totalPages > 1 && (
        <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Blog pagination">
          <button
            onClick={() => goTo(Math.max(1, page - 1))}
            disabled={page === 1}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 text-navy transition-colors hover:border-orange hover:text-orange disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => goTo(p)}
              aria-current={p === page ? 'page' : undefined}
              className={cn(
                'inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-colors',
                p === page ? 'bg-navy text-white' : 'border border-navy-100 text-navy hover:border-orange hover:text-orange',
              )}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => goTo(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 text-navy transition-colors hover:border-orange hover:text-orange disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
