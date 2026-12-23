import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  readonly message = signal<string>('');
  readonly visible = signal<boolean>(false);
  private timer: ReturnType<typeof setTimeout> | null = null;

  show(msg: string, duration = 2800): void {
    this.message.set(msg);
    this.visible.set(true);
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.timer = setTimeout(() => {
      this.visible.set(false);
    }, duration);
  }
}
