import { AlertTriangle, Pencil, Trash2 } from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { budgetUsagePercent } from '@/lib/calculations';
import { IconByName } from '@/lib/icon-map';
import { formatCurrency } from '@/lib/formatters';
import { Budget } from '@/types';

interface BudgetCardProps {
  budget: Budget;
  spent: number;
  onEdit: (budget: Budget) => void;
  onDelete: (id: string) => void;
}

export function BudgetCard({ budget, spent, onEdit, onDelete }: BudgetCardProps) {
  const percent = budgetUsagePercent(spent, budget.limit);
  const category = CATEGORIES.find((item) => item.name === budget.category);
  const iconName = category?.icon ?? 'Target';

  const colorClass = percent > 90 ? 'bg-red-500' : percent > 70 ? 'bg-amber-500' : 'bg-emerald-500';
  const remain = budget.limit - spent;

  return (
    <article className="surface-card p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="field-label">Presupuesto</p>
          <h3 className="mt-1 inline-flex items-center gap-2 text-lg font-bold">
            <IconByName name={iconName} className="h-4 w-4 text-muted" />
            {budget.category}
          </h3>
        </div>
        <div className="flex gap-1">
          <button type="button" className="btn-ghost" onClick={() => onEdit(budget)}>
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button type="button" className="btn-danger" onClick={() => onDelete(budget.id)}>
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <p className="mt-3 text-sm text-muted">
        {formatCurrency(spent)} de {formatCurrency(budget.limit)}
      </p>

      <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700/60">
        <div className={`h-full rounded-full ${colorClass}`} style={{ width: `${Math.min(percent, 100)}%` }} />
      </div>

      <p className="mt-2 text-sm">
        {remain >= 0 ? (
          <span className="kpi-positive">Te quedan {formatCurrency(remain)}</span>
        ) : (
          <span className="kpi-negative inline-flex items-center gap-1">
            <AlertTriangle className="h-4 w-4" /> Excedido por {formatCurrency(Math.abs(remain))}
          </span>
        )}
      </p>
    </article>
  );
}