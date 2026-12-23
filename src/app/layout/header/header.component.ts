import { Component, HostListener, signal } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';
import { ThemeService } from '../../core/services/theme.service';
import { ToastService } from '../../core/services/toast.service';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';

interface NavLinkItem {
  id: string;
  labelKey: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  readonly scrollPercent = signal<number>(0);
  readonly isScrolled = signal<boolean>(false);
  readonly activeSection = signal<string>('home');
  readonly mobileMenuOpen = signal<boolean>(false);

  readonly navLinks: NavLinkItem[] = [
    { id: 'home', labelKey: 'nav.home' },
    { id: 'about', labelKey: 'nav.about' },
    { id: 'journey', labelKey: 'nav.journey' },
    { id: 'skills', labelKey: 'nav.skills' },
    { id: 'projects', labelKey: 'nav.projects' },
    { id: 'contact', labelKey: 'nav.contact' },
  ];

  constructor(
    public readonly i18n: I18nService,
    private readonly themeService: ThemeService,
    private readonly toast: ToastService
  ) {
    this.updateScrollState();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateScrollState();
  }

  toggleLanguage(): void {
    this.i18n.toggleLanguage();
  }

  toggleTheme(): void {
    const mode = this.themeService.toggleTheme();
    const key = mode === 'dark' ? 'toast.themeDark' : 'toast.themeLight';
    this.toast.show(this.i18n.t(key));
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  private updateScrollState(): void {
    if (typeof window === 'undefined') return;
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    this.scrollPercent.set(percent);
    this.isScrolled.set(scrollTop > 20);

    const sections = document.querySelectorAll<HTMLElement>('main section[id]');
    let current = 'home';
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 160) {
        current = sec.id;
      }
    });
    this.activeSection.set(current);
  }
}
