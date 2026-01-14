import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute } from '@angular/router';
import { BalanceService, DetailRow, Transaction } from '@shared-lib';
import { mapTransactionToRows } from 'src/app/core/helpers/transaction.mapper';
import { TransactionService } from 'src/app/core/services/transaction.service';

@Component({
  selector: 'app-transaction-detail',
  templateUrl: './transaction-detail.component.html',
  styleUrls: ['./transaction-detail.component.css'],
})
export class TransactionDetailComponent implements OnInit {
  dataSource = new MatTableDataSource<DetailRow>([]);
  displayedColumns: string[] = ['label', 'value'];
  currentTransaction: Transaction | null = null;

  constructor(
    private route: ActivatedRoute,
    private transactionService: TransactionService,
    private balanceService: BalanceService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const transactionId = params.get('id');

      if (transactionId) {
        this.transactionService
          .getTransactionById(transactionId)
          .subscribe((t) => {
            if (t) {
              this.currentTransaction = t;
              const rows = mapTransactionToRows(t);
              this.dataSource.data = rows;
            }
          });
      }
    });
  }

  isPending(): boolean {
    return this.currentTransaction?.status === 'Pending';
  }

  confirmTransfer(): void {
    if (!this.currentTransaction) return;

    const event = new CustomEvent('transferConfirmed', {
      detail: {
        concept: this.currentTransaction.concept,
      },
      bubbles: true,
      composed: true,
    });

    window.dispatchEvent(event);

    this.currentTransaction.status = 'Processed';

    this.transactionService.getTransactions().subscribe((transactions) => {
      this.balanceService.updateBalance(transactions);
    });
  }
}
