import { forwardRef, useState } from 'react';
import { sizeChart } from '../../data/sizes';
import { cx } from '../../lib/cx';
import styles from './SizeSelector.module.css';

const SYSTEMS = ['uk', 'eu', 'us'];
const LOW_STOCK = 2;

/**
 * Size radio group. Sold-out sizes stay in the tab order and are announced,
 * but can't be selected — choosing one explains why instead.
 */
export const SizeSelector = forwardRef(function SizeSelector(
  { stock, value, onChange, onOpenGuide, error },
  ref,
) {
  const [system, setSystem] = useState('uk');
  const [notice, setNotice] = useState('');
  const rows = sizeChart.filter((row) => row.uk in stock);

  function pick(row) {
    if (stock[row.uk] === 0) {
      setNotice(`UK ${row.uk} is sold out. This number won’t be restocked.`);
      return;
    }
    setNotice('');
    onChange(row.uk);
  }

  const left = value ? stock[value] : null;
  // The most recent interaction wins: a sold-out notice replaces an older "pick a size" error.
  const message = notice || error || (left && left <= LOW_STOCK ? `Only ${left} left in UK ${value}.` : '');

  return (
    <fieldset className={styles.group} aria-describedby="size-msg">
      <legend className={styles.legend}>
        <span>Size</span>
        <span className={styles.systems} role="group" aria-label="Size system">
          {SYSTEMS.map((s) => (
            <button
              key={s}
              type="button"
              className={cx(styles.sys, system === s && styles.sysOn)}
              aria-pressed={system === s}
              onClick={() => setSystem(s)}
            >
              {s}
            </button>
          ))}
        </span>
        <button type="button" className={styles.guide} onClick={onOpenGuide}>
          Size guide
        </button>
      </legend>

      <div className={cx(styles.grid, error && styles.invalid)} ref={ref} tabIndex={-1}>
        {rows.map((row) => {
          const out = stock[row.uk] === 0;
          return (
            <label key={row.uk} className={cx(styles.size, out && styles.out, value === row.uk && styles.on)}>
              <input
                type="radio"
                name="size"
                value={row.uk}
                checked={value === row.uk}
                onChange={() => pick(row)}
                aria-disabled={out || undefined}
                className="visually-hidden"
              />
              <span aria-hidden="true">{row[system]}</span>
              <span className="visually-hidden">
                {`UK ${row.uk}, EU ${row.eu}, US ${row.us}`}
                {out ? ', sold out' : ''}
              </span>
            </label>
          );
        })}
      </div>

      <p id="size-msg" className={cx(styles.msg, (error || notice) && styles.msgAlert)} aria-live="polite">
        {message}
      </p>
    </fieldset>
  );
});
