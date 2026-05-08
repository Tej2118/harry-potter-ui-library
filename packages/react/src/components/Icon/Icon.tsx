import React from 'react';
import { iconPaths, type IconName } from '../../icons';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
  size?: 'small' | 'medium' | 'large';
}

export const Icon: React.FC<IconProps> = ({ name, size = 'medium', className, ...props }) => {
  const classes = ['wizard-icon', `wizard-icon--${size}`, className].filter(Boolean).join(' ');
  const path = iconPaths[name];

  return (
    <svg className={classes} role="img" aria-label={name} viewBox="0 0 24 24" {...props}>
      <title>{name}</title>
      <path d={path} fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
