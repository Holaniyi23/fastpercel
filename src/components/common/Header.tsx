import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { PRIMARY_NAV } from '@/constants/navigation';
import { headerStyles } from '@/styles/components/header.styles';
import { COLORS, SPACE } from '@/theme/tokens';
import { Button } from './Button';
import { Icon } from './Icon';
import { Wordmark } from './Wordmark';

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header style={headerStyles.header}>
      <div style={headerStyles.bar}>
        <Link to="/" aria-label="FastPercel home" onClick={close}>
          <Wordmark height={30} />
        </Link>

        <nav style={headerStyles.nav} aria-label="Primary">
          {PRIMARY_NAV.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              style={({ isActive }) => ({
                ...headerStyles.link,
                ...(isActive ? headerStyles.linkActive : {}),
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div style={headerStyles.actions}>
          <Button to="/pricing" variant="primary" className="desktop-quote">
            Get a Quote
          </Button>
          <button
            type="button"
            style={{ ...headerStyles.menuButton, display: 'none' }}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="mobile-menu-button"
          >
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </div>

      <div
        style={{
          ...headerStyles.mobilePanel,
          display: open ? 'flex' : 'none',
        }}
        id="mobile-menu"
      >
        {PRIMARY_NAV.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            style={headerStyles.mobileLink}
            onClick={close}
          >
            {link.label}
          </NavLink>
        ))}
        <div style={{ marginTop: SPACE.sm }}>
          <Button to="/pricing" variant="primary" block onClick={close}>
            Get a Quote
          </Button>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          .mobile-menu-button { display: inline-flex !important; }
          .desktop-quote { display: none !important; }
          header nav { display: none !important; }
        }
      `}</style>
    </header>
  );
}