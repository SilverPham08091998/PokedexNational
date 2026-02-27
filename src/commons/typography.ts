// Common Typography — responsive
import { TextStyle } from 'react-native';
import { fp } from '@utils/responsive';

export const Typography: Record<string, TextStyle> = {
  h1: {
    fontSize: fp(32),
    fontWeight: 'bold',
    lineHeight: fp(40),
  },
  h2: {
    fontSize: fp(24),
    fontWeight: 'bold',
    lineHeight: fp(32),
  },
  h3: {
    fontSize: fp(20),
    fontWeight: '600',
    lineHeight: fp(28),
  },
  body: {
    fontSize: fp(16),
    fontWeight: '400',
    lineHeight: fp(24),
  },
  bodySmall: {
    fontSize: fp(14),
    fontWeight: '400',
    lineHeight: fp(20),
  },
  caption: {
    fontSize: fp(12),
    fontWeight: '400',
    lineHeight: fp(16),
  },
  button: {
    fontSize: fp(16),
    fontWeight: '600',
    lineHeight: fp(24),
  },
};
