import type { TextStyle } from 'react-native';
import { theme } from './theme';

export type TypographyVariant = 'body' | 'title' | 'caption';

export const typography: Record<TypographyVariant, TextStyle> = {
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
  title: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '700',
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.muted,
  },
};