// Pure cart maths. Cart state stores only ids; everything else is derived here.

import { getProduct, isOnSale } from '../data/products';
import { PROMOS, normaliseCode } from '../data/promoCodes';
import { MAX_QTY } from '../state/cartReducer';

export const FREE_SHIPPING_FROM = 7999;
export const SHIPPING_FEE = 149;

/** Attach product data to stored lines. Lines for products that no longer exist are dropped. */
export function resolveLines(lines) {
  return lines
    .map((line) => {
      const product = getProduct(line.productId);
      if (!product) return null;
      const color = product.colors.find((c) => c.id === line.colorId) ?? product.colors[0];
      const stock = product.stock[line.size] ?? 0;
      return {
        ...line,
        product,
        color,
        stock,
        maxQty: Math.min(MAX_QTY, stock),
        onSale: isOnSale(product),
        unit: product.price,
        total: product.price * line.qty,
      };
    })
    .filter(Boolean);
}

/** Evaluate a promo against the current bag. */
export function evaluatePromo(code, lines) {
  const key = normaliseCode(code);
  const promo = PROMOS[key];
  if (!promo) return { ok: false, code: key, reason: 'That code doesn’t exist. Check the spelling.' };
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const pairs = lines.reduce((s, l) => s + l.qty, 0);
  return { code: key, label: promo.label, ...promo.evaluate({ lines, subtotal, pairs }) };
}

export function computeTotals(lines, promoCode) {
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const pairs = lines.reduce((s, l) => s + l.qty, 0);
  const promo = promoCode ? evaluatePromo(promoCode, lines) : null;
  const discount = promo?.ok ? Math.min(promo.discount, subtotal) : 0;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;

  return {
    pairs,
    subtotal,
    promo,
    discount,
    shipping,
    total: subtotal - discount + shipping,
    toFreeShipping: Math.max(0, FREE_SHIPPING_FROM - subtotal),
  };
}
