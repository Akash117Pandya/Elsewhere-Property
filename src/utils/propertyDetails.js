// Derived presentation data for the property detail page.
// Everything here reads from the single property catalogue, so the page and a
// future FastAPI/PostgreSQL response share the same shape.

// Amenity names in the catalogue are mapped to the labels guests look for.
// Only amenities present on the property are returned by getDisplayAmenities.
const AMENITY_META = {
  'Private pool': { label: 'Swimming Pool', icon: 'waves' },
  'Plunge pool': { label: 'Swimming Pool', icon: 'waves' },
  'Swimming pool': { label: 'Swimming Pool', icon: 'waves' },
  'Wi-Fi': { label: 'Free Wi-Fi', icon: 'wifi' },
  Wifi: { label: 'Free Wi-Fi', icon: 'wifi' },
  'Air conditioning': { label: 'Air Conditioning', icon: 'wind' },
  'Air Conditioning': { label: 'Air Conditioning', icon: 'wind' },
  'Full kitchen': { label: 'Fully Equipped Kitchen', icon: 'utensils' },
  Kitchen: { label: 'Fully Equipped Kitchen', icon: 'utensils' },
  'Free parking': { label: 'Free Parking', icon: 'car' },
  Parking: { label: 'Free Parking', icon: 'car' },
  'Mountain view': { label: 'Mountain View', icon: 'mountain' },
  'Private balcony': { label: 'Balcony', icon: 'door' },
  Balcony: { label: 'Balcony', icon: 'door' },
  'Smart TV': { label: 'Television', icon: 'tv' },
  Television: { label: 'Television', icon: 'tv' },
  'Washing machine': { label: 'Washing Machine', icon: 'washing-machine' },
  'Pet friendly': { label: 'Pet Friendly', icon: 'paw-print' },
  'Breakfast included': { label: 'Breakfast Included', icon: 'coffee' },
  'Beach access': { label: 'Beach Access', icon: 'umbrella' },
  'Sea view': { label: 'Sea View', icon: 'waves' },
  Fireplace: { label: 'Fireplace', icon: 'flame' },
  Garden: { label: 'Garden', icon: 'trees' },
  'Yoga deck': { label: 'Yoga Deck', icon: 'flower' },
  'Chef on call': { label: 'Chef on Call', icon: 'chef' },
  'Daily housekeeping': { label: 'Daily Housekeeping', icon: 'sparkles' },
  Bonfire: { label: 'Bonfire', icon: 'flame' },
  Kayaks: { label: 'Kayaks', icon: 'anchor' },
  'Sunset deck': { label: 'Sunset Deck', icon: 'sun' },
  'Reading corner': { label: 'Reading Corner', icon: 'book' },
};

const REQUESTED_ORDER = [
  'Swimming Pool',
  'Free Wi-Fi',
  'Air Conditioning',
  'Fully Equipped Kitchen',
  'Free Parking',
  'Mountain View',
  'Balcony',
  'Television',
  'Washing Machine',
  'Pet Friendly',
];

export const getDisplayAmenities = (property) => {
  const seen = new Set();
  const items = [];

  (property?.amenities || []).forEach((raw) => {
    const meta = AMENITY_META[raw];
    const label = meta?.label || raw;
    if (seen.has(label)) return;
    seen.add(label);
    items.push({ label, icon: meta?.icon || 'sparkles' });
  });

  return items.sort((a, b) => {
    const aIndex = REQUESTED_ORDER.indexOf(a.label);
    const bIndex = REQUESTED_ORDER.indexOf(b.label);
    if (aIndex === -1 && bIndex === -1) return 0;
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  });
};

// Extra photographs from the same Elsewhere library, used only when a property
// has fewer than five images so the gallery stays balanced.
const GALLERY_SUPPLEMENTS = {
  Beach: [
    'images/site/auth-pool.jpg',
    'images/site/dining.jpg',
    'images/site/editorial-terrace.jpg',
    'images/site/editorial-courtyard.jpg',
    'images/site/story-home.jpg',
  ],
  Hills: [
    'images/site/editorial-courtyard.jpg',
    'images/site/dining.jpg',
    'images/site/story-home.jpg',
    'images/site/editorial-terrace.jpg',
    'images/site/host-home.jpg',
  ],
  Heritage: [
    'images/site/editorial-courtyard.jpg',
    'images/site/editorial-terrace.jpg',
    'images/site/dining.jpg',
    'images/site/story-home.jpg',
    'images/site/host-home.jpg',
  ],
  Backwaters: [
    'images/site/hero-houseboat.jpg',
    'images/site/dining.jpg',
    'images/site/editorial-terrace.jpg',
    'images/site/auth-pool.jpg',
    'images/site/editorial-courtyard.jpg',
  ],
  City: [
    'images/site/editorial-terrace.jpg',
    'images/site/dining.jpg',
    'images/site/host-home.jpg',
    'images/site/editorial-courtyard.jpg',
    'images/site/story-home.jpg',
  ],
};

export const getGalleryImages = (property) => {
  const own = property?.images || [];
  const supplements = GALLERY_SUPPLEMENTS[property?.collection] || GALLERY_SUPPLEMENTS.Hills;
  const unique = Array.from(new Set([...own, ...supplements]));
  return unique.slice(0, Math.max(own.length, 5));
};

const roundOne = (value) => Math.round(value * 10) / 10;
const clampRating = (value) => Math.min(5, Math.max(4.5, roundOne(value)));

export const getRatingBreakdown = (property) => {
  const rating = Number(property?.rating) || 4.8;
  return [
    { label: 'Cleanliness', value: clampRating(rating + 0.04) },
    { label: 'Accuracy', value: clampRating(rating) },
    { label: 'Check-in', value: clampRating(rating + 0.03) },
    { label: 'Location', value: clampRating(rating - 0.03) },
    { label: 'Value', value: clampRating(rating - 0.07) },
  ];
};

export const getStayTimes = (property) => ({
  checkIn: property?.checkInTime || '2:00 pm',
  checkOut: property?.checkOutTime || '11:00 am',
});

export const getInitials = (name) =>
  String(name || '')
    .replace(/&/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');

// Sample guest reviews are stored once in data/content.js and referenced by id.
export const SAMPLE_REVIEW_NOTE =
  'Sample reviews are shown for this demo. Real guest feedback will come from verified stays.';
