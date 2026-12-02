import { ProductImage } from '../product/ProductImage';
import { PriceTag } from '../product/PriceTag';
import { Button } from '../ui/Button';
import { SectionHead } from '../ui/SectionHead';
import { getProduct, totalStock } from '../../data/products';
import { ALL_SIZES } from '../../data/sizes';
import { cx } from '../../lib/cx';
import { formatDate } from '../../lib/format';
import styles from './FeaturedDrop.module.css';

const FEATURED_SLUG = 'ridgeback-mid';

/** One product, documented like an archive index card. */
export function FeaturedDrop() {
  const p = getProduct(FEATURED_SLUG);
  const [main, detail] = p.images;
  const left = totalStock(p);

  return (
    <section aria-labelledby="drop-title" className={styles.section}>
      <SectionHead index="01" label="Featured drop" aside={`Released ${formatDate(p.released)}`} id="drop-title" />

      <div className={styles.grid}>
        <div className={styles.card}>
          <p className={styles.sku}>
            {p.sku} <span>/ {p.category}</span>
          </p>
          <h3 className={styles.name}>{p.name}</h3>
          <p className={styles.summary}>{p.summary}</p>

          <dl className={styles.specs}>
            {Object.entries(p.specs).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.sizes}>
            <p className={styles.sizesLabel}>
              Sizes (UK) — {left} pairs left
            </p>
            <ul role="list" className={styles.sizeRow}>
              {ALL_SIZES.map((uk) => {
                const n = p.stock[uk];
                const state = n === undefined ? 'na' : n === 0 ? 'out' : 'in';
                return (
                  <li key={uk} className={cx(styles.size, styles[state])}>
                    {uk}
                    <span className="visually-hidden">
                      {state === 'in' ? ', available' : state === 'out' ? ', sold out' : ', not made'}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={styles.buy}>
            <PriceTag price={p.price} compareAt={p.compareAt} />
            <Button to={`/product/${p.slug}`}>View {p.sku} →</Button>
          </div>
        </div>

        <figure className={styles.main}>
          <ProductImage image={main} ratio={1.25} sizes="(min-width: 960px) 42vw, 100vw" />
        </figure>

        {detail && (
          <figure className={styles.detail}>
            <ProductImage image={detail} ratio={1.3} sizes="(min-width: 960px) 25vw, 60vw" />
            <figcaption className={styles.figcap}>Fig. 02 — On scree, Spiti, Oct.</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
