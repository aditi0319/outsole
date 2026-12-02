import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { ProductImage } from '../product/ProductImage';
import { SectionHead } from '../ui/SectionHead';
import { categories, countInCategory } from '../../data/categories';
import { pad } from '../../lib/format';
import { cx } from '../../lib/cx';
import styles from './CategoryIndex.module.css';

/**
 * Categories as a ruled index, not cards. On pointer devices the category's
 * photograph follows the cursor; on touch it sits inline at the row's end.
 */
export function CategoryIndex() {
  const listRef = useRef(null);
  const [active, setActive] = useState(null);

  // Position is written to CSS vars directly — no re-render per mouse move.
  function onPointerMove(e) {
    const el = listRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - r.left}px`);
    el.style.setProperty('--y', `${e.clientY - r.top}px`);
  }

  // Keyboard focus: park the image at the row's right edge.
  function onFocusRow(e, slug) {
    const el = listRef.current;
    const row = e.currentTarget.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', `${row.right - r.left - 200}px`);
    el.style.setProperty('--y', `${row.top - r.top + row.height / 2}px`);
    setActive(slug);
  }

  return (
    <section aria-labelledby="cat-title" className={styles.section}>
      <SectionHead index="02" label="Shop by category" aside={`${pad(categories.length)} sections`} id="cat-title" />

      <ol
        role="list"
        ref={listRef}
        className={cx(styles.list, active && styles.hasActive)}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setActive(null)}
      >
        {categories.map((c, i) => (
          <li key={c.slug} className={cx(styles.row, active === c.slug && styles.active)}>
            <Link
              to={`/shop?cat=${c.slug}`}
              className={styles.link}
              onPointerEnter={() => setActive(c.slug)}
              onFocus={(e) => onFocusRow(e, c.slug)}
              onBlur={() => setActive(null)}
            >
              <span className={styles.idx}>{pad(i + 1)}</span>
              <span className={styles.name}>{c.name}</span>
              <span className={styles.blurb}>{c.blurb}</span>
              <span className={styles.count}>{pad(countInCategory(c.slug))} pairs</span>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
              <span className={styles.thumb} aria-hidden="true">
                <ProductImage image={c.image} ratio={1} sizes="96px" />
              </span>
            </Link>
          </li>
        ))}

        {/* Cursor-following preview (decorative; pointer devices only) */}
        <li className={styles.preview} aria-hidden="true">
          {categories.map((c) => (
            <div key={c.slug} className={cx(styles.previewImg, active === c.slug && styles.previewOn)}>
              <ProductImage image={c.image} ratio={1.25} sizes="280px" />
            </div>
          ))}
        </li>
      </ol>
    </section>
  );
}
