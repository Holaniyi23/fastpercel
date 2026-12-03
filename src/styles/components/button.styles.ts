import type { CSSProperties } from 'react';
import { COLORS, RADIUS, SPACE } from '@/theme/tokens';

const base: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  fontFamily: 'inherit',
  fontWeight: 700,
  lineHeight: 1,
  borderRadius: RADIUS.md,
  border: '2px solid transparent',
  cursor: 'pointer',
  transition:
    'transform 0.08s ease, background-color 0.15s ease, box-shadow 0.15s ease',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
};

export const buttonStyles: Record<string, CSSProperties> = {
  base,
  primary: {
    ...base,
    background: COLORS.orange,
    color: COLORS.white,
    padding: `${SPACE.md} ${SPACE.lg}`,
  },
  secondary: {
    ...base,
    background: COLORS.white,
    color: COLORS.navy,
    borderColor: COLORS.navy,
    padding: `${SPACE.md} ${SPACE.lg}`,
  },
  ghost: {
    ...base,
    background: 'transparent',
    color: COLORS.navy,
    padding: `${SPACE.sm} ${SPACE.md}`,
  },
  small: {
    ...base,
    background: COLORS.orange,
    color: COLORS.white,
    padding: `${SPACE.sm} ${SPACE.md}`,
    fontSize: '0.9375rem',
  },
  block: {
    width: '100%',
  },
  disabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
};