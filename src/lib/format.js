const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** 12499 → "₹12,499" */
export function formatPrice(amount) {
  return inr.format(amount);
}

/** 7 → "07" — catalogue-style indices */
export function pad(n, width = 2) {
  return String(n).padStart(width, '0');
}

/** '2026-11-04' → "04.11.26" */
export function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y.slice(2)}`;
}
