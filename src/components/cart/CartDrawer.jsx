import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { Drawer } from '../ui/Drawer';
import { Button } from '../ui/Button';
import { EmptyState } from '../brand/EmptyState';
import { CartLine } from './CartLine';
import { Totals } from './Totals';
import { useCart } from '../../state/CartContext';
import styles from './CartDrawer.module.css';

/** Slide-out bag. Rendered once, in the app shell. */
export function CartDrawer() {
  const { lines, totals, count, isDrawerOpen, closeDrawer, lastAdded } = useCart();
  const { key } = useLocation();

  // Any navigation closes it.
  useEffect(() => {
    closeDrawer();
  }, [key, closeDrawer]);

  const blocked = lines.some((l) => l.stock === 0);

  return (
    <Drawer
      open={isDrawerOpen}
      onClose={closeDrawer}
      title={`Bag (${count})`}
      footer={
        lines.length > 0 && (
          <div className={styles.foot}>
            <Totals totals={totals} />
            <div className={styles.actions}>
              <Button to="/cart" variant="line">
                View bag
              </Button>
              <Button to="/checkout" aria-disabled={blocked || undefined} onClick={(e) => blocked && e.preventDefault()}>
                Checkout →
              </Button>
            </div>
          </div>
        )
      }
    >
      {lines.length === 0 ? (
        <EmptyState compact title="Bag’s empty." text="Plenty of numbers left in the catalogue." />
      ) : (
        <ul role="list">
          {lines.map((line) => (
            <CartLine key={line.key} line={line} highlight={line.key === lastAdded} />
          ))}
        </ul>
      )}
    </Drawer>
  );
}
