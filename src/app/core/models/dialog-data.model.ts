import { Transaction } from '@shared-lib';

export interface DialogData {
  transaction?: Transaction;
  mode: 'create' | 'edit';
}
