import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

import { Employee, Position, Skill } from '../../models';

export interface EmployeeDialogData {
  mode: 'add' | 'edit';
  employee: Employee | null;
  positions: Position[];
  skills: Skill[];
}

@Component({
  selector: 'app-employee-dialog',
  templateUrl: './employee-dialog.component.html',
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
export class EmployeeDialogComponent {
  readonly dialogRef = inject(MatDialogRef<EmployeeDialogComponent>);
  readonly data = inject<EmployeeDialogData>(MAT_DIALOG_DATA);

  readonly isEdit = this.data.mode === 'edit';
  readonly positions = this.data.positions;
  readonly skills = this.data.skills;

  firstName = this.data.employee?.firstName ?? '';
  lastName = this.data.employee?.lastName ?? '';
  email = this.data.employee?.email ?? '';
  positionId: number | null = this.data.employee?.positionId ?? null;
  skillIds: number[] = this.data.employee ? [...this.data.employee.skillIds] : [];
  active = this.data.employee?.active ?? true;

  invalid = false;

  save(): void {
    if (!this.firstName.trim() || !this.lastName.trim() || !this.email.trim()) {
      this.invalid = true;
      return;
    }
    this.dialogRef.close({
      firstName: this.firstName.trim(),
      lastName: this.lastName.trim(),
      email: this.email.trim(),
      positionId: this.positionId,
      skillIds: [...this.skillIds],
      active: this.active,
    });
  }
}
