import { useEffect } from 'react';

const SUFFIX = 'OUTSOLE';

/** useDocumentTitle('Catalogue') → "Catalogue — OUTSOLE". Pass null for the default title. */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${SUFFIX}` : `${SUFFIX} — Built from the ground up.`;
  }, [title]);
}
