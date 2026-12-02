import { formatPrice } from '../lib/format';

// Each promo returns { ok: true, discount } or { ok: false, reason }.
// `ctx` = { lines (resolved), subtotal, pairs }.
export const PROMOS = {
  GROUND10: {
    label: '10% off full-price pairs',
    evaluate: ({ lines }) => {
      const base = lines.filter((l) => !l.onSale).reduce((sum, l) => sum + l.total, 0);
      if (!base) return { ok: false, reason: 'GROUND10 only applies to full-price pairs.' };
      return { ok: true, discount: Math.round(base * 0.1) };
    },
  },
  FIRSTPAIR: {
    label: '₹750 off a first order',
    evaluate: ({ subtotal }) =>
      subtotal >= 6000
        ? { ok: true, discount: 750 }
        : { ok: false, reason: `FIRSTPAIR needs a ₹6,000 subtotal. Add ${formatPrice(6000 - subtotal)} more.` },
  },
  PAIRUP: {
    label: '15% off two or more pairs',
    evaluate: ({ subtotal, pairs }) =>
      pairs >= 2
        ? { ok: true, discount: Math.round(subtotal * 0.15) }
        : { ok: false, reason: 'PAIRUP needs two or more pairs in the bag.' },
  },
};

export const normaliseCode = (code) => String(code ?? '').trim().toUpperCase();
