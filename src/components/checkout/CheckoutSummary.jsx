import { Link } from 'react-router';
import { ProductImage } from '../product/ProductImage';
import { Totals } from '../cart/Totals';
import { sizeLabel } from '../../data/sizes';
import { formatPrice } from '../../lib/format';
import styles from './CheckoutSummary.module.css';

export function CheckoutSummary({ lines, totals }) {
  return (
    <aside className={styles.summary} aria-labelledby="co-summary">
      <div className={styles.head}>
        <h2 id="co-summary" className={styles.title}>
          In the bag
        </h2>
        <Link to="/cart" className={styles.edit}>
          Edit bag
        </Link>
      </div>
      <ul role="list" className={styles.lines}>
        {lines.map((l) => (
          <li key={l.key} className={styles.line}>
            <div className={styles.thumb}>
              <ProductImage image={l.product.images[0]} ratio={1.25} sizes="64px" />
              {l.qty > 1 && <span className={styles.qty}>×{l.qty}</span>}
            </div>
            <div>
              <p className={styles.sku}>{l.product.sku}</p>
              <p className={styles.name}>{l.product.name}</p>
              <p className={styles.variant}>
                {l.color.name} / {sizeLabel(l.size)}
              </p>
            </div>
            <p className={styles.price}>{formatPrice(l.total)}</p>
          </li>
        ))}
      </ul>
      <Totals totals={totals} showProgress={false} />
    </aside>
  );
}
