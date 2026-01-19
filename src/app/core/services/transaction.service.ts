import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { mockTransactions, Transaction } from '@shared-lib';
import { BehaviorSubject, Observable } from 'rxjs';
import {
  CreateResponse,
  DeleteResponse,
  PaginatedResponse,
  UpdateResponse,
} from '../models/paginated-response.model';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private apiUrl = 'http://localhost:3000/transactions';

  constructor(private http: HttpClient) {}

  getTransactions(
    page: number = 1,
    limit: number = 5,
  ): Observable<PaginatedResponse> {
    return this.http.get<PaginatedResponse>(
      `${this.apiUrl}?page=${page}&limit=${limit}`,
    );
  }

  getTransactionById(id: string): Observable<Transaction> {
    return this.http.get<Transaction>(`${this.apiUrl}/${id}`);
  }

  createTransaction(transaction: Transaction): Observable<CreateResponse> {
    return this.http.post<CreateResponse>(this.apiUrl, transaction);
  }

  updateTransaction(
    id: string,
    data: Partial<Transaction>,
  ): Observable<UpdateResponse> {
    return this.http.put<UpdateResponse>(`${this.apiUrl}/${id}`, data);
  }

  deleteTransaction(id: string): Observable<DeleteResponse> {
    return this.http.delete<DeleteResponse>(`${this.apiUrl}/${id}`);
  }
}
