export type TransactionType = 'income' | 'expense';

export type BudgetPeriod = 'monthly' | 'weekly';

export type AccountType = 'Efectivo' | 'Banco' | 'Tarjeta';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  subcategory?: string;
  description: string;
  date: string;
  account: AccountType;
  isRecurring: boolean;
  tags: string[];
}

export interface Category {
  name: string;
  type: TransactionType;
  icon: string;
  color: string;
  subcategories: string[];
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
  period: BudgetPeriod;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  icon: string;
  color: string;
}

export interface DateRange {
  from: Date;
  to: Date;
}

export interface DateRangeValue {
  from: string;
  to: string;
}

export interface ExpenseByCategory {
  name: string;
  value: number;
  color: string;
}

export interface MonthlyIncomeExpense {
  month: string;
  income: number;
  expenses: number;
}

export interface DailyTrendPoint {
  date: string;
  balance: number;
}

export interface FinanceState {
  transactions: Transaction[];
  budgets: Budget[];
  goals: SavingsGoal[];
  dateRange: DateRangeValue;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  importTransactions: (transactions: Omit<Transaction, 'id'>[]) => void;
  addBudget: (budget: Omit<Budget, 'id'>) => void;
  updateBudget: (id: string, budget: Partial<Budget>) => void;
  deleteBudget: (id: string) => void;
  addGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  updateGoal: (id: string, goal: Partial<SavingsGoal>) => void;
  addToGoal: (id: string, amount: number) => void;
  deleteGoal: (id: string) => void;
  setDateRange: (range: DateRangeValue) => void;
  resetToMockData: () => void;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'analyst' | 'viewer';
}

export interface CsvParseResult {
  rows: Omit<Transaction, 'id'>[];
  errors: string[];
}
