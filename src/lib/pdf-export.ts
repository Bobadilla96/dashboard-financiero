import { Budget, ExpenseByCategory, Transaction } from '@/types';
import { formatCurrency } from './formatters';

type ReportPayload = {
  rangeLabel: string;
  income: number;
  expenses: number;
  balance: number;
  savingsRate: number;
  transactions: Transaction[];
  byCategory: ExpenseByCategory[];
  budgets: Array<Budget & { spent: number }>;
};

export async function exportFinancialPdf(payload: ReportPayload): Promise<void> {
  const [{ jsPDF }, { default: autoTable }] = await Promise.all([
    import('jspdf/dist/jspdf.es.min.js'),
    import('jspdf-autotable/es')
  ]);

  type PdfDoc = InstanceType<typeof jsPDF> & {
    lastAutoTable?: { finalY?: number };
  };

  const doc = new jsPDF() as PdfDoc;

  doc.setFontSize(17);
  doc.text(`Reporte Financiero - ${payload.rangeLabel}`, 14, 16);

  doc.setFontSize(11);
  doc.text(`Balance: ${formatCurrency(payload.balance)}`, 14, 26);
  doc.text(`Ingresos: ${formatCurrency(payload.income)}`, 14, 32);
  doc.text(`Gastos: ${formatCurrency(payload.expenses)}`, 14, 38);
  doc.text(`Tasa de ahorro: ${payload.savingsRate.toFixed(1)}%`, 14, 44);

  autoTable(doc, {
    startY: 50,
    head: [['Fecha', 'Tipo', 'Categoria', 'Descripcion', 'Monto']],
    body: payload.transactions.map((transaction) => [
      transaction.date,
      transaction.type,
      transaction.category,
      transaction.description,
      formatCurrency(transaction.amount)
    ]),
    styles: {
      fontSize: 9
    }
  });

  const byCategoryStart = (doc.lastAutoTable?.finalY ?? 60) + 10;
  autoTable(doc, {
    startY: byCategoryStart,
    head: [['Categoria', 'Total', '%']],
    body: payload.byCategory.map((item) => [
      item.name,
      formatCurrency(item.value),
      `${payload.expenses > 0 ? ((item.value / payload.expenses) * 100).toFixed(1) : '0'}%`
    ]),
    styles: {
      fontSize: 9
    }
  });

  const budgetStart = (doc.lastAutoTable?.finalY ?? 120) + 10;
  autoTable(doc, {
    startY: budgetStart,
    head: [['Presupuesto', 'Limite', 'Gastado', 'Diferencia']],
    body: payload.budgets.map((budget) => [
      budget.category,
      formatCurrency(budget.limit),
      formatCurrency(budget.spent),
      formatCurrency(budget.limit - budget.spent)
    ]),
    styles: {
      fontSize: 9
    }
  });

  doc.setFontSize(9);
  doc.text(`Generado: ${new Date().toLocaleString('es-PY')}`, 14, 286);
  doc.save(`reporte-financiero-${new Date().toISOString().slice(0, 10)}.pdf`);
}