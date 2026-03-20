# Dashboard Financiero Personal

Proyecto 08 del portafolio frontend. Es una app tipo Mint para gestionar finanzas personales con foco en UX, visualizacion de datos y persistencia local.

## Stack

- Next.js 16 (App Router)
- TypeScript + Tailwind CSS
- Zustand + persist (localStorage)
- Recharts
- date-fns
- PapaParse
- jsPDF + AutoTable

## Funcionalidades

- Login mock con 3 perfiles (`owner`, `analyst`, `viewer`)
- Dashboard overview con:
  - KPIs (balance, ingresos, gastos, tasa de ahorro)
  - Donut por categoria
  - Barras ingresos vs gastos por mes
  - Linea de tendencia de balance
- Rango de fechas con presets (`Hoy`, `Esta semana`, `Este mes`, `Ultimos 3 meses`) y custom
- CRUD completo de transacciones:
  - alta, edicion y eliminacion
  - filtros combinados (tipo, categoria, cuenta, busqueda)
  - orden por fecha y monto
  - paginacion
- Presupuestos por categoria:
  - progreso y alertas por exceso
  - alta/edicion/eliminacion
  - resumen del mes
- Metas de ahorro:
  - alta y eliminacion
  - abonos
  - progreso, dias restantes y ahorro diario sugerido
- Importacion CSV con preview y validaciones
- Exportacion de reportes a PDF y CSV
- Dark mode con persistencia

## Estructura

```txt
src/
  app/
    (auth)/login
    dashboard/
      page.tsx
      transactions/page.tsx
      budgets/page.tsx
      goals/page.tsx
      reports/page.tsx
  components/
    charts/
    layout/
  data/
  lib/
  store/
  types/
```

## Credenciales demo

Todos usan password `demo123`:

- `owner@finanzas.demo`
- `analyst@finanzas.demo`
- `viewer@finanzas.demo`

## Scripts

```bash
npm run dev
npm run lint
npm run build
```

## CSV de ejemplo

Archivo listo para probar importacion:

- `public/sample-transactions.csv`

## Notas

- Los datos persisten en `localStorage`.
- En el header hay boton **Reset datos** para volver a los mocks iniciales.

## Demo online

- Repositorio: https://github.com/Bobadilla96/dashboard-financiero
- GitHub Pages: https://bobadilla96.github.io/dashboard-financiero/

