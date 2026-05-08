import React from 'react';
import type { Size, ThemeVariant } from '../../types/theme';

export interface TextProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: ThemeVariant;
  size?: Size;
}

export const Text: React.FC<TextProps> = ({ variant = 'hogwarts', size = 'md', className, children, ...props }) => {
  const classes = ['wizard-text', `wizard-size-${size}`, className].filter(Boolean).join(' ');

  return (
    <span className={classes} data-wizard-theme={variant} {...props}>
      {children}
    </span>
  );
};
