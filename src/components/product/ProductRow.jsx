import { Link } from 'react-router';
import { ProductImage } from './ProductImage';
import { PriceTag } from './PriceTag';
import { SaveButton } from './SaveButton';
import { sizesInStock } from '../../data/products';
import styles from './ProductRow.module.css';

/** Dense list-view row: reads like a line in a stock ledger. */
export function ProductRow({ product: p }) {
  const inStock = sizesInStock(p);

  return (
    <li className={styles.row}>
      <div className={styles.thumb}>
        <ProductImage image={p.images[0]} ratio={1} sizes="96px" />
      </div>
      <p className={styles.sku}>{p.sku}</p>
      <h3 className={styles.name}>
        <Link to={`/product/${p.slug}`} className={styles.link}>
          {p.name}
        </Link>
      </h3>
      <p className={styles.cat}>{p.category}</p>
      <p className={styles.sizes}>
        <span className="visually-hidden">Sizes in stock: </span>
        {inStock.length ? `UK ${inStock.join(' ')}` : 'Sold out'}
      </p>
      <ul role="list" className={styles.swatches} aria-label="Colourways">
        {p.colors.map((c) => (
          <li key={c.id} style={{ '--swatch': c.hex }} title={c.name}>
            <span className="visually-hidden">{c.name}</span>
          </li>
        ))}
      </ul>
      <PriceTag price={p.price} compareAt={p.compareAt} className={styles.price} />
      <SaveButton product={p} className={styles.save} />
    </li>
  );
}
