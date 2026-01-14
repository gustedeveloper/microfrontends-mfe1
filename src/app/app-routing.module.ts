import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TransactionListComponent } from './transactions/transaction-list/transaction-list.component';
import { TransactionDetailComponent } from './transactions/transaction-detail/transaction-detail.component';
import { TransactionErrorComponent } from './transactions/transaction-error/transaction-error.component';

const routes: Routes = [
  {
    path: 'list',
    component: TransactionListComponent,
  },
  {
    path: 'detail/:id',
    component: TransactionDetailComponent,
  },
  { path: '**', component: TransactionErrorComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
