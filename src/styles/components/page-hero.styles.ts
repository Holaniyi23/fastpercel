import type { CSSProperties } from 'react';
import { COLORS, RADIUS, SPACE } from '@/theme/tokens';

export const pageHeroStyles: Record<string, CSSProperties> = {
  hero: {
    background: COLORS.navy,
    color: COLORS.white,
    paddingTop: SPACE.xxl,
    paddingBottom: SPACE.xxl,
  },
  inner: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `0 1.25rem`,
  },
  title: {
    color: COLORS.white,
    fontSize: '2.5rem',
    maxWidth: '760px',
  },
  subtitle: {
    color: COLORS.gray300,
    fontSize: '1.125rem',
    marginTop: SPACE.md,
    maxWidth: '640px',
  },
  badge: {
    display: 'inline-block',
    background: 'rgba(255,106,0,0.15)',
    color: COLORS.orange,
    fontWeight: 700,
    fontSize: '0.8125rem',
    letterSpacing: '0.08em',
    textTransform: 'uppercase' as const,
    padding: '0.25rem 0.625rem',
    borderRadius: RADIUS.pill,
    marginBottom: SPACE.md,
  },
};