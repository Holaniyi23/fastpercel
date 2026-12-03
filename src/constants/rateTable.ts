/**
 * ILLUSTRATIVE placeholder rate table — ESTIMATE ONLY.
 *
 * There is no live rate engine. These numbers exist purely to produce a
 * clearly-labeled ballpark estimate in the UI and must be replaced with real
 * carrier pricing before launch.
 */

export interface RateTier {
  id: string;
  label: string;
  base: number;
  perLb: number;
  speedMultiplier: number;
}

export const RATE_TABLE: RateTier[] = [
  { id: 'ground', label: 'Ground', base: 6.5, perLb: 0.42, speedMultiplier: 1 },
  { id: 'express', label: 'Express', base: 12, perLb: 0.68, speedMultiplier: 1.4 },
  { id: 'overnight', label: 'Overnight', base: 24, perLb: 1.1, speedMultiplier: 2 },
];

export const SPEED_OPTIONS = [
  { id: 'ground', label: 'Ground (3-5 business days)' },
  { id: 'express', label: 'Express (2 business days)' },
  { id: 'overnight', label: 'Overnight (next business day)' },
] as const;

export const ADDON_OPTIONS = [
  { id: 'signature', label: 'Signature required', price: 2.5 },
  { id: 'insurance', label: 'Extra protection', price: 4 },
  { id: 'saturday', label: 'Saturday delivery', price: 12 },
  { id: 'residential', label: 'Residential surcharge', price: 3.5 },
] as const;

export interface EstimateInput {
  weight: number;
  speed: string;
  packages: number;
  addons: string[];
}

export interface EstimateResult {
  total: number;
  breakdown: { label: string; amount: number }[];
}

/** Compute a clearly-labeled illustrative estimate. */
export function computeEstimate(input: EstimateInput): EstimateResult {
  const tier = RATE_TABLE.find((t) => t.id === input.speed) ?? RATE_TABLE[0];
  const base = tier.base * input.packages;
  const weightCost = tier.perLb * input.weight * input.packages * tier.speedMultiplier;
  const addonCost = ADDON_OPTIONS.filter((a) => input.addons.includes(a.id)).reduce(
    (sum, a) => sum + a.price,
    0,
  );
  const total = base + weightCost + addonCost;
  return {
    total: Math.round(total * 100) / 100,
    breakdown: [
      { label: `${tier.label} base`, amount: Math.round(base * 100) / 100 },
      { label: 'Weight', amount: Math.round(weightCost * 100) / 100 },
      { label: 'Add-ons', amount: Math.round(addonCost * 100) / 100 },
    ],
  };
}