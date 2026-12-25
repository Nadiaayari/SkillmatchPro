import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

import { Position, Skill } from '../../models';

export interface PositionDialogData {
  mode: 'add' | 'edit';
  position: Position | null;
  skills: Skill[];
}

@Component({
  selector: 'app-position-dialog',
  template: `
    <h2 mat-dialog-title>
      <mat-icon class="title-icon">work</mat-icon>
      {{ isEdit ? 'Edit position' : 'Add position' }}
    </h2>

    <mat-dialog-content>
      <div class="form-grid">
        <mat-form-field appearance="outline">
          <mat-label>Title</mat-label>
          <input matInput [(ngModel)]="title" name="title" required />
          @if (invalid && !title.trim()) {
            <mat-error>Title is required</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Department</mat-label>
          <input matInput [(ngModel)]="department" name="department" required />
          @if (invalid && !department.trim()) {
            <mat-error>Department is required</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Description</mat-label>
          <textarea matInput rows="3" [(ngModel)]="description" name="description"></textarea>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Required skills</mat-label>
          <mat-select [(ngModel)]="requiredSkillIds" name="requiredSkillIds" multiple>
            <mat-option *ngFor="let s of skills" [value]="s.id">{{ s.name }} ({{ s.category }})</mat-option>
          </mat-select>
        </mat-form-field>
      </div>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button color="primary" (click)="save()">
        {{ isEdit ? 'Save changes' : 'Add position' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .title-icon { vertical-align: middle; margin-right: 8px; }
      .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; min-width: 420px; }
      .full-width { grid-column: 1 / -1; }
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
export class PositionDialogComponent {
  readonly dialogRef = inject(MatDialogRef<PositionDialogComponent>);
  readonly data = inject<PositionDialogData>(MAT_DIALOG_DATA);

  readonly isEdit = this.data.mode === 'edit';
  readonly skills = this.data.skills;

  title = this.data.position?.title ?? '';
  department = this.data.position?.department ?? '';
  description = this.data.position?.description ?? '';
  requiredSkillIds: number[] = this.data.position ? [...this.data.position.requiredSkillIds] : [];

  invalid = false;

  save(): void {
    if (!this.title.trim() || !this.department.trim()) {
      this.invalid = true;
      return;
    }
    this.dialogRef.close({
      title: this.title.trim(),
      department: this.department.trim(),
      description: this.description.trim(),
      requiredSkillIds: [...this.requiredSkillIds],
    });
  }
}
