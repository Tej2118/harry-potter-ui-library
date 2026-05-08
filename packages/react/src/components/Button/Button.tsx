import React, { forwardRef } from 'react';
import type { Size, ThemeVariant } from '../../types/theme';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ThemeVariant;
  size?: Size;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'hogwarts', size = 'md', type = 'button', loading = false, children, className, ...props }, ref) => {
    const classes = ['wizard-button', `wizard-size-${size}`, className].filter(Boolean).join(' ');

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        data-wizard-theme={variant}
        disabled={props.disabled || loading}
        {...props}
      >
        {loading ? 'Casting…' : children}
      </button>
    );
  }
);

Button.displayName = 'Button';
