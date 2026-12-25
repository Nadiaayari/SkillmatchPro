import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { filter } from 'rxjs';

import { DataService } from '../../data.service';
import { NotificationService } from '../../notification.service';
import { Assignment, Employee, fullName, Position } from '../../models';
import { AssignmentDialogComponent } from './assignment-dialog.component';

@Component({
  selector: 'app-assignments',
  templateUrl: './assignments.component.html',
  styles: [
    `
      :host { display: block; }
      .table-wrap { overflow-x: auto; }
      .delete-btn mat-icon { color: #d32f2f; }
      .score-bar { display: flex; align-items: center; gap: 8px; min-width: 120px; }
      .score-track { flex: 1; height: 6px; border-radius: 3px; background: rgba(0, 0, 0, 0.08); overflow: hidden; }
      .score-fill { height: 100%; border-radius: 3px; }
      .score-value { font-size: 12px; font-weight: 600; width: 38px; }
    `,
  ],
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatDialogModule,
  ],
})
export class AssignmentsComponent {
  private readonly data = inject(DataService);
  private readonly dialog = inject(MatDialog);
  private readonly notifications = inject(NotificationService);

  readonly assignments = this.data.assignments$;
  readonly employees = this.data.employees$;
  readonly positions = this.data.positions$;
  readonly loading = this.data.isLoading;

  readonly displayedColumns = ['employee', 'position', 'dates', 'status', 'match', 'actions'];
  readonly fullName = fullName;

  employeeName(id: number): string {
    const emp = this.employees().find((e) => e.id === id);
    return emp ? fullName(emp) : 'Unknown';
  }

  positionTitle(id: number): string {
    return this.positions().find((p) => p.id === id)?.title ?? 'Unknown';
  }

  dateRange(a: Assignment): string {
    const end = a.endDate ?? 'open';
    return `${a.startDate} → ${end}`;
  }

  scoreColor(score: number): string {
    if (score >= 80) return '#2e7d32';
    if (score >= 50) return '#ed6c02';
    return '#d32f2f';
  }

  openAdd(): void {
    if (this.employees().length === 0 || this.positions().length === 0) {
      this.notifications.notify('Add at least one employee and one position before creating assignments', 'error');
      return;
    }
    const ref = this.dialog.open(AssignmentDialogComponent, {
      width: '520px',
      data: { mode: 'add', assignment: null, employees: this.employees(), positions: this.positions() },
    });
    ref.afterClosed()
      .pipe(filter((r) => !!r))
      .subscribe((result) => {
        const emp = this.employees().find((e) => e.id === result.employeeId);
        this.data.addAssignment(result, emp?.skillIds);
        this.notifications.notify('Assignment created');
      });
  }

  openEdit(assignment: Assignment): void {
    const ref = this.dialog.open(AssignmentDialogComponent, {
      width: '520px',
      data: { mode: 'edit', assignment: { ...assignment }, employees: this.employees(), positions: this.positions() },
    });
    ref.afterClosed()
      .pipe(filter((r) => !!r))
      .subscribe((result) => {
        this.data.updateAssignment(assignment.id, result);
        this.notifications.notify('Assignment updated');
      });
  }

  deleteAssignment(assignment: Assignment): void {
    const label = `${this.employeeName(assignment.employeeId)} - ${this.positionTitle(assignment.positionId)}`;
    if (!confirm(`Delete this assignment (${label})?`)) {
      return;
    }
    this.data.deleteAssignment(assignment.id);
    this.notifications.notify('Assignment deleted', 'info');
  }
}
