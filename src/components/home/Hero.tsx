import { homeStyles } from '@/styles/pages/home.styles';
import { COLORS } from '@/theme/tokens';
import { Button } from '@/components/common/Button';
import { Icon } from '@/components/common/Icon';

/** Decorative route-path motif (no stock imagery). */
function RouteMotif() {
  return (
    <svg
      viewBox="0 0 360 280"
      style={homeStyles.routeLine}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        d="M20 220 C 90 120, 160 240, 230 140 S 330 60, 350 90"
        fill="none"
        stroke={COLORS.orange}
        strokeWidth="3"
        strokeDasharray="8 10"
      />
      <circle cx="20" cy="220" r="7" fill={COLORS.orange} />
      <circle cx="350" cy="90" r="7" fill={COLORS.white} />
      <g transform="translate(150 110)">
        <rect width="64" height="44" rx="6" fill={COLORS.white} opacity="0.9" />
        <path
          d="M8 14h30v18H8zM38 20h10l6 6v6H38z"
          fill="none"
          stroke={COLORS.navy}
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section style={homeStyles.hero}>
      <div style={homeStyles.heroInner} className="hero-grid">
        <div>
          <h1 style={homeStyles.heroTitle}>
            Logistics that
            <br />
            <span style={homeStyles.heroAccent}>keeps you moving.</span>
          </h1>
          <p style={homeStyles.heroText}>
            FastPercel delivers parcel, freight, last-mile and fulfillment across
            the USA — fast, reliable and transparent from pickup to doorstep.
          </p>
          <div style={homeStyles.heroActions}>
            <Button to="/pricing" variant="primary">
              Get a Quote
            </Button>
            <Button to="/track" variant="secondary">
              Track a Package
            </Button>
          </div>
        </div>
        <div style={homeStyles.heroArt}>
          <RouteMotif />
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              display: 'flex',
              gap: '0.75rem',
              color: COLORS.white,
            }}
          >
            <Icon name="truck" size={40} />
            <Icon name="box" size={40} />
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}