import { createContext, useContext, useMemo } from 'react';
import { usePersistedReducer } from './usePersistedReducer';

const WishlistContext = createContext(null);

const initialWishlist = { ids: [] };
const isValid = (v) => Boolean(v) && Array.isArray(v.ids);

function wishlistReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE':
      return state.ids.includes(action.id)
        ? { ids: state.ids.filter((id) => id !== action.id) }
        : { ids: [action.id, ...state.ids] };
    case 'REMOVE':
      return { ids: state.ids.filter((id) => id !== action.id) };
    case 'CLEAR':
      return initialWishlist;
    default:
      return state;
  }
}

export function WishlistProvider({ children }) {
  const [state, dispatch] = usePersistedReducer(wishlistReducer, initialWishlist, 'outsole:wishlist:v1', isValid);

  const value = useMemo(
    () => ({
      ids: state.ids,
      count: state.ids.length,
      has: (id) => state.ids.includes(id),
      toggle: (id) => dispatch({ type: 'TOGGLE', id }),
      remove: (id) => dispatch({ type: 'REMOVE', id }),
      clear: () => dispatch({ type: 'CLEAR' }),
    }),
    [state, dispatch],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside <WishlistProvider>');
  return ctx;
}
