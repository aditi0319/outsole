import styles from './QtyStepper.module.css';

/** − 2 + with a hard ceiling (stock or per-order limit). */
export function QtyStepper({ value, max, onChange, label }) {
  return (
    <div className={styles.stepper} role="group" aria-label={`Quantity, ${label}`}>
      <button
        type="button"
        className={styles.btn}
        onClick={() => onChange(value - 1)}
        aria-label={value === 1 ? `Remove ${label}` : 'Decrease quantity'}
      >
        −
      </button>
      <output className={styles.value} aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        className={styles.btn}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
