import { ProductTile } from './ProductTile';
import { SectionHead } from '../ui/SectionHead';
import { getRotation } from '../../data/products';
import styles from './RotationStrip.module.css';

/** One pair per section, closest in price — a rotation, not a "you may also like". */
export function RotationStrip({ product, index = '03' }) {
  const pairs = getRotation(product);

  return (
    <section aria-labelledby="rotation-title" className={styles.section}>
      <SectionHead index={index} label="Complete the rotation" aside="One per section" id="rotation-title" />
      <ul role="list" className={styles.strip}>
        {pairs.map((p) => (
          <li key={p.slug} className={styles.cell}>
            <ProductTile product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
