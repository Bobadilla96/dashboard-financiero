'use client';

import { useMemo, useState } from 'react';
import { CATEGORIES } from '@/data/categories';
import { AccountType, Transaction, TransactionType } from '@/types';

interface TransactionFormProps {
  initial?: Transaction | null;
  onClose: () => void;
  onSave: (payload: Omit<Transaction, 'id'>) => void;
}

const ACCOUNTS: AccountType[] = ['Efectivo', 'Banco', 'Tarjeta'];

interface TransactionFormValues {
  type: TransactionType;
  amount: string;
  category: string;
  subcategory: string;
  description: string;
  date: string;
  account: AccountType;
  isRecurring: boolean;
  tags: string;
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function initialValues(initial?: Transaction | null): TransactionFormValues {
  if (initial) {
    return {
      type: initial.type,
      amount: String(initial.amount),
      category: initial.category,
      subcategory: initial.subcategory ?? '',
      description: initial.description,
      date: initial.date,
      account: initial.account,
      isRecurring: initial.isRecurring,
      tags: initial.tags.join(', ')
    };
  }

  return {
    type: 'expense',
    amount: '',
    category: '',
    subcategory: '',
    description: '',
    date: todayIso(),
    account: 'Banco',
    isRecurring: false,
    tags: ''
  };
}

export function TransactionForm({ initial, onClose, onSave }: TransactionFormProps) {
  const seed = initialValues(initial);

  const [type, setType] = useState<TransactionType>(seed.type);
  const [amount, setAmount] = useState(seed.amount);
  const [category, setCategory] = useState(seed.category);
  const [subcategory, setSubcategory] = useState(seed.subcategory);
  const [description, setDescription] = useState(seed.description);
  const [date, setDate] = useState(seed.date);
  const [account, setAccount] = useState<AccountType>(seed.account);
  const [isRecurring, setIsRecurring] = useState(seed.isRecurring);
  const [tags, setTags] = useState(seed.tags);
  const [error, setError] = useState('');

  const availableCategories = useMemo(() => CATEGORIES.filter((item) => item.type === type), [type]);
  const availableSubcategories = availableCategories.find((item) => item.name === category)?.subcategories ?? [];

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const numeric = Number(amount);

    if (!Number.isFinite(numeric) || numeric <= 0) {
      setError('El monto debe ser mayor a 0.');
      return;
    }

    if (!category) {
      setError('Selecciona una categoria.');
      return;
    }

    onSave({
      type,
      amount: numeric,
      category,
      subcategory: subcategory || undefined,
      description: description.trim() || 'Sin descripcion',
      date,
      account,
      isRecurring,
      tags: tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean)
    });

    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-panel">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="section-kicker">Transacciones</p>
            <h2 className="text-xl font-bold">{initial ? 'Editar transaccion' : 'Nueva transaccion'}</h2>
          </div>
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cerrar
          </button>
        </div>

        <form className="mt-4 grid gap-3" onSubmit={onSubmit}>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className={`btn-secondary ${type === 'income' ? 'ring-2 ring-emerald-300' : ''}`}
              onClick={() => {
                setType('income');
                setCategory('');
                setSubcategory('');
              }}
            >
              Ingreso
            </button>
            <button
              type="button"
              className={`btn-secondary ${type === 'expense' ? 'ring-2 ring-rose-300' : ''}`}
              onClick={() => {
                setType('expense');
                setCategory('');
                setSubcategory('');
              }}
            >
              Gasto
            </button>
          </div>

          <label className="grid gap-1">
            <span className="field-label">Monto</span>
            <input
              className="input-field"
              type="number"
              min={1}
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
            />
          </label>

          <div className="grid gap-2 sm:grid-cols-2">
            <label className="grid gap-1">
              <span className="field-label">Categoria</span>
              <select
                className="select-field"
                value={category}
                onChange={(event) => {
                  setCategory(event.target.value);
                  setSubcategory('');
                }}
                required
              >
                <option value="">Seleccionar</option>
                {availableCategories.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-1">
              <span className="field-label">Subcategoria</span>
              <select
                className="select-field"
                value={subcategory}
                onChange={(event) => setSubcategory(event.target.value)}
              >
                <option value="">Sin subcategoria</option>
                {availableSubcategories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="grid gap-1">
            <span className="field-label">Descripcion</span>
            <input
              className="input-field"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Detalle de la operacion"
            />
          </label>

          <div className="grid gap-2 sm:grid-cols-2">
            <label className="grid gap-1">
              <span className="field-label">Fecha</span>
              <input className="input-field" type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
            </label>
            <label className="grid gap-1">
              <span className="field-label">Cuenta</span>
              <select className="select-field" value={account} onChange={(event) => setAccount(event.target.value as AccountType)}>
                {ACCOUNTS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="grid gap-1">
            <span className="field-label">Tags (separados por coma)</span>
            <input
              className="input-field"
              value={tags}
              onChange={(event) => setTags(event.target.value)}
              placeholder="fijo, variable, imprevisto"
            />
          </label>

          <label className="inline-flex items-center gap-2 text-sm text-muted">
            <input
              type="checkbox"
              checked={isRecurring}
              onChange={(event) => setIsRecurring(event.target.checked)}
            />
            Es recurrente
          </label>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" className="btn-ghost" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-primary">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}