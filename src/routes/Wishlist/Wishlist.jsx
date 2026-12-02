import { useWishlist } from '../../state/WishlistContext';
import { getProduct } from '../../data/products';
import { EmptyState } from '../../components/brand/EmptyState';
import { SavedRow } from '../../components/cart/SavedRow';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { pad } from '../../lib/format';
import styles from './Wishlist.module.css';

/** Saved pairs, shelved like an archive index. */
export default function Wishlist() {
  useDocumentTitle('Saved');
  const { ids, clear } = useWishlist();
  const saved = ids.map(getProduct).filter(Boolean);

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <p className={styles.meta}>
          <span>Personal archive</span>
          <span>Kept on this device</span>
        </p>
        <h1 className={styles.title}>Saved</h1>
        <p className={styles.count}>
          {pad(saved.length)} {saved.length === 1 ? 'pair' : 'pairs'}
        </p>
      </header>

      {saved.length === 0 ? (
        <EmptyState
          title="Nothing saved. Yet."
          text="Hit Save on anything in the catalogue and it’ll be shelved here."
        />
      ) : (
        <>
          <ol role="list" className={styles.list}>
            {saved.map((p, i) => (
              <SavedRow key={p.slug} product={p} index={i} />
            ))}
          </ol>
          <button type="button" className={styles.clear} onClick={clear}>
            Clear saved
          </button>
        </>
      )}
    </div>
  );
}
