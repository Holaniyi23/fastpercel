import type { CSSProperties } from 'react';
import { COLORS, RADIUS, SPACE } from '@/theme/tokens';

export const contentStyles: Record<string, CSSProperties> = {
  grid2: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: SPACE.lg,
  },
  card: {
    background: COLORS.white,
    border: `1px solid ${COLORS.gray200}`,
    borderRadius: RADIUS.lg,
    padding: SPACE.lg,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: SPACE.sm,
  },
  cardTitle: {
    fontSize: '1.25rem',
    color: COLORS.navy,
  },
  text: {
    color: COLORS.gray700,
    fontSize: '1rem',
  },
  lead: {
    fontSize: '1.1875rem',
    color: COLORS.gray700,
    maxWidth: '720px',
  },
  prose: {
    maxWidth: '760px',
    color: COLORS.gray700,
    lineHeight: 1.75,
  },
  proseH2: {
    fontSize: '1.625rem',
    color: COLORS.navy,
    marginTop: SPACE.xl,
    marginBottom: SPACE.sm,
  },
  proseH3: {
    fontSize: '1.25rem',
    color: COLORS.navy,
    marginTop: SPACE.lg,
    marginBottom: SPACE.xs,
  },
  proseP: {
    marginBottom: SPACE.md,
  },
  list: {
    paddingLeft: '1.25rem',
    marginBottom: SPACE.md,
    listStyle: 'disc',
  },
  badge: {
    display: 'inline-block',
    background: COLORS.gray100,
    color: COLORS.navy600,
    fontWeight: 700,
    fontSize: '0.8125rem',
    padding: '0.2rem 0.6rem',
    borderRadius: RADIUS.pill,
  },
  faqItem: {
    borderBottom: `1px solid ${COLORS.gray200}`,
    padding: `${SPACE.md} 0`,
  },
  faqQ: {
    fontSize: '1.0625rem',
    color: COLORS.navy,
    fontWeight: 700,
    marginBottom: SPACE.xs,
  },
  notice: {
    background: '#fff7e6',
    border: `1px solid ${COLORS.warning}`,
    borderRadius: RADIUS.md,
    padding: SPACE.md,
    color: '#7a5a12',
    fontSize: '0.9375rem',
  },
  mediaImg: {
    width: '100%',
    height: '360px',
    objectFit: 'cover' as const,
    borderRadius: RADIUS.lg,
    marginBottom: SPACE.xl,
    boxShadow: '0 18px 40px rgba(10, 31, 68, 0.16)',
    display: 'block' as const,
  },
};