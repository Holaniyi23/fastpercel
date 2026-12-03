import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { hiringPopupStyles } from '@/styles/components/hiring-popup.styles';
import { Button } from './Button';
import { Icon } from './Icon';

const DISMISS_KEY = 'fp_hiring_dismissed';

/**
 * Promotional popup shown immediately on a new session. Dismissible; the
 * dismissal is remembered for the session so it does not nag on every route.
 */
export function HiringPopup() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [imageOk, setImageOk] = useState(true);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const close = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  const goToCareers = () => {
    close();
    navigate('/careers');
  };

  return (
    <div
      style={hiringPopupStyles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="hiring-popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div style={hiringPopupStyles.card}>
        <button
          ref={closeRef}
          type="button"
          style={hiringPopupStyles.close}
          aria-label="Close announcement"
          onClick={close}
        >
          <Icon name="close" size={20} />
        </button>

        {imageOk && (
          <img
            src="/hiring.jpg"
            alt="FastPercel team hiring"
            style={hiringPopupStyles.image}
            onError={() => setImageOk(false)}
          />
        )}

        <div style={hiringPopupStyles.body}>
          <span style={hiringPopupStyles.badge}>Launching soon</span>
          <h2 id="hiring-popup-title" style={hiringPopupStyles.title}>
            We’re hiring
          </h2>
          <p style={hiringPopupStyles.subtitle}>
            FastPercel is growing fast and launching soon. Explore open roles and
            join a fast-moving logistics team.
          </p>
          <div style={hiringPopupStyles.actions}>
            <Button variant="primary" onClick={goToCareers}>
              View open positions
            </Button>
            <Button variant="ghost" onClick={close}>
              Maybe later
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}