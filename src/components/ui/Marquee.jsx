import { Fragment } from 'react';
import { cx } from '../../lib/cx';
import styles from './Marquee.module.css';

/**
 * Ticker strip. Content is rendered twice and translated -50% for a seamless loop.
 * The copy is aria-hidden; screen readers get the list once.
 * Pauses on hover/focus; static and scrollable under reduced motion.
 */
export function Marquee({ items, label = 'Notices', speed = 40, className }) {
  const run = (hidden) => (
    <div className={styles.run} aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <Fragment key={i}>
          <span className={styles.item}>{item}</span>
          <span className={styles.sep} aria-hidden="true" />
        </Fragment>
      ))}
    </div>
  );

  return (
    <section className={cx(styles.marquee, className)} aria-label={label} style={{ '--speed': `${speed}s` }}>
      <div className={styles.track}>
        {run(false)}
        {run(true)}
      </div>
    </section>
  );
}
