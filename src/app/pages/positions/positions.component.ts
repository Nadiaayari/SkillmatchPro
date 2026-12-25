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
import { Position, Skill } from '../../models';
import { PositionDialogComponent } from './position-dialog.component';

@Component({
  selector: 'app-positions',
  templateUrl: './positions.component.html',
  styles: [
    `
      :host { display: block; }
      .table-wrap { overflow-x: auto; }
      .skill-chip { pointer-events: none; }
      .muted { color: rgba(0, 0, 0, 0.4); font-size: 13px; }
      .delete-btn mat-icon { color: #d32f2f; }
    `,
  ],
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
export class PositionsComponent {
  private readonly data = inject(DataService);
  private readonly dialog = inject(MatDialog);
  private readonly notifications = inject(NotificationService);

  readonly positions = this.data.positions$;
  readonly skills = this.data.skills$;
  readonly loading = this.data.isLoading;

  readonly displayedColumns = ['title', 'department', 'description', 'requiredSkills', 'actions'];

  skillName(id: number): string {
    return this.skills().find((s) => s.id === id)?.name ?? `#${id}`;
  }

  openAdd(): void {
    const ref = this.dialog.open(PositionDialogComponent, {
      width: '520px',
      data: { mode: 'add', position: null, skills: this.skills() },
    });
    ref.afterClosed()
      .pipe(filter((r) => !!r))
      .subscribe((result) => {
        this.data.addPosition(result);
        this.notifications.notify(`Position "${result.title}" added`);
      });
  }

  openEdit(position: Position): void {
    const ref = this.dialog.open(PositionDialogComponent, {
      width: '520px',
      data: { mode: 'edit', position: { ...position, requiredSkillIds: [...position.requiredSkillIds] }, skills: this.skills() },
    });
    ref.afterClosed()
      .pipe(filter((r) => !!r))
      .subscribe((result) => {
        this.data.updatePosition(position.id, result);
        this.notifications.notify(`Position "${result.title}" updated`);
      });
  }

  deletePosition(position: Position): void {
    if (!confirm(`Delete position "${position.title}"? Employees holding it will become unassigned.`)) {
      return;
    }
    this.data.deletePosition(position.id);
    this.notifications.notify(`Position "${position.title}" deleted`, 'info');
  }
}
