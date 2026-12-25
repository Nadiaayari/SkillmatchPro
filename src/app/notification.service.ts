import { Injectable, signal } from '@angular/core';

export type NotificationKind = 'success' | 'error' | 'info';

export interface AppNotification {
  id: number;
  message: string;
  kind: NotificationKind;
  dismissing: boolean;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private nextId = 1;
  private readonly items = signal<AppNotification[]>([]);
  readonly notifications = this.items.asReadonly();

  notify(message: string, kind: NotificationKind = 'success'): void {
    const id = this.nextId++;
    this.items.update((list) => [...list, { id, message, kind, dismissing: false }]);
    setTimeout(() => this.beginDismiss(id), 3600);
    setTimeout(() => this.remove(id), 4000);
  }

  private beginDismiss(id: number): void {
    this.items.update((list) =>
      list.map((n) => (n.id === id ? { ...n, dismissing: true } : n)),
    );
  }

  private remove(id: number): void {
    this.items.update((list) => list.filter((n) => n.id !== id));
  }
}
