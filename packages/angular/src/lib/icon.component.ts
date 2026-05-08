import { Component, Input } from '@angular/core';

export type IconName = 'close' | 'search' | 'menu' | 'shield' | 'star';

@Component({
  standalone: true,
  selector: 'wiz-icon',
  template: `
    <svg [attr.class]="['wizard-icon', 'wizard-icon--' + size].join(' ')" role="img" [attr.aria-label]="name">
      <title>{{ name }}</title>
      <use [attr.xlink:href]="'#wizard-icon-' + name"></use>
    </svg>
  `,
})
export class IconComponent {
  @Input() name: IconName = 'star';
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
}
