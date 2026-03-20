'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { DashboardHeader } from '@/components/layout/dashboard-header';
import { DashboardSidebar } from '@/components/layout/dashboard-sidebar';
import { getCurrentUser } from '@/lib/auth';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!getCurrentUser()) {
      router.replace(`/login?from=${encodeURIComponent(pathname)}`);
    }
  }, [pathname, router]);

  return (
    <main className="app-shell grid gap-4 lg:grid-cols-[270px_1fr]">
      <DashboardSidebar />
      <section className="grid gap-4">
        <DashboardHeader />
        {children}
      </section>
    </main>
  );
}
