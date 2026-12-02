import { Link } from 'react-router';
import { ProductImage } from '../product/ProductImage';
import { QtyStepper } from './QtyStepper';
import { useCart } from '../../state/CartContext';
import { sizeLabel } from '../../data/sizes';
import { formatPrice, pad } from '../../lib/format';
import { cx } from '../../lib/cx';
import styles from './CartLine.module.css';

/** One bag line. `index` turns it into a numbered invoice row. */
export function CartLine({ line, index, highlight = false, onNavigate }) {
  const { setQty, remove } = useCart();
  const { product: p, color, size, qty } = line;
  const href = `/product/${p.slug}`;
  const unavailable = line.stock === 0;

  return (
    <li className={cx(styles.line, highlight && styles.highlight)}>
      {index !== undefined && <span className={styles.no}>{pad(index + 1)}</span>}

      <Link to={href} className={styles.thumb} tabIndex={-1} aria-hidden="true" onClick={onNavigate}>
        <ProductImage image={p.images[0]} ratio={1.25} sizes="96px" />
      </Link>

      <div className={styles.body}>
        <p className={styles.sku}>
          {p.sku}
          {highlight && <span className={styles.just}>Just added</span>}
        </p>
        <h3 className={styles.name}>
          <Link to={href} onClick={onNavigate}>
            {p.name}
          </Link>
        </h3>
        <p className={styles.variant}>
          {color.name} / {sizeLabel(size)}
        </p>
        {unavailable && <p className={styles.warn}>This size has sold out. Remove it to check out.</p>}
      </div>

      <div className={styles.qty}>
        <QtyStepper value={qty} max={Math.max(qty, line.maxQty)} onChange={(n) => setQty(line.key, n)} label={p.name} />
        {qty >= line.maxQty && !unavailable && <span className={styles.limit}>Max {line.maxQty}</span>}
      </div>

      <div className={styles.money}>
        <p className={styles.total}>{formatPrice(line.total)}</p>
        {qty > 1 && <p className={styles.unit}>{formatPrice(line.unit)} each</p>}
        <button type="button" className={styles.remove} onClick={() => remove(line.key)} aria-label={`Remove ${p.name}`}>
          Remove
        </button>
      </div>
    </li>
  );
}
