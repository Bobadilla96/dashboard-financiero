'use client';

import { useMemo, useState } from 'react';
import { Filter, PlusCircle, Upload } from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { DateRangePicker } from '@/components/date-range-picker';
import { CsvImportDialog } from '@/components/csv-import-dialog';
import { TransactionForm } from '@/components/transaction-form';
import { TransactionTable } from '@/components/transaction-table';
import { dateRangeFromIso, filterByDateRange } from '@/lib/calculations';
import { useFinanceStore } from '@/store/finance.store';
import { Transaction, TransactionType } from '@/types';

export default function TransactionsPage() {
  const transactions = useFinanceStore((state) => state.transactions);
  const dateRange = useFinanceStore((state) => state.dateRange);
  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const updateTransaction = useFinanceStore((state) => state.updateTransaction);
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction);
  const importTransactions = useFinanceStore((state) => state.importTransactions);

  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [accountFilter, setAccountFilter] = useState('all');
  const [query, setQuery] = useState('');

  const [editing, setEditing] = useState<Transaction | null>(null);
  const [openForm, setOpenForm] = useState(false);
  const [openCsvDialog, setOpenCsvDialog] = useState(false);

  const filtered = useMemo(() => {
    const byRange = filterByDateRange(transactions, dateRangeFromIso(dateRange.from, dateRange.to));

    return byRange.filter((transaction) => {
      if (typeFilter !== 'all' && transaction.type !== typeFilter) {
        return false;
      }

      if (categoryFilter !== 'all' && transaction.category !== categoryFilter) {
        return false;
      }

      if (accountFilter !== 'all' && transaction.account !== accountFilter) {
        return false;
      }

      if (query.trim()) {
        const normalized = query.toLowerCase();
        return transaction.description.toLowerCase().includes(normalized);
      }

      return true;
    });
  }, [accountFilter, categoryFilter, dateRange.from, dateRange.to, query, transactions, typeFilter]);

  const onSave = (payload: Omit<Transaction, 'id'>) => {
    if (editing) {
      updateTransaction(editing.id, payload);
      setEditing(null);
      return;
    }

    addTransaction(payload);
  };

  const onEdit = (transaction: Transaction) => {
    setEditing(transaction);
    setOpenForm(true);
  };

  const onDelete = (id: string) => {
    if (!window.confirm('Eliminar transaccion seleccionada?')) {
      return;
    }

    deleteTransaction(id);
  };

  return (
    <div className="grid gap-4">
      <DateRangePicker />

      <section className="surface-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="section-kicker">CRUD</p>
            <h2 className="text-xl font-bold">Transacciones</h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setEditing(null);
                setOpenForm(true);
              }}
            >
              <PlusCircle className="h-4 w-4" />
              Nueva transaccion
            </button>
            <button type="button" className="btn-primary" onClick={() => setOpenCsvDialog(true)}>
              <Upload className="h-4 w-4" />
              Importar CSV
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          <label className="grid gap-1">
            <span className="field-label inline-flex items-center gap-1"><Filter className="h-3.5 w-3.5" /> Tipo</span>
            <select className="select-field" value={typeFilter} onChange={(event) => setTypeFilter(event.target.value as 'all' | TransactionType)}>
              <option value="all">Todos</option>
              <option value="income">Ingresos</option>
              <option value="expense">Gastos</option>
            </select>
          </label>

          <label className="grid gap-1">
            <span className="field-label">Categoria</span>
            <select className="select-field" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
              <option value="all">Todas</option>
              {CATEGORIES.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-1">
            <span className="field-label">Cuenta</span>
            <select className="select-field" value={accountFilter} onChange={(event) => setAccountFilter(event.target.value)}>
              <option value="all">Todas</option>
              <option value="Efectivo">Efectivo</option>
              <option value="Banco">Banco</option>
              <option value="Tarjeta">Tarjeta</option>
            </select>
          </label>

          <label className="grid gap-1 sm:col-span-2">
            <span className="field-label">Busqueda</span>
            <input
              className="input-field"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por descripcion"
            />
          </label>
        </div>
      </section>

      <TransactionTable transactions={filtered} onEdit={onEdit} onDelete={onDelete} />

      {openForm ? (
        <TransactionForm
          key={editing?.id ?? 'new'}
          initial={editing}
          onClose={() => {
            setOpenForm(false);
            setEditing(null);
          }}
          onSave={onSave}
        />
      ) : null}

      <CsvImportDialog
        open={openCsvDialog}
        onClose={() => setOpenCsvDialog(false)}
        onImport={(rows) => importTransactions(rows)}
      />
    </div>
  );
}