import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TransactionListComponent } from './transaction-list/transaction-list.component';
import { TransactionDetailComponent } from './transaction-detail/transaction-detail.component';
import { TransactionErrorComponent } from './transaction-error/transaction-error.component';

const routes: Routes = [
  {
    path: 'list',
    component: TransactionListComponent,
  },
  {
    path: 'detail/:id',
    component: TransactionDetailComponent,
  },
  { path: 'error', component: TransactionErrorComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TransactionsRoutingModule {}
