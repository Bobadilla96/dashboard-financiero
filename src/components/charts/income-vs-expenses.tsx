'use client';

import { useSyncExternalStore } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { MonthlyIncomeExpense } from '@/types';
import { formatCurrency, formatMonthLabel } from '@/lib/formatters';

interface IncomeVsExpensesProps {
  data: MonthlyIncomeExpense[];
}

const tooltipFormatter = (value: unknown) => formatCurrency(Number(value ?? 0));
const tooltipLabelFormatter = (value: unknown) => formatMonthLabel(String(value ?? ''));
const subscribe = () => () => undefined;

export function IncomeVsExpenses({ data }: IncomeVsExpensesProps) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  return (
    <article className="surface-card p-4">
      <p className="field-label">Ingresos vs gastos por mes</p>
      <div className="mt-2 h-72 min-h-[288px]">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={280} minHeight={240}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#7aa69744" />
              <XAxis dataKey="month" tickFormatter={formatMonthLabel} />
              <YAxis />
              <Tooltip formatter={tooltipFormatter} labelFormatter={tooltipLabelFormatter} />
              <Legend />
              <Bar dataKey="income" name="Ingresos" fill="#16a34a" radius={[5, 5, 0, 0]} />
              <Bar dataKey="expenses" name="Gastos" fill="#dc2626" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : null}
      </div>
    </article>
  );
}
