import { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router';
import { Logo } from '../brand/Logo';
import { MobileNav } from './MobileNav';
import { categories } from '../../data/categories';
import { useCart } from '../../state/CartContext';
import { useWishlist } from '../../state/WishlistContext';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { cx } from '../../lib/cx';
import { pad } from '../../lib/format';
import styles from './Header.module.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const [params] = useSearchParams();
  const isDesktop = useMediaQuery('(min-width: 960px)');
  const { count: bagCount, openDrawer } = useCart();
  const { count: savedCount } = useWishlist();

  // Close the menu on navigation, and if the viewport grows past the breakpoint.
  useEffect(() => setMenuOpen(false), [location.key]);
  useEffect(() => {
    if (isDesktop) setMenuOpen(false);
  }, [isDesktop]);

  const onShop = location.pathname === '/shop';
  const activeCat = onShop ? params.get('cat') : null;

  return (
    <>
      <div className={cx(styles.topbar, 'no-print')}>
        <p className="meta">Free shipping above ₹7,999</p>
        <p className={cx('meta', styles.wide)}>Vol. 01 — AW26 Archive</p>
        <p className={cx('meta', styles.wide)}>Returns / 30 days</p>
      </div>

      <header className={cx(styles.header, 'no-print')}>
        <div className={styles.row}>
          <Link to="/" className={styles.logoCell} aria-label="OUTSOLE — home">
            <Logo />
          </Link>

          <nav aria-label="Primary" className={styles.nav}>
            <ul role="list">
              {categories.map((c, i) => (
                <li key={c.slug}>
                  <Link
                    to={`/shop?cat=${c.slug}`}
                    className={styles.navLink}
                    aria-current={activeCat === c.slug ? 'page' : undefined}
                  >
                    <span className={styles.idx}>{pad(i + 1)}</span>
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/shop"
                  className={styles.navLink}
                  aria-current={onShop && !activeCat ? 'page' : undefined}
                >
                  <span className={styles.idx}>→</span>
                  All pairs
                </Link>
              </li>
            </ul>
          </nav>

          <div className={styles.utils}>
            <Link to="/shop#search" className={cx(styles.util, styles.desktopOnly)}>
              Search
            </Link>
            <Link
              to="/wishlist"
              className={cx(styles.util, styles.desktopOnly)}
              aria-label={`Saved, ${savedCount} ${savedCount === 1 ? 'item' : 'items'}`}
            >
              Saved ({savedCount})
            </Link>
            <Link
              to="/cart"
              onClick={(e) => {
                // Plain click opens the drawer; modified clicks and the cart page keep the link.
                if (e.metaKey || e.ctrlKey || e.shiftKey || location.pathname === '/cart') return;
                e.preventDefault();
                openDrawer();
              }}
              aria-haspopup="dialog"
              className={cx(styles.util, bagCount > 0 && styles.bagFilled)}
              aria-label={`Bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
            >
              Bag ({bagCount})
            </Link>
            <button
              type="button"
              className={cx(styles.util, styles.menuBtn)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen(true)}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <MobileNav id="mobile-nav" open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
