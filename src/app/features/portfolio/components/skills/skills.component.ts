import { Component, computed, signal } from '@angular/core';
import { SKILL_ITEMS } from '../../../../core/data/portfolio.data';
import { SkillCategory } from '../../../../core/models/portfolio.model';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

interface SkillTab {
  key: SkillCategory;
  labelKey: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [TranslatePipe, RevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css',
})
export class SkillsComponent {
  readonly tabs: SkillTab[] = [
    { key: 'all', labelKey: 'skills.filterAll' },
    { key: 'frameworks', labelKey: 'skills.filterFrameworks' },
    { key: 'core', labelKey: 'skills.filterCore' },
    { key: 'state_tools', labelKey: 'skills.filterTools' },
  ];

  readonly activeFilter = signal<SkillCategory>('all');
  readonly barsReady = signal<boolean>(false);

  readonly filteredSkills = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all'
      ? SKILL_ITEMS
      : SKILL_ITEMS.filter((s) => s.category === filter);
  });

  constructor() {
    setTimeout(() => this.barsReady.set(true), 50);
  }

  selectFilter(category: SkillCategory): void {
    this.barsReady.set(false);
    this.activeFilter.set(category);
    setTimeout(() => this.barsReady.set(true), 30);
  }
}
