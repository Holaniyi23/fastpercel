import type { CSSProperties } from 'react';

const SIZE = 20;

export const spinnerStyles: Record<string, CSSProperties> = {
  wrap: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  svg: {
    animation: 'fp-spin 0.8s linear infinite',
  },
};

export function Spinner({ size = SIZE }: { size?: number }) {
  return (
    <span style={spinnerStyles.wrap} role="status" aria-live="polite">
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        style={spinnerStyles.svg}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="42 18"
        />
      </svg>
      <span className="visually-hidden">Loading</span>
    </span>
  );
}