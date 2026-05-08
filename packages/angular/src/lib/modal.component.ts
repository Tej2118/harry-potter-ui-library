import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { ThemeVariant } from '../types/theme';

@Component({
  standalone: true,
  selector: 'wiz-modal',
  template: `
    <div *ngIf="open" class="wizard-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="wizard-modal-title" [attr.data-wizard-theme]="variant">
      <div class="wizard-modal">
        <header class="wizard-modal__header">
          <h2 *ngIf="title" id="wizard-modal-title">{{ title }}</h2>
          <button type="button" class="wizard-modal__close" (click)="closed.emit()" aria-label="Close modal">×</button>
        </header>
        <div class="wizard-modal__content"><ng-content /></div>
      </div>
    </div>
  `,
})
export class ModalComponent {
  @Input() open = false;
  @Input() title?: string;
  @Input() variant: ThemeVariant = 'hogwarts';
  @Output() closed = new EventEmitter<void>();
}
