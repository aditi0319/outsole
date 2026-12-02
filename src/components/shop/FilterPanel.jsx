import { PriceRange } from './PriceRange';
import { categories } from '../../data/categories';
import { ALL_SIZES } from '../../data/sizes';
import { COLOR_FAMILIES, facetCounts } from '../../lib/catalogue';
import { cx } from '../../lib/cx';
import { pad } from '../../lib/format';
import styles from './FilterPanel.module.css';

/** Filter controls. Stateless: reads `filters`, reports changes upward. */
export function FilterPanel({ filters, toggle, update, clear, activeCount }) {
  const counts = facetCounts(filters);

  return (
    <div className={styles.panel}>
      <fieldset className={styles.group}>
        <legend className={styles.legend}>
          <span>Category</span>
        </legend>
        <ul role="list" className={styles.checks}>
          {categories.map((c, i) => {
            const n = counts.cat[c.slug];
            const on = filters.cat.includes(c.slug);
            return (
              <li key={c.slug}>
                <label className={cx(styles.check, !n && !on && styles.empty)}>
                  <input type="checkbox" checked={on} onChange={() => toggle('cat', c.slug)} />
                  <span className={styles.box} aria-hidden="true" />
                  <span className={styles.idx}>{pad(i + 1)}</span>
                  <span className={styles.label}>{c.name}</span>
                  <span className={styles.count}>{n}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.legend}>
          <span>Size</span>
          <span className={styles.hint}>UK, in stock</span>
        </legend>
        <ul role="list" className={styles.sizes}>
          {ALL_SIZES.map((s) => {
            const on = filters.size.includes(s);
            const n = counts.size[s];
            return (
              <li key={s}>
                <button
                  type="button"
                  className={cx(styles.size, on && styles.on)}
                  aria-pressed={on}
                  aria-label={`UK ${s}, ${n} ${n === 1 ? 'pair' : 'pairs'}`}
                  disabled={!n && !on}
                  onClick={() => toggle('size', s)}
                >
                  {s}
                </button>
              </li>
            );
          })}
        </ul>
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.legend}>
          <span>Price</span>
        </legend>
        <PriceRange min={filters.min} max={filters.max} onCommit={(range) => update(range, { replace: true })} />
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.legend}>
          <span>Colour</span>
        </legend>
        <ul role="list" className={styles.colors}>
          {COLOR_FAMILIES.filter((c) => counts.color[c.id] > 0 || filters.color.includes(c.id)).map((c) => {
            const on = filters.color.includes(c.id);
            return (
              <li key={c.id}>
                <button
                  type="button"
                  className={cx(styles.color, on && styles.on)}
                  aria-pressed={on}
                  onClick={() => toggle('color', c.id)}
                >
                  <span className={styles.chip} style={{ '--swatch': c.hex }} aria-hidden="true" />
                  <span>{c.name}</span>
                  <span className={styles.count}>{counts.color[c.id]}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </fieldset>

      {activeCount > 0 && (
        <button type="button" className={styles.clear} onClick={clear}>
          Clear all filters ({activeCount})
        </button>
      )}
    </div>
  );
}
