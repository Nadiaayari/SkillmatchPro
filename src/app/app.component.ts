import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BreakpointObserver } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

import { DataService } from './data.service';
import { NotificationService } from './notification.service';

@Component({
  selector: 'app-notifications',
  template: `
    <div class="toast-stack" aria-live="polite">
      @for (n of notifications(); track n.id) {
        <div class="toast" [class.toast-success]="n.kind === 'success'" [class.toast-error]="n.kind === 'error'" [class.toast-info]="n.kind === 'info'" [class.toast-leaving]="n.dismissing">
          <mat-icon>{{ n.kind === 'success' ? 'check_circle' : n.kind === 'error' ? 'error' : 'info' }}</mat-icon>
          <span>{{ n.message }}</span>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .toast-stack { position: fixed; bottom: 24px; right: 24px; display: flex; flex-direction: column; gap: 8px; z-index: 1000; }
      .toast { display: flex; align-items: center; gap: 10px; padding: 12px 18px; border-radius: 10px; color: #fff; font-size: 14px; font-weight: 500; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25); animation: toast-in 0.25s ease; max-width: 340px; }
      .toast mat-icon { font-size: 20px; width: 20px; height: 20px; }
      .toast-success { background: #1b5e20; }
      .toast-error { background: #b71c1c; }
      .toast-info { background: #0d47a1; }
      .toast-leaving { opacity: 0; transform: translateY(8px); transition: opacity 0.35s ease, transform 0.35s ease; }
      @keyframes toast-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
    `,
  ],
  imports: [CommonModule, MatIconModule],
})
export class NotificationsComponent {
  private readonly notificationsService = inject(NotificationService);
  readonly notifications = this.notificationsService.notifications;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    NotificationsComponent,
  ],
})
export class App {
  private readonly breakpointObserver = inject(BreakpointObserver);
  private readonly router = inject(Router);
  readonly data = inject(DataService);

  readonly isHandset = toSignal(
    this.breakpointObserver.observe('(max-width: 768px)').pipe(map((r) => r.matches)),
    { initialValue: false },
  );

  readonly navItems = [
    { path: '/', label: 'Dashboard', icon: 'dashboard' },
    { path: '/employees', label: 'Employees', icon: 'people' },
    { path: '/positions', label: 'Job Positions', icon: 'work' },
    { path: '/skills', label: 'Skills', icon: 'psychology' },
    { path: '/assignments', label: 'Assignments', icon: 'assignment' },
  ];

  resetDemoData(): void {
    this.data.resetToMockData();
    this.router.navigate(['/']);
  }
}
