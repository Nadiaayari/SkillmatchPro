import { Component, inject } from '@angular/core';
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
import { Employee, Skill } from '../../models';

import { SkillDialogComponent } from './skill-dialog.component';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styles: [
    `
      :host { display: block; }
      .table-wrap { overflow-x: auto; }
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
export class SkillsComponent {
  private readonly data = inject(DataService);
  private readonly dialog = inject(MatDialog);
  private readonly notifications = inject(NotificationService);

  readonly skills = this.data.skills$;
  readonly employees = this.data.employees$;
  readonly loading = this.data.isLoading;

  readonly displayedColumns = ['name', 'category', 'level', 'holders', 'actions'];

  holderCount(skillId: number): number {
    return this.employees().filter((e) => e.skillIds.includes(skillId)).length;
  }

  openAdd(): void {
    const ref = this.dialog.open(SkillDialogComponent, { width: '460px', data: { mode: 'add', skill: null } });
    ref.afterClosed()
      .pipe(filter((r) => !!r))
      .subscribe((result) => {
        this.data.addSkill(result);
        this.notifications.notify(`Skill "${result.name}" added`);
      });
  }

  openEdit(skill: Skill): void {
    const ref = this.dialog.open(SkillDialogComponent, { width: '460px', data: { mode: 'edit', skill: { ...skill } } });
    ref.afterClosed()
      .pipe(filter((r) => !!r))
      .subscribe((result) => {
        this.data.updateSkill(skill.id, result);
        this.notifications.notify(`Skill "${result.name}" updated`);
      });
  }

  deleteSkill(skill: Skill): void {
    if (!confirm(`Delete skill "${skill.name}"? It will be removed from all employees and positions.`)) {
      return;
    }
    this.data.deleteSkill(skill.id);
    this.notifications.notify(`Skill "${skill.name}" deleted`, 'info');
  }
}
