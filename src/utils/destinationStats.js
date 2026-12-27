// Derived destination data. Counts and categories come from the property
// catalogue, never from a second hand-maintained list.
import properties from '../data/properties';
import { matchesCity, matchesState } from './location';

export const getStateProperties = (stateName, list = properties) =>
  list.filter((property) => matchesState(property, stateName));

export const getStatePropertyCount = (stateName, list = properties) =>
  getStateProperties(stateName, list).length;

export const getCityProperties = (stateName, cityName, list = properties) =>
  list.filter((property) => matchesState(property, stateName) && matchesCity(property, cityName));

export const getCityPropertyCount = (stateName, cityName, list = properties) =>
  getCityProperties(stateName, cityName, list).length;

export const getStateCategories = (stateName, list = properties) => {
  const counts = getStateProperties(stateName, list).reduce((result, property) => {
    result.set(property.propertyType, (result.get(property.propertyType) || 0) + 1);
    return result;
  }, new Map());

  return Array.from(counts, ([name, count]) => ({ name, count })).sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name)
  );
};

export const getFeaturedStateProperties = (stateName, limit = 3, list = properties) =>
  [...getStateProperties(stateName, list)]
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        b.rating - a.rating ||
        b.reviewCount - a.reviewCount
    )
    .slice(0, limit);

export const getTotalCityCount = (states) =>
  states.reduce((total, state) => total + state.cities.length, 0);

export const exploreStateLink = (stateName) =>
  `/explore?state=${encodeURIComponent(stateName)}`;

export const exploreCityLink = (stateName, cityName) =>
  `/explore?state=${encodeURIComponent(stateName)}&city=${encodeURIComponent(cityName)}`;

export const exploreStateCategoryLink = (stateName, category) =>
  `/explore?state=${encodeURIComponent(stateName)}&types=${encodeURIComponent(category)}`;
