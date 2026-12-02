import { useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { StepIndicator, STEPS } from '../../components/checkout/StepIndicator';
import { ErrorSummary } from '../../components/checkout/ErrorSummary';
import { ShippingStep } from '../../components/checkout/ShippingStep';
import { PaymentStep } from '../../components/checkout/PaymentStep';
import { ReviewStep } from '../../components/checkout/ReviewStep';
import { CheckoutSummary } from '../../components/checkout/CheckoutSummary';
import { paymentLabel } from '../../components/checkout/paymentLabel';
import {
  DRAFT_KEYS,
  EMPTY_FORM,
  EXPRESS_FEE,
  FIELD_LABELS,
  PAYMENT_FIELDS,
  SHIPPING_FIELDS,
} from '../../components/checkout/checkoutConfig';
import { Button } from '../../components/ui/Button';
import { useCart } from '../../state/CartContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { validate } from '../../lib/validators';
import { addWorkingDays, createOrderId, saveOrder } from '../../lib/orders';
import { formatPrice, pad } from '../../lib/format';
import formStyles from '../../components/checkout/form.module.css';
import styles from './Checkout.module.css';

const DRAFT_KEY = 'outsole:checkout-draft:v1';
const dayFmt = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

function loadDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? '{}');
    return { ...EMPTY_FORM, ...Object.fromEntries(DRAFT_KEYS.filter((k) => k in draft).map((k) => [k, draft[k]])) };
  } catch {
    return EMPTY_FORM;
  }
}

const fieldsFor = (step, values) =>
  step === 1 ? SHIPPING_FIELDS : step === 2 ? PAYMENT_FIELDS[values.payMethod] : [];

export default function Checkout() {
  useDocumentTitle('Checkout');
  const navigate = useNavigate();
  const { lines, totals: cartTotals, clear } = useCart();

  const [step, setStep] = useState(1);
  const [values, setValues] = useState(loadDraft);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState({});
  const [placing, setPlacing] = useState(false);
  const [focusField, setFocusField] = useState(null);
  const headingRef = useRef(null);
  const placedRef = useRef(false);

  // Save the address draft (never payment details) for this tab session.
  useEffect(() => {
    const draft = Object.fromEntries(DRAFT_KEYS.map((k) => [k, values[k]]));
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [values]);

  // After a failed submit, focus the first invalid field once it has rendered.
  useEffect(() => {
    if (!focusField) return;
    document.getElementById(focusField)?.focus();
    setFocusField(null);
  }, [focusField]);

  const totals = useMemo(() => {
    const fee = values.delivery === 'express' ? EXPRESS_FEE : 0;
    return { ...cartTotals, shipping: cartTotals.shipping + fee, total: cartTotals.total + fee };
  }, [cartTotals, values.delivery]);

  const eta = dayFmt.format(addWorkingDays(new Date(), values.delivery === 'express' ? 2 : 6));

  const allErrors = validate(fieldsFor(step, values), values);
  const visibleErrors = Object.fromEntries(
    Object.entries(allErrors).filter(([f]) => touched[f] || attempted[step]),
  );

  if (!lines.length && !placedRef.current) return <Navigate to="/cart" replace />;
  if (lines.some((l) => l.stock === 0)) return <Navigate to="/cart" replace />;

  function change(field, value) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  function blur(field) {
    setTouched((t) => ({ ...t, [field]: true }));
  }

  function goTo(n) {
    setStep(n);
    window.scrollTo({ top: 0 });
    // Move focus to the new step's heading so screen readers announce it.
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function next(e) {
    e.preventDefault();
    setAttempted((a) => ({ ...a, [step]: true }));
    const first = Object.keys(allErrors)[0];
    if (first) {
      setFocusField(first);
      return;
    }
    goTo(step + 1);
  }

  function placeOrder() {
    setPlacing(true);
    // A short pause so the button state reads as "processing".
    setTimeout(() => {
      const now = new Date();
      const order = {
        id: createOrderId(now),
        createdAt: now.toISOString(),
        eta: addWorkingDays(now, values.delivery === 'express' ? 2 : 6).toISOString(),
        lines: lines.map((l) => ({
          key: l.key,
          sku: l.product.sku,
          slug: l.product.slug,
          name: l.product.name,
          color: l.color.name,
          size: l.size,
          qty: l.qty,
          unit: l.unit,
          total: l.total,
        })),
        totals: {
          subtotal: totals.subtotal,
          discount: totals.discount,
          promo: totals.discount ? totals.promo.code : null,
          shipping: totals.shipping,
          total: totals.total,
        },
        contact: { email: values.email, phone: values.phone },
        address: {
          name: values.name,
          lines: [values.address1, values.address2, `${values.city}, ${values.state} ${values.pin}`].filter(Boolean),
        },
        delivery: values.delivery,
        payment: paymentLabel(values),
      };
      saveOrder(order);
      placedRef.current = true;
      sessionStorage.removeItem(DRAFT_KEY);
      navigate(`/order/${order.id}`, { replace: true });
      clear();
    }, 900);
  }

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <p className={styles.meta}>
          <span>Checkout</span>
          <span>
            Step {pad(step)} of {pad(STEPS.length)}
          </span>
        </p>
      </header>

      <StepIndicator step={step} onGo={goTo} />

      <div className={styles.grid}>
        <form className={styles.form} onSubmit={next} noValidate>
          <div className={formStyles.step}>
            <h1 className={formStyles.stepTitle} tabIndex={-1} ref={headingRef}>
              {STEPS[step - 1]}
            </h1>

            {attempted[step] && <ErrorSummary errors={visibleErrors} labels={FIELD_LABELS} />}

            {step === 1 && (
              <ShippingStep
                values={values}
                errors={visibleErrors}
                onChange={change}
                onBlur={blur}
                baseShipping={cartTotals.shipping}
              />
            )}
            {step === 2 && (
              <PaymentStep values={values} errors={visibleErrors} onChange={change} onBlur={blur} total={totals.total} />
            )}
            {step === 3 && <ReviewStep values={values} onEdit={goTo} eta={eta} />}

            <div className={formStyles.actions}>
              {step > 1 ? (
                <button type="button" className={formStyles.back} onClick={() => goTo(step - 1)}>
                  ← Back to {STEPS[step - 2].toLowerCase()}
                </button>
              ) : (
                <span />
              )}
              {step < 3 ? (
                <Button type="submit" className={formStyles.primary}>
                  Continue to {STEPS[step].toLowerCase()} →
                </Button>
              ) : (
                <Button onClick={placeOrder} disabled={placing} className={formStyles.primary} aria-live="polite">
                  {placing ? 'Processing…' : `Place order — ${formatPrice(totals.total)}`}
                </Button>
              )}
            </div>

            {step === 3 && (
              <p className={styles.small}>
                Portfolio demo. No payment is taken and nothing ships. The order is kept on this device only.
              </p>
            )}
          </div>
        </form>

        <CheckoutSummary lines={lines} totals={totals} />
      </div>
    </div>
  );
}
