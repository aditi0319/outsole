export const MAX_QTY = 5;

export const initialCart = { lines: [], promo: null };

export const lineKey = (productId, colorId, size) => `${productId}:${colorId}:${size}`;

export function isValidCart(value) {
  return Boolean(value) && Array.isArray(value.lines);
}

export function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { productId, colorId, size, qty = 1 } = action;
      const key = lineKey(productId, colorId, size);
      const existing = state.lines.find((l) => l.key === key);
      const lines = existing
        ? state.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
        : [...state.lines, { key, productId, colorId, size, qty: Math.min(MAX_QTY, qty) }];
      return { ...state, lines };
    }
    case 'SET_QTY': {
      const qty = Math.max(0, Math.min(MAX_QTY, action.qty));
      const lines =
        qty === 0
          ? state.lines.filter((l) => l.key !== action.key)
          : state.lines.map((l) => (l.key === action.key ? { ...l, qty } : l));
      return { ...state, lines };
    }
    case 'REMOVE':
      return { ...state, lines: state.lines.filter((l) => l.key !== action.key) };
    case 'APPLY_PROMO':
      return { ...state, promo: action.code };
    case 'REMOVE_PROMO':
      return { ...state, promo: null };
    case 'CLEAR':
      return initialCart;
    default:
      return state;
  }
}
