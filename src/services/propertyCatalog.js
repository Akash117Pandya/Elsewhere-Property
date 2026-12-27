import baseProperties from '../data/properties';

const HOST_PROPERTIES_KEY = 'stayscape:host-properties';

const AMENITY_TO_BASE = {
  'Wi-Fi': 'Wi-Fi',
  'Swimming Pool': 'Private pool',
  'Air Conditioning': 'Air conditioning',
  'Kitchen': 'Full kitchen',
  'Parking': 'Parking',
  'Balcony': 'Private balcony',
  'Mountain View': 'Mountain view',
  'Sea View': 'Sea view',
  'Pet Friendly': 'Pet friendly',
  'Television': 'Smart TV',
};

function readRaw() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(HOST_PROPERTIES_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRaw(list) {
  try {
    window.localStorage.setItem(HOST_PROPERTIES_KEY, JSON.stringify(list));
  } catch {
    // Storage can be blocked; in-memory state still works.
  }
}

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function readHostPropertiesRaw() {
  return readRaw();
}

export function writeHostPropertiesRaw(list) {
  writeRaw(Array.isArray(list) ? list : []);
}

export function normalizeHostProperty(record = {}, owner = {}) {
  const title = String(record.title || record.name || 'New Elsewhere listing').trim();
  const selectedAmenities = Array.isArray(record.amenities) ? record.amenities : [];
  const amenities = selectedAmenities
    .map((item) => AMENITY_TO_BASE[item] || item)
    .filter(Boolean);
  const images =
    Array.isArray(record.images) && record.images.length
      ? record.images.filter(Boolean)
      : ['images/site/host-home.jpg'];
  const ownerName =
    record.hostName || record.host?.name || owner.name || record.ownerName || 'Elsewhere Host';
  const createdAt = record.createdAt || new Date().toISOString();
  const status = record.status || 'Draft';

  return {
    id: record.id || `host-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    slug:
      record.slug ||
      `${slugify(title) || 'stay'}-${String(record.id || Date.now()).slice(-6)}`,
    title,
    name: title,
    tagline: record.tagline || 'A newly listed Elsewhere home.',
    city: record.city || '',
    state: record.state || '',
    locality: record.locality || record.address || '',
    destination: record.destination || record.city || '',
    collection: record.collection || 'City',
    type: record.propertyType || record.type || 'Villa',
    propertyType: record.propertyType || record.type || 'Villa',
    price: Number(record.pricePerNight ?? record.price) || 0,
    pricePerNight: Number(record.pricePerNight ?? record.price) || 0,
    cleaningFee: Number(record.cleaningFee) || 0,
    additionalGuestFee: Number(record.additionalGuestFee) || 0,
    rating: Number(record.rating) || 4.8,
    reviewCount: Number(record.reviewCount) || 0,
    guests: Number(record.maxGuests ?? record.guests) || 2,
    maxGuests: Number(record.maxGuests ?? record.guests) || 2,
    bedrooms: Number(record.bedrooms) || 1,
    beds: Number(record.beds) || 1,
    baths: Number(record.bathrooms ?? record.baths) || 1,
    bathrooms: Number(record.bathrooms ?? record.baths) || 1,
    badge: status === 'Published' ? 'New' : null,
    featuredRank: null,
    featured: false,
    images,
    amenities,
    highlightKeys: Array.isArray(record.highlightKeys) ? record.highlightKeys : [],
    host: {
      name: ownerName,
      since: Number(record.hostSince) || new Date().getFullYear(),
      responseRate: '100%',
      responseTime: 'within an hour',
    },
    description: Array.isArray(record.description)
      ? record.description
      : [record.description || 'A comfortable Elsewhere listing.'],
    nearby: Array.isArray(record.nearby) ? record.nearby : [],
    reviewIds: [],
    hostName: ownerName,
    hostSince: Number(record.hostSince) || new Date().getFullYear(),
    status,
    ownerUserId: record.ownerUserId || owner.id || owner.email || '',
    ownerEmail: record.ownerEmail || owner.email || '',
    createdAt,
    dateAdded: record.dateAdded || createdAt.slice(0, 10),
    address: record.address || '',
    postalCode: record.postalCode || '',
    country: record.country || 'India',
    contactMethod: record.contactMethod || '',
    ownershipConfirmed: Boolean(record.ownershipConfirmed),
    unavailableDates: Array.isArray(record.unavailableDates) ? record.unavailableDates : [],
    checkInTime: record.checkInTime || '2:00 pm',
    checkOutTime: record.checkOutTime || '11:00 am',
  };
}

export function getPublicProperties() {
  const published = readRaw()
    .map((record) => normalizeHostProperty(record))
    .filter((property) => property.status === 'Published');
  return [...baseProperties, ...published];
}

export function getPropertyById(id) {
  return getPublicProperties().find((property) => property.id === id) || null;
}

export function getPropertyBySlug(slug) {
  return getPublicProperties().find((property) => property.slug === slug) || null;
}

export function getHostProperties(ownerId) {
  if (!ownerId) return [];
  return readRaw()
    .filter((record) => record.ownerUserId === ownerId || record.ownerEmail === ownerId)
    .map((record) => normalizeHostProperty(record));
}

export function createHostProperty(owner, input) {
  const record = normalizeHostProperty(
    {
      ...input,
      id: `host-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      status: input.status || 'Pending Review',
      createdAt: new Date().toISOString(),
      ownerUserId: owner?.id || owner?.email || '',
      ownerEmail: owner?.email || '',
      hostName: owner?.name || 'Elsewhere Host',
    },
    owner
  );

  const raw = {
    ...record,
    // Keep the original selected amenity labels for editing.
    amenities: Array.isArray(input.amenities) ? input.amenities : record.amenities,
    images: Array.isArray(input.images) ? input.images : record.images,
  };
  const current = readRaw();
  writeRaw([raw, ...current]);
  return normalizeHostProperty(raw, owner);
}

export function updateHostProperty(id, ownerId, updates) {
  const current = readRaw();
  const index = current.findIndex(
    (record) =>
      record.id === id && (record.ownerUserId === ownerId || record.ownerEmail === ownerId)
  );
  if (index === -1) return null;

  const merged = { ...current[index], ...updates, id, ownerUserId: current[index].ownerUserId };
  current[index] = merged;
  writeRaw(current);
  return normalizeHostProperty(merged);
}

export function deleteHostProperty(id, ownerId) {
  const current = readRaw();
  const next = current.filter(
    (record) =>
      !(
        record.id === id &&
        (record.ownerUserId === ownerId || record.ownerEmail === ownerId)
      )
  );
  const changed = next.length !== current.length;
  if (changed) writeRaw(next);
  return changed;
}

export function setHostPropertyStatus(id, ownerId, status) {
  return updateHostProperty(id, ownerId, { status });
}