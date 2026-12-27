// Shared location matching. Explore filters and destination pages use the same
// rules so a city link always shows the same homes in both places.

export const normalizeLocation = (value) => String(value || '').trim().toLowerCase();

export const matchesState = (property, stateName) =>
  normalizeLocation(property.state) === normalizeLocation(stateName);

/**
 * A city can be a town (Udaipur), a tourism region (North Goa) or a nearby
 * locality. Match all three fields so destination links remain useful without
 * duplicating property records.
 */
export const matchesCity = (property, cityName) => {
  const needle = normalizeLocation(cityName);
  if (!needle) return true;
  return [property.city, property.destination, property.locality]
    .filter(Boolean)
    .some((value) => normalizeLocation(value).includes(needle));
};
