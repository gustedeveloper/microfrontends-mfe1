import { Transaction } from '@shared-lib';

export interface PaginatedResponse {
  data: Transaction[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  balance: number;
}

export interface CreateResponse {
  transaction: Transaction;
  balance: number;
}

export interface UpdateResponse {
  transaction: Transaction;
  balance: number;
}

export interface DeleteResponse {
  message: string;
  balance: number;
}
