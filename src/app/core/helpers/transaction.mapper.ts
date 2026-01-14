import { Transaction, DetailRow } from '@shared-lib';

export const mapTransactionToRows = (t: Transaction): DetailRow[] => {
  if (!t) return [];

  return [
    { label: 'ID Operación', value: t.id, type: 'text' },
    { label: 'Fecha', value: t.date, type: 'date' },
    { label: 'Concepto', value: t.concept, type: 'text' },
    { label: 'Remitente', value: t.remitter, type: 'text' },
    { label: 'Importe', value: t.amount, type: 'currency' },
    { label: 'Estado', value: t.status, type: 'text' },
    { label: 'Destino', value: t.destination, type: 'text' },
  ];
};
