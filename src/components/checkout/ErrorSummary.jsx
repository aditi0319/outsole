import styles from './ErrorSummary.module.css';

/** Listed at the top of a step after a failed submit. Each item jumps to its field. */
export function ErrorSummary({ errors, labels }) {
  const entries = Object.entries(errors);
  if (!entries.length) return null;

  return (
    <div className={styles.summary} role="alert">
      <p className={styles.title}>
        {entries.length === 1 ? 'One thing to fix' : `${entries.length} things to fix`} before continuing
      </p>
      <ul className={styles.list}>
        {entries.map(([field, msg]) => (
          <li key={field}>
            <a
              href={`#${field}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(field)?.focus();
              }}
            >
              <strong>{labels[field] ?? field}:</strong> {msg}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
