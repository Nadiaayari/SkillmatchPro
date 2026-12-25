import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

import { Skill } from '../../models';

export interface SkillDialogData {
  mode: 'add' | 'edit';
  skill: Skill | null;
}

const LEVELS: Skill['level'][] = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
const CATEGORIES = ['Programming', 'Backend', 'Frontend', 'Data', 'DevOps', 'Management', 'Design', 'Other'];

@Component({
  selector: 'app-skill-dialog',
  template: `
    <h2 mat-dialog-title>
      <mat-icon class="title-icon">psychology</mat-icon>
      {{ isEdit ? 'Edit skill' : 'Add skill' }}
    </h2>

    <mat-dialog-content>
      <div class="form-grid">
        <mat-form-field appearance="outline">
          <mat-label>Skill name</mat-label>
          <input matInput [(ngModel)]="name" name="name" required />
          @if (invalid && !name.trim()) {
            <mat-error>Skill name is required</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Category</mat-label>
          <input matInput list="skill-category-options" [(ngModel)]="category" name="category" required />
          <datalist [id]="categoryListId">
            @for (c of categories; track c) {
              <option [value]="c"></option>
            }
          </datalist>
          @if (invalid && !category.trim()) {
            <mat-error>Category is required</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Level</mat-label>
          <mat-select [(ngModel)]="level" name="level">
            @for (l of levels; track l) {
              <mat-option [value]="l">{{ l }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
      </div>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button color="primary" (click)="save()">
        {{ isEdit ? 'Save changes' : 'Add skill' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .title-icon { vertical-align: middle; margin-right: 8px; }
      .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; min-width: 360px; }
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
export class SkillDialogComponent {
  readonly dialogRef = inject(MatDialogRef<SkillDialogComponent>);
  readonly data = inject<SkillDialogData>(MAT_DIALOG_DATA);

  readonly isEdit = this.data.mode === 'edit';
  readonly levels = LEVELS;
  readonly categories = CATEGORIES;
  readonly categoryListId = 'skill-category-options';

  name = this.data.skill?.name ?? '';
  category = this.data.skill?.category ?? '';
  level: Skill['level'] = this.data.skill?.level ?? 'Intermediate';

  invalid = false;

  save(): void {
    if (!this.name.trim() || !this.category.trim()) {
      this.invalid = true;
      return;
    }
    this.dialogRef.close({
      name: this.name.trim(),
      category: this.category.trim(),
      level: this.level,
    });
  }
}
