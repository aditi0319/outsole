import { Field } from '../ui/Field';
import { INDIAN_STATES } from '../../data/indianStates';
import { formatPrice } from '../../lib/format';
import { EXPRESS_FEE } from './checkoutConfig';
import styles from './form.module.css';

export function ShippingStep({ values, errors, onChange, onBlur, baseShipping }) {
  const f = (id) => ({
    id,
    value: values[id],
    error: errors[id],
    onChange: (e) => onChange(id, e.target.value),
    onBlur: () => onBlur(id),
  });

  return (
    <>
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Contact</legend>
        <div className={`${styles.row} ${styles.row2}`}>
          <Field label="Email" type="email" autoComplete="email" inputMode="email" {...f('email')} hint="For the order slip." />
          <Field label="Mobile" type="tel" autoComplete="tel-national" inputMode="tel" {...f('phone')} hint="For the courier. 10 digits." />
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Ship to</legend>
        <Field label="Full name" autoComplete="name" {...f('name')} />
        <Field label="House no. and street" autoComplete="address-line1" {...f('address1')} />
        <Field label="Area, landmark" autoComplete="address-line2" optional {...f('address2')} />
        <div className={`${styles.row} ${styles.row3}`}>
          <Field label="City" autoComplete="address-level2" {...f('city')} />
          <Field label="State" as="select" autoComplete="address-level1" {...f('state')}>
            <option value="">Select</option>
            {INDIAN_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Field>
          <Field label="PIN code" autoComplete="postal-code" inputMode="numeric" maxLength={6} {...f('pin')} />
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Delivery</legend>
        <div className={styles.options}>
          <label className={styles.option}>
            <input
              type="radio"
              name="delivery"
              value="standard"
              checked={values.delivery === 'standard'}
              onChange={() => onChange('delivery', 'standard')}
            />
            <span>
              <span className={styles.optionTitle}>Standard</span>
              <span className={styles.optionNote}>3–7 working days. Free above ₹7,999.</span>
            </span>
            <span className={styles.optionPrice}>{baseShipping ? formatPrice(baseShipping) : 'Free'}</span>
          </label>
          <label className={styles.option}>
            <input
              type="radio"
              name="delivery"
              value="express"
              checked={values.delivery === 'express'}
              onChange={() => onChange('delivery', 'express')}
            />
            <span>
              <span className={styles.optionTitle}>Express</span>
              <span className={styles.optionNote}>1–2 working days. Metro cities only.</span>
            </span>
            <span className={styles.optionPrice}>+{formatPrice(EXPRESS_FEE)}</span>
          </label>
        </div>
      </fieldset>
    </>
  );
}
