'use client';

import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Pencil, Trash2 } from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { IconByName } from '@/lib/icon-map';
import { formatCurrency } from '@/lib/formatters';
import { Transaction } from '@/types';

interface TransactionTableProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

type SortKey = 'date' | 'amount';
type SortDir = 'asc' | 'desc';

const ROWS_PER_PAGE = 12;

interface SortIndicatorProps {
  active: boolean;
  dir: SortDir;
}

function SortIndicator({ active, dir }: SortIndicatorProps) {
  if (!active) {
    return <span className="inline-flex h-3.5 w-3.5" aria-hidden="true" />;
  }

  return <span className="inline-flex">{dir === 'asc' ? <ArrowUp className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" />}</span>;
}

export function TransactionTable({ transactions, onEdit, onDelete }: TransactionTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [page, setPage] = useState(1);

  const categoriesMap = useMemo(() => {
    return new Map(CATEGORIES.map((category) => [category.name, category.icon]));
  }, []);

  const sorted = useMemo(() => {
    const data = [...transactions].sort((a, b) => {
      if (sortKey === 'amount') {
        return sortDir === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      }

      return sortDir === 'asc' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
    });

    return data;
  }, [sortDir, sortKey, transactions]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / ROWS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paged = sorted.slice((safePage - 1) * ROWS_PER_PAGE, safePage * ROWS_PER_PAGE);

  const toggleSort = (key: SortKey) => {
    setPage(1);

    if (sortKey === key) {
      setSortDir((current) => (current === 'asc' ? 'desc' : 'asc'));
      return;
    }

    setSortKey(key);
    setSortDir('desc');
  };

  return (
    <section className="surface-card p-4">
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>
                <button type="button" className="inline-flex items-center gap-1" onClick={() => toggleSort('date')}>
                  Fecha
                  <SortIndicator active={sortKey === 'date'} dir={sortDir} />
                </button>
              </th>
              <th>Categoria</th>
              <th>Descripcion</th>
              <th>Cuenta</th>
              <th>
                <button type="button" className="inline-flex items-center gap-1" onClick={() => toggleSort('amount')}>
                  Monto
                  <SortIndicator active={sortKey === 'amount'} dir={sortDir} />
                </button>
              </th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {paged.map((transaction) => {
              const iconName = categoriesMap.get(transaction.category) ?? 'CircleDollarSign';

              return (
                <tr key={transaction.id}>
                  <td>{transaction.date}</td>
                  <td>
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <IconByName name={iconName} className="h-4 w-4 text-muted" />
                      {transaction.category}
                    </span>
                  </td>
                  <td>{transaction.description}</td>
                  <td>{transaction.account}</td>
                  <td className={transaction.type === 'income' ? 'kpi-positive font-bold' : 'kpi-negative font-bold'}>
                    {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
                  </td>
                  <td>
                    <div className="flex gap-1">
                      <button type="button" className="btn-ghost" onClick={() => onEdit(transaction)}>
                        <Pencil className="h-3.5 w-3.5" />
                        Editar
                      </button>
                      <button type="button" className="btn-danger" onClick={() => onDelete(transaction.id)}>
                        <Trash2 className="h-3.5 w-3.5" />
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {sorted.length === 0 ? <p className="mt-3 text-sm text-muted">No hay transacciones para los filtros actuales.</p> : null}

      <div className="mt-3 flex items-center justify-between">
        <p className="text-sm text-muted">
          Mostrando {(safePage - 1) * ROWS_PER_PAGE + 1}-{Math.min(safePage * ROWS_PER_PAGE, sorted.length)} de {sorted.length}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={safePage === 1}
          >
            Anterior
          </button>
          <span className="text-sm text-muted">
            Pagina {safePage}/{totalPages}
          </span>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
            disabled={safePage === totalPages}
          >
            Siguiente
          </button>
        </div>
      </div>
    </section>
  );
}