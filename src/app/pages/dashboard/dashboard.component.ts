import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { provideCharts, withDefaultRegisterables, BaseChartDirective } from 'ng2-charts';
import type { ChartConfiguration } from 'chart.js';

import { DataService } from '../../data.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    BaseChartDirective,
  ],
  providers: [provideCharts(withDefaultRegisterables())],
})
export class DashboardComponent {
  readonly data = inject(DataService);
  readonly stats = this.data.dashboardStats;
  readonly loading = this.data.isLoading;

  readonly departmentChart = {
    type: 'bar' as const,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
    } as ChartConfiguration<'bar'>['options'],
  };

  readonly statusChart = {
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: { legend: { position: 'bottom' as const } },
    } as ChartConfiguration<'doughnut'>['options'],
  };

  readonly skillsChart = {
    options: {
      indexAxis: 'y' as const,
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { x: { beginAtZero: true, ticks: { precision: 0 } } },
    } as ChartConfiguration<'bar'>['options'],
  };

  readonly barColors = ['#1976d2', '#42a5f5', '#7fb8e6', '#a9cdef', '#d3e6f9', '#e8f1fb'];
  readonly statusColors = ['#2e7d32', '#ed6c02', '#9e9e9e'];

  buildDepartmentData() {
    const s = this.stats();
    return {
      labels: s?.employeesPerDepartment.map((d) => d.department) ?? [],
      datasets: [
        {
          data: s?.employeesPerDepartment.map((d) => d.count) ?? [],
          backgroundColor: this.barColors,
          borderRadius: 8,
        },
      ],
    };
  }

  buildStatusData() {
    const s = this.stats();
    return {
      labels: ['Active', 'Planned', 'Completed'],
      datasets: [
        {
          data: s?.assignmentsByStatus.map((a) => a.count) ?? [],
          backgroundColor: this.statusColors,
          borderWidth: 0,
        },
      ],
    };
  }

  buildSkillsData() {
    const s = this.stats();
    return {
      labels: s?.topSkillCategories.map((c) => c.category) ?? [],
      datasets: [
        {
          data: s?.topSkillCategories.map((c) => c.count) ?? [],
          backgroundColor: '#1976d2',
          borderRadius: 8,
        },
      ],
    };
  }

  scoreColor(score: number): string {
    if (score >= 80) return '#2e7d32';
    if (score >= 50) return '#ed6c02';
    return '#d32f2f';
  }
}
