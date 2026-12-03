import type { TrackingResult } from '@/types';
import { TRACKING_TIMELINE } from '@/services/trackingService';
import { trackStyles } from '@/styles/pages/track.styles';
import { COLORS } from '@/theme/tokens';
import { formatDateTime } from '@/utils/format';

const STATUS_COLOR: Record<string, string> = {
  'Label created': COLORS.gray500,
  'Picked up': COLORS.navy600,
  'In transit': COLORS.navy600,
  'At local facility': COLORS.navy600,
  'Out for delivery': COLORS.orange,
  Delivered: COLORS.success,
  'Delivery exception': COLORS.error,
};

export function TrackingTimeline({ result }: { result: TrackingResult }) {
  const reached = new Set(result.events.map((e) => e.status));

  return (
    <div style={trackStyles.card}>
      <div style={trackStyles.cardHead}>
        <span style={trackStyles.trackingNumber}>{result.trackingNumber}</span>
        <span
          style={{
            ...trackStyles.statusPill,
            background: `${STATUS_COLOR[result.status]}22`,
            color: STATUS_COLOR[result.status],
          }}
        >
          {result.status}
        </span>
      </div>

      {result.estimatedDelivery && (
        <p style={{ ...trackStyles.eventMeta, marginBottom: '0.75rem' }}>
          Estimated delivery: {formatDateTime(result.estimatedDelivery)}
        </p>
      )}

      <ol style={trackStyles.timeline}>
        {TRACKING_TIMELINE.map((status, i) => {
          const event = [...result.events].reverse().find((e) => e.status === status);
          const isReached = reached.has(status);
          const isLast = i === TRACKING_TIMELINE.length - 1;
          const color = isReached ? STATUS_COLOR[status] : COLORS.gray200;
          return (
            <li key={status} style={trackStyles.timelineItem}>
              <div style={{ position: 'relative' }}>
                <div style={{ ...trackStyles.dot, background: color }} />
                {!isLast && (
                  <div
                    style={{
                      ...trackStyles.line,
                      background: isReached ? color : COLORS.gray200,
                    }}
                  />
                )}
              </div>
              <div>
                <div
                  style={{
                    ...trackStyles.eventStatus,
                    color: isReached ? COLORS.navy : COLORS.gray500,
                  }}
                >
                  {status}
                </div>
                {event && (
                  <div style={trackStyles.eventMeta}>
                    {formatDateTime(event.timestamp)} · {event.location}
                    {event.detail ? ` · ${event.detail}` : ''}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}