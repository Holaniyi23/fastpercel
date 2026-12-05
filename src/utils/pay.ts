/**
 * Pay formatting and arrangement helpers.
 *
 * All functions are pure and testable. Pay ranges are benchmarks only — never
 * present them as an exact salary promise.
 */

import type { PayRange, PayUnit, WorkArrangement } from '@/types/pay';
import type { Position } from '@/constants/positions';

const CURRENCY_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Format a single pay range: "$23.00 - $28.00/ hour" or "$65,000 - $78,000/ year". */
export function formatPayRange(range: PayRange, unit: PayUnit): string {
  const min = CURRENCY_FORMATTER.format(range.min);
  const max = CURRENCY_FORMATTER.format(range.max);
  const unitLabel = unit === 'hour' ? '/ hour' : '/ year';
  return `${min} - ${max}${unitLabel}`;
}

/** Return the arrangements a position offers, in canonical order. */
export function getAvailableArrangements(position: Position): WorkArrangement[] {
  return ['onsite', 'hybrid', 'remote'].filter(
    (a): a is WorkArrangement => Boolean(position.pay?.[a as WorkArrangement]),
  );
}

/** Return the pay range for a position and arrangement, or null if not offered. */
export function getPayFor(
  position: Position,
  arrangement: WorkArrangement,
): PayRange | null {
  return position.pay?.[arrangement] ?? null;
}

/** Return the overall pay range (lowest min to highest max) across all offered arrangements. */
export function getOverallPayRange(position: Position): PayRange | null {
  const arrangements = getAvailableArrangements(position);
  if (arrangements.length === 0) return null;

  const ranges = arrangements.map((a) => position.pay![a]!);
  const min = Math.min(...ranges.map((r) => r.min));
  const max = Math.max(...ranges.map((r) => r.max));
  return { min, max };
}

/** Format the overall pay range for display on the careers list. */
export function formatOverallPay(position: Position): string | null {
  const range = getOverallPayRange(position);
  if (!range) return null;
  return formatPayRange(range, position.payUnit);
}
