import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DialogData } from 'src/app/core/models/dialog-data.model';

@Component({
  selector: 'app-transaction-dialog',
  templateUrl: './transaction-dialog.component.html',
  styleUrls: ['./transaction-dialog.component.css'],
})
export class TransactionDialogComponent implements OnInit {
  transactionForm!: FormGroup;
  isEditMode: boolean;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<TransactionDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
  ) {
    this.isEditMode = data.mode === 'edit';
  }

  ngOnInit(): void {
    this.transactionForm = this.fb.group({
      id: [
        {
          value: this.data.transaction?.id || this.generateId(),
          disabled: this.isEditMode,
        },
        Validators.required,
      ],
      date: [
        this.data.transaction?.date || new Date().toISOString().split('T')[0],
        Validators.required,
      ],
      concept: [this.data.transaction?.concept || '', Validators.required],
      remitter: [this.data.transaction?.remitter || '', Validators.required],
      amount: [this.data.transaction?.amount || '', Validators.required],
      status: [this.data.transaction?.status || 'Pending', Validators.required],
      destination: [
        this.data.transaction?.destination || '',
        Validators.required,
      ],
    });
  }

  generateId(): string {
    return Date.now().toString();
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.transactionForm.valid) {
      const formValue = this.transactionForm.getRawValue();
      this.dialogRef.close(formValue);
    }
  }
}
