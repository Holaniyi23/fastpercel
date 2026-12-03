import type { CSSProperties } from 'react';
import { COLORS, RADIUS, SPACE } from '@/theme/tokens';

export const formStyles: Record<string, CSSProperties> = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: SPACE.lg,
  },
  row: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: SPACE.md,
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.375rem',
  },
  label: {
    fontWeight: 600,
    fontSize: '0.9375rem',
    color: COLORS.navy,
  },
  required: {
    color: COLORS.error,
  },
  input: {
    width: '100%',
    padding: `${SPACE.sm} ${SPACE.md}`,
    borderRadius: RADIUS.md,
    border: `1.5px solid ${COLORS.gray300}`,
    background: COLORS.white,
    fontSize: '1rem',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
  },
  inputError: {
    borderColor: COLORS.error,
  },
  hint: {
    fontSize: '0.8125rem',
    color: COLORS.gray500,
  },
  error: {
    fontSize: '0.8125rem',
    color: COLORS.error,
    display: 'flex',
    alignItems: 'center',
    gap: '0.3rem',
  },
  textarea: {
    minHeight: '120px',
    resize: 'vertical' as const,
  },
  checkbox: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: SPACE.sm,
    fontSize: '0.9375rem',
  },
  honeypot: {
    position: 'absolute',
    left: '-9999px',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
  },
  counter: {
    alignSelf: 'flex-end',
    fontSize: '0.8125rem',
    color: COLORS.gray500,
  },
  file: {
    padding: `${SPACE.sm}`,
  },
  success: {
    background: '#e8f6ee',
    border: `1.5px solid ${COLORS.success}`,
    color: '#14663a',
    padding: SPACE.lg,
    borderRadius: RADIUS.md,
  },
  failure: {
    background: '#fdeaea',
    border: `1.5px solid ${COLORS.error}`,
    color: '#8f1f1f',
    padding: SPACE.lg,
    borderRadius: RADIUS.md,
  },
  actions: {
    display: 'flex',
    gap: SPACE.md,
    flexWrap: 'wrap' as const,
    alignItems: 'center',
    marginTop: SPACE.sm,
  },
};