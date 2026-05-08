import { Component, Input } from '@angular/core';
import { iconPaths, type IconName } from '../icons';

@Component({
  standalone: true,
  selector: 'wiz-icon',
  template: `
    <svg [attr.class]="['wizard-icon', 'wizard-icon--' + size].join(' ')" role="img" [attr.aria-label]="name" viewBox="0 0 24 24">
      <title>{{ name }}</title>
      <path [attr.d]="iconPaths[name]" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
})
export class IconComponent {
  @Input() name: IconName = 'star';
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  iconPaths = iconPaths;
}
