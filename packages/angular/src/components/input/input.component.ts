import { Component, Input } from '@angular/core';
import type { Size, ThemeVariant } from '../../types/theme';

@Component({
  selector: 'wizard-input',
  standalone: true,
  template: `
    <input
      [attr.data-wizard-theme]="variant"
      [class.wizard-input]="true"
      [class.wizard-size-sm]="size === 'sm'"
      [class.wizard-size-md]="size === 'md'"
      [class.wizard-size-lg]="size === 'lg'"
      [disabled]="disabled"
      [type]="type"
      [placeholder]="placeholder"
      [value]="value"
    />
  `
})
export class WizardInputComponent {
  @Input() variant: ThemeVariant = 'hogwarts';
  @Input() size: Size = 'md';
  @Input() disabled = false;
  @Input() type: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' = 'text';
  @Input() placeholder = '';
  @Input() value = '';
}
