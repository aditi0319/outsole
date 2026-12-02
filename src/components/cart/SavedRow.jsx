import { useId, useState } from 'react';
import { Link } from 'react-router';
import { ProductImage } from '../product/ProductImage';
import { PriceTag } from '../product/PriceTag';
import { useCart } from '../../state/CartContext';
import { useWishlist } from '../../state/WishlistContext';
import { sizesInStock } from '../../data/products';
import { pad } from '../../lib/format';
import styles from './SavedRow.module.css';

/** A saved pair: pick a size, move it to the bag, or let it go. */
export function SavedRow({ product: p, index }) {
  const { add, openDrawer } = useCart();
  const { remove } = useWishlist();
  const sizes = sizesInStock(p);
  const [size, setSize] = useState('');
  const [error, setError] = useState('');
  const selectId = useId();

  function moveToBag() {
    if (!size) {
      setError('Pick a size.');
      document.getElementById(selectId)?.focus();
      return;
    }
    add({ productId: p.slug, colorId: p.colors[0].id, size: Number(size), qty: 1 });
    remove(p.slug);
    openDrawer();
  }

  return (
    <li className={styles.row}>
      <span className={styles.no}>{pad(index + 1)}</span>

      <Link to={`/product/${p.slug}`} className={styles.thumb} tabIndex={-1} aria-hidden="true">
        <ProductImage image={p.images[0]} ratio={1.25} sizes="140px" />
      </Link>

      <div className={styles.info}>
        <p className={styles.sku}>{p.sku}</p>
        <h2 className={styles.name}>
          <Link to={`/product/${p.slug}`}>{p.name}</Link>
        </h2>
        <PriceTag price={p.price} compareAt={p.compareAt} />
      </div>

      <div className={styles.actions}>
        {sizes.length ? (
          <>
            <label htmlFor={selectId} className="visually-hidden">
              Size for {p.name}
            </label>
            <select
              id={selectId}
              value={size}
              onChange={(e) => {
                setSize(e.target.value);
                setError('');
              }}
              className={styles.select}
              aria-invalid={Boolean(error)}
            >
              <option value="">Size (UK)</option>
              {sizes.map((s) => (
                <option key={s} value={s}>
                  UK {s}
                </option>
              ))}
            </select>
            <button type="button" className={styles.move} onClick={moveToBag}>
              Move to bag
            </button>
          </>
        ) : (
          <p className={styles.out}>Sold out in every size</p>
        )}
        <button type="button" className={styles.remove} onClick={() => remove(p.slug)} aria-label={`Remove ${p.name} from saved`}>
          Remove
        </button>
        <p className={styles.error} aria-live="polite">
          {error}
        </p>
      </div>
    </li>
  );
}
