import { Injectable, Inject, signal, computed } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Title } from '@angular/platform-browser';
import { Language, LocalizedText } from '../models/portfolio.model';
import { TRANSLATIONS } from '../data/translations.data';

@Injectable({
  providedIn: 'root',
})
export class I18nService {
  private readonly storageKey = 'portfolio_lang';
  readonly lang = signal<Language>('en');
  readonly dir = computed<'rtl' | 'ltr'>(() =>
    this.lang() === 'ar' ? 'rtl' : 'ltr'
  );

  constructor(
    @Inject(DOCUMENT) private readonly document: Document,
    private readonly titleService: Title
  ) {
    const initial = this.resolveInitialLanguage();
    this.setLanguage(initial, false);
  }

  private resolveInitialLanguage(): Language {
    const saved = localStorage.getItem(this.storageKey);
    if (saved === 'ar' || saved === 'en') {
      return saved;
    }
    const attr = this.document.documentElement.getAttribute('lang');
    return attr === 'ar' ? 'ar' : 'en';
  }

  toggleLanguage(): Language {
    const next: Language = this.lang() === 'ar' ? 'en' : 'ar';
    this.setLanguage(next);
    return next;
  }

  setLanguage(lang: Language, persist = true): void {
    this.lang.set(lang);
    this.document.documentElement.setAttribute('lang', lang);
    this.document.documentElement.setAttribute(
      'dir',
      lang === 'ar' ? 'rtl' : 'ltr'
    );
    if (persist) {
      localStorage.setItem(this.storageKey, lang);
    }
    this.titleService.setTitle(this.t('pageTitle'));
  }

  t(key: string): string {
    const current = this.lang();
    return TRANSLATIONS[current][key] ?? key;
  }

  pick(text: LocalizedText): string {
    return text[this.lang()];
  }
}
