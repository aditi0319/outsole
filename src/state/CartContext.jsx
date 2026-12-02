import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { usePersistedReducer } from './usePersistedReducer';
import { cartReducer, initialCart, isValidCart, lineKey } from './cartReducer';
import { computeTotals, resolveLines } from '../lib/cart';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, dispatch] = usePersistedReducer(cartReducer, initialCart, 'outsole:cart:v1', isValidCart);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState(null);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    setLastAdded(null);
  }, []);

  const value = useMemo(() => {
    const lines = resolveLines(cart.lines);
    return {
      cart,
      lines,
      totals: computeTotals(lines, cart.promo),
      count: lines.reduce((sum, l) => sum + l.qty, 0),
      add: (item) => {
        dispatch({ type: 'ADD', ...item });
        setLastAdded(lineKey(item.productId, item.colorId, item.size));
      },
      setQty: (key, qty) => dispatch({ type: 'SET_QTY', key, qty }),
      remove: (key) => dispatch({ type: 'REMOVE', key }),
      applyPromo: (code) => dispatch({ type: 'APPLY_PROMO', code }),
      removePromo: () => dispatch({ type: 'REMOVE_PROMO' }),
      clear: () => dispatch({ type: 'CLEAR' }),
      lastAdded,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
    };
  }, [cart, dispatch, lastAdded, isDrawerOpen, openDrawer, closeDrawer]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
