'use client';

import { useSyncExternalStore } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { DailyTrendPoint } from '@/types';
import { formatCurrency } from '@/lib/formatters';

interface MonthlyTrendProps {
  data: DailyTrendPoint[];
}

const tooltipFormatter = (value: unknown) => formatCurrency(Number(value ?? 0));
const subscribe = () => () => undefined;

export function MonthlyTrend({ data }: MonthlyTrendProps) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  return (
    <article className="surface-card p-4">
      <p className="field-label">Tendencia de balance</p>
      <div className="mt-2 h-72 min-h-[288px]">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={280} minHeight={240}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#7aa69744" />
              <XAxis dataKey="date" tickFormatter={(value: string) => value.slice(5)} minTickGap={24} />
              <YAxis />
              <Tooltip formatter={tooltipFormatter} />
              <Line type="monotone" dataKey="balance" stroke="#0f766e" strokeWidth={2.4} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        ) : null}
      </div>
    </article>
  );
}
