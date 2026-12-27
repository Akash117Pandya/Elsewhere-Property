// Curated content for the Elsewhere homepage.
// Kept separate from the view layer so the same shape can later come from the FastAPI API.

import destinations from './destinations';
import properties from './properties';
import { getFeaturedProperties } from './properties';

export const HERO_IMAGE = {
  src: 'images/destinations/udaipur.jpg',
  alt: 'The City Palace and havelis beside Lake Pichola in Udaipur, Rajasthan',
};

const TRENDING_DESTINATIONS = [
  {
    name: 'Udaipur',
    description: 'A city of lakes, rooftops and old-world romance.',
  },
  {
    name: 'Jaipur',
    description: 'Pink sandstone, rooftop chai and bazaars that hum.',
  },
  {
    name: 'North Goa',
    description: 'Tropical homes, Portuguese-inspired architecture and beachside escapes.',
  },
  {
    name: 'Manali',
    description: 'Deodar forests, snow peaks and fireplace evenings.',
  },
  {
    name: 'Munnar',
    description: 'Rolling tea gardens, misty ridges and birdsong.',
  },
  {
    name: 'Srinagar',
    description: 'Dal Lake mornings, carved houseboats and snow-lit valleys.',
  },
];

export const trendingDestinations = TRENDING_DESTINATIONS.map((trending) => {
  const destination = destinations.find((item) => item.name === trending.name);
  if (!destination) return null;

  return {
    id: destination.id,
    name: destination.name,
    state: destination.state,
    image: destination.image,
    description: trending.description,
    to: `/explore?destination=${encodeURIComponent(destination.name)}`,
  };
}).filter(Boolean);

export const propertyTypeTiles = [
  {
    title: 'Luxury Villas',
    description: 'Private pools, sea views and room to spread out.',
    image: 'images/properties/p01-1.jpg',
    to: '/explore?type=Villa',
  },
  {
    title: 'Mountain Cabins',
    description: 'Timber walls, pine air and slow mornings.',
    image: 'images/properties/p12-1.jpg',
    to: '/explore?collection=Hills&type=Cottage',
  },
  {
    title: 'Beach Houses',
    description: 'Wake up to the sound of the sea.',
    image: 'images/properties/p20-1.jpg',
    to: '/explore?collection=Beach',
  },
  {
    title: 'Heritage Homes',
    description: 'Havelis and courtyards with a past.',
    image: 'images/properties/p04-1.jpg',
    to: '/explore?type=Heritage%20Home',
  },
  {
    title: 'Farmhouses',
    description: 'Orchards, plantations and long lunches.',
    image: 'images/properties/p19-1.jpg',
    to: '/explore?type=Farmhouse',
  },
  {
    title: 'Modern Apartments',
    description: 'City energy with every comfort.',
    image: 'images/properties/p15-1.jpg',
    to: '/explore?type=Apartment',
  },
];

export const specialCollections = [
  {
    title: 'Royal Rajasthan',
    kicker: 'Heritage & history',
    description: 'Havelis, lakes and sandstone cities.',
    image: 'images/destinations/udaipur.jpg',
    to: '/explore?destination=Udaipur',
  },
  {
    title: 'Slow Living in Kerala',
    kicker: 'Backwaters & tea',
    description: 'Houseboats, plantations and monsoon greens.',
    image: 'images/destinations/alleppey.jpg',
    to: '/explore?destination=Alleppey',
  },
  {
    title: 'Coastal Goa',
    kicker: 'Sun & sea',
    description: 'Tropical villas and quiet coastal villages.',
    image: 'images/destinations/goa.jpg',
    to: '/explore?destination=North+Goa',
  },
  {
    title: 'Himalayan Hideaways',
    kicker: 'Mountains & pines',
    description: 'Cabins and retreats in the high country.',
    image: 'images/destinations/manali.jpg',
    to: '/explore?destination=Manali',
  },
  {
    title: 'Northeast Escapes',
    kicker: 'Clouds & forests',
    description: 'Root bridges, waterfalls and green hills.',
    image: 'images/destinations/meghalaya.jpg',
    to: '/explore?destination=Shillong',
  },
];

export const homeFeaturedProperties = properties.slice(0, 6);

export const hostHighlights = [
  'No listing fee. We earn only when you do.',
  'Photography, pricing and guest care included.',
  'A dedicated host team, based in India.',
];
