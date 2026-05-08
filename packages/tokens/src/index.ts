export type ThemeVariant = 'gryffindor' | 'slytherin' | 'ravenclaw' | 'hufflepuff' | 'hogwarts';

export type TokenCategories = 'color' | 'space' | 'font' | 'motion';

export const wizarduiTokens = {
  themeVariants: ['gryffindor', 'slytherin', 'ravenclaw', 'hufflepuff', 'hogwarts'] as const,
};
