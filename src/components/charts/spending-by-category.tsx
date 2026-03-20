'use client';

import { useSyncExternalStore } from 'react';
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { ExpenseByCategory } from '@/types';
import { formatCurrency } from '@/lib/formatters';

interface SpendingByCategoryProps {
  data: ExpenseByCategory[];
}

const tooltipFormatter = (value: unknown) => formatCurrency(Number(value ?? 0));
const subscribe = () => () => undefined;

export function SpendingByCategory({ data }: SpendingByCategoryProps) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  return (
    <article className="surface-card p-4">
      <p className="field-label">Gastos por categoria</p>
      <div className="mt-2 h-72 min-h-[288px]">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={280} minHeight={240}>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={96} innerRadius={48}>
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={tooltipFormatter} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : null}
      </div>
    </article>
  );
}
