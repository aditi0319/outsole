import { useMemo, useState } from 'react';
import { Toolbar } from '../../components/shop/Toolbar';
import { FilterPanel } from '../../components/shop/FilterPanel';
import { ActiveFilters } from '../../components/shop/ActiveFilters';
import { ResultsGrid } from '../../components/shop/ResultsGrid';
import { ProductRow } from '../../components/product/ProductRow';
import { Drawer } from '../../components/ui/Drawer';
import { Button } from '../../components/ui/Button';
import { useFilterParams } from '../../hooks/useFilterParams';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { categoryIndex, getCategory } from '../../data/categories';
import { products } from '../../data/products';
import { queryCatalogue } from '../../lib/catalogue';
import { pad } from '../../lib/format';
import styles from './Shop.module.css';

export default function Shop() {
  const { filters, update, toggle, clear, activeCount } = useFilterParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const results = useMemo(() => queryCatalogue(filters), [filters]);

  const single = filters.cat.length === 1 ? getCategory(filters.cat[0]) : null;
  const title = filters.cat.length ? filters.cat.map((c) => getCategory(c).name).join(' + ') : 'All pairs';
  useDocumentTitle(single ? single.name : 'Catalogue');

  const panelProps = { filters, toggle, update, clear, activeCount };

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <p className={styles.crumb}>
          <span>Catalogue / Vol. 01</span>
          {single && (
            <span className={styles.section}>
              {pad(categoryIndex(single.slug))} — {single.name}
            </span>
          )}
        </p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.blurb}>
          {single ? single.blurb : `${products.length} pairs, OS-001 to OS-${pad(products.length, 3)}. Filter by what matters.`}
        </p>
      </header>

      <Toolbar
        filters={filters}
        update={update}
        resultCount={results.length}
        activeCount={activeCount}
        onOpenFilters={() => setFiltersOpen(true)}
      />

      <div className={styles.body}>
        <aside className={styles.aside} aria-label="Filters">
          <FilterPanel {...panelProps} />
        </aside>

        <section className={styles.results} aria-label="Results">
          <ActiveFilters filters={filters} toggle={toggle} update={update} clear={clear} />

          {results.length === 0 ? (
            <div className={styles.empty}>
              <p className={styles.emptyCount}>0 pairs</p>
              <p className={styles.emptyText}>Nothing matches that combination. Loosen a filter or two.</p>
              <Button variant="line" onClick={clear}>
                Clear all filters
              </Button>
            </div>
          ) : filters.view === 'list' ? (
            <ul role="list" className={styles.list}>
              {results.map((p) => (
                <ProductRow key={p.slug} product={p} />
              ))}
            </ul>
          ) : (
            <ResultsGrid products={results} category={single} />
          )}
        </section>
      </div>

      <Drawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        side="bottom"
        title={`Filters${activeCount ? ` (${activeCount})` : ''}`}
        footer={
          <Button onClick={() => setFiltersOpen(false)} className={styles.showBtn}>
            Show {results.length} {results.length === 1 ? 'pair' : 'pairs'}
          </Button>
        }
      >
        <FilterPanel {...panelProps} />
      </Drawer>
    </div>
  );
}
