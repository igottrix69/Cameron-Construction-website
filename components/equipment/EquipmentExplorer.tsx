'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, Tag as TagIcon, Phone, Mail } from 'lucide-react';
import { equipment, equipmentCategories, formatKina, type Equipment } from '@/lib/data/equipment';
import { LogoMark } from '@/components/brand/Logo';
import { site } from '@/lib/data/site';
import { cn } from '@/lib/utils';

export function EquipmentExplorer() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof equipmentCategories)[number]>('All');
  const [active, setActive] = useState<Equipment | null>(null);

  const closeModal = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') closeModal();
    }
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [active, closeModal]);

  const filtered = useMemo(() => {
    return equipment.filter((e) => {
      const matchCat = category === 'All' || e.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery = !q || e.name.toLowerCase().includes(q) || e.make.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, category]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-mid" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search equipment or make..."
            aria-label="Search equipment"
            className="w-full rounded-full border border-navy-100 bg-white py-3 pl-11 pr-4 text-sm text-navy placeholder:text-gray-mid/70 focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/30"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {equipmentCategories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-semibold transition-colors',
                category === c
                  ? 'bg-navy text-white'
                  : 'bg-gray-fog text-navy hover:bg-navy-100',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-gray-mid">
        Showing <span className="font-semibold text-navy">{filtered.length}</span> of {equipment.length} listings
      </p>

      {/* Grid */}
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((e) => (
            <motion.button
              layout
              key={e.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={() => setActive(e)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-navy-700 to-navy-950">
                <div className="absolute inset-0 bp-grid-dark opacity-50" aria-hidden />
                <div className="pointer-events-none absolute -bottom-5 -right-5 opacity-20 transition-transform duration-500 group-hover:scale-110" aria-hidden>
                  <LogoMark frame="#FFFFFF" className="h-32 w-32" />
                </div>
                <span className="absolute left-3 top-3 rounded-full bg-white/15 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  {e.condition}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-orange px-3 py-1 text-xs font-bold text-white">
                  {formatKina(e.price)}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-medium uppercase tracking-wider text-sky-600">{e.category}</span>
                <h3 className="mt-1 font-display text-base font-bold leading-snug text-navy">{e.name}</h3>
                <span className="mt-auto pt-3 text-xs font-semibold text-orange opacity-0 transition-opacity group-hover:opacity-100">
                  View details →
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-navy-200 bg-gray-fog p-12 text-center">
          <p className="text-sm text-gray-mid">No equipment matches your search. Try another term or category.</p>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={active.name}
          >
            <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={() => setActive(null)} />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-card-hover"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-navy-700 to-navy-950">
                <div className="absolute inset-0 bp-grid-dark opacity-50" aria-hidden />
                <div className="pointer-events-none absolute -bottom-6 -right-6 opacity-20" aria-hidden>
                  <LogoMark frame="#FFFFFF" className="h-44 w-44" />
                </div>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close"
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-7">
                <span className="text-xs font-medium uppercase tracking-wider text-sky-600">{active.category}</span>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-navy">{active.name}</h3>
                <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-navy-100 py-5">
                  <div>
                    <dt className="text-xs text-gray-mid">Make</dt>
                    <dd className="mt-1 font-semibold text-navy">{active.make}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-mid">Condition</dt>
                    <dd className="mt-1 font-semibold text-navy">{active.condition}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-mid">Price</dt>
                    <dd className="mt-1 inline-flex items-center gap-1 font-bold text-orange">
                      <TagIcon className="h-3.5 w-3.5" aria-hidden /> {formatKina(active.price)}
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 text-sm leading-relaxed text-gray-mid">
                  Interested in this {active.name.toLowerCase()}? Contact our Equipment Sales Division for
                  availability, inspection and delivery options across PNG.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`tel:${site.contact.phones[0].replace(/\s/g, '')}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
                  >
                    <Phone className="h-4 w-4" /> Call sales
                  </a>
                  <a
                    href={`mailto:${site.contact.email}?subject=Enquiry: ${encodeURIComponent(active.name)}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-orange px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                  >
                    <Mail className="h-4 w-4" /> Email enquiry
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
