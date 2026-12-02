import { Link } from 'react-router';
import { ProductImage } from './ProductImage';
import { PriceTag } from './PriceTag';
import { SaveButton } from './SaveButton';
import { sizesInStock } from '../../data/products';
import { cx } from '../../lib/cx';
import styles from './ProductTile.module.css';

/** Moves the "View →" label with the pointer. Writes CSS vars; no re-render. */
function trackPointer(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--cx', `${e.clientX - r.left}px`);
  el.style.setProperty('--cy', `${e.clientY - r.top}px`);
}

/**
 * Catalogue tile. On hover: a second photograph if there is one,
 * otherwise the spec sheet slides up over the photo.
 */
export function ProductTile({ product: p, feature = false, priority = false }) {
  const [first, second] = p.images;
  const href = `/product/${p.slug}`;
  const specs = Object.entries(p.specs).slice(0, 4);
  const inStock = sizesInStock(p);

  return (
    <article className={cx(styles.tile, feature && styles.feature)}>
      <div className={styles.media}>
        {/* Duplicate link for the image: hidden from AT and tab order; the name link below is the real one. */}
        <Link to={href} className={styles.mediaLink} tabIndex={-1} aria-hidden="true" onPointerMove={trackPointer}>
          <ProductImage
            image={first}
            ratio={feature ? 1 : 1.25}
            priority={priority}
            sizes={feature ? '(min-width: 1200px) 50vw, (min-width: 720px) 66vw, 100vw' : '(min-width: 1200px) 25vw, (min-width: 720px) 33vw, 50vw'}
            className={styles.frame}
          />
          {second ? (
            <ProductImage
              image={second}
              ratio={feature ? 1 : 1.25}
              sizes={feature ? '50vw' : '25vw'}
              className={cx(styles.frame, styles.alt)}
            />
          ) : (
            <dl className={styles.sheet}>
              {specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              <div>
                <dt>Sizes</dt>
                <dd>{inStock.length ? `UK ${inStock.join(' · ')}` : 'Sold out'}</dd>
              </div>
            </dl>
          )}
          <span className={styles.cursor}>View →</span>
        </Link>

        {p.tags.length > 0 && (
          <ul role="list" className={styles.tags}>
            {p.tags
              .filter((t) => t !== 'drop')
              .map((t) => (
                <li key={t} className={cx(styles.tag, styles[`tag_${t}`])}>
                  {t}
                </li>
              ))}
          </ul>
        )}
        <SaveButton product={p} className={styles.save} />
      </div>

      <div className={styles.meta}>
        <p className={styles.sku}>{p.sku}</p>
        <h3 className={styles.name}>
          <Link to={href} className={styles.nameLink}>
            {p.name}
          </Link>
        </h3>
        <div className={styles.row}>
          <PriceTag price={p.price} compareAt={p.compareAt} />
          <ul role="list" className={styles.swatches} aria-label={`${p.colors.length} colourways`}>
            {p.colors.map((c) => (
              <li key={c.id} style={{ '--swatch': c.hex }} title={c.name}>
                <span className="visually-hidden">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
