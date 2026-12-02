import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { countActive, isDefault, parseFilters } from '../lib/catalogue';

/**
 * Catalogue filter state lives in the URL, so every view is linkable,
 * survives refresh and works with back/forward.
 *
 *   const { filters, update, toggle, clear } = useFilterParams();
 *   update({ sort: 'newest' });
 *   toggle('size', 9);
 */
export function useFilterParams() {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(params), [params]);

  const update = useCallback(
    (patch, { replace = false } = {}) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [key, value] of Object.entries(patch)) {
            if (isDefault(key, value)) next.delete(key);
            else next.set(key, Array.isArray(value) ? value.join(',') : String(value));
          }
          return next;
        },
        { replace, preventScrollReset: true },
      );
    },
    [setParams],
  );

  const toggle = useCallback(
    (key, value) => {
      const current = filters[key];
      update({ [key]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value] });
    },
    [filters, update],
  );

  /** Clears filters but keeps how you're looking at them (sort + view). */
  const clear = useCallback(() => {
    setParams(
      (prev) => {
        const next = new URLSearchParams();
        for (const key of ['sort', 'view']) if (prev.has(key)) next.set(key, prev.get(key));
        return next;
      },
      { preventScrollReset: true },
    );
  }, [setParams]);

  return { filters, update, toggle, clear, activeCount: countActive(filters) };
}
