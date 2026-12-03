import type { CSSProperties } from 'react';
import { COLORS, RADIUS, SPACE } from '@/theme/tokens';

export const headerStyles: Record<string, CSSProperties> = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(255,255,255,0.92)',
    backdropFilter: 'blur(8px)',
    borderBottom: `1px solid ${COLORS.gray200}`,
  },
  bar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACE.md,
    height: '68px',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `0 1.25rem`,
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: SPACE.lg,
  },
  link: {
    color: COLORS.navy,
    fontWeight: 600,
    fontSize: '0.9375rem',
    textDecoration: 'none',
    padding: `${SPACE.xs} 0`,
  },
  linkActive: {
    color: COLORS.orange,
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: SPACE.sm,
  },
  menuButton: {
    display: 'none',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: SPACE.sm,
    color: COLORS.navy,
  },
  mobilePanel: {
    display: 'none',
    flexDirection: 'column' as const,
    gap: SPACE.xs,
    padding: `${SPACE.md} 1.25rem ${SPACE.lg}`,
    borderTop: `1px solid ${COLORS.gray200}`,
    background: COLORS.white,
  },
  mobileLink: {
    padding: `${SPACE.sm} 0`,
    color: COLORS.navy,
    fontWeight: 600,
    textDecoration: 'none',
  },
};