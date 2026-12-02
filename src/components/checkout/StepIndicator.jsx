import { cx } from '../../lib/cx';
import { pad } from '../../lib/format';
import styles from './StepIndicator.module.css';

export const STEPS = ['Shipping', 'Payment', 'Review'];

/** "01 SHIPPING — 02 PAYMENT — 03 REVIEW". Completed steps can be revisited. */
export function StepIndicator({ step, onGo }) {
  return (
    <nav aria-label="Checkout progress" className={styles.nav}>
      <ol role="list" className={styles.list}>
        {STEPS.map((label, i) => {
          const n = i + 1;
          const state = n < step ? 'done' : n === step ? 'current' : 'todo';
          const content = (
            <>
              <span className={styles.num}>{state === 'done' ? '✓' : pad(n)}</span>
              <span>{label}</span>
              {state === 'done' && <span className="visually-hidden">(completed)</span>}
            </>
          );
          return (
            <li key={label} className={cx(styles.item, styles[state])} aria-current={state === 'current' ? 'step' : undefined}>
              {state === 'done' ? (
                <button type="button" className={styles.btn} onClick={() => onGo(n)}>
                  {content}
                </button>
              ) : (
                <span className={styles.btn}>{content}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
