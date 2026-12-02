// Pure catalogue logic: URL <-> filter state, filtering, facets, sorting.
// No React in here, so it's easy to reason about (and to test).

import { products } from '../data/products';
import { categories } from '../data/categories';
import { ALL_SIZES } from '../data/sizes';

// ── Colour families (filter swatches) ────────────────────────────────────
export const COLOR_FAMILIES = [
  { id: 'black', name: 'Black', hex: '#141414' },
  { id: 'white', name: 'White', hex: '#F6F4EE' },
  { id: 'grey', name: 'Grey', hex: '#8E8E8A' },
  { id: 'tan', name: 'Tan', hex: '#C8AE8A' },
  { id: 'brown', name: 'Brown', hex: '#8A5A3A' },
  { id: 'green', name: 'Green', hex: '#4F6B4A' },
  { id: 'blue', name: 'Blue', hex: '#4C6380' },
  { id: 'red', name: 'Red', hex: '#B3242B' },
  { id: 'orange', name: 'Orange', hex: '#D0602E' },
  { id: 'pink', name: 'Pink', hex: '#C57BAE' },
  { id: 'yellow', name: 'Yellow', hex: '#D9D27A' },
];

export const SORTS = [
  { id: 'featured', label: 'Catalogue order' },
  { id: 'newest', label: 'Newest first' },
  { id: 'price-asc', label: 'Price, low to high' },
  { id: 'price-desc', label: 'Price, high to low' },
];

export const VIEWS = ['grid', 'list'];

const prices = products.map((p) => p.price);
export const PRICE_STEP = 500;
export const PRICE_MIN = Math.floor(Math.min(...prices) / PRICE_STEP) * PRICE_STEP;
export const PRICE_MAX = Math.ceil(Math.max(...prices) / PRICE_STEP) * PRICE_STEP;

// ── URL → state ──────────────────────────────────────────────────────────
const list = (v) => (v ? v.split(',').filter(Boolean) : []);
const clampPrice = (n, fallback) => (Number.isFinite(n) ? Math.min(PRICE_MAX, Math.max(PRICE_MIN, n)) : fallback);

export function parseFilters(params) {
  const catSlugs = new Set(categories.map((c) => c.slug));
  const familyIds = new Set(COLOR_FAMILIES.map((c) => c.id));

  let min = clampPrice(Number(params.get('min')), PRICE_MIN);
  let max = clampPrice(Number(params.get('max')), PRICE_MAX);
  if (min > max) [min, max] = [max, min];

  const sort = params.get('sort');
  const view = params.get('view');

  return {
    cat: list(params.get('cat')).filter((c) => catSlugs.has(c)),
    size: list(params.get('size'))
      .map(Number)
      .filter((n) => ALL_SIZES.includes(n)),
    color: list(params.get('color')).filter((c) => familyIds.has(c)),
    min: params.has('min') ? min : PRICE_MIN,
    max: params.has('max') ? max : PRICE_MAX,
    q: (params.get('q') ?? '').slice(0, 60),
    sort: SORTS.some((s) => s.id === sort) ? sort : 'featured',
    view: VIEWS.includes(view) ? view : 'grid',
  };
}

/** Values equal to their default are dropped, so URLs stay short. */
export function isDefault(key, value) {
  if (Array.isArray(value)) return value.length === 0;
  if (key === 'min') return value === PRICE_MIN;
  if (key === 'max') return value === PRICE_MAX;
  if (key === 'sort') return value === 'featured';
  if (key === 'view') return value === 'grid';
  return value === '' || value == null;
}

export function countActive(f) {
  return f.cat.length + f.size.length + f.color.length + (f.min !== PRICE_MIN || f.max !== PRICE_MAX ? 1 : 0) + (f.q ? 1 : 0);
}

// ── Filtering ────────────────────────────────────────────────────────────
const matches = {
  cat: (p, f) => !f.cat.length || f.cat.includes(p.category),
  size: (p, f) => !f.size.length || f.size.some((s) => (p.stock[s] ?? 0) > 0),
  color: (p, f) => !f.color.length || p.colors.some((c) => f.color.includes(c.family)),
  price: (p, f) => p.price >= f.min && p.price <= f.max,
  q: (p, f) => {
    if (!f.q) return true;
    const hay = [p.name, p.sku, p.category, p.summary, ...p.colors.map((c) => c.name)].join(' ').toLowerCase();
    return f.q
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .every((term) => hay.includes(term));
  },
};

/** Apply every filter, optionally skipping one facet (used for facet counts). */
export function applyFilters(items, f, skip) {
  return items.filter((p) => Object.entries(matches).every(([key, test]) => key === skip || test(p, f)));
}

/**
 * Facet counts: how many results each option would give, holding the *other*
 * filters constant. So ticking "Trail" never shows "Running (0)" just because
 * Running is unticked.
 */
export function facetCounts(f) {
  const byCat = applyFilters(products, f, 'cat');
  const bySize = applyFilters(products, f, 'size');
  const byColor = applyFilters(products, f, 'color');
  return {
    cat: Object.fromEntries(categories.map((c) => [c.slug, byCat.filter((p) => p.category === c.slug).length])),
    size: Object.fromEntries(ALL_SIZES.map((s) => [s, bySize.filter((p) => (p.stock[s] ?? 0) > 0).length])),
    color: Object.fromEntries(
      COLOR_FAMILIES.map((c) => [c.id, byColor.filter((p) => p.colors.some((col) => col.family === c.id)).length]),
    ),
  };
}

// ── Sorting ──────────────────────────────────────────────────────────────
const sorters = {
  featured: () => 0,
  newest: (a, b) => b.released.localeCompare(a.released),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
};

export function sortProducts(items, sort) {
  return [...items].sort(sorters[sort] ?? sorters.featured);
}

export function queryCatalogue(f) {
  return sortProducts(applyFilters(products, f), f.sort);
}
