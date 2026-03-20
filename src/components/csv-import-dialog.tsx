'use client';

import { useMemo, useState } from 'react';
import { Upload } from 'lucide-react';
import { parseCsvText } from '@/lib/csv-parser';
import { Transaction } from '@/types';

interface CsvImportDialogProps {
  open: boolean;
  onClose: () => void;
  onImport: (rows: Omit<Transaction, 'id'>[]) => void;
}

export function CsvImportDialog({ open, onClose, onImport }: CsvImportDialogProps) {
  const [rows, setRows] = useState<Omit<Transaction, 'id'>[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [filename, setFilename] = useState('');

  const preview = useMemo(() => rows.slice(0, 5), [rows]);

  if (!open) {
    return null;
  }

  const onFile = (file?: File | null) => {
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? '');
      const result = parseCsvText(text);
      setRows(result.rows);
      setErrors(result.errors);
      setFilename(file.name);
    };
    reader.readAsText(file);
  };

  const doImport = () => {
    if (!rows.length) {
      return;
    }

    onImport(rows);
    setRows([]);
    setErrors([]);
    setFilename('');
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-panel">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="section-kicker">Importar CSV</p>
            <h2 className="text-xl font-bold">Cargar transacciones</h2>
          </div>
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cerrar
          </button>
        </div>

        <label className="mt-4 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-teal-300 bg-teal-50/60 px-4 py-8 text-sm font-semibold text-teal-700 dark:border-teal-700 dark:bg-teal-900/20 dark:text-teal-200">
          <Upload className="h-4 w-4" />
          Seleccionar archivo CSV
          <input
            className="hidden"
            type="file"
            accept=".csv,text/csv"
            onChange={(event) => onFile(event.target.files?.[0])}
          />
        </label>

        {filename ? <p className="mt-3 text-sm text-muted">Archivo: {filename}</p> : null}

        {errors.length > 0 ? (
          <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-700/50 dark:bg-red-950/20 dark:text-red-200">
            <p className="font-semibold">Se detectaron errores:</p>
            <ul className="mt-1 list-disc pl-5">
              {errors.slice(0, 8).map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {preview.length > 0 ? (
          <div className="mt-4">
            <p className="field-label">Preview (primeras 5 filas)</p>
            <div className="table-wrap mt-2">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Tipo</th>
                    <th>Categoria</th>
                    <th>Descripcion</th>
                    <th>Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {preview.map((row, index) => (
                    <tr key={`${row.description}-${index}`}>
                      <td>{row.date}</td>
                      <td>{row.type}</td>
                      <td>{row.category}</td>
                      <td>{row.description}</td>
                      <td>{row.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        <div className="mt-4 flex justify-end gap-2">
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="button" className="btn-primary" onClick={doImport} disabled={!rows.length}>
            Importar {rows.length} transacciones
          </button>
        </div>
      </div>
    </div>
  );
}
