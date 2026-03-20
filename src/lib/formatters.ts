import { format } from 'date-fns';

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-PY', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

export function formatCompactCurrency(value: number): string {
  return new Intl.NumberFormat('es-PY', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function formatDateLabel(date: Date): string {
  return format(date, 'dd/MM/yyyy');
}

export function formatMonthLabel(value: string): string {
  const [year, month] = value.split('-').map(Number);
  const date = new Date(year, month - 1, 1);
  return format(date, 'MMM yyyy');
}
