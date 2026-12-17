'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Phone, X, Lock } from 'lucide-react';
import { navItems, site, type NavItem } from '@/lib/data/site';
import { Logo } from '@/components/brand/Logo';
import { SocialIcons } from './SocialIcons';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

function isActive(pathname: string, item: NavItem) {
  if (item.href === '/') return pathname === '/';
  return pathname === item.href || pathname.startsWith(item.href + '/');
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-navy-900/95 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md'
          : 'bg-gradient-to-b from-navy-950/70 to-transparent',
      )}
    >
      {/* Top utility bar */}
      <div
        className={cn(
          'hidden overflow-hidden border-b border-white/10 transition-all duration-300 lg:block',
          scrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100',
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 text-sm text-navy-100 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link href="/admin/login" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <Lock className="h-3 w-3 text-sky" aria-hidden />
              Admin Login
            </Link>
            <a href={`tel:${site.contact.phones[0].replace(/\s/g, '')}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
              <Phone className="h-3.5 w-3.5 text-sky" aria-hidden />
              {site.contact.phones[0]}
            </a>
            <a href={`mailto:${site.contact.email}`} className="hidden transition-colors hover:text-white xl:inline">
              {site.contact.email}
            </a>
          </div>
          <SocialIcons itemClassName="text-navy-100 hover:bg-white/10 hover:text-white" size={15} className="gap-1" />
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-6 lg:px-8">
        <Logo onDark />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active = isActive(pathname, item);
            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                    active ? 'text-orange' : 'text-white/90 hover:text-orange',
                  )}
                >
                  {item.label}
                </Link>
              );
            }
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                    active ? 'text-orange' : 'text-white/90 hover:text-orange',
                  )}
                  aria-expanded={openMenu === item.label}
                  aria-haspopup="true"
                  onFocus={() => setOpenMenu(item.label)}
                >
                  {item.label}
                  <ChevronDown
                    className={cn('h-3.5 w-3.5 transition-transform duration-200', openMenu === item.label && 'rotate-180')}
                    aria-hidden
                  />
                </Link>
                <AnimatePresence>
                  {openMenu === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="absolute left-0 top-full w-72 pt-3"
                    >
                      <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white p-2 shadow-card-hover">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="group/item flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-navy-50"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky transition-colors group-hover/item:bg-orange" />
                            <span>
                              <span className="block text-sm font-semibold text-navy">{child.label}</span>
                              {child.description && (
                                <span className="block text-xs text-gray-mid">{child.description}</span>
                              )}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href="/contact" size="sm" variant="primary">
            Get in touch
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden"
          >
            <motion.nav
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/10 bg-navy-900"
              aria-label="Mobile"
            >
              <div className="max-h-[calc(100vh-5rem)] overflow-y-auto px-5 py-4">
                {navItems.map((item) => (
                  <div key={item.label} className="border-b border-white/5 last:border-0">
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setMobileSub((s) => (s === item.label ? null : item.label))}
                          className="flex w-full items-center justify-between py-3.5 text-left text-base font-semibold text-white"
                          aria-expanded={mobileSub === item.label}
                        >
                          {item.label}
                          <ChevronDown
                            className={cn('h-4 w-4 transition-transform', mobileSub === item.label && 'rotate-180')}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileSub === item.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <Link
                                href={item.href}
                                className="block py-3 pl-4 text-sm font-medium text-sky"
                              >
                                All {item.label}
                              </Link>
                              {item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className="block py-3 pl-4 text-sm text-navy-100 hover:text-white"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link href={item.href} className="block py-3.5 text-base font-semibold text-white">
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
                <div className="mt-5 flex flex-col gap-4">
                  <Button href="/contact" variant="primary" className="w-full">
                    Get in touch
                  </Button>
                  <Link
                    href="/admin/login"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 py-3 text-sm text-navy-100 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <Lock className="h-3.5 w-3.5 text-sky" aria-hidden />
                    Admin Login
                  </Link>
                  <SocialIcons
                    className="justify-center"
                    itemClassName="bg-white/10 text-white hover:bg-white/20"
                  />
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
