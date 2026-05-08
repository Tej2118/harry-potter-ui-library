import React from 'react';
import type { ThemeVariant } from '../../types/theme';

export interface DrawerProps {
  open: boolean;
  position?: 'left' | 'right';
  variant?: ThemeVariant;
  onClose: () => void;
  children?: React.ReactNode;
}

export const Drawer: React.FC<DrawerProps> = ({ open, position = 'right', variant = 'hogwarts', onClose, children }) => {
  if (!open) return null;
  return (
    <aside className={`wizard-drawer wizard-drawer--${position}`} role="dialog" aria-modal="true" data-wizard-theme={variant}>
      <div className="wizard-drawer__content">{children}</div>
      <button type="button" className="wizard-drawer__close" onClick={onClose} aria-label="Close drawer">
        ×
      </button>
    </aside>
  );
};
