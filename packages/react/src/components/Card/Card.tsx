import React from 'react';
import type { ThemeVariant } from '../../types/theme';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ThemeVariant;
}

export const Card: React.FC<CardProps> = ({ variant = 'hogwarts', className, children, ...props }) => {
  const classes = ['wizard-card', className].filter(Boolean).join(' ');
  return (
    <section className={classes} data-wizard-theme={variant} {...props}>
      {children}
    </section>
  );
};
