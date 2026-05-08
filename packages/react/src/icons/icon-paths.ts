export const iconPaths = {
  close: 'M6 6l12 12M18 6 6 18',
  search: 'M21 21l-4.35-4.35M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  shield: 'M12 2 4 5v6c0 5 4 9.5 8 9.5s8-4.5 8-9.5V5l-8-3z',
  star: 'M12 2l2.9 6.2L22 9.3l-5 4.9L18.9 22 12 18.2 5.1 22 7 14.2 2 9.3l7.1-1.1L12 2z',
} as const;

export type IconName = keyof typeof iconPaths;
export const iconList = Object.keys(iconPaths) as IconName[];
