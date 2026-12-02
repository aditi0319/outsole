import { useEffect, useState } from 'react';
import { PRICE_MAX, PRICE_MIN, PRICE_STEP } from '../../lib/catalogue';
import { formatPrice } from '../../lib/format';
import styles from './PriceRange.module.css';

/**
 * Two native range inputs over one track. Native inputs keep keyboard
 * and screen-reader support for free; the URL updates when you let go.
 */
export function PriceRange({ min, max, onCommit }) {
  const [lo, setLo] = useState(min);
  const [hi, setHi] = useState(max);

  // Follow external changes (clear all, back button).
  useEffect(() => {
    setLo(min);
    setHi(max);
  }, [min, max]);

  const pct = (v) => ((v - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const commit = () => onCommit({ min: lo, max: hi });

  return (
    <div className={styles.range}>
      <p className={styles.readout} aria-hidden="true">
        <span>{formatPrice(lo)}</span>
        <span>—</span>
        <span>{formatPrice(hi)}</span>
      </p>

      <div className={styles.track} style={{ '--lo': `${pct(lo)}%`, '--hi': `${pct(hi)}%` }}>
        <input
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={PRICE_STEP}
          value={lo}
          aria-label="Minimum price"
          aria-valuetext={formatPrice(lo)}
          onChange={(e) => setLo(Math.min(Number(e.target.value), hi - PRICE_STEP))}
          onPointerUp={commit}
          onKeyUp={commit}
          onBlur={commit}
        />
        <input
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={PRICE_STEP}
          value={hi}
          aria-label="Maximum price"
          aria-valuetext={formatPrice(hi)}
          onChange={(e) => setHi(Math.max(Number(e.target.value), lo + PRICE_STEP))}
          onPointerUp={commit}
          onKeyUp={commit}
          onBlur={commit}
        />
      </div>
    </div>
  );
}
