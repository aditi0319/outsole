import { useCallback, useEffect, useReducer } from 'react';

const HYDRATE = '@@persist/HYDRATE';

function read(key, fallback, validate) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return validate(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

/**
 * useReducer that persists to localStorage and stays in sync across tabs.
 * Bump the version in `key` (e.g. 'outsole:cart:v2') when the state shape changes.
 */
export function usePersistedReducer(reducer, initialState, key, validate = () => true) {
  const wrapped = useCallback(
    (state, action) => (action.type === HYDRATE ? action.state : reducer(state, action)),
    [reducer],
  );

  const [state, dispatch] = useReducer(wrapped, initialState, (init) => read(key, init, validate));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      /* storage full or blocked — the session still works in memory */
    }
  }, [key, state]);

  useEffect(() => {
    function onStorage(e) {
      if (e.key !== key) return;
      dispatch({ type: HYDRATE, state: read(key, initialState, validate) });
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key, initialState, validate]);

  return [state, dispatch];
}
