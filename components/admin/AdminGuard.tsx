'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { checkSession } from '@/lib/admin/auth';

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState<'loading' | 'authed' | 'unauthed'>('loading');

  useEffect(() => {
    let cancelled = false;
    checkSession().then((ok) => {
      if (cancelled) return;
      setStatus(ok ? 'authed' : 'unauthed');
      if (!ok && pathname !== '/admin/login') {
        router.replace('/admin/login');
      }
    });
    return () => { cancelled = true; };
  }, [pathname, router]);

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
      </div>
    );
  }

  if (status === 'unauthed' && pathname !== '/admin/login') return null;
  return <>{children}</>;
}
