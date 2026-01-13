import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Transaction } from 'src/app/core/model';
import { TransactionService } from 'src/app/core/services/transaction.service';

@Component({
  selector: 'app-transaction-detail',
  templateUrl: './transaction-detail.component.html',
  styleUrls: ['./transaction-detail.component.css'],
})
export class TransactionDetailComponent implements OnInit {
  transaction: Transaction = {
    id: '',
    date: '',
    concept: '',
    remitter: '',
    amount: '0',
    status: 'Pending',
    destination: 'Cuenta principal',
  };

  constructor(
    private route: ActivatedRoute,
    private transactionService: TransactionService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const transactionId = params.get('id');

      if (transactionId) {
        this.transactionService
          .getTransactionById(transactionId)
          .subscribe((transaction) => {
            this.transaction = transaction;
          });
      }
    });
  }
}
