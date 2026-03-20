'use client';

import { useMemo } from 'react';
import { ArrowDownCircle, ArrowUpCircle, Scale, Wallet } from 'lucide-react';
import { DateRangePicker } from '@/components/date-range-picker';
import { IncomeVsExpenses } from '@/components/charts/income-vs-expenses';
import { MonthlyTrend } from '@/components/charts/monthly-trend';
import { SpendingByCategory } from '@/components/charts/spending-by-category';
import { KpiCard } from '@/components/kpi-card';
import {
  balance,
  dailyBalanceTrend,
  dateRangeFromIso,
  expensesByCategory,
  filterByDateRange,
  monthlyIncomeVsExpenses,
  totalExpenses,
  totalIncome
} from '@/lib/calculations';
import { formatCompactCurrency, formatCurrency, formatPercent } from '@/lib/formatters';
import { useFinanceStore } from '@/store/finance.store';

export default function DashboardOverviewPage() {
  const transactions = useFinanceStore((state) => state.transactions);
  const dateRange = useFinanceStore((state) => state.dateRange);

  const filtered = useMemo(() => {
    return filterByDateRange(transactions, dateRangeFromIso(dateRange.from, dateRange.to));
  }, [dateRange.from, dateRange.to, transactions]);

  const income = useMemo(() => totalIncome(filtered), [filtered]);
  const expenses = useMemo(() => totalExpenses(filtered), [filtered]);
  const currentBalance = useMemo(() => balance(filtered), [filtered]);
  const savingsRate = income > 0 ? (currentBalance / income) * 100 : 0;

  const byCategory = useMemo(() => expensesByCategory(filtered), [filtered]);
  const byMonth = useMemo(() => monthlyIncomeVsExpenses(filtered), [filtered]);
  const trend = useMemo(() => dailyBalanceTrend(filtered), [filtered]);

  const latest = useMemo(() => [...filtered].slice(0, 5), [filtered]);

  return (
    <div className="grid gap-4">
      <DateRangePicker />

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Balance"
          value={formatCurrency(currentBalance)}
          hint={currentBalance >= 0 ? 'Balance positivo' : 'Balance negativo'}
          icon={<Scale className="h-4 w-4" />}
          tone={currentBalance >= 0 ? 'positive' : 'negative'}
        />
        <KpiCard
          label="Ingresos"
          value={formatCurrency(income)}
          hint={`Total periodo: ${formatCompactCurrency(income)}`}
          icon={<ArrowUpCircle className="h-4 w-4" />}
          tone="positive"
        />
        <KpiCard
          label="Gastos"
          value={formatCurrency(expenses)}
          hint={`Total periodo: ${formatCompactCurrency(expenses)}`}
          icon={<ArrowDownCircle className="h-4 w-4" />}
          tone="negative"
        />
        <KpiCard
          label="Tasa de ahorro"
          value={formatPercent(savingsRate)}
          hint={income > 0 ? 'Balance / ingresos' : 'Sin ingresos en periodo'}
          icon={<Wallet className="h-4 w-4" />}
          tone={savingsRate >= 0 ? 'positive' : 'negative'}
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <SpendingByCategory data={byCategory} />
        <IncomeVsExpenses data={byMonth} />
      </section>

      <MonthlyTrend data={trend} />

      <section className="surface-card p-4">
        <div className="flex items-center justify-between">
          <p className="field-label">Ultimas transacciones</p>
          <span className="text-sm text-muted">{latest.length} registros</span>
        </div>

        {latest.length === 0 ? (
          <p className="mt-3 text-sm text-muted">No hay transacciones en este periodo.</p>
        ) : (
          <ul className="mt-3 grid gap-2">
            {latest.map((item) => (
              <li key={item.id} className="rounded-lg border border-teal-100 bg-teal-50/60 p-3 dark:border-teal-800 dark:bg-teal-900/20">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">{item.description}</p>
                    <p className="text-xs text-muted">{item.date} - {item.category} - {item.account}</p>
                  </div>
                  <p className={item.type === 'income' ? 'kpi-positive font-bold' : 'kpi-negative font-bold'}>
                    {item.type === 'income' ? '+' : '-'} {formatCurrency(item.amount)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
