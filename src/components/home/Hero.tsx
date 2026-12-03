import { homeStyles } from '@/styles/pages/home.styles';
import { COLORS } from '@/theme/tokens';
import { Button } from '@/components/common/Button';
import { Icon } from '@/components/common/Icon';
import { IMAGES } from '@/constants/images';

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
            <Button to="/services" variant="secondary">
              Our Services
            </Button>
          </div>
        </div>
        <div style={homeStyles.heroArt}>
          <div style={homeStyles.heroImgWrap}>
            <img
              src={IMAGES.hero}
              alt="FastPercel delivery truck on the road"
              style={homeStyles.heroImg}
              width={900}
              height={760}
            />
            <div style={homeStyles.heroBadge}>
              <Icon name="truck" size={18} />
              On-time, every time
            </div>
          </div>
          <div style={{ position: 'absolute', right: 0, top: -16, opacity: 0.9 }}>
            <RouteMotif />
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