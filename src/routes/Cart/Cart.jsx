import { Link } from 'react-router';
import { CartLine } from '../../components/cart/CartLine';
import { PromoField } from '../../components/cart/PromoField';
import { Totals } from '../../components/cart/Totals';
import { EmptyState } from '../../components/brand/EmptyState';
import { Button } from '../../components/ui/Button';
import { useCart } from '../../state/CartContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { pad } from '../../lib/format';
import styles from './Cart.module.css';

const today = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());

/** Full bag, laid out like a draft invoice. */
export default function Cart() {
  useDocumentTitle('Bag');
  const { lines, totals, count } = useCart();
  const blocked = lines.some((l) => l.stock === 0);

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <p className={styles.meta}>
          <span>Draft invoice</span>
          <span>{today}</span>
        </p>
        <h1 className={styles.title}>Bag</h1>
        <p className={styles.count}>
          {pad(count)} {count === 1 ? 'pair' : 'pairs'}
        </p>
      </header>

      {lines.length === 0 ? (
        <EmptyState title="Bag’s empty." text="Plenty of numbers left in the catalogue." />
      ) : (
        <div className={styles.grid}>
          <section aria-labelledby="lines-title">
            <h2 id="lines-title" className="visually-hidden">
              Items
            </h2>
            <div className={styles.colHead} aria-hidden="true">
              <span>No.</span>
              <span />
              <span>Item</span>
              <span>Qty</span>
              <span>Amount</span>
            </div>
            <ol role="list">
              {lines.map((line, i) => (
                <CartLine key={line.key} line={line} index={i} />
              ))}
            </ol>
            <Link to="/shop" className={styles.back}>
              ← Keep browsing
            </Link>
          </section>

          <aside className={styles.summary} aria-labelledby="summary-title">
            <h2 id="summary-title" className={styles.summaryTitle}>
              Summary
            </h2>
            <PromoField />
            <Totals totals={totals} />
            {blocked && <p className={styles.blocked}>Remove sold-out items to continue.</p>}
            <Button
              to="/checkout"
              className={styles.checkout}
              aria-disabled={blocked || undefined}
              onClick={(e) => blocked && e.preventDefault()}
            >
              Checkout →
            </Button>
            <p className={styles.codes}>
              Codes to try: <code>GROUND10</code> <code>FIRSTPAIR</code> <code>PAIRUP</code>
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
