import React from 'react';
import type { ThemeVariant } from '../../types/theme';

type Tone = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: ThemeVariant;
  tone?: Tone;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'hogwarts', tone = 'primary', className, children, ...props }) => {
  const classes = ['wizard-badge', `wizard-size-sm`, `wizard-tone-${tone}`, className].filter(Boolean).join(' ');
  return (
    <span data-wizard-theme={variant} data-tone={tone} className={classes} {...props}>
      {children}
    </span>
  );
};
