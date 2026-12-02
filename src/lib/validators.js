// Field validators return an error message, or '' when valid.
// Messages say what to do, not just what's wrong.

import { luhn, detectNetwork, digitsOnly } from './payment';

// Pragmatic email check: something@something.tld, no spaces.
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());

const required = (label) => (v) => (String(v ?? '').trim() ? '' : `Enter ${label}.`);

export const rules = {
  email: (v) => required('an email address')(v) || (isEmail(v) ? '' : 'Enter an email like name@domain.com.'),
  phone: (v) => {
    const d = digitsOnly(v).replace(/^91(?=\d{10}$)/, '');
    if (!d) return 'Enter a mobile number for delivery updates.';
    return /^[6-9]\d{9}$/.test(d) ? '' : 'Enter a 10-digit Indian mobile number.';
  },
  name: (v) => required('your full name')(v) || (String(v).trim().length < 2 ? 'That name looks too short.' : ''),
  address1: required('a house number and street'),
  city: required('a town or city'),
  state: required('a state'),
  pin: (v) => (/^[1-9]\d{5}$/.test(String(v).trim()) ? '' : 'Enter a 6-digit PIN code.'),

  cardNumber: (v) => {
    const d = digitsOnly(v);
    if (!d) return 'Enter a card number.';
    const net = detectNetwork(d);
    if (d.length < (net?.lengths[0] ?? 13)) return 'That card number is too short.';
    return luhn(d) ? '' : 'That card number doesn’t check out. Try 4242 4242 4242 4242.';
  },
  cardName: required('the name on the card'),
  expiry: (v, now = new Date()) => {
    const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(String(v).trim());
    if (!m) return 'Enter the expiry as MM/YY.';
    const month = Number(m[1]);
    const year = 2000 + Number(m[2]);
    if (month < 1 || month > 12) return 'Month should be 01 to 12.';
    const endOfMonth = new Date(year, month, 0, 23, 59, 59);
    return endOfMonth < now ? 'This card has expired.' : '';
  },
  cvc: (v, _now, values) => {
    const len = detectNetwork(digitsOnly(values?.cardNumber))?.cvc ?? 3;
    return new RegExp(`^\\d{${len}}$`).test(String(v)) ? '' : `Enter the ${len}-digit security code.`;
  },
  upi: (v) => (/^[\w.-]{2,}@[a-z]{2,}$/i.test(String(v).trim()) ? '' : 'Enter a UPI ID like name@bank.'),
};

/** Validate `fields` of `values`. Returns { field: message } for failures only. */
export function validate(fields, values) {
  const errors = {};
  for (const f of fields) {
    const msg = rules[f]?.(values[f], new Date(), values);
    if (msg) errors[f] = msg;
  }
  return errors;
}
