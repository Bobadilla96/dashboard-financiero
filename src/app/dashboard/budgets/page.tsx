'use client';

import { useMemo, useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { BudgetCard } from '@/components/budget-card';
import { DateRangePicker } from '@/components/date-range-picker';
import { BudgetProgress } from '@/components/charts/budget-progress';
import { CATEGORIES } from '@/data/categories';
import { categorySpentThisMonth } from '@/lib/calculations';
import { formatCurrency } from '@/lib/formatters';
import { useFinanceStore } from '@/store/finance.store';
import { Budget } from '@/types';

export default function BudgetsPage() {
  const budgets = useFinanceStore((state) => state.budgets);
  const transactions = useFinanceStore((state) => state.transactions);
  const addBudget = useFinanceStore((state) => state.addBudget);
  const updateBudget = useFinanceStore((state) => state.updateBudget);
  const deleteBudget = useFinanceStore((state) => state.deleteBudget);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Budget | null>(null);
  const [category, setCategory] = useState('Comida');
  const [limit, setLimit] = useState('100');

  const budgetStats = useMemo(
    () =>
      budgets.map((budget) => ({
        ...budget,
        spent: categorySpentThisMonth(transactions, budget.category)
      })),
    [budgets, transactions]
  );

  const totalLimit = budgetStats.reduce((sum, item) => sum + item.limit, 0);
  const totalSpent = budgetStats.reduce((sum, item) => sum + item.spent, 0);

  const openCreate = () => {
    setEditing(null);
    setCategory('Comida');
    setLimit('100');
    setOpen(true);
  };

  const openEdit = (budget: Budget) => {
    setEditing(budget);
    setCategory(budget.category);
    setLimit(String(budget.limit));
    setOpen(true);
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const numeric = Number(limit);

    if (!Number.isFinite(numeric) || numeric <= 0) {
      return;
    }

    if (editing) {
      updateBudget(editing.id, { category, limit: numeric });
    } else {
      addBudget({ category, limit: numeric, period: 'monthly' });
    }

    setOpen(false);
  };

  return (
    <div className="grid gap-4">
      <DateRangePicker />

      <section className="surface-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="section-kicker">Control mensual</p>
            <h2 className="text-xl font-bold">Presupuestos por categoria</h2>
          </div>
          <button type="button" className="btn-primary" onClick={openCreate}>
            <PlusCircle className="h-4 w-4" />
            Agregar presupuesto
          </button>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <article className="rounded-lg border border-teal-100 bg-teal-50/60 p-3 dark:border-teal-800 dark:bg-teal-900/20">
            <p className="field-label">Total presupuestado</p>
            <p className="mt-1 text-xl font-bold">{formatCurrency(totalLimit)}</p>
          </article>
          <article className="rounded-lg border border-teal-100 bg-teal-50/60 p-3 dark:border-teal-800 dark:bg-teal-900/20">
            <p className="field-label">Total gastado (mes actual)</p>
            <p className="mt-1 text-xl font-bold">{formatCurrency(totalSpent)}</p>
          </article>
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {budgetStats.map((budget) => (
          <BudgetCard key={budget.id} budget={budget} spent={budget.spent} onEdit={openEdit} onDelete={deleteBudget} />
        ))}
      </section>

      <BudgetProgress data={budgetStats.map((item) => ({ category: item.category, limit: item.limit, spent: item.spent }))} />

      {open ? (
        <div className="modal-backdrop">
          <div className="modal-panel max-w-md">
            <h3 className="text-lg font-bold">{editing ? 'Editar presupuesto' : 'Nuevo presupuesto'}</h3>
            <form className="mt-4 grid gap-3" onSubmit={onSubmit}>
              <label className="grid gap-1">
                <span className="field-label">Categoria</span>
                <select className="select-field" value={category} onChange={(event) => setCategory(event.target.value)}>
                  {CATEGORIES.filter((item) => item.type === 'expense').map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1">
                <span className="field-label">Limite mensual</span>
                <input className="input-field" type="number" min={1} value={limit} onChange={(event) => setLimit(event.target.value)} />
              </label>

              <div className="flex justify-end gap-2">
                <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
