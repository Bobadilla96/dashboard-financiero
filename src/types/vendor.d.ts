declare module 'jspdf/dist/jspdf.es.min.js' {
  export * from 'jspdf';
  export { default } from 'jspdf';
}

declare module 'jspdf-autotable/es' {
  const autoTable: (...args: unknown[]) => unknown;
  export default autoTable;
}