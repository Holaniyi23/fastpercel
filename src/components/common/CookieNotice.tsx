import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { COLORS, RADIUS, SPACE } from '@/theme/tokens';
import { Button } from './Button';

const KEY = 'fp_cookie_notice';

/**
 * Non-blocking cookie notice. Does not block the site. A privacy-friendly
 * analytics placeholder can be enabled here after the user accepts.
 */
export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(KEY, 'accepted');
    } catch {
      // ignore
    }
    // Privacy-friendly analytics placeholder: initialize here if desired.
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie notice"
      style={{
        position: 'fixed',
        left: '1rem',
        right: '1rem',
        bottom: '1rem',
        maxWidth: '560px',
        marginLeft: 'auto',
        background: COLORS.white,
        border: `1px solid ${COLORS.gray200}`,
        boxShadow: '0 18px 40px rgba(10,31,68,0.16)',
        borderRadius: RADIUS.lg,
        padding: SPACE.lg,
        zIndex: 150,
        display: 'flex',
        flexDirection: 'column',
        gap: SPACE.md,
      }}
    >
      <p style={{ fontSize: '0.9375rem', color: COLORS.gray700 }}>
        We use essential cookies to keep the site working. See our{' '}
        <Link to="/privacy">Privacy Policy</Link> for details.
      </p>
      <div style={{ display: 'flex', gap: SPACE.sm, justifyContent: 'flex-end' }}>
        <Button variant="small" onClick={accept}>
          Accept
        </Button>
      </div>
    </div>
  );
}