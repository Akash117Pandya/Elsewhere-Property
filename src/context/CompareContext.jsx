import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { getPropertyById } from '../services/propertyCatalog';
import { COMPARE_LIMIT } from '../utils/compare';

const CompareContext = createContext(null);

/**
 * Shared comparison state. Selections are property IDs stored in localStorage,
 * capped at three, with duplicates removed and unknown IDs ignored.
 */
export function CompareProvider({ children }) {
  const [storedIds, setStoredIds] = useLocalStorage('stayscape:compare', []);

  const ids = useMemo(() => {
    const list = Array.isArray(storedIds) ? storedIds : [];
    const valid = list.filter((id) => typeof id === 'string' && Boolean(getPropertyById(id)));
    return Array.from(new Set(valid)).slice(0, COMPARE_LIMIT);
  }, [storedIds]);

  const isCompared = useCallback((id) => ids.includes(id), [ids]);

  const toggleCompare = useCallback(
    (id) => {
      const property = getPropertyById(id);
      if (!property) return { ok: false, reason: 'invalid', added: false, property: null };
      if (ids.includes(id)) {
        setStoredIds(ids.filter((item) => item !== id));
        return { ok: true, reason: null, added: false, property };
      }
      if (ids.length >= COMPARE_LIMIT) {
        return { ok: false, reason: 'limit', added: false, property };
      }
      setStoredIds([...ids, id]);
      return { ok: true, reason: null, added: true, property };
    },
    [ids, setStoredIds]
  );

  const addProperty = useCallback(
    (id) => {
      const property = getPropertyById(id);
      if (!property) return { ok: false, reason: 'invalid', property: null };
      if (ids.includes(id)) return { ok: false, reason: 'duplicate', property };
      if (ids.length >= COMPARE_LIMIT) return { ok: false, reason: 'limit', property };
      setStoredIds([...ids, id]);
      return { ok: true, reason: null, property };
    },
    [ids, setStoredIds]
  );

  const removeProperty = useCallback(
    (id) => setStoredIds(ids.filter((item) => item !== id)),
    [ids, setStoredIds]
  );

  const clearCompare = useCallback(() => setStoredIds([]), [setStoredIds]);

  const value = useMemo(() => {
    const items = ids.map(getPropertyById).filter(Boolean);
    return {
      ids,
      items,
      count: items.length,
      limit: COMPARE_LIMIT,
      isFull: items.length >= COMPARE_LIMIT,
      isCompared,
      toggleCompare,
      addProperty,
      removeProperty,
      clearCompare,
    };
  }, [ids, isCompared, toggleCompare, addProperty, removeProperty, clearCompare]);

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) throw new Error('useCompare must be used inside CompareProvider');
  return context;
}
