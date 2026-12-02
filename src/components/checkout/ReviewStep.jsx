import { paymentLabel } from './paymentLabel';
import styles from './ReviewStep.module.css';

/** Everything at a glance, each block editable. */
export function ReviewStep({ values, onEdit, eta }) {
  const address = [values.address1, values.address2, `${values.city}, ${values.state} ${values.pin}`].filter(Boolean);

  const blocks = [
    { title: 'Contact', step: 1, lines: [values.email, values.phone] },
    { title: 'Ship to', step: 1, lines: [values.name, ...address] },
    {
      title: 'Delivery',
      step: 1,
      lines: [values.delivery === 'express' ? 'Express, 1–2 working days' : 'Standard, 3–7 working days', `Arrives by ${eta}`],
    },
    { title: 'Payment', step: 2, lines: [paymentLabel(values)] },
  ];

  return (
    <dl className={styles.review}>
      {blocks.map((b) => (
        <div key={b.title} className={styles.block}>
          <dt className={styles.title}>{b.title}</dt>
          <dd className={styles.body}>
            {b.lines.map((l, i) => (
              <span key={i}>{l}</span>
            ))}
          </dd>
          <dd className={styles.edit}>
            <button type="button" onClick={() => onEdit(b.step)} aria-label={`Edit ${b.title.toLowerCase()}`}>
              Edit
            </button>
          </dd>
        </div>
      ))}
    </dl>
  );
}
