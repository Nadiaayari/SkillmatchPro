import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

import { Assignment, Employee, fullName, Position } from '../../models';

export interface AssignmentDialogData {
  mode: 'add' | 'edit';
  assignment: Assignment | null;
  employees: Employee[];
  positions: Position[];
}

const STATUSES: Assignment['status'][] = ['Planned', 'Active', 'Completed'];

@Component({
  selector: 'app-assignment-dialog',
  template: `
    <h2 mat-dialog-title>
      <mat-icon class="title-icon">assignment</mat-icon>
      {{ isEdit ? 'Edit assignment' : 'New assignment' }}
    </h2>

    <mat-dialog-content>
      <div class="form-grid">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Employee</mat-label>
          <mat-select [(ngModel)]="employeeId" name="employeeId" required>
            @for (e of employees; track e.id) {
              <mat-option [value]="e.id">{{ fullName(e) }}</mat-option>
            }
          </mat-select>
          @if (invalid && !employeeId) {
            <mat-error>Select an employee</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Position</mat-label>
          <mat-select [(ngModel)]="positionId" name="positionId" required>
            @for (p of positions; track p.id) {
              <mat-option [value]="p.id">{{ p.title }}</mat-option>
            }
          </mat-select>
          @if (invalid && !positionId) {
            <mat-error>Select a position</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Start date</mat-label>
          <input matInput type="date" [(ngModel)]="startDate" name="startDate" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>End date (optional)</mat-label>
          <input matInput type="date" [(ngModel)]="endDate" name="endDate" />
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Status</mat-label>
          <mat-select [(ngModel)]="status" name="status">
            @for (s of statuses; track s) {
              <mat-option [value]="s">{{ s }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
      </div>
      <p class="hint">
        The match score is calculated automatically from how many of the position's required
        skills the employee has.
      </p>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button color="primary" (click)="save()">
        {{ isEdit ? 'Save changes' : 'Create assignment' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .title-icon { vertical-align: middle; margin-right: 8px; }
      .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; min-width: 420px; }
      .full-width { grid-column: 1 / -1; }
      .hint { color: rgba(0, 0, 0, 0.54); font-size: 13px; margin: 4px 0 0; }
      @media (max-width: 600px) { .form-grid { grid-template-columns: 1fr; min-width: 0; } }
    `,
  ],
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
  ],
})
export class AssignmentDialogComponent {
  readonly dialogRef = inject(MatDialogRef<AssignmentDialogComponent>);
  readonly data = inject<AssignmentDialogData>(MAT_DIALOG_DATA);

  readonly isEdit = this.data.mode === 'edit';
  readonly employees = this.data.employees;
  readonly positions = this.data.positions;
  readonly statuses = STATUSES;
  readonly fullName = fullName;

  employeeId: number | null = this.data.assignment?.employeeId ?? null;
  positionId: number | null = this.data.assignment?.positionId ?? null;
  startDate = this.data.assignment?.startDate ?? new Date().toISOString().slice(0, 10);
  endDate: string | null = this.data.assignment?.endDate ?? null;
  status: Assignment['status'] = this.data.assignment?.status ?? 'Active';

  invalid = false;

  save(): void {
    if (!this.employeeId || !this.positionId) {
      this.invalid = true;
      return;
    }
    this.dialogRef.close({
      employeeId: this.employeeId,
      positionId: this.positionId,
      startDate: this.startDate,
      endDate: this.endDate,
      status: this.status,
    });
  }
}
