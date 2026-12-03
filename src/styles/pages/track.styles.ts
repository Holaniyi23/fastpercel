import type { CSSProperties } from 'react';
import { COLORS, RADIUS, SPACE } from '@/theme/tokens';

export const trackStyles: Record<string, CSSProperties> = {
  inputRow: {
    display: 'flex',
    gap: SPACE.md,
    flexWrap: 'wrap' as const,
    alignItems: 'flex-end' as const,
  },
  results: {
    marginTop: SPACE.xl,
    display: 'grid',
    gap: SPACE.lg,
  },
  card: {
    background: COLORS.white,
    border: `1px solid ${COLORS.gray200}`,
    borderRadius: RADIUS.lg,
    padding: SPACE.lg,
  },
  cardHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACE.md,
    flexWrap: 'wrap' as const,
    marginBottom: SPACE.md,
  },
  trackingNumber: {
    fontWeight: 800,
    color: COLORS.navy,
    fontFamily: 'monospace',
    fontSize: '1.0625rem',
  },
  statusPill: {
    fontWeight: 700,
    fontSize: '0.8125rem',
    padding: '0.25rem 0.75rem',
    borderRadius: RADIUS.pill,
  },
  timeline: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0',
    marginTop: SPACE.sm,
  },
  timelineItem: {
    display: 'grid',
    gridTemplateColumns: '28px 1fr',
    gap: SPACE.md,
    position: 'relative' as const,
    paddingBottom: SPACE.lg,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 999,
    marginTop: 4,
    zIndex: 1,
  },
  line: {
    position: 'absolute' as const,
    left: 7,
    top: 20,
    bottom: -4,
    width: 2,
  },
  eventStatus: {
    fontWeight: 700,
    color: COLORS.navy,
  },
  eventMeta: {
    color: COLORS.gray500,
    fontSize: '0.875rem',
  },
  banner: {
    background: '#fff7e6',
    border: `1px solid ${COLORS.warning}`,
    borderRadius: RADIUS.md,
    padding: SPACE.md,
    color: '#7a5a12',
    fontSize: '0.9375rem',
    marginBottom: SPACE.lg,
  },
  empty: {
    textAlign: 'center' as const,
    color: COLORS.gray500,
    padding: SPACE.xl,
  },
};