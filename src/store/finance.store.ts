'use client';

import { format, subDays } from 'date-fns';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { INITIAL_BUDGETS } from '@/data/budgets';
import { INITIAL_GOALS } from '@/data/goals';
import { INITIAL_TRANSACTIONS } from '@/data/transactions';
import { DateRangeValue, FinanceState, Transaction } from '@/types';

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function defaultDateRange(): DateRangeValue {
  return {
    from: format(subDays(new Date(), 90), 'yyyy-MM-dd'),
    to: format(new Date(), 'yyyy-MM-dd')
  };
}

const initialState = {
  transactions: INITIAL_TRANSACTIONS,
  budgets: INITIAL_BUDGETS,
  goals: INITIAL_GOALS,
  dateRange: defaultDateRange()
};

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      ...initialState,
      addTransaction: (transaction) => {
        set((state) => ({
          transactions: [{ ...transaction, id: createId('tx') }, ...state.transactions]
        }));
      },
      updateTransaction: (id, transaction) => {
        set((state) => ({
          transactions: state.transactions.map((item) => (item.id === id ? { ...item, ...transaction } : item))
        }));
      },
      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((item) => item.id !== id)
        }));
      },
      importTransactions: (transactions) => {
        set((state) => {
          const mapped: Transaction[] = transactions.map((transaction) => ({
            ...transaction,
            id: createId('tx')
          }));

          return {
            transactions: [...mapped, ...state.transactions]
          };
        });
      },
      addBudget: (budget) => {
        set((state) => ({
          budgets: [...state.budgets, { ...budget, id: createId('bud') }]
        }));
      },
      updateBudget: (id, budget) => {
        set((state) => ({
          budgets: state.budgets.map((item) => (item.id === id ? { ...item, ...budget } : item))
        }));
      },
      deleteBudget: (id) => {
        set((state) => ({
          budgets: state.budgets.filter((item) => item.id !== id)
        }));
      },
      addGoal: (goal) => {
        set((state) => ({
          goals: [...state.goals, { ...goal, id: createId('goal') }]
        }));
      },
      updateGoal: (id, goal) => {
        set((state) => ({
          goals: state.goals.map((item) => (item.id === id ? { ...item, ...goal } : item))
        }));
      },
      addToGoal: (id, amount) => {
        set((state) => ({
          goals: state.goals.map((item) =>
            item.id === id
              ? {
                  ...item,
                  currentAmount: Math.max(0, item.currentAmount + amount)
                }
              : item
          )
        }));
      },
      deleteGoal: (id) => {
        set((state) => ({
          goals: state.goals.filter((item) => item.id !== id)
        }));
      },
      setDateRange: (dateRange) => {
        set({ dateRange });
      },
      resetToMockData: () => {
        set({
          ...initialState,
          dateRange: defaultDateRange()
        });
      }
    }),
    {
      name: 'finance-dashboard-store',
      version: 1,
      storage: createJSONStorage(() => localStorage)
    }
  )
);
