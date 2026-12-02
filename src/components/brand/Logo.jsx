import { brandAssets } from './brandAssets';
import { cx } from '../../lib/cx';
import styles from './Logo.module.css';

/**
 * The OUTSOLE wordmark. Never redrawn — renders the supplied SVG.
 * tone="dark" for paper backgrounds, tone="light" for ink.
 */
export function Logo({ tone = 'dark', className }) {
  const src = tone === 'light' ? brandAssets.logoLight : brandAssets.logo;

  if (!src) {
    return <span className={cx(styles.fallback, className)}>OUTSOLE</span>;
  }
  return <img src={src} alt="OUTSOLE" className={cx(styles.logo, className)} decoding="async" />;
}

/** The standalone tread-"O" mark. Decorative by default. */
export function Mark({ className, label }) {
  if (!brandAssets.mark) {
    return <span className={cx(styles.markFallback, className)} aria-hidden={!label} aria-label={label} />;
  }
  return (
    <img
      src={brandAssets.mark}
      alt={label ?? ''}
      aria-hidden={label ? undefined : true}
      className={cx(styles.mark, className)}
      decoding="async"
    />
  );
}
