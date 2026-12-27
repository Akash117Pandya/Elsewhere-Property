// Pure helpers for the property comparison feature.
// All values are derived from the single property catalogue so the same rules
// can later read from a FastAPI/PostgreSQL response.
import { getDisplayAmenities } from './propertyDetails';

export const COMPARE_LIMIT = 3;

export const getAmenityLabels = (property) =>
  getDisplayAmenities(property).map((amenity) => amenity.label);

export const hasAmenity = (property, label) => {
  const needle = String(label || '').trim().toLowerCase();
  return getAmenityLabels(property).some((item) => item.toLowerCase() === needle);
};

export const hasSwimmingPool = (property) => hasAmenity(property, 'Swimming Pool');
export const hasParking = (property) => hasAmenity(property, 'Free Parking');
export const hasWifi = (property) => hasAmenity(property, 'Free Wi-Fi');

export const getViewType = (property) => {
  if (hasAmenity(property, 'Mountain View')) return 'Mountain View';
  if (hasAmenity(property, 'Sea View')) return 'Sea View';
  if (hasAmenity(property, 'Garden')) return 'Garden View';
  return 'Not specified';
};

export const normalizeCompareValue = (value) => String(value ?? '').trim().toLowerCase();
