import { Link } from 'react-router';
import { Logo, Mark } from '../brand/Logo';
import { TreadRule } from '../brand/TreadRule';
import { categories } from '../../data/categories';
import { products } from '../../data/products';
import { pad } from '../../lib/format';
import styles from './Footer.module.css';

/** Reads like the colophon at the back of a printed catalogue. */
export function Footer() {
  const year = new Date().getFullYear();
  const total = products.length;

  return (
    <footer className={`${styles.footer} no-print`}>
      <div className={styles.head}>
        <p className={styles.statement}>
          Built from
          <br />
          the ground up.
        </p>
        <div className={styles.logo}>
          <Logo tone="light" />
        </div>
      </div>

      <TreadRule tone="light" label="Colophon" />

      <div className={styles.grid}>
        <section className={styles.col} aria-labelledby="ft-index">
          <h2 id="ft-index" className={styles.colTitle}>
            Index
          </h2>
          <ul role="list">
            {categories.map((c, i) => (
              <li key={c.slug}>
                <Link to={`/shop?cat=${c.slug}`}>
                  <span className={styles.dim}>{pad(i + 1)}</span> {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/shop">
                <span className={styles.dim}>→</span> All pairs
              </Link>
            </li>
          </ul>
        </section>

        <section className={styles.col} aria-labelledby="ft-customer">
          <h2 id="ft-customer" className={styles.colTitle}>
            Customer
          </h2>
          <ul role="list">
            <li>
              <Link to="/cart">Bag</Link>
            </li>
            <li>
              <Link to="/wishlist">Saved pairs</Link>
            </li>
          </ul>
          <dl className={styles.facts}>
            <dt>Shipping</dt>
            <dd>3–5 working days. Free above ₹7,999.</dd>
            <dt>Returns</dt>
            <dd>30 days. Unworn, box intact.</dd>
          </dl>
        </section>

        <section className={styles.col} aria-labelledby="ft-colophon">
          <h2 id="ft-colophon" className={styles.colTitle}>
            Colophon
          </h2>
          <p>
            Set in Anton, Archivo and IBM&nbsp;Plex&nbsp;Mono. Printed on <code>#F1EDE4</code>. Photography
            courtesy of Unsplash contributors. Assembled with React and Vite.
          </p>
        </section>

        <section className={styles.col} aria-labelledby="ft-edition">
          <h2 id="ft-edition" className={styles.colTitle}>
            Edition
          </h2>
          <dl className={styles.facts}>
            <dt>Volume</dt>
            <dd>01 / AW26</dd>
            <dt>Catalogued</dt>
            <dd>{total > 0 ? `${pad(total)} pairs, OS-001 — OS-${pad(total, 3)}` : 'In progress'}</dd>
          </dl>
        </section>
      </div>

      <div className={styles.base}>
        <p className={styles.copy}>
          <Mark className={styles.mark} />
          <span>© {year} OUTSOLE. A portfolio project — nothing here is for sale.</span>
        </p>
        <a href="#top" className={styles.top}>
          ↑ Top
        </a>
      </div>
    </footer>
  );
}
