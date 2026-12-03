/**
 * Design tokens. Single source of truth for color, spacing, radius, typography
 * and breakpoints so the site can be rethemed in one place.
 */
export const COLORS = {
  navy: '#0a1f44',
  navy700: '#12294f',
  navy600: '#1b3a6b',
  orange: '#ff6a00',
  orange600: '#e65f00',
  white: '#ffffff',
  gray50: '#f6f8fb',
  gray100: '#eef2f7',
  gray200: '#dde4ee',
  gray300: '#c3cddd',
  gray500: '#6b7891',
  gray700: '#3a465c',
  text: '#0f1b33',
  success: '#1f9d55',
  error: '#d23f3f',
  warning: '#b7791f',
} as const;

export const SPACE = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2.5rem',
  xxl: '4rem',
  section: '5rem',
} as const;

export const RADIUS = {
  sm: '0.375rem',
  md: '0.625rem',
  lg: '1rem',
  pill: '999px',
} as const;

export const FONT = {
  heading: '"Segoe UI", "Helvetica Neue", Arial, system-ui, sans-serif',
  body: '"Segoe UI", "Helvetica Neue", Arial, system-ui, sans-serif',
  mono: '"SFMono-Regular", Consolas, "Liberation Mono", monospace',
} as const;

export const FONT_SIZE = {
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  md: '1.125rem',
  lg: '1.375rem',
  xl: '1.875rem',
  xxl: '2.5rem',
  display: '3.25rem',
} as const;

export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  wide: '1440px',
} as const;

export const SHADOW = {
  sm: '0 1px 2px rgba(10, 31, 68, 0.08)',
  md: '0 6px 20px rgba(10, 31, 68, 0.1)',
  lg: '0 18px 40px rgba(10, 31, 68, 0.16)',
} as const;

export const MAX_WIDTH = '1200px';

export const tokens = {
  colors: COLORS,
  space: SPACE,
  radius: RADIUS,
  font: FONT,
  fontSize: FONT_SIZE,
  breakpoints: BREAKPOINTS,
  shadow: SHADOW,
  maxWidth: MAX_WIDTH,
} as const;