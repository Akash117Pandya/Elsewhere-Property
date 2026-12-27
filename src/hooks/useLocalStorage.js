import { useEffect, useState } from 'react';

/** State that stays in sync with localStorage. Falls back to memory if storage is blocked. */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored !== null) return JSON.parse(stored);
    } catch {
      // Ignore unreadable or unavailable storage.
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be full or blocked (private mode). The app keeps working in memory.
    }
  }, [key, value]);

  return [value, setValue];
}
