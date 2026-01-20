import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { BalanceService, DetailRow, Transaction } from '@shared-lib';
import { mapTransactionToRows } from 'src/app/core/helpers/transaction.mapper';
import { TransactionService } from 'src/app/core/services/transaction.service';
import { TransactionDialogComponent } from 'src/app/shared/transaction-dialog/transaction-dialog.component';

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
    private dialog: MatDialog,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const transactionId = params.get('id');

      if (transactionId) {
        this.loadTransaction(transactionId);
      }
    });
  }

  loadTransaction(id: string): void {
    this.transactionService.getTransactionById(id).subscribe({
      next: (transaction) => {
        this.currentTransaction = transaction;
        const rows = mapTransactionToRows(transaction);
        this.dataSource.data = rows;
      },
      error: (err) => {
        console.log('Error loading transaction', err);
      },
    });
  }

  isPending(): boolean {
    return this.currentTransaction?.status === 'Pending';
  }

  confirmTransfer(): void {
    if (!this.currentTransaction) return;

    // Update back
    this.transactionService
      .updateTransaction(this.currentTransaction.id, {
        status: 'Processed',
      })
      .subscribe({
        next: (response) => {
          // Update local state
          this.currentTransaction = response.transaction;

          // Update transaction detail table
          const rows = mapTransactionToRows(response.transaction);
          this.dataSource.data = rows;

          // Update global balance
          this.balanceService.setBalance(response.balance);

          // Emit custom event for shell
          const event = new CustomEvent('transferConfirmed', {
            detail: {
              concept: this.currentTransaction.concept,
            },
            bubbles: true,
            composed: true,
          });
          window.dispatchEvent(event);
        },
      });
  }

  openEditDialog(): void {
    if (!this.currentTransaction) return;

    const dialogRef = this.dialog.open(TransactionDialogComponent, {
      width: '600px',
      data: {
        mode: 'edit',
        transaction: { ...this.currentTransaction },
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.updateTransaction(result);
      }
    });
  }

  updateTransaction(data: Partial<Transaction>): void {
    if (!this.currentTransaction) return;

    this.transactionService
      .updateTransaction(this.currentTransaction.id, data)
      .subscribe({
        next: (response) => {
          this.currentTransaction = response.transaction;

          const rows = mapTransactionToRows(response.transaction);
          this.dataSource.data = rows;

          this.balanceService.setBalance(response.balance);
        },
        error: (err) => console.error(err),
      });
  }

  deleteTransaction(): void {
    if (!this.currentTransaction) return;

    if (!confirm('¿Estás seguro de que quieres eliminar esta transacción?')) {
      return;
    }

    this.transactionService
      .deleteTransaction(this.currentTransaction.id)
      .subscribe({
        next: (response) => {
          // Update global balance
          this.balanceService.setBalance(response.balance);
        },
      });
  }
}
