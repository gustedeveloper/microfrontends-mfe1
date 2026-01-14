import { Injectable } from '@angular/core';
import { mockTransactions, Transaction } from '@shared-lib';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private transactions = new BehaviorSubject<Transaction[]>(mockTransactions);

  constructor() {}

  getTransactions(): Observable<Transaction[]> {
    return this.transactions.asObservable();
  }

  getTransactionById(id: string): Observable<Transaction> {
    return new Observable((observer) => {
      const transaction = this.transactions
        .getValue()
        .find((tx) => tx.id === id)!;
      observer.next(transaction);
      observer.complete();
    });
  }
}
