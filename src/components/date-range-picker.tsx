'use client';

import { endOfMonth, format, startOfMonth, startOfWeek, subDays } from 'date-fns';
import { CalendarRange } from 'lucide-react';
import { useFinanceStore } from '@/store/finance.store';

function todayIso(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

export function DateRangePicker() {
  const dateRange = useFinanceStore((state) => state.dateRange);
  const setDateRange = useFinanceStore((state) => state.setDateRange);

  const setPresetToday = () => {
    const now = todayIso();
    setDateRange({ from: now, to: now });
  };

  const setPresetWeek = () => {
    const from = format(startOfWeek(new Date(), { weekStartsOn: 1 }), 'yyyy-MM-dd');
    setDateRange({ from, to: todayIso() });
  };

  const setPresetMonth = () => {
    const from = format(startOfMonth(new Date()), 'yyyy-MM-dd');
    const to = format(endOfMonth(new Date()), 'yyyy-MM-dd');
    setDateRange({ from, to });
  };

  const setPresetThreeMonths = () => {
    const from = format(subDays(new Date(), 90), 'yyyy-MM-dd');
    setDateRange({ from, to: todayIso() });
  };

  return (
    <section className="surface-card p-4">
      <div className="flex flex-wrap items-center gap-2">
        <p className="field-label inline-flex items-center gap-1.5">
          <CalendarRange className="h-4 w-4" />
          Rango de fecha
        </p>

        <button type="button" className="btn-ghost" onClick={setPresetToday}>
          Hoy
        </button>
        <button type="button" className="btn-ghost" onClick={setPresetWeek}>
          Esta semana
        </button>
        <button type="button" className="btn-ghost" onClick={setPresetMonth}>
          Este mes
        </button>
        <button type="button" className="btn-ghost" onClick={setPresetThreeMonths}>
          Ultimos 3 meses
        </button>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
        <label className="grid gap-1">
          <span className="field-label">Desde</span>
          <input
            className="input-field"
            type="date"
            value={dateRange.from}
            onChange={(event) => setDateRange({ ...dateRange, from: event.target.value })}
          />
        </label>
        <label className="grid gap-1">
          <span className="field-label">Hasta</span>
          <input
            className="input-field"
            type="date"
            value={dateRange.to}
            onChange={(event) => setDateRange({ ...dateRange, to: event.target.value })}
          />
        </label>
        <div className="self-end text-xs text-muted">
          {dateRange.from} {'->'} {dateRange.to}
        </div>
      </div>
    </section>
  );
}