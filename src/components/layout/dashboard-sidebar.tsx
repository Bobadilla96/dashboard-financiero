'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BarChart3, Flag, LayoutDashboard, ListOrdered, Menu, ReceiptText, X } from 'lucide-react';

const LINKS = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/transactions', label: 'Transacciones', icon: ListOrdered },
  { href: '/dashboard/budgets', label: 'Presupuestos', icon: BarChart3 },
  { href: '/dashboard/goals', label: 'Metas', icon: Flag },
  { href: '/dashboard/reports', label: 'Reportes', icon: ReceiptText }
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const [openMobile, setOpenMobile] = useState(false);

  return (
    <aside className="surface-card h-fit p-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="section-kicker">FinTrack</p>
          <h2 className="mt-1 text-lg font-bold">Dashboard Financiero</h2>
        </div>

        <button type="button" className="btn-ghost lg:hidden" onClick={() => setOpenMobile((current) => !current)}>
          {openMobile ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          {openMobile ? 'Cerrar' : 'Menu'}
        </button>
      </div>

      <nav className={`${openMobile ? 'mt-4 grid' : 'hidden'} gap-1 lg:mt-4 lg:grid`}>
        {LINKS.map((link) => {
          const active = pathname === link.href;
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpenMobile(false)}
              className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                active
                  ? 'bg-teal-700 text-teal-50 dark:bg-teal-500 dark:text-slate-950'
                  : 'text-muted hover:bg-teal-50 dark:text-slate-200 dark:hover:bg-teal-900/40'
              }`}
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}