import React from 'react';
import type { ThemeVariant } from '../../types/theme';

export interface ModalProps {
  open: boolean;
  title?: string;
  variant?: ThemeVariant;
  onClose: () => void;
  children?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ open, title, variant = 'hogwarts', onClose, children }) => {
  if (!open) return null;
  return (
    <div className="wizard-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="wizard-modal-title" data-wizard-theme={variant}>
      <div className="wizard-modal">
        <header className="wizard-modal__header">
          {title && <h2 id="wizard-modal-title">{title}</h2>}
          <button type="button" className="wizard-modal__close" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </header>
        <div className="wizard-modal__content">{children}</div>
      </div>
    </div>
  );
};
