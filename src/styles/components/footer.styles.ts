import type { CSSProperties } from 'react';
import { COLORS, SPACE } from '@/theme/tokens';

export const footerStyles: Record<string, CSSProperties> = {
  footer: {
    background: COLORS.navy,
    color: COLORS.gray200,
    paddingTop: SPACE.xxl,
    paddingBottom: SPACE.xl,
    marginTop: SPACE.xxl,
  },
  inner: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `0 1.25rem`,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: SPACE.xl,
  },
  brand: {
    maxWidth: '260px',
  },
  brandText: {
    color: COLORS.gray300,
    fontSize: '0.9375rem',
    marginTop: SPACE.md,
    lineHeight: 1.6,
  },
  colTitle: {
    color: COLORS.white,
    fontWeight: 700,
    marginBottom: SPACE.md,
    fontSize: '0.9375rem',
  },
  link: {
    display: 'block',
    color: COLORS.gray300,
    padding: `${SPACE.xs} 0`,
    textDecoration: 'none',
    fontSize: '0.9375rem',
  },
  bottom: {
    marginTop: SPACE.xl,
    paddingTop: SPACE.lg,
    borderTop: `1px solid ${COLORS.navy600}`,
    display: 'flex',
    flexWrap: 'wrap',
    gap: SPACE.md,
    justifyContent: 'space-between',
    color: COLORS.gray500,
    fontSize: '0.875rem',
  },
  legalLinks: {
    display: 'flex',
    gap: SPACE.lg,
    flexWrap: 'wrap',
  },
};