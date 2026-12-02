import { useId, useState } from 'react';
import { useCart } from '../../state/CartContext';
import { evaluatePromo } from '../../lib/cart';
import { formatPrice } from '../../lib/format';
import styles from './PromoField.module.css';

/**
 * Applies a code only if it's valid for the bag right now.
 * An applied code that stops qualifying (e.g. a pair removed) stays visible
 * with the reason, rather than silently disappearing.
 */
export function PromoField() {
  const { cart, lines, totals, applyPromo, removePromo } = useCart();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const inputId = useId();
  const errorId = useId();

  function onSubmit(e) {
    e.preventDefault();
    if (!code.trim()) {
      setError('Enter a code first.');
      return;
    }
    const result = evaluatePromo(code, lines);
    if (!result.ok) {
      setError(result.reason);
      return;
    }
    applyPromo(result.code);
    setCode('');
    setError('');
  }

  if (cart.promo) {
    const { promo, discount } = totals;
    return (
      <div className={styles.applied}>
        <p className={styles.code}>
          <span>{promo.code}</span>
          <span className={styles.label}>{promo.label}</span>
        </p>
        {promo.ok ? (
          <p className={styles.saving}>−{formatPrice(discount)}</p>
        ) : (
          <p className={styles.lapsed} role="status">
            {promo.reason}
          </p>
        )}
        <button type="button" className={styles.remove} onClick={removePromo}>
          Remove code
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <label htmlFor={inputId} className={styles.fieldLabel}>
        Promo code
      </label>
      <div className={styles.row}>
        <input
          id={inputId}
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            if (error) setError('');
          }}
          placeholder="e.g. GROUND10"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck="false"
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={styles.input}
        />
        <button type="submit" className={styles.apply}>
          Apply
        </button>
      </div>
      <p id={errorId} className={styles.error} aria-live="polite">
        {error}
      </p>
    </form>
  );
}
