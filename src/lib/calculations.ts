import {
  addDays,
  compareAsc,
  endOfMonth,
  format,
  isAfter,
  isBefore,
  isSameMonth,
  parseISO,
  startOfDay,
  startOfMonth
} from 'date-fns';
import { CATEGORIES } from '@/data/categories';
import { DailyTrendPoint, DateRange, ExpenseByCategory, MonthlyIncomeExpense, SavingsGoal, Transaction } from '@/types';

function asDay(date: Date): Date {
  return startOfDay(date);
}

export function filterByDateRange(transactions: Transaction[], range: DateRange): Transaction[] {
  const from = asDay(range.from);
  const to = asDay(range.to);

  return transactions.filter((transaction) => {
    const date = asDay(parseISO(transaction.date));
    return !isBefore(date, from) && !isAfter(date, to);
  });
}

export function totalIncome(transactions: Transaction[]): number {
  return transactions.reduce((total, transaction) => {
    return transaction.type === 'income' ? total + transaction.amount : total;
  }, 0);
}

export function totalExpenses(transactions: Transaction[]): number {
  return transactions.reduce((total, transaction) => {
    return transaction.type === 'expense' ? total + transaction.amount : total;
  }, 0);
}

export function balance(transactions: Transaction[]): number {
  return totalIncome(transactions) - totalExpenses(transactions);
}

export function expensesByCategory(transactions: Transaction[]): ExpenseByCategory[] {
  const totals = new Map<string, number>();

  transactions.forEach((transaction) => {
    if (transaction.type !== 'expense') {
      return;
    }

    totals.set(transaction.category, (totals.get(transaction.category) ?? 0) + transaction.amount);
  });

  return Array.from(totals.entries())
    .map(([name, value]) => ({
      name,
      value,
      color: CATEGORIES.find((item) => item.name === name)?.color ?? '#64748b'
    }))
    .sort((a, b) => b.value - a.value);
}

export function monthlyIncomeVsExpenses(transactions: Transaction[]): MonthlyIncomeExpense[] {
  const monthMap = new Map<string, MonthlyIncomeExpense>();

  transactions.forEach((transaction) => {
    const month = transaction.date.slice(0, 7);
    const entry = monthMap.get(month) ?? { month, income: 0, expenses: 0 };

    if (transaction.type === 'income') {
      entry.income += transaction.amount;
    } else {
      entry.expenses += transaction.amount;
    }

    monthMap.set(month, entry);
  });

  return Array.from(monthMap.values()).sort((a, b) => compareAsc(parseISO(`${a.month}-01`), parseISO(`${b.month}-01`)));
}

export function dailyBalanceTrend(transactions: Transaction[]): DailyTrendPoint[] {
  if (transactions.length === 0) {
    return [];
  }

  const sorted = [...transactions].sort((a, b) => compareAsc(parseISO(a.date), parseISO(b.date)));
  let running = 0;

  return sorted.map((transaction) => {
    running += transaction.type === 'income' ? transaction.amount : -transaction.amount;

    return {
      date: transaction.date,
      balance: running
    };
  });
}

export function categorySpentThisMonth(transactions: Transaction[], category: string): number {
  const now = new Date();

  return transactions.reduce((total, transaction) => {
    if (transaction.type !== 'expense' || transaction.category !== category) {
      return total;
    }

    const date = parseISO(transaction.date);
    return isSameMonth(date, now) ? total + transaction.amount : total;
  }, 0);
}

export function budgetUsagePercent(spent: number, limit: number): number {
  if (limit <= 0) {
    return 0;
  }

  return (spent / limit) * 100;
}

export function daysRemaining(deadline: string): number {
  const today = asDay(new Date());
  const target = asDay(parseISO(deadline));

  if (isBefore(target, today)) {
    return 0;
  }

  let cursor = today;
  let days = 0;

  while (isBefore(cursor, target)) {
    cursor = addDays(cursor, 1);
    days += 1;
  }

  return days;
}

export function dailySavingsNeeded(goal: SavingsGoal): number {
  const remainingAmount = Math.max(0, goal.targetAmount - goal.currentAmount);
  const remainingDays = Math.max(1, daysRemaining(goal.deadline));
  return remainingAmount / remainingDays;
}

export function currentMonthRange(): DateRange {
  const now = new Date();
  return {
    from: startOfMonth(now),
    to: endOfMonth(now)
  };
}

export function dateRangeFromIso(from: string, to: string): DateRange {
  return {
    from: parseISO(from),
    to: parseISO(to)
  };
}

export function dateRangeToIso(range: DateRange): { from: string; to: string } {
  return {
    from: format(range.from, 'yyyy-MM-dd'),
    to: format(range.to, 'yyyy-MM-dd')
  };
}
