import { COLORS } from '@/theme/tokens';

interface WordmarkProps {
  height?: number;
  showTagline?: boolean;
}

/**
 * Simple text-based FastPercel wordmark (placeholder until a real logo exists).
 * Renders an SVG so it scales cleanly and can be recolored via props.
 */
export function Wordmark({ height = 32, showTagline = false }: WordmarkProps) {
  const width = height * 6.2;
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 186 30"
      role="img"
      aria-label="FastPercel"
      style={{ display: 'block' }}
    >
      <g>
        <path d="M2 6h26l-6 8H2z" fill={COLORS.orange} />
        <path d="M2 16h18l-6 8H2z" fill={COLORS.navy} />
      </g>
      <text
        x="34"
        y="22"
        fontFamily="Segoe UI, Helvetica Neue, Arial, sans-serif"
        fontSize="22"
        fontWeight="800"
        letterSpacing="-0.5"
        fill={COLORS.navy}
      >
        FastPercel
      </text>
      {showTagline && (
        <text
          x="34"
          y="30"
          fontFamily="Segoe UI, Arial, sans-serif"
          fontSize="6"
          fontWeight="700"
          letterSpacing="1.5"
          fill={COLORS.orange}
        >
          FAST. RELIABLE. TRANSPARENT.
        </text>
      )}
    </svg>
  );
}