// Pure search, filter and sort layer for the Explore page.
// The UI only passes filters in and gets properties out, so this contract can
// later be served by FastAPI without changing the components.
import { COLLECTIONS, PROPERTY_TYPES } from '../data/properties';
import { formatINR } from './format';
import { matchesCity } from './location';

export const PAGE_SIZE = 9;
export const PRICE_MIN = 4000;
export const PRICE_MAX = 22000;
export const PRICE_STEP = 500;

export const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Recently Added' },
];

export const GUEST_OPTIONS = [
  { value: '0', label: 'Any number of guests' },
  { value: '2', label: '2+ guests' },
  { value: '4', label: '4+ guests' },
  { value: '6', label: '6+ guests' },
  { value: '8', label: '8+ guests' },
  { value: '10', label: '10+ guests' },
];

export const BEDROOM_OPTIONS = [
  { value: '0', label: 'Any number of bedrooms' },
  { value: '1', label: '1+ bedroom' },
  { value: '2', label: '2+ bedrooms' },
  { value: '3', label: '3+ bedrooms' },
  { value: '4', label: '4+ bedrooms' },
  { value: '5', label: '5+ bedrooms' },
];

export const RATING_OPTIONS = [
  { value: 4.5, label: '4.5+' },
  { value: 4, label: '4.0+' },
  { value: 3.5, label: '3.5+' },
];

export const PROPERTY_TYPE_OPTIONS = PROPERTY_TYPES;

// The labels requested for the UI map to the amenity names stored on properties.
export const AMENITY_FILTERS = [
  { key: 'Swimming Pool', label: 'Swimming Pool', aliases: ['Private pool', 'Plunge pool', 'Swimming pool'] },
  { key: 'Wi-Fi', label: 'Wi-Fi', aliases: ['Wi-Fi', 'Wifi'] },
  { key: 'Air Conditioning', label: 'Air Conditioning', aliases: ['Air conditioning'] },
  { key: 'Kitchen', label: 'Kitchen', aliases: ['Full kitchen', 'Kitchen'] },
  { key: 'Parking', label: 'Parking', aliases: ['Free parking', 'Parking'] },
  { key: 'Mountain View', label: 'Mountain View', aliases: ['Mountain view'] },
  { key: 'Sea View', label: 'Sea View', aliases: ['Sea view'] },
  { key: 'Pet Friendly', label: 'Pet Friendly', aliases: ['Pet friendly'] },
  { key: 'Private Balcony', label: 'Private Balcony', aliases: ['Private balcony'] },
];

export const EMPTY_FILTERS = {
  q: '',
  destination: '',
  state: '',
  city: '',
  collection: '',
  types: [],
  minPrice: PRICE_MIN,
  maxPrice: PRICE_MAX,
  guests: 0,
  bedrooms: 0,
  amenities: [],
  rating: 0,
  sort: 'recommended',
  checkIn: '',
  checkOut: '',
};

const normalize = (value) => String(value || '').trim().toLowerCase();

const matchOption = (options, raw) => {
  const needle = normalize(raw);
  if (!needle) return '';
  return options.find((option) => normalize(option) === needle) || '';
};

const unique = (values) => Array.from(new Set(values.filter(Boolean)));

const toNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
};

export function getLocationFacets(properties) {
  const destinations = unique(properties.map((property) => property.destination)).sort((a, b) =>
    a.localeCompare(b)
  );
  const states = unique(properties.map((property) => property.state)).sort((a, b) =>
    a.localeCompare(b)
  );
  const cities = unique(properties.map((property) => property.city)).sort((a, b) =>
    a.localeCompare(b)
  );
  const destinationOptions = destinations.map((value) => {
    const property = properties.find((item) => item.destination === value);
    return { value, state: property?.state || '' };
  });
  const types = PROPERTY_TYPE_OPTIONS.map((value) => ({
    value,
    count: properties.filter((property) => property.propertyType === value).length,
  })).filter((item) => item.count > 0);

  return { destinations, destinationOptions, states, cities, types };
}

