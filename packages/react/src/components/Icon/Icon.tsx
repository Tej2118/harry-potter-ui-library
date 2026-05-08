import React from 'react';

export type IconName = 'close' | 'search' | 'menu' | 'shield' | 'star';
export interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
  size?: 'small' | 'medium' | 'large';
}

export const Icon: React.FC<IconProps> = ({ name, size = 'medium', className, ...props }) => {
  const classes = ['wizard-icon', `wizard-icon--${size}`, className].filter(Boolean).join(' ');
  return (
    <svg className={classes} role="img" aria-label={name} {...props}>
      <title>{name}</title>
      <use xlinkHref={`#wizard-icon-${name}`} />
    </svg>
  );
};
