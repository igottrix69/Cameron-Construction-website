'use client';

import { usePathname } from 'next/navigation';
import { AdminGuard } from '@/components/admin/AdminGuard';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === '/admin/login';

  return (
    <AdminGuard>
      {isLogin ? (
        children
      ) : (
        <div className="flex min-h-screen bg-slate-50">
          <AdminSidebar />
          <div className="ml-16 flex-1 transition-all duration-300 lg:ml-64">
            {children}
          </div>
        </div>
      )}
    </AdminGuard>
  );
}
