import { Suspense } from 'react';
import { ScrollRestoration, useLocation, useOutlet } from 'react-router';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { TreadLoader } from '../brand/TreadLoader';
import { CartDrawer } from '../cart/CartDrawer';
import grain from './GrainOverlay.module.css';
import styles from './AppShell.module.css';

export function AppShell() {
  const location = useLocation();
  const outlet = useOutlet();
  const reduce = useReducedMotion();

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div id="top" />
      <Header />

      <main id="main" tabIndex={-1} className={styles.main}>
        {/* Keyed by pathname, so filter/sort changes on /shop don't re-animate. */}
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={location.pathname}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.2, 0.7, 0.1, 1] }}
          >
            <Suspense fallback={<TreadLoader />}>{outlet}</Suspense>
          </m.div>
        </AnimatePresence>
      </main>

      <Footer />
      <CartDrawer />
      <div className={grain.grain} aria-hidden="true" />
      <ScrollRestoration />
    </>
  );
}
