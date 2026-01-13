import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute } from '@angular/router';
import { mapTransactionToRows } from 'src/app/core/helpers/transaction.mapper';
import { DetailRow } from 'src/app/core/model';
import { TransactionService } from 'src/app/core/services/transaction.service';

@Component({
  selector: 'app-transaction-detail',
  templateUrl: './transaction-detail.component.html',
  styleUrls: ['./transaction-detail.component.css'],
})
export class TransactionDetailComponent implements OnInit {
  dataSource = new MatTableDataSource<DetailRow>([]);
  displayedColumns: string[] = ['label', 'value'];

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
          .subscribe((t) => {
            if (t) {
              const rows = mapTransactionToRows(t);
              this.dataSource.data = rows;
            }
          });
      }
    });
  }
}
