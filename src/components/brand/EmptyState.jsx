import { Mark } from './Logo';
import { Button } from '../ui/Button';
import { cx } from '../../lib/cx';
import styles from './EmptyState.module.css';

/**
 * Empty bag / empty saved. The tread-"O" mark leaves a trail of tread stripes
 * across the panel — a footprint with nothing in it yet.
 */
export function EmptyState({ count = '00 pairs', title, text, action = 'Browse the catalogue', to = '/shop', compact = false }) {
  return (
    <div className={cx(styles.empty, compact && styles.compact)}>
      <div className={styles.print} aria-hidden="true">
        <Mark className={styles.mark} />
        <span className={styles.trail} />
      </div>
      <p className={styles.count}>{count}</p>
      <p className={styles.title}>{title}</p>
      {text && <p className={styles.text}>{text}</p>}
      <Button to={to} variant="line">
        {action} →
      </Button>
    </div>
  );
}
