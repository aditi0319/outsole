import { cx } from '../../lib/cx';
import styles from './Field.module.css';

/**
 * Labelled input/select with hint and error wiring.
 * The input's id is `id`; hint and error ids are derived from it.
 */
export function Field({ id, label, hint, error, optional, as = 'input', className, children, suffix, ...props }) {
  const Control = as;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={cx(styles.field, error && styles.invalid, className)}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      <div className={styles.control}>
        <Control
          id={id}
          name={id}
          className={cx(styles.input, as === 'select' && styles.select)}
          aria-invalid={Boolean(error)}
          aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
          {...props}
        >
          {children}
        </Control>
        {suffix && <span className={styles.suffix}>{suffix}</span>}
      </div>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
