'use client';

import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { GoalCard } from '@/components/goal-card';
import { DateRangePicker } from '@/components/date-range-picker';
import { useFinanceStore } from '@/store/finance.store';
import { SavingsGoal } from '@/types';

export default function GoalsPage() {
  const goals = useFinanceStore((state) => state.goals);
  const addGoal = useFinanceStore((state) => state.addGoal);
  const addToGoal = useFinanceStore((state) => state.addToGoal);
  const deleteGoal = useFinanceStore((state) => state.deleteGoal);

  const [openGoal, setOpenGoal] = useState(false);
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [deadline, setDeadline] = useState(new Date().toISOString().slice(0, 10));

  const [selectedGoal, setSelectedGoal] = useState<SavingsGoal | null>(null);
  const [contribution, setContribution] = useState('');

  const onCreateGoal = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const target = Number(targetAmount);
    if (!name.trim() || !Number.isFinite(target) || target <= 0) {
      return;
    }

    addGoal({
      name,
      targetAmount: target,
      currentAmount: 0,
      deadline,
      icon: 'Target',
      color: '#0f766e'
    });

    setOpenGoal(false);
    setName('');
    setTargetAmount('');
  };

  const onAddFunds = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedGoal) {
      return;
    }

    const amount = Number(contribution);
    if (!Number.isFinite(amount) || amount <= 0) {
      return;
    }

    addToGoal(selectedGoal.id, amount);
    setSelectedGoal(null);
    setContribution('');
  };

  return (
    <div className="grid gap-4">
      <DateRangePicker />

      <section className="surface-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="section-kicker">Ahorro</p>
            <h2 className="text-xl font-bold">Metas financieras</h2>
          </div>
          <button type="button" className="btn-primary" onClick={() => setOpenGoal(true)}>
            <PlusCircle className="h-4 w-4" />
            Nueva meta
          </button>
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {goals.map((goal) => (
          <GoalCard key={goal.id} goal={goal} onAddFunds={setSelectedGoal} onDelete={deleteGoal} />
        ))}
      </section>

      {openGoal ? (
        <div className="modal-backdrop">
          <div className="modal-panel max-w-md">
            <h3 className="text-lg font-bold">Nueva meta de ahorro</h3>
            <form className="mt-4 grid gap-3" onSubmit={onCreateGoal}>
              <label className="grid gap-1">
                <span className="field-label">Nombre</span>
                <input className="input-field" value={name} onChange={(event) => setName(event.target.value)} required />
              </label>
              <label className="grid gap-1">
                <span className="field-label">Monto objetivo</span>
                <input
                  className="input-field"
                  type="number"
                  min={1}
                  value={targetAmount}
                  onChange={(event) => setTargetAmount(event.target.value)}
                  required
                />
              </label>
              <label className="grid gap-1">
                <span className="field-label">Fecha limite</span>
                <input className="input-field" type="date" value={deadline} onChange={(event) => setDeadline(event.target.value)} required />
              </label>
              <div className="flex justify-end gap-2">
                <button type="button" className="btn-ghost" onClick={() => setOpenGoal(false)}>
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

      {selectedGoal ? (
        <div className="modal-backdrop">
          <div className="modal-panel max-w-md">
            <h3 className="text-lg font-bold">Abonar a {selectedGoal.name}</h3>
            <form className="mt-4 grid gap-3" onSubmit={onAddFunds}>
              <label className="grid gap-1">
                <span className="field-label">Monto</span>
                <input
                  className="input-field"
                  type="number"
                  min={1}
                  value={contribution}
                  onChange={(event) => setContribution(event.target.value)}
                />
              </label>
              <div className="flex justify-end gap-2">
                <button type="button" className="btn-ghost" onClick={() => setSelectedGoal(null)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Abonar
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
