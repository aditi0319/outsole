import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockScroll } from '../../hooks/useLockScroll';
import { cx } from '../../lib/cx';
import styles from './Drawer.module.css';

const EASE = [0.2, 0.7, 0.1, 1];

/**
 * Modal panel from the right edge or the bottom edge.
 * Traps focus, locks scroll, closes on Escape or backdrop click.
 */
export function Drawer({ open, onClose, side = 'right', title, children, footer, className }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useFocusTrap(ref, open, onClose);
  useLockScroll(open);

  const offscreen = side === 'bottom' ? { y: '100%' } : { x: '100%' };
  const onscreen = side === 'bottom' ? { y: 0 } : { x: 0 };

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className={styles.root}>
          <m.div
            className={styles.backdrop}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
          <m.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={cx(styles.panel, styles[side], className)}
            initial={reduce ? { opacity: 0 } : offscreen}
            animate={reduce ? { opacity: 1 } : onscreen}
            exit={reduce ? { opacity: 0 } : offscreen}
            transition={{ duration: 0.42, ease: EASE }}
          >
            <header className={styles.head}>
              <h2 className={styles.title}>{title}</h2>
              <button type="button" className={styles.close} onClick={onClose} data-autofocus>
                Close
              </button>
            </header>
            <div className={styles.body}>{children}</div>
            {footer && <footer className={styles.foot}>{footer}</footer>}
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
