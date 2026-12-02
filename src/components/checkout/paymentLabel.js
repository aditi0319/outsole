import { detectNetwork, digitsOnly, maskCard } from '../../lib/payment';

/** Human summary of the chosen payment, safe to display and store. */
export function paymentLabel(values) {
  if (values.payMethod === 'card') {
    const net = detectNetwork(digitsOnly(values.cardNumber));
    return `${net?.name ?? 'Card'} ${maskCard(values.cardNumber)} (mock)`;
  }
  if (values.payMethod === 'upi') {
    const [user, bank] = values.upi.split('@');
    return `UPI ${user.slice(0, 2)}•••@${bank} (mock)`;
  }
  return 'Cash on delivery';
}
