// Orders are kept on this device only. No backend, no payment.

const KEY = 'outsole:orders:v1';
const MAX_KEPT = 10;

export function createOrderId(date = new Date()) {
  const yy = String(date.getFullYear()).slice(2);
  const n = String(Math.floor(Math.random() * 100000)).padStart(5, '0');
  return `OS-ORD-${yy}-${n}`;
}

function readAll() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function saveOrder(order) {
  const list = [order, ...readAll().filter((o) => o.id !== order.id)].slice(0, MAX_KEPT);
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable — confirmation page will show "not found" */
  }
}

export const getOrder = (id) => readAll().find((o) => o.id === id) ?? null;

/** Adds working days (Mon–Sat), skipping Sundays. */
export function addWorkingDays(from, days) {
  const d = new Date(from);
  let added = 0;
  while (added < days) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) added++;
  }
  return d;
}
