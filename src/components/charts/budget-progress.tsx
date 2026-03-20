'use client';

import { useSyncExternalStore } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { formatCurrency } from '@/lib/formatters';

interface BudgetProgressProps {
  data: Array<{ category: string; limit: number; spent: number }>;
}

const tooltipFormatter = (value: unknown) => formatCurrency(Number(value ?? 0));
const subscribe = () => () => undefined;

export function BudgetProgress({ data }: BudgetProgressProps) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  return (
    <article className="surface-card p-4">
      <p className="field-label">Progreso de presupuestos</p>
      <div className="mt-2 h-80 min-h-[320px]">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={320} minHeight={280}>
            <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#7aa69744" />
              <XAxis type="number" />
              <YAxis dataKey="category" type="category" width={120} />
              <Tooltip formatter={tooltipFormatter} />
              <Bar dataKey="limit" fill="#0ea5a1" name="Limite" radius={[0, 6, 6, 0]} />
              <Bar dataKey="spent" fill="#ef4444" name="Gastado" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : null}
      </div>
    </article>
  );
}
