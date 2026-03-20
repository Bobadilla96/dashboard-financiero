'use client';

import { useEffect, useState } from 'react';
import { Moon, RotateCcw, Sun } from 'lucide-react';
import { getCurrentUser, logout } from '@/lib/auth';
import { useFinanceStore } from '@/store/finance.store';

function getInitialDarkState(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  return window.localStorage.getItem('fintrack_theme') === 'dark';
}

export function DashboardHeader() {
  const user = getCurrentUser();
  const resetToMockData = useFinanceStore((state) => state.resetToMockData);

  const [dark, setDark] = useState<boolean>(getInitialDarkState);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    window.localStorage.setItem('fintrack_theme', dark ? 'dark' : 'light');
  }, [dark]);

  const toggleTheme = () => {
    setDark((current) => !current);
  };

  const onLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <header className="surface-card flex flex-wrap items-center justify-between gap-2 p-3">
      <div>
        <p className="section-kicker">Sesion</p>
        <h1 className="text-lg font-bold">{user?.name ?? 'Usuario demo'}</h1>
        <p className="text-sm text-muted">{user?.email ?? 'demo@finanzas.app'}</p>
      </div>

      <div className="flex items-center gap-2">
        <button className="btn-ghost" type="button" onClick={() => resetToMockData()}>
          <RotateCcw className="h-4 w-4" />
          Reset datos
        </button>
        <button className="btn-ghost" type="button" onClick={toggleTheme}>
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {dark ? 'Claro' : 'Oscuro'}
        </button>
        <button className="btn-secondary" type="button" onClick={onLogout}>
          Salir
        </button>
      </div>
    </header>
  );
}