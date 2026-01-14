import { Component, OnInit } from '@angular/core';
import { SharedLibService, Transaction } from '@shared-lib';

import { TransactionService } from 'src/app/core/services/transaction.service';

@Component({
  selector: 'app-transaction-list',
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.css'],
})
export class TransactionListComponent implements OnInit {
  dataSource: Transaction[] = [];

  displayedColumns: string[] = [
    'date',
    'concept',
    'remitter',
    'amount',
    'status',
  ];

  constructor(
    private transactionService: TransactionService,
    private sharedLibService: SharedLibService
  ) {}

  ngOnInit(): void {
    this.transactionService.getTransactions().subscribe((data) => {
      this.dataSource = data;
    });
  }
}
