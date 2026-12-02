import styles from './TreadLoader.module.css';

/** Route-level loading state: tread stripes laid down one by one. */
export function TreadLoader({ label = 'Loading' }) {
  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <div className={styles.tread} aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} style={{ '--i': i }} />
        ))}
      </div>
      <p className="meta">{label}…</p>
    </div>
  );
}
