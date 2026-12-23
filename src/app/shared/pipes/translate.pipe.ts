import { Pipe, PipeTransform } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';
import { LocalizedText } from '../../core/models/portfolio.model';

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false,
})
export class TranslatePipe implements PipeTransform {
  constructor(private readonly i18n: I18nService) {}

  transform(value: string | LocalizedText): string {
    if (typeof value === 'string') {
      return this.i18n.t(value);
    }
    return this.i18n.pick(value);
  }
}
