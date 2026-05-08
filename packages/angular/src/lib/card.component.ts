import { Component, Input } from '@angular/core';
import type { ThemeVariant } from '../types/theme';

@Component({
  standalone: true,
  selector: 'wiz-card',
  template: `
    <section class="wizard-card" [attr.data-wizard-theme]="variant">
      <ng-content />
    </section>
  `,
})
export class CardComponent {
  @Input() variant: ThemeVariant = 'hogwarts';
}
