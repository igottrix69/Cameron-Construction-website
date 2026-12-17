'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Shield,
  FileText,
  Wrench,
  Package,
  Newspaper,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { logout } from '@/lib/admin/auth';
import { useRouter } from 'next/navigation';

type MenuItem = {
  label: string;
  href?: string;
  icon: React.ElementType;
  children?: { label: string; href: string }[];
};

const menuItems: MenuItem[] = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  {
    label: 'Pages',
    icon: FileText,
    children: [
      { label: 'Home', href: '/admin/content?section=home' },
      { label: 'About', href: '/admin/content?section=about' },
      { label: 'Company Profile', href: '/admin/content?section=company-profile' },
      { label: 'Team', href: '/admin/content?section=team' },
      { label: 'Responsibility', href: '/admin/content?section=responsibility' },
      { label: 'Contact', href: '/admin/content?section=contact' },
      { label: 'Recruitment', href: '/admin/content?section=recruitment' },
      { label: 'Culture', href: '/admin/content?section=culture' },
    ],
  },
  {
    label: 'Services',
    icon: Wrench,
    children: [
      { label: 'Machinery Hire', href: '/admin/content?section=machinery-hire' },
      { label: 'Equipment for Sale', href: '/admin/content?section=equipment-for-sale' },
      { label: 'Labour Hire', href: '/admin/content?section=labour-hire' },
      { label: 'Construction Services', href: '/admin/content?section=construction-services' },
      { label: 'Aggregate Services', href: '/admin/content?section=aggregate-services' },
      { label: 'Concrete Solutions', href: '/admin/content?section=concrete-solutions' },
    ],
  },
  { label: 'Equipment Store', href: '/admin/equipment', icon: Package },
  { label: 'Blog Posts', href: '/admin/blogs', icon: Newspaper },
  { label: 'Security', href: '/admin/security', icon: Shield },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSections, setOpenSections] = useState<string[]>([]);
  const fullUrl = typeof window !== 'undefined' ? window.location.href : '';

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const toggleSection = (label: string) => {
    setOpenSections((s) => (s.includes(label) ? s.filter((x) => x !== label) : [...s, label]));
  };

  const isActive = (href: string) => {
    if (href.includes('?')) return fullUrl.includes(href);
    return pathname === href;
  };

  const handleLogout = async () => {
    await logout();
    router.push('/admin/login');
  };

  const navContent = (
    <>
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {menuItems.map((item) => {
            if (item.href && !item.children) {
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive(item.href)
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                    title={collapsed ? item.label : undefined}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    {(!collapsed || mobileOpen) && <span>{item.label}</span>}
                  </Link>
                </li>
              );
            }

            const isOpen = openSections.includes(item.label);
            return (
              <li key={item.label}>
                <button
                  onClick={() => (!collapsed || mobileOpen) && toggleSection(item.label)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {(!collapsed || mobileOpen) && (
                    <>
                      <span className="flex-1 text-left">{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </>
                  )}
                </button>
                {(!collapsed || mobileOpen) && isOpen && item.children && (
                  <ul className="mt-1 space-y-0.5 pl-6">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                            isActive(child.href)
                              ? 'bg-blue-600/20 text-blue-400'
                              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-slate-700 p-2">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          title={collapsed ? 'View Site' : undefined}
        >
          <FileText className="h-5 w-5 shrink-0" />
          {(!collapsed || mobileOpen) && <span>View Live Site</span>}
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-400 transition-colors hover:bg-red-900/30 hover:text-red-300"
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {(!collapsed || mobileOpen) && <span>Logout</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-3 border-b border-slate-200 bg-slate-900 px-4 lg:hidden">
        <button
          onClick={() => setMobileOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-slate-800"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/cc-emblem.png" alt="" aria-hidden draggable={false} className="h-7 w-7 object-contain" />
        <span className="text-sm font-semibold text-white">Cameron Construction</span>
      </div>

      {/* Mobile overlay sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative flex h-full w-72 max-w-[85vw] flex-col bg-slate-900 text-white shadow-2xl">
            <div className="flex h-14 items-center justify-between border-b border-slate-700 px-4">
              <Link href="/admin" className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/cc-emblem.png" alt="" aria-hidden draggable={false} className="h-8 w-8 shrink-0 object-contain" />
                <span className="font-semibold">Cameron Construction</span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {navContent}
          </aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 hidden h-screen flex-col border-r border-slate-700 bg-slate-900 text-white transition-all duration-300 lg:flex ${collapsed ? 'w-16' : 'w-64'}`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-700 px-4">
          <Link href="/admin" className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/cc-emblem.png" alt="" aria-hidden draggable={false} className="h-8 w-8 shrink-0 object-contain" />
            {!collapsed && <span className="font-semibold">Cameron Construction</span>}
          </Link>
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>
        {navContent}
      </aside>
    </>
  );
}
