import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { ThemeVariant } from '../types/theme';

@Component({
  standalone: true,
  selector: 'wiz-drawer',
  template: `
    <aside *ngIf="open" class="wizard-drawer" [class.wizard-drawer--left]="position === 'left'" [class.wizard-drawer--right]="position === 'right'" role="dialog" aria-modal="true" [attr.data-wizard-theme]="variant">
      <div class="wizard-drawer__content"><ng-content /></div>
      <button type="button" class="wizard-drawer__close" (click)="closed.emit()" aria-label="Close drawer">×</button>
    </aside>
  `,
})
export class DrawerComponent {
  @Input() open = false;
  @Input() position: 'left' | 'right' = 'right';
  @Input() variant: ThemeVariant = 'hogwarts';
  @Output() closed = new EventEmitter<void>();
}
