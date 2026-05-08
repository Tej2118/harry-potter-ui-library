import { Component, Input } from '@angular/core';
import type { ThemeVariant } from '../types/theme';

@Component({
  standalone: true,
  selector: 'wiz-data-table',
  template: `
    <table class="wizard-data-table" [attr.data-wizard-theme]="variant">
      <thead>
        <tr>
          <th *ngFor="let column of columns">{{ column.label }}</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let row of data">
          <td *ngFor="let column of columns">{{ row[column.key] }}</td>
        </tr>
      </tbody>
    </table>
  `,
})
export class DataTableComponent<T extends Record<string, unknown>> {
  @Input() variant: ThemeVariant = 'hogwarts';
  @Input() data: T[] = [];
  @Input() columns: Array<{ key: keyof T; label: string }> = [];
}
