import React from 'react';
import type { ThemeVariant } from '../../types/theme';

type Variant = 'info' | 'success' | 'warning' | 'error';

export interface ToastProps {
  variant?: ThemeVariant;
  tone?: Variant;
  message: string;
  onDismiss?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ variant = 'hogwarts', tone = 'info', message, onDismiss }) => (
  <div className={`wizard-toast wizard-toast--${tone}`} role="status" aria-live="polite" data-wizard-theme={variant}>
    <p>{message}</p>
    {onDismiss && (
      <button type="button" className="wizard-toast__close" onClick={onDismiss} aria-label="Dismiss notification">
        ×
      </button>
    )}
  </div>
);
