import { formatPrice } from '../../lib/format';
import { FREE_SHIPPING_FROM } from '../../lib/cart';
import { cx } from '../../lib/cx';
import styles from './Totals.module.css';

/** Ruled totals block, shared by the drawer, cart page and checkout. */
export function Totals({ totals, showProgress = true, className }) {
  const { subtotal, discount, promo, shipping, total, toFreeShipping } = totals;
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100);

  return (
    <div className={cx(styles.totals, className)}>
      {showProgress && (
        <div className={styles.progress}>
          <p>
            {toFreeShipping > 0 ? (
              <>
                <strong>{formatPrice(toFreeShipping)}</strong> from free shipping
              </>
            ) : (
              'Shipping is on us'
            )}
          </p>
          <div className={styles.bar} aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <dl className={styles.list}>
        <div>
          <dt>Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className={styles.discount}>
            <dt>Code {promo.code}</dt>
            <dd>−{formatPrice(discount)}</dd>
          </div>
        )}
        <div>
          <dt>Shipping</dt>
          <dd>{shipping ? formatPrice(shipping) : 'Free'}</dd>
        </div>
        <div className={styles.total}>
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
      <p className={styles.note}>Prices include GST.</p>
    </div>
  );
}
