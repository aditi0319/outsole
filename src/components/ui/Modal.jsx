import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockScroll } from '../../hooks/useLockScroll';
import { cx } from '../../lib/cx';
import styles from './Modal.module.css';

/**
 * Modal dialog. variant="dialog" is a centred ruled sheet; variant="full" covers the viewport.
 * Pass `headerless` to render children edge to edge (they must provide their own close control).
 */
export function Modal({ open, onClose, title, variant = 'dialog', headerless = false, children, className }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useFocusTrap(ref, open, onClose);
  useLockScroll(open);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className={cx(styles.root, styles[variant])}>
          <m.div
            className={styles.backdrop}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          <m.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={cx(styles.panel, className)}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.1, 1] }}
          >
            {!headerless && (
              <header className={styles.head}>
                <h2 className={styles.title}>{title}</h2>
                <button type="button" className={styles.close} onClick={onClose} data-autofocus>
                  Close
                </button>
              </header>
            )}
            <div className={styles.body}>{children}</div>
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
