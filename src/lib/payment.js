// Card helpers for the mock payment step. Nothing here leaves the browser,
// and card details are never persisted.

export const digitsOnly = (v) => String(v ?? '').replace(/\D/g, '');

const NETWORKS = [
  { id: 'amex', name: 'Amex', test: /^3[47]/, lengths: [15], groups: [4, 6, 5], cvc: 4 },
  { id: 'visa', name: 'Visa', test: /^4/, lengths: [16], groups: [4, 4, 4, 4], cvc: 3 },
  { id: 'mastercard', name: 'Mastercard', test: /^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/, lengths: [16], groups: [4, 4, 4, 4], cvc: 3 },
  { id: 'rupay', name: 'RuPay', test: /^(60|65|81|82|508)/, lengths: [16], groups: [4, 4, 4, 4], cvc: 3 },
];

export function detectNetwork(digits) {
  return NETWORKS.find((n) => n.test.test(digits)) ?? null;
}

/** Luhn checksum — catches typos, not fraud. */
export function luhn(digits) {
  let sum = 0;
  let double = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = Number(digits[i]);
    if (double) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }
  return digits.length >= 12 && sum % 10 === 0;
}

/** "4242424242424242" → "4242 4242 4242 4242" (Amex: 4-6-5) */
export function formatCardNumber(value) {
  const d = digitsOnly(value);
  const net = detectNetwork(d);
  const groups = net?.groups ?? [4, 4, 4, 4, 3];
  const max = net?.lengths[0] ?? 19;
  const out = [];
  let i = 0;
  for (const g of groups) {
    if (i >= Math.min(d.length, max)) break;
    out.push(d.slice(i, Math.min(i + g, max)));
    i += g;
  }
  return out.join(' ');
}

/** "0427" → "04/27"; typing "4" → "04/" */
export function formatExpiry(value, prev = '') {
  let d = digitsOnly(value).slice(0, 4);
  if (d.length === 1 && Number(d) > 1) d = `0${d}`;
  // Backspacing over the slash should remove it, not re-add it.
  if (prev.endsWith('/') && value.length < prev.length) return d.slice(0, 1);
  return d.length >= 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

export const maskCard = (value) => `•••• ${digitsOnly(value).slice(-4)}`;
