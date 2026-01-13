export interface Transaction {
  id: string;
  date: string;
  concept: string;
  remitter: string;
  amount: string;
  status: 'Pending' | 'Processed';
  destination: 'Cuenta principal' | 'Cuenta ahorro' | 'Tarjeta crédito';
}

export const mockTransactions: Transaction[] = [
  {
    id: '0',
    date: '2024-01-01',
    concept: 'Nómina',
    remitter: 'NTT Data',
    amount: '2000.0',
    status: 'Processed',
    destination: 'Cuenta principal',
  },
  {
    id: '1',
    date: '2024-01-15',
    concept: 'Pago de servicios',
    remitter: 'Empresa XYZ',
    amount: '-150.75',
    status: 'Processed',
    destination: 'Cuenta principal',
  },
  {
    id: '2',
    date: '2024-01-20',
    concept: 'Ahorro septiembre',
    remitter: 'Banco XYZ',
    amount: '-200.0',
    status: 'Pending',
    destination: 'Cuenta ahorro',
  },
  {
    id: '3',
    date: '2024-02-05',
    concept: 'Compra Mercadona',
    remitter: 'Mercadona',
    amount: '-45.3',
    status: 'Processed',
    destination: 'Cuenta principal',
  },
  {
    id: '4',
    date: '2024-02-10',
    concept: 'Pago TV',
    remitter: 'Banco XYZ',
    amount: '-300.0',
    status: 'Pending',
    destination: 'Tarjeta crédito',
  },
  {
    id: '5',
    date: '2024-02-15',
    concept: 'Préstamo coche',
    remitter: 'Banco ABC',
    amount: '5000.0',
    status: 'Processed',
    destination: 'Cuenta principal',
  },
];
