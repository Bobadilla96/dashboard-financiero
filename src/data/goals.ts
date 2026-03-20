import { SavingsGoal } from '@/types';

export const INITIAL_GOALS: SavingsGoal[] = [
  {
    id: 'goal-1',
    name: 'Fondo de emergencia',
    targetAmount: 5000,
    currentAmount: 3200,
    deadline: '2026-11-30',
    icon: 'Shield',
    color: '#16a34a'
  },
  {
    id: 'goal-2',
    name: 'Vacaciones',
    targetAmount: 2200,
    currentAmount: 860,
    deadline: '2026-12-15',
    icon: 'Plane',
    color: '#2563eb'
  },
  {
    id: 'goal-3',
    name: 'Laptop nueva',
    targetAmount: 1800,
    currentAmount: 1250,
    deadline: '2026-07-30',
    icon: 'Laptop',
    color: '#f59e0b'
  }
];
