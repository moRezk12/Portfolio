import { Injectable, Inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ThemeMode } from '../models/portfolio.model';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly storageKey = 'portfolio_theme';
  readonly theme = signal<ThemeMode>('dark');

  constructor(@Inject(DOCUMENT) private readonly document: Document) {
    const initial = this.resolveInitialTheme();
    this.applyTheme(initial);
  }

  private resolveInitialTheme(): ThemeMode {
    const saved = localStorage.getItem(this.storageKey) as ThemeMode | null;
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    const attr = this.document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') {
      return attr;
    }
    const prefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  toggleTheme(): ThemeMode {
    const next: ThemeMode = this.theme() === 'dark' ? 'light' : 'dark';
    this.applyTheme(next);
    return next;
  }

  applyTheme(mode: ThemeMode): void {
    this.theme.set(mode);
    this.document.documentElement.setAttribute('data-theme', mode);
    localStorage.setItem(this.storageKey, mode);
  }
}
