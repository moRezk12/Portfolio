import { Injectable, Inject, signal, computed } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { EducationItem, ProjectItem } from '../models/portfolio.model';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  readonly activeProject = signal<ProjectItem | null>(null);
  readonly activeEducation = signal<EducationItem | null>(null);
  readonly videoProject = signal<ProjectItem | null>(null);
  readonly videoIndex = signal<number>(0);

  readonly isDetailsOpen = computed(
    () => this.activeProject() !== null || this.activeEducation() !== null
  );
  readonly isVideoOpen = computed(() => this.videoProject() !== null);

  constructor(@Inject(DOCUMENT) private readonly document: Document) {}

  openProjectDetails(project: ProjectItem): void {
    this.activeEducation.set(null);
    this.activeProject.set(project);
    this.syncBodyScroll();
  }

  openEducationLightbox(item: EducationItem): void {
    if (!item.image) return;
    this.activeProject.set(null);
    this.activeEducation.set(item);
    this.syncBodyScroll();
  }

  closeDetails(): void {
    this.activeProject.set(null);
    this.activeEducation.set(null);
    this.syncBodyScroll();
  }

  openVideo(project: ProjectItem, index = 0): void {
    if (!project.videos?.length) return;
    this.videoProject.set(project);
    this.videoIndex.set(index);
    this.syncBodyScroll();
  }

  setVideoIndex(index: number): void {
    this.videoIndex.set(index);
  }

  closeVideo(): void {
    this.videoProject.set(null);
    this.videoIndex.set(0);
    this.syncBodyScroll();
  }

  private syncBodyScroll(): void {
    const anyOpen = this.isDetailsOpen() || this.isVideoOpen();
    this.document.body.style.overflow = anyOpen ? 'hidden' : '';
  }
}
