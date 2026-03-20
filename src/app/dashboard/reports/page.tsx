'use client';

import { useMemo } from 'react';
import { Download, FileDown } from 'lucide-react';
import { DateRangePicker } from '@/components/date-range-picker';
import { INITIAL_BUDGETS } from '@/data/budgets';
import {
  balance,
  dateRangeFromIso,
  expensesByCategory,
  filterByDateRange,
  totalExpenses,
  totalIncome
} from '@/lib/calculations';
import { formatCurrency } from '@/lib/formatters';
import { useFinanceStore } from '@/store/finance.store';

function downloadCsv(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function ReportsPage() {
  const transactions = useFinanceStore((state) => state.transactions);
  const budgets = useFinanceStore((state) => state.budgets);
  const dateRange = useFinanceStore((state) => state.dateRange);

  const filtered = useMemo(() => {
    return filterByDateRange(transactions, dateRangeFromIso(dateRange.from, dateRange.to));
  }, [dateRange.from, dateRange.to, transactions]);

  const income = useMemo(() => totalIncome(filtered), [filtered]);
  const expenses = useMemo(() => totalExpenses(filtered), [filtered]);
  const currentBalance = useMemo(() => balance(filtered), [filtered]);
  const savingsRate = income > 0 ? (currentBalance / income) * 100 : 0;

  const byCategory = useMemo(() => expensesByCategory(filtered), [filtered]);

  const budgetRows = useMemo(() => {
    return (budgets.length ? budgets : INITIAL_BUDGETS).map((budget) => {
      const spent = filtered
        .filter((item) => item.type === 'expense' && item.category === budget.category)
        .reduce((sum, item) => sum + item.amount, 0);

      return {
        ...budget,
        spent
      };
    });
  }, [budgets, filtered]);

  const onExportPdf = async () => {
    const { exportFinancialPdf } = await import('@/lib/pdf-export');
    await exportFinancialPdf({
      rangeLabel: `${dateRange.from} a ${dateRange.to}`,
      income,
      expenses,
      balance: currentBalance,
      savingsRate,
      transactions: filtered,
      byCategory,
      budgets: budgetRows
    });
  };

  const onExportCsv = () => {
    const header = 'fecha,tipo,categoria,subcategoria,descripcion,cuenta,monto,tags';
    const rows = filtered.map((item) =>
      [
        item.date,
        item.type,
        item.category,
        item.subcategory ?? '',
        item.description.replaceAll(',', ' '),
        item.account,
        item.amount,
        item.tags.join('|')
      ].join(',')
    );

    downloadCsv([header, ...rows].join('\n'), `transacciones-${dateRange.from}-${dateRange.to}.csv`);
  };

  return (
    <div className="grid gap-4">
      <DateRangePicker />

      <section className="surface-card p-4">
        <p className="section-kicker">Reportes</p>
        <h2 className="text-xl font-bold">Exportacion de informes</h2>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-lg border border-teal-100 bg-teal-50/60 p-3 dark:border-teal-800 dark:bg-teal-900/20">
            <p className="field-label">Ingresos</p>
            <p className="mt-1 text-lg font-bold">{formatCurrency(income)}</p>
          </article>
          <article className="rounded-lg border border-teal-100 bg-teal-50/60 p-3 dark:border-teal-800 dark:bg-teal-900/20">
            <p className="field-label">Gastos</p>
            <p className="mt-1 text-lg font-bold">{formatCurrency(expenses)}</p>
          </article>
          <article className="rounded-lg border border-teal-100 bg-teal-50/60 p-3 dark:border-teal-800 dark:bg-teal-900/20">
            <p className="field-label">Balance</p>
            <p className="mt-1 text-lg font-bold">{formatCurrency(currentBalance)}</p>
          </article>
          <article className="rounded-lg border border-teal-100 bg-teal-50/60 p-3 dark:border-teal-800 dark:bg-teal-900/20">
            <p className="field-label">Tasa ahorro</p>
            <p className="mt-1 text-lg font-bold">{savingsRate.toFixed(1)}%</p>
          </article>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="btn-primary" onClick={() => void onExportPdf()}>
            <FileDown className="h-4 w-4" />
            Descargar PDF
          </button>
          <button type="button" className="btn-secondary" onClick={onExportCsv}>
            <Download className="h-4 w-4" />
            Descargar CSV
          </button>
        </div>
      </section>
    </div>
  );
}