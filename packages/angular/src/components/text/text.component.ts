import { Component, Input } from '@angular/core';
import type { Size, ThemeVariant } from '../../types/theme';

@Component({
  selector: 'wizard-text',
  standalone: true,
  template: `
    <span
      [attr.data-wizard-theme]="variant"
      [class.wizard-text]="true"
      [class.wizard-size-sm]="size === 'sm'"
      [class.wizard-size-md]="size === 'md'"
      [class.wizard-size-lg]="size === 'lg'"
    >
      <ng-content></ng-content>
    </span>
  `
})
export class WizardTextComponent {
  @Input() variant: ThemeVariant = 'hogwarts';
  @Input() size: Size = 'md';
}
