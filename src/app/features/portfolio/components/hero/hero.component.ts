import { Component, OnDestroy, OnInit, effect, signal } from '@angular/core';
import { I18nService } from '../../../../core/services/i18n.service';
import { PROJECT_ITEMS, TYPING_ROLES } from '../../../../core/data/portfolio.data';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { TiltDirective } from '../../../../shared/directives/tilt.directive';
import { MagneticDirective } from '../../../../shared/directives/magnetic.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [TranslatePipe, RevealDirective, TiltDirective, MagneticDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent implements OnInit, OnDestroy {
  readonly typedRole = signal<string>('');
  readonly yearsCount = signal<number>(0);
  readonly projectsCount = signal<number>(0);
  readonly techCount = signal<number>(0);

  private typingTimer: ReturnType<typeof setTimeout> | null = null;
  private rafIds: number[] = [];

  constructor(private readonly i18n: I18nService) {
    effect(() => {
      const lang = this.i18n.lang();
      this.startTypingEffect(TYPING_ROLES[lang]);
    });
  }

  ngOnInit(): void {
    this.animateCounter(2, (v) => this.yearsCount.set(v));
    this.animateCounter(PROJECT_ITEMS.length, (v) =>
      this.projectsCount.set(v)
    );
    this.animateCounter(15, (v) => this.techCount.set(v));
  }

  private startTypingEffect(roles: string[]): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const step = () => {
      const currentWord = roles[roleIndex];
      if (isDeleting) {
        charIndex--;
      } else {
        charIndex++;
      }
      this.typedRole.set(currentWord.slice(0, charIndex));

      let delay = isDeleting ? 45 : 80;
      if (!isDeleting && charIndex === currentWord.length) {
        delay = 1650;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 320;
      }
      this.typingTimer = setTimeout(step, delay);
    };

    this.typedRole.set('');
    step();
  }

  private animateCounter(target: number, setter: (val: number) => void): void {
    if (typeof requestAnimationFrame === 'undefined') {
      setter(target);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setter(Math.floor(eased * target));
      if (progress < 1) {
        const id = requestAnimationFrame(tick);
        this.rafIds.push(id);
      } else {
        setter(target);
      }
    };

    const id = requestAnimationFrame(tick);
    this.rafIds.push(id);
  }

  ngOnDestroy(): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }
    this.rafIds.forEach((id) => cancelAnimationFrame(id));
  }
}
