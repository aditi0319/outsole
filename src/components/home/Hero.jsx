import { Link } from 'react-router';
import { ProductImage } from '../product/ProductImage';
import { getProduct, products } from '../../data/products';
import { formatPrice } from '../../lib/format';
import styles from './Hero.module.css';

const HERO_SLUG = 'plinth-low';

/**
 * Split editorial opener. One photograph, cropped hard, with a catalogue caption.
 * The tagline is set vertically stacked and allowed to run off the bottom edge.
 */
export function Hero() {
  const p = getProduct(HERO_SLUG);

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <figure className={styles.figure}>
        <ProductImage
          image={p.images[0]}
          ratio={1.15}
          sizes="(min-width: 960px) 58vw, 100vw"
          priority
          className={styles.photo}
        />
        <span className={styles.fig}>Fig. 01</span>
        <figcaption className={styles.caption}>
          <Link to={`/product/${p.slug}`} className={styles.captionLink}>
            <span className={styles.sku}>{p.sku}</span>
            <span className={styles.name}>{p.name}</span>
            <span>{formatPrice(p.price)}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </figcaption>
      </figure>

      <div className={styles.text}>
        <p className={styles.meta}>
          <span>Vol. 01 — AW26</span>
          <span>{products.length} pairs catalogued</span>
        </p>

        <div className={styles.intro}>
          <p>
            Running, court, trail and everything between. Numbered, specified and photographed without fuss.
          </p>
          <Link to="/shop" className={styles.enter}>
            Enter the catalogue <span aria-hidden="true">→</span>
          </Link>
        </div>

        <h1 id="hero-title" className={styles.title}>
          <span style={{ '--i': 0 }}>Built</span>
          <span style={{ '--i': 1 }}>from the</span>
          <span style={{ '--i': 2 }}>ground</span>
          <span style={{ '--i': 3 }} className={styles.cropped}>
            up.
          </span>
        </h1>
      </div>
    </section>
  );
}
