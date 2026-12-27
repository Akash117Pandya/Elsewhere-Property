const KEY = 'stayscape:recently-viewed';
const LIMIT = 6;

/** IDs of the last properties viewed, newest first. */
export function getRecentlyViewedIds() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(KEY) || '[]');
    return Array.isArray(stored) ? stored.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function recordRecentlyViewed(propertyId) {
  if (!propertyId) return;
  try {
    const next = [
      propertyId,
      ...getRecentlyViewedIds().filter((id) => id !== propertyId),
    ].slice(0, LIMIT);
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked; recent views are optional.
  }
}

export function clearRecentlyViewed() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // Ignore unavailable storage.
  }
}
