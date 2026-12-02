import { useWishlist } from '../../state/WishlistContext';
import { cx } from '../../lib/cx';
import styles from './SaveButton.module.css';

/** Wishlist toggle. Text, not a heart. */
export function SaveButton({ product, className }) {
  const { has, toggle } = useWishlist();
  const saved = has(product.slug);

  return (
    <button
      type="button"
      className={cx(styles.save, saved && styles.saved, className)}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
      onClick={() => toggle(product.slug)}
    >
      <span className={styles.box} aria-hidden="true" />
      {saved ? 'Saved' : 'Save'}
    </button>
  );
}
