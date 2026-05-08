import { Component, Input } from '@angular/core';
import type { ThemeVariant } from '../types/theme';

@Component({
  standalone: true,
  selector: 'wiz-badge',
  template: `
    <span class="wizard-badge" [attr.data-wizard-theme]="variant" [attr.data-tone]="tone">
      <ng-content />
    </span>
  `,
})
export class BadgeComponent {
  @Input() variant: ThemeVariant = 'hogwarts';
  @Input() tone: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' = 'primary';
}
