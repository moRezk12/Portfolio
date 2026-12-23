import { Component, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ContactService } from '../../../../core/services/contact.service';
import { I18nService } from '../../../../core/services/i18n.service';
import { ToastService } from '../../../../core/services/toast.service';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { MagneticDirective } from '../../../../shared/directives/magnetic.directive';

interface ContactFormControls {
  name: FormControl<string>;
  email: FormControl<string>;
  phone: FormControl<string>;
  message: FormControl<string>;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TranslatePipe,
    RevealDirective,
    MagneticDirective,
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  readonly emailAddress = 'mohamedrazk54@gmail.com';
  readonly isSending = signal<boolean>(false);
  readonly form: FormGroup<ContactFormControls>;

  constructor(
    private readonly fb: NonNullableFormBuilder,
    private readonly contactService: ContactService,
    private readonly i18n: I18nService,
    private readonly toast: ToastService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [
        '',
        [Validators.required, Validators.pattern(/^[+\d\s()-]{7,20}$/)],
      ],
      message: ['', [Validators.required, Validators.minLength(3)]],
    });
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.emailAddress);
      this.toast.show(this.i18n.t('toast.copied'));
    } catch {
      this.toast.show(this.emailAddress);
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.show(this.i18n.t('toast.formError'));
      return;
    }

    const { name, email, phone, message } = this.form.getRawValue();
    this.isSending.set(true);

    this.contactService
      .sendMessage({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
      })
      .subscribe({
        next: () => {
          this.isSending.set(false);
          this.toast.show(this.i18n.t('toast.formSuccess'));
          this.form.reset();
        },
        error: (err) => {
          this.isSending.set(false);
          console.warn('Direct email send error:', err?.message || err);
          this.toast.show(this.i18n.t('toast.formSendFail'));
        },
      });
  }
}
