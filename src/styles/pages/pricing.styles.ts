import type { CSSProperties } from 'react';
import { COLORS, RADIUS, SPACE } from '@/theme/tokens';

export const pricingStyles: Record<string, CSSProperties> = {
  layout: {
    display: 'grid',
    gridTemplateColumns: '1.3fr 0.7fr',
    gap: SPACE.xl,
    alignItems: 'start' as const,
  },
  panel: {
    background: COLORS.white,
    border: `1px solid ${COLORS.gray200}`,
    borderRadius: RADIUS.lg,
    padding: SPACE.lg,
  },
  estimate: {
    background: COLORS.navy,
    color: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACE.lg,
    position: 'sticky' as const,
    top: '90px',
  },
  estimateLabel: {
    color: COLORS.gray300,
    fontSize: '0.875rem',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.06em',
  },
  estimateValue: {
    color: COLORS.white,
    fontSize: '2.75rem',
    fontWeight: 800,
    lineHeight: 1.1,
  },
  estimateNote: {
    color: COLORS.orange,
    fontWeight: 700,
    fontSize: '0.8125rem',
    marginTop: SPACE.xs,
  },
  breakdown: {
    marginTop: SPACE.md,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.35rem',
  },
  breakdownRow: {
    display: 'flex',
    justifyContent: 'space-between',
    color: COLORS.gray300,
    fontSize: '0.9375rem',
  },
  addonGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: SPACE.sm,
  },
  addonItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.9375rem',
  },
  dimensions: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: SPACE.sm,
  },
};