import { Component, computed, signal } from '@angular/core';
import { PROJECT_ITEMS } from '../../../../core/data/portfolio.data';
import {
  ProjectCategory,
  ProjectItem,
} from '../../../../core/models/portfolio.model';
import { ModalService } from '../../../../core/services/modal.service';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

interface ProjectTab {
  key: ProjectCategory;
  labelKey: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [TranslatePipe, RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  readonly tabs: ProjectTab[] = [
    { key: 'all', labelKey: 'projects.filterAll' },
    { key: 'work', labelKey: 'projects.filterWork' },
    { key: 'personal', labelKey: 'projects.filterPersonal' },
  ];

  readonly activeFilter = signal<ProjectCategory>('all');

  readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all'
      ? PROJECT_ITEMS
      : PROJECT_ITEMS.filter((p) => p.category === filter);
  });

  constructor(private readonly modal: ModalService) {}

  selectFilter(category: ProjectCategory): void {
    this.activeFilter.set(category);
  }

  openDetails(project: ProjectItem): void {
    this.modal.openProjectDetails(project);
  }

  openVideo(project: ProjectItem): void {
    this.modal.openVideo(project, 0);
  }
}
