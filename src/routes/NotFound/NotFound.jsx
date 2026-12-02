import { Link, useLocation } from 'react-router';
import { Mark } from '../../components/brand/Logo';
import { TreadRule } from '../../components/brand/TreadRule';
import styles from './NotFound.module.css';

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <section className={styles.page} aria-labelledby="nf-title">
      <dl className={styles.slip}>
        <div>
          <dt>Ref</dt>
          <dd>ERR-404</dd>
        </div>
        <div>
          <dt>Path</dt>
          <dd className={styles.path}>{pathname}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>No match in catalogue</dd>
        </div>
      </dl>

      <h1 id="nf-title" className={styles.code}>
        <span className="visually-hidden">Page not found</span>
        <span aria-hidden="true" className={styles.digits}>
          4<Mark className={styles.o} />4
        </span>
      </h1>

      <TreadRule />

      <div className={styles.foot}>
        <p className={styles.line}>
          Wrong turn.
          <br />
          This page has no grip.
        </p>
        <nav aria-label="Recovery" className={styles.links}>
          <Link to="/shop">Back to the catalogue →</Link>
          <Link to="/">Front page</Link>
        </nav>
      </div>
    </section>
  );
}
