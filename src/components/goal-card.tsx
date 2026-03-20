import { CheckCircle2, PlusCircle } from 'lucide-react';
import { dailySavingsNeeded, daysRemaining } from '@/lib/calculations';
import { IconByName } from '@/lib/icon-map';
import { formatCurrency } from '@/lib/formatters';
import { SavingsGoal } from '@/types';

interface GoalCardProps {
  goal: SavingsGoal;
  onAddFunds: (goal: SavingsGoal) => void;
  onDelete: (id: string) => void;
}

export function GoalCard({ goal, onAddFunds, onDelete }: GoalCardProps) {
  const percent = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  const remainingDays = daysRemaining(goal.deadline);
  const dailyNeeded = dailySavingsNeeded(goal);
  const completed = percent >= 100;

  return (
    <article className="surface-card p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="field-label">Meta de ahorro</p>
          <h3 className="mt-1 inline-flex items-center gap-2 text-lg font-bold">
            <IconByName name={goal.icon} className="h-4 w-4 text-muted" />
            {goal.name}
          </h3>
        </div>
        {completed ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> : null}
      </div>

      <p className="mt-3 text-sm text-muted">
        {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)} ({percent.toFixed(1)}%)
      </p>

      <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700/60">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${percent}%`, background: goal.color }}
        />
      </div>

      <div className="mt-3 grid gap-1 text-sm text-muted">
        <p>Fecha limite: {goal.deadline}</p>
        <p>Dias restantes: {remainingDays}</p>
        <p>Necesitas ahorrar: {formatCurrency(dailyNeeded)} por dia</p>
      </div>

      <div className="mt-3 flex gap-2">
        <button type="button" className="btn-secondary" onClick={() => onAddFunds(goal)}>
          <PlusCircle className="h-4 w-4" />
          Abonar
        </button>
        <button type="button" className="btn-danger" onClick={() => onDelete(goal.id)}>
          Eliminar
        </button>
      </div>
    </article>
  );
}