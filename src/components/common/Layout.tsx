import { Outlet } from 'react-router-dom';
import { BackToTop } from './BackToTop';
import { CookieNotice } from './CookieNotice';
import { Footer } from './Footer';
import { Header } from './Header';
import { HiringPopup } from './HiringPopup';
import { ScrollToTop } from './ScrollToTop';
import { SkipLink } from './SkipLink';

export function Layout() {
  return (
    <>
      <ScrollToTop />
      <SkipLink />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <CookieNotice />
      <BackToTop />
      <HiringPopup />
    </>
  );
}