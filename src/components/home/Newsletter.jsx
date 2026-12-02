import { useId, useState } from 'react';
import { SectionHead } from '../ui/SectionHead';
import { Button } from '../ui/Button';
import { isEmail } from '../../lib/validators';
import styles from './Newsletter.module.css';

/** Drop list sign-up. Front-end only: validates, then confirms. */
export function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const inputId = useId();
  const errorId = useId();

  function onSubmit(e) {
    e.preventDefault();
    if (!isEmail(email)) {
      setError('That address won’t reach anyone. Check it and try again.');
      return;
    }
    setError('');
    setDone(true);
  }

  return (
    <section aria-labelledby="nl-title" className={styles.section}>
      <SectionHead index="04" label="Drop list" aside="One email per drop" as="p" />

      <div className={styles.grid}>
        <h2 id="nl-title" className={styles.title}>
          Drop
          <br />
          list.
        </h2>

        <div className={styles.side}>
          <p className={styles.lede}>
            New numbers, restocks and the occasional sold-out notice. Nothing else. No “we miss you”.
          </p>

          {done ? (
            <p className={styles.done} role="status">
              <span className={styles.check} aria-hidden="true">
                ✓
              </span>
              On the list. Next number: OS-025.
            </p>
          ) : (
            <form className={styles.form} onSubmit={onSubmit} noValidate>
              <label htmlFor={inputId} className={styles.label}>
                Email address
              </label>
              <div className={styles.row}>
                <input
                  id={inputId}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? errorId : undefined}
                  className={styles.input}
                />
                <Button type="submit">Subscribe →</Button>
              </div>
              <p id={errorId} className={styles.error} aria-live="polite">
                {error}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
