'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BadgeDollarSign, ShieldCheck, TrendingUp } from 'lucide-react';
import { getCurrentUser, getDemoUsers, login } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const demoUsers = useMemo(() => getDemoUsers(), []);

  const [email, setEmail] = useState(demoUsers[0]?.email ?? '');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');

  useEffect(() => {
    if (getCurrentUser()) {
      router.replace('/dashboard');
    }
  }, [router]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = login(email, password);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    router.push('/dashboard');
  };

  return (
    <main className="app-shell flex items-center justify-center">
      <section className="surface-card grid w-full overflow-hidden lg:grid-cols-[1.05fr_0.95fr]">
        <aside className="relative overflow-hidden bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-700 p-8 text-teal-50">
          <p className="section-kicker text-teal-100">Proyecto 08</p>
          <h1 className="mt-2 text-3xl font-bold">Dashboard Financiero Personal</h1>
          <p className="mt-3 text-sm text-teal-100/95">
            Gestiona ingresos, gastos, presupuestos y metas de ahorro con analitica interactiva y persistencia local.
          </p>

          <div className="mt-8 grid gap-3 text-sm">
            <p className="inline-flex items-center gap-2"><TrendingUp className="h-4 w-4" /> KPIs y graficos en tiempo real</p>
            <p className="inline-flex items-center gap-2"><BadgeDollarSign className="h-4 w-4" /> Presupuestos y metas con seguimiento</p>
            <p className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Persistencia con Zustand + localStorage</p>
          </div>
        </aside>

        <div className="p-6 md:p-8">
          <p className="section-kicker">Acceso demo</p>
          <h2 className="mt-1 text-2xl font-bold">Iniciar sesion</h2>
          <p className="mt-1 text-sm text-muted">Selecciona un perfil o escribe credenciales manualmente.</p>

          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {demoUsers.map((user) => (
              <button
                key={user.id}
                type="button"
                className="btn-secondary justify-start"
                onClick={() => {
                  setEmail(user.email);
                  setPassword('demo123');
                  setError('');
                }}
              >
                {user.role}
              </button>
            ))}
          </div>

          <form className="mt-5 grid gap-3" onSubmit={onSubmit}>
            <label className="grid gap-1">
              <span className="field-label">Email</span>
              <input className="input-field" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </label>

            <label className="grid gap-1">
              <span className="field-label">Password</span>
              <input
                className="input-field"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>

            {error ? <p className="text-sm text-red-600">{error}</p> : null}

            <button className="btn-primary" type="submit">
              Ingresar al dashboard
            </button>
          </form>

          <div className="mt-4 rounded-lg border border-teal-200 bg-teal-50 p-3 text-xs text-teal-700 dark:border-teal-800 dark:bg-teal-900/20 dark:text-teal-100">
            Credenciales demo: cualquier perfil con password <strong>demo123</strong>
          </div>
        </div>
      </section>
    </main>
  );
}
