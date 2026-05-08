import React, { forwardRef } from 'react';
import type { Size, ThemeVariant } from '../../types/theme';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  variant?: ThemeVariant;
  size?: Size;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ variant = 'hogwarts', size = 'md', type = 'text', className, ...props }, ref) => {
    const classes = ['wizard-input', `wizard-size-${size}`, className].filter(Boolean).join(' ');

    return <input ref={ref} type={type} className={classes} data-wizard-theme={variant} {...props} />;
  }
);

Input.displayName = 'Input';
