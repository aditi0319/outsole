import { useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { SORTS } from '../../lib/catalogue';
import { cx } from '../../lib/cx';
import styles from './Toolbar.module.css';

const SEARCH_DEBOUNCE = 250;

/** Sticky bar above results: filters (mobile), search, count, sort, view. */
export function Toolbar({ filters, update, resultCount, activeCount, onOpenFilters }) {
  const [q, setQ] = useState(filters.q);
  const inputRef = useRef(null);
  const { hash } = useLocation();
  const sortId = useId();

  // URL → input (clear all, back button)
  useEffect(() => {
    setQ((current) => (current.trim() === filters.q ? current : filters.q));
  }, [filters.q]);

  // input → URL, debounced; replace so each keystroke isn't a history entry
  useEffect(() => {
    const next = q.trim();
    if (next === filters.q) return;
    const t = setTimeout(() => update({ q: next }, { replace: true }), SEARCH_DEBOUNCE);
    return () => clearTimeout(t);
  }, [q, filters.q, update]);

  // Header "Search" links to /shop#search
  useEffect(() => {
    if (hash === '#search') inputRef.current?.focus();
  }, [hash]);

  return (
    <div className={styles.bar}>
      <button type="button" className={cx(styles.cell, styles.filtersBtn)} onClick={onOpenFilters}>
        Filters{activeCount > 0 && ` (${activeCount})`}
      </button>

      <div className={cx(styles.cell, styles.search)} role="search">
        <label htmlFor="search" className="visually-hidden">
          Search the catalogue
        </label>
        <span className={styles.searchIcon} aria-hidden="true">
          /
        </span>
        <input
          ref={inputRef}
          id="search"
          type="search"
          placeholder="Search name, OS number, colour"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && setQ('')}
          className={styles.input}
          autoComplete="off"
          spellCheck="false"
        />
      </div>

      <p className={cx(styles.cell, styles.count)} aria-live="polite">
        {resultCount} {resultCount === 1 ? 'pair' : 'pairs'}
      </p>

      <div className={cx(styles.cell, styles.sort)}>
        <label htmlFor={sortId} className={styles.sortLabel}>
          Sort
        </label>
        <select id={sortId} value={filters.sort} onChange={(e) => update({ sort: e.target.value })} className={styles.select}>
          {SORTS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className={cx(styles.cell, styles.view)} role="group" aria-label="Layout">
        {['grid', 'list'].map((v) => (
          <button
            key={v}
            type="button"
            className={cx(styles.viewBtn, filters.view === v && styles.viewOn)}
            aria-pressed={filters.view === v}
            onClick={() => update({ view: v }, { replace: true })}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
