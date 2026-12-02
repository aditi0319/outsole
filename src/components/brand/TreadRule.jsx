import { cx } from '../../lib/cx';
import styles from './TreadRule.module.css';

/**
 * Section divider: four tread stripes across the page,
 * optionally interrupted by a mono label ("02 — CATEGORIES").
 */
export function TreadRule({ label, tone = 'ink', className }) {
  return (
    <div className={cx(styles.rule, styles[tone], className)} role={label ? undefined : 'presentation'}>
      {label && <span className={cx(styles.label, 'meta')}>{label}</span>}
    </div>
  );
}
