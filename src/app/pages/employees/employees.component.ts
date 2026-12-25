import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs';

import { DataService } from '../../data.service';
import { NotificationService } from '../../notification.service';
import { Employee, fullName } from '../../models';
import { EmployeeDialogComponent } from './employee-dialog.component';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css'],
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatDialogModule,
  ],
})
export class EmployeesComponent {
  private readonly data = inject(DataService);
  private readonly dialog = inject(MatDialog);
  private readonly notifications = inject(NotificationService);

  readonly employees = this.data.employees$;
  readonly skills = this.data.skills$;
  readonly positions = this.data.positions$;
  readonly loading = this.data.isLoading;
  readonly deletingIds = signal<Set<number>>(new Set());

  readonly displayedColumns = ['name', 'email', 'position', 'skills', 'status', 'actions'];
  readonly fullName = fullName;

  positionTitle(positionId: number | null): string {
    return this.positions().find((p) => p.id === positionId)?.title ?? 'Unassigned';
  }

  skillName(id: number): string {
    return this.skills().find((s) => s.id === id)?.name ?? `#${id}`;
  }

  openAdd(): void {
    const ref = this.dialog.open(EmployeeDialogComponent, {
      width: '520px',
      data: { mode: 'add', employee: null, positions: this.positions(), skills: this.skills() },
    });
    ref.afterClosed()
      .pipe(filter((r) => !!r))
      .subscribe((result) => {
        this.data.addEmployee(result);
        this.notifications.notify(`Employee "${fullName(result)}" added`);
      });
  }

  openEdit(employee: Employee): void {
    const ref = this.dialog.open(EmployeeDialogComponent, {
      width: '520px',
      data: { mode: 'edit', employee: { ...employee, skillIds: [...employee.skillIds] }, positions: this.positions(), skills: this.skills() },
    });
    ref.afterClosed()
      .pipe(filter((r) => !!r))
      .subscribe((result) => {
        this.data.updateEmployee(employee.id, result);
        this.notifications.notify(`Employee "${fullName(result)}" updated`);
      });
  }

  deleteEmployee(employee: Employee): void {
    if (!confirm(`Delete employee "${fullName(employee)}"? Their assignments will also be removed.`)) {
      return;
    }
    this.markDeleting(employee.id, true);
    this.data.deleteEmployee(employee.id);
    setTimeout(() => {
      this.markDeleting(employee.id, false);
      this.notifications.notify(`Employee "${fullName(employee)}" deleted`, 'info');
    }, 400);
  }

  private markDeleting(id: number, value: boolean): void {
    this.deletingIds.update((set) => {
      const next = new Set(set);
      if (value) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  }
}
