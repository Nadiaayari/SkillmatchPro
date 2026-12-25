import { Component, inject, computed } from '@angular/core';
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
      .table-wrap { overflow-x: auto; margin-top: 16px; }
      .delete-btn mat-icon { color: #d32f2f; }
      .score-bar { display: flex; align-items: center; gap: 8px; min-width: 120px; }
      .score-track { flex: 1; height: 6px; border-radius: 3px; background: rgba(0, 0, 0, 0.08); overflow: hidden; }
      .score-fill { height: 100%; border-radius: 3px; }
      .score-value { font-size: 12px; font-weight: 600; width: 38px; }
      .recommend-card { padding: 20px; margin-bottom: 4px; border-left: 4px solid #ed6c02; }
      .recommend-header { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 12px; }
      .recommend-header mat-icon { color: #ed6c02; margin-top: 2px; }
      .recommend-header h3 { margin: 0; font-size: 15px; font-weight: 700; }
      .recommend-header p { margin: 2px 0 0; font-size: 13px; color: rgba(0, 0, 0, 0.54); }
      .recommend-list { display: flex; flex-direction: column; gap: 8px; }
      .recommend-item {
        display: flex; align-items: center; justify-content: space-between;
        gap: 12px; padding: 10px 12px; border-radius: 10px;
        background: rgba(237, 108, 2, 0.06); flex-wrap: wrap;
      }
      .recommend-info { display: flex; flex-direction: column; gap: 2px; }
      .recommend-name { font-weight: 600; font-size: 14px; }
      .recommend-detail { font-size: 13px; color: rgba(0, 0, 0, 0.6); }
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

  readonly lowFitAssignments = computed(() =>
    this.assignments()
      .filter((a) => a.matchScore < 80)
      .map((a) => {
        const employee = this.employees().find((e) => e.id === a.employeeId);
        const recommendation = this.data.recommendPosition(employee?.skillIds ?? [], a.positionId);
        return { assignment: a, employee, recommendation };
      })
      .filter((x) => x.recommendation !== null),
  );

  applyRecommendation(assignmentId: number, positionId: number, positionTitle: string): void {
    this.data.reassignToPosition(assignmentId, positionId);
    this.notifications.notify(`Assignment moved to "${positionTitle}"`);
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
