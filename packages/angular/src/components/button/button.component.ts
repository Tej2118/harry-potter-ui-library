import { Component, Input } from '@angular/core';
import type { Size, ThemeVariant } from '../../types/theme';

@Component({
  selector: 'wizard-button',
  standalone: true,
  template: `
    <button
      [attr.data-wizard-theme]="variant"
      [class.wizard-button]="true"
      [class.wizard-size-sm]="size === 'sm'"
      [class.wizard-size-md]="size === 'md'"
      [class.wizard-size-lg]="size === 'lg'"
      [disabled]="disabled || loading"
      [attr.type]="type"
    >
      <ng-content></ng-content>
    </button>
  `
})
export class WizardButtonComponent {
  @Input() variant: ThemeVariant = 'hogwarts';
  @Input() size: Size = 'md';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
}
