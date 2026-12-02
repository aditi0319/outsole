import { formatPrice } from '../../lib/format';
import { cx } from '../../lib/cx';
import styles from './PriceTag.module.css';

export function PriceTag({ price, compareAt, className }) {
  const onSale = compareAt && compareAt > price;
  return (
    <p className={cx(styles.price, className)}>
      {onSale ? (
        <>
          <span className="visually-hidden">Sale price</span>
          <span className={styles.sale}>{formatPrice(price)}</span>
          <span className="visually-hidden">, was</span>
          <s className={styles.was}>{formatPrice(compareAt)}</s>
        </>
      ) : (
        formatPrice(price)
      )}
    </p>
  );
}
