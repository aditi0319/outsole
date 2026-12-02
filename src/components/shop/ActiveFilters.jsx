import { getCategory } from '../../data/categories';
import { COLOR_FAMILIES, PRICE_MAX, PRICE_MIN } from '../../lib/catalogue';
import { formatPrice } from '../../lib/format';
import styles from './ActiveFilters.module.css';

/** Removable chips for every active filter. */
export function ActiveFilters({ filters, toggle, update, clear }) {
  const chips = [
    ...filters.cat.map((c) => ({ key: `cat-${c}`, label: getCategory(c)?.name, remove: () => toggle('cat', c) })),
    ...filters.size.map((s) => ({ key: `size-${s}`, label: `UK ${s}`, remove: () => toggle('size', s) })),
    ...filters.color.map((c) => ({
      key: `color-${c}`,
      label: COLOR_FAMILIES.find((f) => f.id === c)?.name,
      remove: () => toggle('color', c),
    })),
  ];
  if (filters.min !== PRICE_MIN || filters.max !== PRICE_MAX) {
    chips.push({
      key: 'price',
      label: `${formatPrice(filters.min)}–${formatPrice(filters.max)}`,
      remove: () => update({ min: PRICE_MIN, max: PRICE_MAX }),
    });
  }
  if (filters.q) {
    chips.push({ key: 'q', label: `“${filters.q}”`, remove: () => update({ q: '' }) });
  }

  if (!chips.length) return null;

  return (
    <div className={styles.wrap}>
      <p className="visually-hidden">Active filters</p>
      <ul role="list" className={styles.list}>
        {chips.map((c) => (
          <li key={c.key}>
            <button type="button" className={styles.chip} onClick={c.remove} aria-label={`Remove filter: ${c.label}`}>
              {c.label}
              <span aria-hidden="true">×</span>
            </button>
          </li>
        ))}
        <li>
          <button type="button" className={styles.clear} onClick={clear}>
            Clear all
          </button>
        </li>
      </ul>
    </div>
  );
}
