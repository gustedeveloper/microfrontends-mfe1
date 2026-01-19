import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { BalanceService, Transaction } from '@shared-lib';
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

  currentPage = 1;
  limit = 5;
  totalPages = 0;
  total = 0;

  constructor(
    private transactionService: TransactionService,
    private balanceService: BalanceService,
  ) {}

  ngOnInit(): void {
    this.loadPage(1);
  }

  loadPage(page: number): void {
    this.transactionService.getTransactions(page, this.limit).subscribe({
      next: (response) => {
        this.dataSource = response.data;
        this.currentPage = response.page;
        this.totalPages = response.totalPages;
        this.total = response.total;

        this.balanceService.setBalance(response.balance);
      },
      error: (err) => {
        console.error('Error loading transactions', err);
      },
    });
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.loadPage(this.currentPage + 1);
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.loadPage(this.currentPage - 1);
    }
  }
}
