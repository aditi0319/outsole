import { Field } from '../ui/Field';
import { detectNetwork, digitsOnly, formatCardNumber, formatExpiry } from '../../lib/payment';
import styles from './form.module.css';

const METHODS = [
  { id: 'card', title: 'Card', note: 'Visa, Mastercard, RuPay, Amex.' },
  { id: 'upi', title: 'UPI', note: 'Pay from any UPI app.' },
  { id: 'cod', title: 'Cash on delivery', note: 'Pay the courier. Orders under ₹20,000.' },
];

export function PaymentStep({ values, errors, onChange, onBlur, total }) {
  const network = detectNetwork(digitsOnly(values.cardNumber));
  const codAllowed = total < 20000;

  const bind = (id, format) => ({
    id,
    value: values[id],
    error: errors[id],
    onChange: (e) => onChange(id, format ? format(e.target.value, values[id]) : e.target.value),
    onBlur: () => onBlur(id),
  });

  return (
    <>
      <p className={styles.notice}>
        <strong>Mock</strong>
        <span>
          Nothing is charged and nothing ships. Test card: 4242 4242 4242 4242, any future expiry, any 3 digits.
        </span>
      </p>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Method</legend>
        <div className={styles.options}>
          {METHODS.map((m) => {
            const disabled = m.id === 'cod' && !codAllowed;
            return (
              <label key={m.id} className={styles.option} aria-disabled={disabled || undefined}>
                <input
                  type="radio"
                  name="payMethod"
                  value={m.id}
                  checked={values.payMethod === m.id}
                  disabled={disabled}
                  onChange={() => onChange('payMethod', m.id)}
                />
                <span>
                  <span className={styles.optionTitle}>{m.title}</span>
                  <span className={styles.optionNote}>{disabled ? 'Not available above ₹20,000.' : m.note}</span>
                </span>
                <span />
              </label>
            );
          })}
        </div>
      </fieldset>

      {values.payMethod === 'card' && (
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Card details</legend>
          <Field
            label="Card number"
            inputMode="numeric"
            autoComplete="cc-number"
            suffix={network?.name}
            {...bind('cardNumber', formatCardNumber)}
          />
          <Field label="Name on card" autoComplete="cc-name" {...bind('cardName')} />
          <div className={`${styles.row} ${styles.row2}`}>
            <Field label="Expiry" placeholder="MM/YY" inputMode="numeric" autoComplete="cc-exp" maxLength={5} {...bind('expiry', formatExpiry)} />
            <Field
              label="Security code"
              inputMode="numeric"
              autoComplete="cc-csc"
              maxLength={network?.cvc ?? 3}
              hint={network?.id === 'amex' ? '4 digits, front of card.' : '3 digits, back of card.'}
              {...bind('cvc', (v) => digitsOnly(v))}
            />
          </div>
        </fieldset>
      )}

      {values.payMethod === 'upi' && (
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>UPI</legend>
          <Field label="UPI ID" placeholder="name@bank" autoCapitalize="none" spellCheck="false" {...bind('upi')} />
        </fieldset>
      )}

      {values.payMethod === 'cod' && (
        <p className={styles.optionNote}>Keep exact change if you can. The courier may not carry any.</p>
      )}
    </>
  );
}
