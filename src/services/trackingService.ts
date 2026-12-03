import type {
  TrackingEvent,
  TrackingResult,
  TrackingStatus,
} from '@/types';

/**
 * Tracking service interface. Swap `demoTrackingProvider` for a real carrier
 * API provider later without touching the UI.
 */
export interface TrackingProvider {
  track(trackingNumber: string): Promise<TrackingResult>;
}

const STATUS_FLOW: TrackingStatus[] = [
  'Label created',
  'Picked up',
  'In transit',
  'At local facility',
  'Out for delivery',
  'Delivered',
];

/** Deterministic pseudo-random number from a string seed (so demo is stable). */
function seedNumber(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function buildDemoResult(trackingNumber: string): TrackingResult {
  const seed = seedNumber(trackingNumber);
  const delivered = seed % 5 === 0;
  const exception = !delivered && seed % 11 === 0;
  const finalIndex = exception
    ? 2
    : delivered
      ? STATUS_FLOW.length - 1
      : seed % (STATUS_FLOW.length - 1);

  const events: TrackingEvent[] = [];
  const now = Date.now();
  for (let i = 0; i <= finalIndex; i += 1) {
    const status = STATUS_FLOW[i];
    events.push({
      status,
      location: i === 0 ? 'Origin facility' : 'Regional hub',
      timestamp: new Date(now - (finalIndex - i) * 1000 * 60 * 60 * 9).toISOString(),
      detail:
        status === 'Out for delivery'
          ? 'On vehicle for delivery'
          : status === 'Delivered'
            ? 'Left at front door'
            : undefined,
    });
  }

  const currentStatus = exception
    ? 'Delivery exception'
    : STATUS_FLOW[finalIndex];

  if (exception) {
    events.push({
      status: 'Delivery exception',
      location: 'Local facility',
      timestamp: new Date(now).toISOString(),
      detail: 'Address issue — carrier will retry',
    });
  }

  const estimatedDelivery = delivered
    ? events[events.length - 1].timestamp
    : new Date(now + 1000 * 60 * 60 * 24 * 2).toISOString();

  return {
    trackingNumber,
    status: currentStatus,
    estimatedDelivery,
    events,
  };
}

const demoTrackingProvider: TrackingProvider = {
  async track(trackingNumber: string) {
    // Simulate network latency.
    await new Promise((resolve) => setTimeout(resolve, 350));
    return buildDemoResult(trackingNumber.trim().toUpperCase());
  },
};

export const trackingService: TrackingProvider = demoTrackingProvider;

/** Detailed steps for the progress timeline UI. */
export const TRACKING_TIMELINE: TrackingStatus[] = STATUS_FLOW;