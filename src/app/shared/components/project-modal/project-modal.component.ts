import { Component, HostListener } from '@angular/core';
import { ModalService } from '../../../core/services/modal.service';
import { I18nService } from '../../../core/services/i18n.service';
import { ProjectItem } from '../../../core/models/portfolio.model';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './project-modal.component.html',
  styleUrl: './project-modal.component.css',
})
export class ProjectModalComponent {
  constructor(
    public readonly modal: ModalService,
    public readonly i18n: I18nService
  ) {}

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.modal.isVideoOpen()) return;
    if (this.modal.isDetailsOpen()) {
      this.modal.closeDetails();
    }
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.modal.closeDetails();
    }
  }

  openVideo(project: ProjectItem, index: number): void {
    this.modal.openVideo(project, index);
  }
}
