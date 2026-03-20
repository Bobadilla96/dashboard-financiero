import { ReactNode } from 'react';

interface KpiCardProps {
  label: string;
  value: string;
  hint?: string;
  icon: ReactNode;
  tone?: 'default' | 'positive' | 'negative';
}

export function KpiCard({ label, value, hint, icon, tone = 'default' }: KpiCardProps) {
  return (
    <article className="surface-card p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="field-label">{label}</p>
        <span className="text-muted">{icon}</span>
      </div>
      <p
        className={`mt-2 text-2xl font-bold ${
          tone === 'positive' ? 'kpi-positive' : tone === 'negative' ? 'kpi-negative' : ''
        }`}
      >
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </article>
  );
}
