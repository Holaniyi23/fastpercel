import { describe, expect, it } from 'vitest';
import {
  formatPayRange,
  getAvailableArrangements,
  getPayFor,
  getOverallPayRange,
  formatOverallPay,
} from '@/utils/pay';
import type { Position } from '@/constants/positions';

const makePosition = (overrides: Partial<Position>): Position => ({
  id: 1,
  slug: 'test-role',
  title: 'Test Role',
  department: 'Finance and Accounting',
  employmentType: 'Full-time · Hourly pay',
  location: 'Hybrid, On-site, or Online',
  summary: 'A test role.',
  responsibilities: ['One', 'Two', 'Three'],
  requirements: ['Req 1', 'Req 2'],
  keywords: ['test'],
  roleCategory: 'general',
  payUnit: 'hour',
  pay: {
    onsite: { min: 23.00, max: 28.00 },
    hybrid: { min: 22.50, max: 27.25 },
    remote: { min: 22.00, max: 26.25 },
  },
  paySource: 'market',
  ...overrides,
});

describe('formatPayRange', () => {
  it('formats hourly ranges', () => {
    expect(formatPayRange({ min: 23.00, max: 28.00 }, 'hour')).toBe(
      '$23.00 - $28.00/ hour',
    );
  });

  it('formats yearly ranges', () => {
    expect(formatPayRange({ min: 65000, max: 78000 }, 'year')).toBe(
      '$65,000.00 - $78,000.00/ year',
    );
  });
});

describe('getAvailableArrangements', () => {
  it('returns all three when all are offered', () => {
    expect(getAvailableArrangements(makePosition({}))).toEqual([
      'onsite',
      'hybrid',
      'remote',
    ]);
  });

  it('returns only onsite when only onsite is offered', () => {
    const pos = makePosition({
      pay: { onsite: { min: 17.25, max: 21.00 } },
    });
    expect(getAvailableArrangements(pos)).toEqual(['onsite']);
  });

  it('returns empty array when nothing is offered', () => {
    const pos = makePosition({ pay: {} });
    expect(getAvailableArrangements(pos)).toEqual([]);
  });
});

describe('getPayFor', () => {
  it('returns the range for an offered arrangement', () => {
    const pos = makePosition({});
    expect(getPayFor(pos, 'hybrid')).toEqual({ min: 22.50, max: 27.25 });
  });

  it('returns null for an arrangement not offered', () => {
    const pos = makePosition({ pay: { onsite: { min: 17.25, max: 21.00 } } });
    expect(getPayFor(pos, 'remote')).toBeNull();
  });
});

describe('getOverallPayRange', () => {
  it('returns lowest min to highest max across arrangements', () => {
    const pos = makePosition({});
    expect(getOverallPayRange(pos)).toEqual({ min: 22.00, max: 28.00 });
  });

  it('returns null when no arrangements are offered', () => {
    const pos = makePosition({ pay: {} });
    expect(getOverallPayRange(pos)).toBeNull();
  });
});

describe('formatOverallPay', () => {
  it('formats the overall range with unit', () => {
    const pos = makePosition({});
    expect(formatOverallPay(pos)).toBe('$22.00 - $28.00/ hour');
  });

  it('returns null when no arrangements are offered', () => {
    const pos = makePosition({ pay: {} });
    expect(formatOverallPay(pos)).toBeNull();
  });

  it('formats yearly ranges correctly', () => {
    const pos = makePosition({
      payUnit: 'year',
      pay: {
        onsite: { min: 65000, max: 78000 },
        hybrid: { min: 63000, max: 76000 },
      },
    });
    expect(formatOverallPay(pos)).toBe('$63,000.00 - $78,000.00/ year');
  });
});