export function readExploreFilters(searchParams) {
  const rawTypes = (searchParams.get('types') || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  const legacyType = searchParams.get('type');
  if (!rawTypes.length && legacyType) rawTypes.push(legacyType);

  const types = unique(
    rawTypes.map((type) => matchOption(PROPERTY_TYPE_OPTIONS, type)).filter(Boolean)
  );

  const rawAmenities = (searchParams.get('amenities') || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  const amenities = unique(
    rawAmenities
      .map((raw) => {
        const filter = AMENITY_FILTERS.find(
          (item) =>
            normalize(item.key) === normalize(raw) ||
            normalize(item.label) === normalize(raw) ||
            item.aliases.some((alias) => normalize(alias) === normalize(raw))
        );
        return filter?.key || '';
      })
      .filter(Boolean)
  );

  let minPrice = searchParams.get('minPrice')
    ? Math.max(PRICE_MIN, Math.min(PRICE_MAX, toNumber(searchParams.get('minPrice'))))
    : PRICE_MIN;
  let maxPrice = searchParams.get('maxPrice')
    ? Math.max(PRICE_MIN, Math.min(PRICE_MAX, toNumber(searchParams.get('maxPrice'))))
    : PRICE_MAX;
  if (minPrice > maxPrice) [minPrice, maxPrice] = [maxPrice, minPrice];

  const sort = SORT_OPTIONS.some((option) => option.value === searchParams.get('sort'))
    ? searchParams.get('sort')
    : 'recommended';
  const ratingValue = searchParams.get('rating');
  const rating = RATING_OPTIONS.some((option) => String(option.value) === ratingValue)
    ? Number(ratingValue)
    : 0;

  return {
    q: (searchParams.get('q') || '').trim(),
    destination: searchParams.get('destination') || '',
    state: searchParams.get('state') || '',
    city: searchParams.get('city') || '',
    collection: matchOption(COLLECTIONS, searchParams.get('collection')),
    types,
    minPrice,
    maxPrice,
    guests: Math.max(0, Math.round(toNumber(searchParams.get('guests')))),
    bedrooms: Math.max(0, Math.round(toNumber(searchParams.get('bedrooms')))),
    amenities,
    rating,
    sort,
    checkIn: searchParams.get('checkin') || '',
    checkOut: searchParams.get('checkout') || '',
  };
}

export function filtersToSearchParams(filters) {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.destination) params.set('destination', filters.destination);
  if (filters.state) params.set('state', filters.state);
  if (filters.city) params.set('city', filters.city);
  if (filters.collection) params.set('collection', filters.collection);
  if (filters.types?.length) params.set('types', filters.types.join(','));
  if (filters.minPrice > PRICE_MIN) params.set('minPrice', String(filters.minPrice));
  if (filters.maxPrice < PRICE_MAX) params.set('maxPrice', String(filters.maxPrice));
  if (filters.guests) params.set('guests', String(filters.guests));
  if (filters.bedrooms) params.set('bedrooms', String(filters.bedrooms));
  if (filters.amenities?.length) params.set('amenities', filters.amenities.join(','));
  if (filters.rating) params.set('rating', String(filters.rating));
  if (filters.sort && filters.sort !== 'recommended') params.set('sort', filters.sort);
  if (filters.checkIn && filters.checkOut) {
    params.set('checkin', filters.checkIn);
    params.set('checkout', filters.checkOut);
  }
  return params;
}

export function getSearchText(property) {
  return [
    property.name,
    property.title,
    property.slug,
    property.city,
    property.state,
    property.destination,
    property.locality,
    property.propertyType,
    property.tagline,
    ...(property.amenities || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

const hasAmenity = (property, amenityKey) => {
  const filter = AMENITY_FILTERS.find((item) => item.key === amenityKey);
  if (!filter) return false;
  const propertyAmenities = (property.amenities || []).map(normalize);
  return filter.aliases.some((alias) => propertyAmenities.includes(normalize(alias)));
};

export function filterProperties(properties, filters) {
  const terms = normalize(filters.q).split(/\s+/).filter(Boolean);

  return properties.filter((property) => {
    if (filters.destination && normalize(property.destination) !== normalize(filters.destination)) {
      return false;
    }
    if (filters.state && normalize(property.state) !== normalize(filters.state)) return false;
    if (filters.city && !matchesCity(property, filters.city)) return false;
    if (
      filters.collection &&
      normalize(property.collection) !== normalize(filters.collection)
    ) {
      return false;
    }
    if (filters.types?.length && !filters.types.includes(property.propertyType)) return false;
    if (property.pricePerNight < filters.minPrice || property.pricePerNight > filters.maxPrice) {
      return false;
    }
    if (filters.guests && property.maxGuests < filters.guests) return false;
    if (filters.bedrooms && property.bedrooms < filters.bedrooms) return false;
    if (filters.rating && property.rating < filters.rating) return false;
    if (filters.amenities?.length && !filters.amenities.every((item) => hasAmenity(property, item))) {
      return false;
    }
    if (terms.length) {
      const haystack = getSearchText(property);
      if (!terms.every((term) => haystack.includes(term))) return false;
    }
    return true;
  });
}

export function sortProperties(properties, sort) {
  const sorted = [...properties];

  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.pricePerNight - b.pricePerNight || b.rating - a.rating);
    case 'price-desc':
      return sorted.sort((a, b) => b.pricePerNight - a.pricePerNight || b.rating - a.rating);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case 'newest':
      return sorted.sort(
        (a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
      );
    default:
      return sorted.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          b.rating - a.rating ||
          b.reviewCount - a.reviewCount
      );
  }
}

export function getActiveFilterChips(filters) {
  const chips = [];
  const push = (key, label, patch) => chips.push({ key, label, patch });

  if (filters.q) push('q', `“${filters.q}”`, { q: '' });
  if (filters.destination) push('destination', filters.destination, { destination: '' });
  if (filters.state) push('state', filters.state, { state: '' });
  if (filters.city) push('city', filters.city, { city: '' });
  if (filters.collection) push('collection', `${filters.collection} stays`, { collection: '' });

  filters.types.forEach((type) => {
    push(`type-${type}`, type, { types: filters.types.filter((item) => item !== type) });
  });

  if (filters.minPrice > PRICE_MIN || filters.maxPrice < PRICE_MAX) {
    push('price', `${formatINR(filters.minPrice)} – ${formatINR(filters.maxPrice)} per night`, {
      minPrice: PRICE_MIN,
      maxPrice: PRICE_MAX,
    });
  }
  if (filters.guests) push('guests', `${filters.guests}+ guests`, { guests: 0 });
  if (filters.bedrooms) push('bedrooms', `${filters.bedrooms}+ bedrooms`, { bedrooms: 0 });
  filters.amenities.forEach((amenity) => {
    push(`amenity-${amenity}`, amenity, {
      amenities: filters.amenities.filter((item) => item !== amenity),
    });
  });
  if (filters.rating) push('rating', `${filters.rating}+ rating`, { rating: 0 });

  return chips;
}

/** Count selected filter groups, ignoring free-text search, for filter badges. */
export function countActiveFilters(filters) {
  return getActiveFilterChips({ ...filters, q: '' }).length;
}
