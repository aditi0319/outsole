import { useRef } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { Logo } from '../brand/Logo';
import { categories, countInCategory } from '../../data/categories';
import { useCart } from '../../state/CartContext';
import { useWishlist } from '../../state/WishlistContext';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockScroll } from '../../hooks/useLockScroll';
import { pad } from '../../lib/format';
import styles from './MobileNav.module.css';

const EASE = [0.2, 0.7, 0.1, 1];

/** Full-screen ink index. Categories set huge, utilities in a mono strip. */
export function MobileNav({ id, open, onClose }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { count: bagCount } = useCart();
  const { count: savedCount } = useWishlist();

  useFocusTrap(ref, open, onClose);
  useLockScroll(open);

  const panel = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { clipPath: 'inset(0 0 100% 0)' },
        animate: { clipPath: 'inset(0 0 0% 0)' },
        exit: { clipPath: 'inset(0 0 100% 0)' },
      };

  const item = (i) =>
    reduce
      ? {}
      : {
          initial: { y: 28, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { duration: 0.5, ease: EASE, delay: 0.15 + i * 0.05 },
        };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id={id}
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={styles.panel}
          transition={{ duration: 0.55, ease: EASE }}
          {...panel}
        >
          <div className={styles.top}>
            <Link to="/" className={styles.logo} aria-label="OUTSOLE — home">
              <Logo tone="light" />
            </Link>
            <button type="button" className={styles.close} onClick={onClose} data-autofocus>
              Close
            </button>
          </div>

          <nav aria-label="Categories">
            <ol role="list" className={styles.list}>
              {categories.map((c, i) => {
                const n = countInCategory(c.slug);
                return (
                  <m.li key={c.slug} {...item(i)}>
                    <Link to={`/shop?cat=${c.slug}`} className={styles.item}>
                      <span className={styles.idx}>{pad(i + 1)}</span>
                      <span className={styles.name}>{c.name}</span>
                      {n > 0 && <span className={styles.count}>{pad(n)} prs</span>}
                    </Link>
                  </m.li>
                );
              })}
            </ol>
          </nav>

          <div className={styles.strip}>
            <Link to="/shop">All pairs →</Link>
            <Link to="/shop#search">Search</Link>
            <Link to="/wishlist">Saved ({savedCount})</Link>
            <Link to="/cart">Bag ({bagCount})</Link>
            <p className={styles.tagline}>Built from the ground up.</p>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
