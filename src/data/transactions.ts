import { addDays, endOfMonth, format, setDate, startOfMonth, subMonths } from 'date-fns';
import { AccountType, Transaction } from '@/types';

type ExpenseTemplate = {
  category: string;
  subcategory: string;
  min: number;
  max: number;
  descriptions: string[];
  tag: string;
  recurring?: boolean;
};

const ACCOUNTS: AccountType[] = ['Banco', 'Tarjeta', 'Efectivo'];

const EXPENSE_TEMPLATES: ExpenseTemplate[] = [
  {
    category: 'Comida',
    subcategory: 'Supermercado',
    min: 35,
    max: 125,
    descriptions: ['Compra semanal de supermercado', 'Mercado de la casa'],
    tag: 'variable'
  },
  {
    category: 'Comida',
    subcategory: 'Delivery',
    min: 18,
    max: 42,
    descriptions: ['Pedido delivery', 'Cena rapida'],
    tag: 'variable'
  },
  {
    category: 'Transporte',
    subcategory: 'Combustible',
    min: 30,
    max: 72,
    descriptions: ['Carga de combustible', 'Recarga tanque'],
    tag: 'fijo'
  },
  {
    category: 'Vivienda',
    subcategory: 'Servicios',
    min: 65,
    max: 145,
    descriptions: ['Pago de servicios del hogar', 'Servicios basicos'],
    tag: 'fijo',
    recurring: true
  },
  {
    category: 'Entretenimiento',
    subcategory: 'Streaming',
    min: 10,
    max: 28,
    descriptions: ['Suscripcion streaming', 'Apps de entretenimiento'],
    tag: 'fijo',
    recurring: true
  },
  {
    category: 'Salud',
    subcategory: 'Farmacia',
    min: 14,
    max: 38,
    descriptions: ['Farmacia y medicamentos', 'Compra de vitaminas'],
    tag: 'imprevisto'
  },
  {
    category: 'Educacion',
    subcategory: 'Cursos',
    min: 24,
    max: 96,
    descriptions: ['Pago de curso online', 'Licencia de aprendizaje'],
    tag: 'fijo'
  },
  {
    category: 'Ropa',
    subcategory: 'Calzado',
    min: 28,
    max: 90,
    descriptions: ['Compra de ropa/calzado', 'Renovacion de vestuario'],
    tag: 'variable'
  },
  {
    category: 'Transporte',
    subcategory: 'Taxi',
    min: 9,
    max: 24,
    descriptions: ['Traslado en taxi/app', 'Movilidad urbana'],
    tag: 'variable'
  }
];

function deterministicAmount(min: number, max: number, seed: number): number {
  const range = max - min;
  return min + (seed % (range + 1));
}

function buildIncomesForMonth(monthStart: Date, monthOffset: number): Omit<Transaction, 'id'>[] {
  const payrollDate = format(setDate(monthStart, 1), 'yyyy-MM-dd');
  const freelanceDate = format(setDate(monthStart, 12), 'yyyy-MM-dd');
  const investmentsDate = format(setDate(monthStart, 25), 'yyyy-MM-dd');

  return [
    {
      type: 'income',
      amount: 3500,
      category: 'Salario',
      subcategory: 'Sueldo',
      description: 'Deposito de salario mensual',
      date: payrollDate,
      account: 'Banco',
      isRecurring: true,
      tags: ['fijo']
    },
    {
      type: 'income',
      amount: 420 + monthOffset * 35,
      category: 'Freelance',
      subcategory: 'Desarrollo',
      description: 'Proyecto freelance frontend',
      date: freelanceDate,
      account: 'Banco',
      isRecurring: false,
      tags: ['variable']
    },
    {
      type: 'income',
      amount: 120 + monthOffset * 18,
      category: 'Inversiones',
      subcategory: 'Intereses',
      description: 'Rendimiento de inversiones',
      date: investmentsDate,
      account: 'Banco',
      isRecurring: false,
      tags: ['variable']
    }
  ];
}

function buildExpensesForMonth(monthStart: Date, monthOffset: number): Omit<Transaction, 'id'>[] {
  const monthEnd = endOfMonth(monthStart);
  const transactions: Omit<Transaction, 'id'>[] = [];

  for (let day = 2; day <= 28; day += 1) {
    if (day % 3 === 0) {
      continue;
    }

    const templateIndex = (day + monthOffset * 5) % EXPENSE_TEMPLATES.length;
    const template = EXPENSE_TEMPLATES[templateIndex];
    const date = setDate(monthStart, Math.min(day, monthEnd.getDate()));
    const descIndex = (day + templateIndex) % template.descriptions.length;

    transactions.push({
      type: 'expense',
      amount: deterministicAmount(template.min, template.max, day * 23 + monthOffset * 31),
      category: template.category,
      subcategory: template.subcategory,
      description: template.descriptions[descIndex],
      date: format(date, 'yyyy-MM-dd'),
      account: ACCOUNTS[(day + monthOffset) % ACCOUNTS.length],
      isRecurring: Boolean(template.recurring),
      tags: [template.tag]
    });
  }

  const surpriseDate = format(addDays(monthStart, 19 + monthOffset), 'yyyy-MM-dd');
  transactions.push({
    type: 'expense',
    amount: 48 + monthOffset * 12,
    category: 'Salud',
    subcategory: 'Medico',
    description: 'Consulta medica eventual',
    date: surpriseDate,
    account: 'Tarjeta',
    isRecurring: false,
    tags: ['imprevisto']
  });

  return transactions;
}

function buildInitialTransactions(): Transaction[] {
  const now = new Date();
  const months = [subMonths(startOfMonth(now), 2), subMonths(startOfMonth(now), 1), startOfMonth(now)];

  const raw: Omit<Transaction, 'id'>[] = months.flatMap((monthStart, index) => [
    ...buildIncomesForMonth(monthStart, index),
    ...buildExpensesForMonth(monthStart, index)
  ]);

  return raw
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((transaction, index) => ({
      ...transaction,
      id: `tx-${String(index + 1).padStart(3, '0')}`
    }));
}

export const INITIAL_TRANSACTIONS: Transaction[] = buildInitialTransactions();
