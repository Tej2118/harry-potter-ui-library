import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { ThemeVariant } from '../types/theme';

@Component({
  standalone: true,
  selector: 'wiz-toast',
  template: `
    <div class="wizard-toast" [class.wizard-toast--info]="tone === 'info'" [class.wizard-toast--success]="tone === 'success'" [class.wizard-toast--warning]="tone === 'warning'" [class.wizard-toast--error]="tone === 'error'" role="status" aria-live="polite" [attr.data-wizard-theme]="variant">
      <p>{{ message }}</p>
      <button *ngIf="onDismiss.observers.length" type="button" class="wizard-toast__close" (click)="onDismiss.emit()" aria-label="Dismiss notification">×</button>
    </div>
  `,
})
export class ToastComponent {
  @Input() variant: ThemeVariant = 'hogwarts';
  @Input() tone: 'info' | 'success' | 'warning' | 'error' = 'info';
  @Input() message = '';
  @Output() onDismiss = new EventEmitter<void>();
}
