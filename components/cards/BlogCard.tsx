import Link from 'next/link';
import { ArrowUpRight, Clock, Calendar } from 'lucide-react';
import { LogoMark } from '@/components/brand/Logo';
import { formatDate, type Blog } from '@/lib/data/blogs';
import { cn } from '@/lib/utils';

const toneClasses: Record<Blog['tone'], string> = {
  navy: 'from-navy-800 to-navy-950',
  sky: 'from-sky-600 to-navy-900',
  orange: 'from-orange-500 to-navy-900',
};

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
    >
      {/* Designed cover (no external image dependency) */}
      <div className={cn('relative aspect-[16/10] overflow-hidden bg-gradient-to-br', toneClasses[blog.tone])}>
        <div className="absolute inset-0 bp-grid-dark opacity-50" aria-hidden />
        <div
          className="pointer-events-none absolute -bottom-6 -right-6 opacity-20 transition-transform duration-500 group-hover:scale-110"
          aria-hidden
        >
          <LogoMark frame="#FFFFFF" className="h-36 w-36" />
        </div>
        <span className="absolute left-4 top-4 inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
          {blog.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-4 text-xs text-gray-mid">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" aria-hidden />
            {formatDate(blog.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {blog.readTime} min read
          </span>
        </div>
        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-navy transition-colors group-hover:text-orange">
          {blog.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-mid line-clamp-3">{blog.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
          Read More
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
