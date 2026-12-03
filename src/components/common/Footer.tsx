import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS } from '@/constants/navigation';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { footerStyles } from '@/styles/components/footer.styles';
import { COLORS } from '@/theme/tokens';
import { Icon } from './Icon';
import { Wordmark } from './Wordmark';

export function Footer() {
  return (
    <footer style={footerStyles.footer}>
      <div style={footerStyles.inner}>
        <div style={footerStyles.grid}>
          <div style={footerStyles.brand}>
            <div
              style={{
                background: COLORS.white,
                display: 'inline-block',
                padding: '0.5rem 0.75rem',
                borderRadius: '0.625rem',
              }}
            >
              <Wordmark height={28} showTagline />
            </div>
            <p style={footerStyles.brandText}>
              {SITE_CONFIG.category}. Parcel, freight, last-mile and fulfillment
              built for speed and visibility.
            </p>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
              <a
                href={`tel:${SITE_CONFIG.contact.phone}`}
                style={{ ...footerStyles.link, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                aria-label="Call FastPercel"
              >
                <Icon name="phone" size={18} color={COLORS.gray300} />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                style={{ ...footerStyles.link, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                aria-label="Email FastPercel"
              >
                <Icon name="mail" size={18} color={COLORS.gray300} />
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...footerStyles.link, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                aria-label="FastPercel on Instagram"
              >
                <Icon name="instagram" size={18} color={COLORS.gray300} />
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 style={footerStyles.colTitle}>{col.title}</h4>
              {col.links.map((link) => (
                <Link key={link.label + link.to} to={link.to} style={footerStyles.link}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div style={footerStyles.bottom}>
          <span>
            © {SITE_CONFIG.legal.year} {SITE_CONFIG.name}. All rights reserved.
          </span>
          <div style={footerStyles.legalLinks}>
            <Link to="/terms" style={{ ...footerStyles.link, padding: 0 }}>
              Terms
            </Link>
            <Link to="/privacy" style={{ ...footerStyles.link, padding: 0 }}>
              Privacy
            </Link>
            <Link to="/shipping-policy" style={{ ...footerStyles.link, padding: 0 }}>
              Shipping Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}