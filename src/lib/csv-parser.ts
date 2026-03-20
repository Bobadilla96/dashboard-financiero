import Papa from 'papaparse';
import { AccountType, CsvParseResult, TransactionType } from '@/types';

const TYPE_VALUES: TransactionType[] = ['income', 'expense'];

function normalizeType(value: string): TransactionType | null {
  const normalized = value.trim().toLowerCase();

  if (normalized === 'ingreso' || normalized === 'income') {
    return 'income';
  }

  if (normalized === 'gasto' || normalized === 'expense') {
    return 'expense';
  }

  return null;
}

function normalizeAccount(value: string): AccountType {
  const normalized = value.trim().toLowerCase();

  if (normalized.includes('tarjeta')) {
    return 'Tarjeta';
  }

  if (normalized.includes('efectivo')) {
    return 'Efectivo';
  }

  return 'Banco';
}

function findColumn<T extends Record<string, unknown>>(row: T, candidates: string[]): string {
  const keys = Object.keys(row);
  const found = keys.find((key) => candidates.includes(key.trim().toLowerCase()));
  return found ?? '';
}

export function parseCsvText(text: string): CsvParseResult {
  const parsed = Papa.parse<Record<string, string>>(text, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim().toLowerCase()
  });

  const rows: CsvParseResult['rows'] = [];
  const errors: string[] = [];

  parsed.data.forEach((row, index) => {
    const dateKey = findColumn(row, ['fecha', 'date']);
    const descriptionKey = findColumn(row, ['descripcion', 'description']);
    const amountKey = findColumn(row, ['monto', 'amount']);
    const typeKey = findColumn(row, ['tipo', 'type']);
    const categoryKey = findColumn(row, ['categoria', 'category']);
    const subcategoryKey = findColumn(row, ['subcategoria', 'subcategory']);
    const accountKey = findColumn(row, ['cuenta', 'account']);
    const tagsKey = findColumn(row, ['tags', 'etiquetas']);

    const rowLabel = `Fila ${index + 2}`;

    if (!dateKey || !descriptionKey || !amountKey || !typeKey || !categoryKey) {
      errors.push(`${rowLabel}: faltan columnas requeridas.`);
      return;
    }

    const amount = Number(row[amountKey]);
    const type = normalizeType(String(row[typeKey] ?? ''));

    if (!Number.isFinite(amount) || amount <= 0) {
      errors.push(`${rowLabel}: monto invalido.`);
      return;
    }

    if (!type || !TYPE_VALUES.includes(type)) {
      errors.push(`${rowLabel}: tipo invalido (income/expense).`);
      return;
    }

    const date = String(row[dateKey] ?? '').trim();
    const description = String(row[descriptionKey] ?? '').trim();
    const category = String(row[categoryKey] ?? '').trim();

    if (!date || !description || !category) {
      errors.push(`${rowLabel}: fecha/descripcion/categoria son obligatorias.`);
      return;
    }

    rows.push({
      type,
      amount,
      category,
      subcategory: String(row[subcategoryKey] ?? '').trim() || undefined,
      description,
      date,
      account: normalizeAccount(String(row[accountKey] ?? 'Banco')),
      isRecurring: false,
      tags: String(row[tagsKey] ?? '')
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean)
    });
  });

  return { rows, errors };
}
