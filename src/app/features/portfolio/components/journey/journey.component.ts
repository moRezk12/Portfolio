import { Component } from '@angular/core';
import {
  EDUCATION_ITEMS,
  TIMELINE_ITEMS,
} from '../../../../core/data/portfolio.data';
import { EducationItem } from '../../../../core/models/portfolio.model';
import { ModalService } from '../../../../core/services/modal.service';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-journey',
  standalone: true,
  imports: [TranslatePipe, RevealDirective],
  templateUrl: './journey.component.html',
  styleUrl: './journey.component.css',
})
export class JourneyComponent {
  readonly timeline = TIMELINE_ITEMS;
  readonly education = EDUCATION_ITEMS;

  constructor(private readonly modal: ModalService) {}

  openPhoto(item: EducationItem): void {
    this.modal.openEducationLightbox(item);
  }
}
