/**
 * Pay and work-arrangement types.
 *
 * Pay ranges are benchmarks (BLS May 2025 medians and similar sources) and must
 * be reviewed by HR and legal before publishing. Several US states require pay
 * ranges in job postings — never show an exact salary promise, always a range.
 */

export type WorkArrangement = 'onsite' | 'hybrid' | 'remote';

export type PayUnit = 'hour' | 'year';

export interface PayRange {
  min: number;
  max: number;
}

export interface PositionPay {
  payUnit: PayUnit;
  pay: Partial<Record<WorkArrangement, PayRange>>;
  paySource: 'market' | 'estimate';
}

export type ArrangementLabel = Record<WorkArrangement, string>;

export const ARRANGEMENT_LABELS: ArrangementLabel = {
  onsite: 'Onsite',
  hybrid: 'Hybrid',
  remote: 'Remote',
};

export const ARRANGEMENT_VALUES: WorkArrangement[] = ['onsite', 'hybrid', 'remote'];
