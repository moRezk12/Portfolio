import { Component } from '@angular/core';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { TiltDirective } from '../../../../shared/directives/tilt.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [TranslatePipe, RevealDirective, TiltDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  readonly highlights = [
    { icon: 'fa-brands fa-angular', titleKey: 'about.h1Title', descKey: 'about.h1Desc' },
    { icon: 'fa-solid fa-language', titleKey: 'about.h2Title', descKey: 'about.h2Desc' },
    { icon: 'fa-solid fa-briefcase', titleKey: 'about.h3Title', descKey: 'about.h3Desc' },
    { icon: 'fa-solid fa-chalkboard-user', titleKey: 'about.h4Title', descKey: 'about.h4Desc' },
  ];
}
