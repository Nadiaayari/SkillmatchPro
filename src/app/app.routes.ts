import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent), title: 'SkillMatch Pro - Dashboard' },
  { path: 'employees', loadComponent: () => import('./pages/employees/employees.component').then((m) => m.EmployeesComponent), title: 'SkillMatch Pro - Employees' },
  { path: 'positions', loadComponent: () => import('./pages/positions/positions.component').then((m) => m.PositionsComponent), title: 'SkillMatch Pro - Positions' },
  { path: 'skills', loadComponent: () => import('./pages/skills/skills.component').then((m) => m.SkillsComponent), title: 'SkillMatch Pro - Skills' },
  { path: 'assignments', loadComponent: () => import('./pages/assignments/assignments.component').then((m) => m.AssignmentsComponent), title: 'SkillMatch Pro - Assignments' },
  { path: '**', redirectTo: '' },
];
