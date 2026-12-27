const fs = require('fs');
const path = require('path');

const DEST = {
  Udaipur: { state: 'Rajasthan', lat: 24.5854, lon: 73.7125 },
  Jaipur: { state: 'Rajasthan', lat: 26.9124, lon: 75.7873 },
  Jaisalmer: { state: 'Rajasthan', lat: 26.9157, lon: 70.9083 },
  'North Goa': { state: 'Goa', lat: 15.5520, lon: 73.7550 },
  Alleppey: { state: 'Kerala', lat: 9.4981, lon: 76.3388 },
  Munnar: { state: 'Kerala', lat: 10.0889, lon: 77.0595 },
  Manali: { state: 'Himachal Pradesh', lat: 32.2432, lon: 77.1892 },
  Rishikesh: { state: 'Uttarakhand', lat: 30.0869, lon: 78.2676 },
  Coorg: { state: 'Karnataka', lat: 12.3375, lon: 75.8069 },
  Puducherry: { state: 'Puducherry', lat: 11.9416, lon: 79.8083 },
  Shillong: { state: 'Meghalaya', lat: 25.5788, lon: 91.8933 },
  Srinagar: { state: 'Jammu and Kashmir', lat: 34.0837, lon: 74.7973 },
};

const HOSTS = [
  'Meera Nair', 'Raghav Singh', 'Anitha Mathew', 'Joseph Varghese',
  'Tenzin Dolma', 'Ganga Rawat', 'Shruti Rao', 'Stanzin Angmo',
  'Cariappa Thimmaiah', 'Camille Arvind', 'Vikram Rathore', 'Nandini Sharma',
  'Kabir Thakur', 'Pema Bhutia', 'Devendra Chundawat', 'Lakshmi Muthiah',
];

const AMENITY_SETS = {
  'Heritage Haveli': ['Wi-Fi', 'Air conditioning', 'Breakfast included', 'Full kitchen', 'Daily housekeeping', 'Private balcony'],
  'Boutique Homestay': ['Wi-Fi', 'Breakfast included', 'Full kitchen', 'Free parking', 'Garden'],
  'Private Villa': ['Wi-Fi', 'Air conditioning', 'Private pool', 'Full kitchen', 'Free parking', 'Smart TV', 'Daily housekeeping'],
  'Plantation Cottage': ['Wi-Fi', 'Breakfast included', 'Fireplace', 'Garden', 'Mountain view', 'Free parking'],
  'Mountain Cabin': ['Wi-Fi', 'Fireplace', 'Mountain view', 'Full kitchen', 'Free parking', 'Bonfire'],
  'Beach House': ['Wi-Fi', 'Air conditioning', 'Beach access', 'Sea view', 'Full kitchen', 'Free parking'],
  'Riverside Retreat': ['Wi-Fi', 'Yoga deck', 'Breakfast included', 'Mountain view', 'Full kitchen', 'Free parking'],
  'Desert Camp': ['Breakfast included', 'Bonfire', 'Chef on call', 'Free parking', 'Sunset deck'],
  'Houseboat': ['Breakfast included', 'Air conditioning', 'Chef on call', 'Daily housekeeping', 'Sea view'],
  'Farmstay': ['Breakfast included', 'Garden', 'Full kitchen', 'Free parking', 'Bonfire'],
  'Luxury Apartment': ['Wi-Fi', 'Air conditioning', 'Full kitchen', 'Smart TV', 'Washing machine', 'Free parking'],
  'Eco Retreat': ['Wi-Fi', 'Breakfast included', 'Garden', 'Yoga deck', 'Free parking', 'Mountain view'],
};

const SEEDS = [
  // Udaipur
  ['udaipur-aravalli-courtyard', 'The Aravalli Courtyard', 'Udaipur', 'Heritage Haveli', 12500, 6, 3, 3],
  ['udaipur-lake-pichola-terrace', 'Lake Pichola Terrace House', 'Udaipur', 'Heritage Home', 9800, 4, 2, 2],
  ['udaipur-city-palace-view', 'City Palace View Villa', 'Udaipur', 'Private Villa', 18500, 8, 4, 4],
  ['udaipur-udai-kothi', 'Udai Kothi Homestay', 'Udaipur', 'Boutique Homestay', 6200, 3, 1, 1],
  ['udaipur-fateh-sagar-riverside', 'Fateh Sagar Riverside Retreat', 'Udaipur', 'Riverside Retreat', 8900, 5, 2, 2],
  // Jaipur
  ['jaipur-pink-city-haveli', 'The Pink City Haveli', 'Jaipur', 'Heritage Haveli', 11200, 6, 3, 3],
  ['jaipur-amer-fort-view', 'Amer Fort View Cottage', 'Jaipur', 'Heritage Home', 7400, 4, 2, 2],
  ['jaipur-hawa-mahal-courtyard', 'Hawa Mahal Courtyard Suites', 'Jaipur', 'Luxury Apartment', 8600, 4, 2, 2],
  ['jaipur-rambagh-garden', 'Rambagh Garden Villa', 'Jaipur', 'Private Villa', 16800, 8, 4, 4],
  ['jaipur-blue-pottery', 'Jaipur Blue Pottery Homestay', 'Jaipur', 'Boutique Homestay', 5400, 3, 1, 1],
  // Jaisalmer
  ['jaisalmer-golden-dune', 'The Golden Dune House', 'Jaisalmer', 'Heritage Haveli', 9500, 5, 2, 2],
  ['jaisalmer-sam-sand-dunes', 'Sam Sand Dunes Desert Camp', 'Jaisalmer', 'Desert Camp', 7800, 4, 2, 2],
  ['jaisalmer-fort-view-haveli', 'Jaisalmer Fort View Haveli', 'Jaisalmer', 'Heritage Home', 8200, 4, 2, 2],
  ['jaisalmer-thar-starlight', 'Thar Starlight Camp', 'Jaisalmer', 'Desert Camp', 6500, 3, 1, 1],
  ['jaisalmer-patwon-suites', 'Patwon Ki Haveli Suites', 'Jaisalmer', 'Heritage Home', 7200, 4, 2, 2],
  // North Goa
  ['goa-casa-solana', 'Casa Solana Assagao', 'North Goa', 'Private Villa', 18500, 8, 4, 4],
  ['goa-anjuna-beach-house', 'Anjuna Beach House', 'North Goa', 'Beach House', 13200, 6, 3, 3],
  ['goa-vagator-cliffside', 'Vagator Cliffside Villa', 'North Goa', 'Private Villa', 15800, 7, 3, 3],
  ['goa-siolim-garden', 'Siolim Garden Homestay', 'North Goa', 'Boutique Homestay', 6400, 4, 2, 2],
  ['goa-morjim-coastal', 'Morjim Coastal Retreat', 'North Goa', 'Beach House', 11400, 5, 2, 2],
  // Alleppey
  ['alleppey-backwater-palm', 'Backwater Palm Retreat', 'Alleppey', 'Houseboat', 15000, 4, 2, 2],
  ['alleppey-vembanad-lake', 'Vembanad Lake Villa', 'Alleppey', 'Private Villa', 16800, 8, 4, 4],
  ['alleppey-canal-homestay', 'Alleppey Canal Homestay', 'Alleppey', 'Boutique Homestay', 5800, 3, 1, 1],
  ['alleppey-punnamada-houseboat', 'Punnamada Houseboat', 'Alleppey', 'Houseboat', 14200, 4, 2, 2],
  ['alleppey-marari-beach', 'Marari Beach Cottage', 'Alleppey', 'Beach House', 9600, 5, 2, 2],
  // Munnar
  ['munnar-mistwood-estate', 'Mistwood Estate Retreat', 'Munnar', 'Plantation Cottage', 13600, 6, 3, 3],
  ['munnar-tea-trail', 'Tea Trail Mountain Cabin', 'Munnar', 'Mountain Cabin', 8900, 4, 2, 2],
  ['munnar-cloud-valley', 'Munnar Cloud Valley Homestay', 'Munnar', 'Boutique Homestay', 6200, 3, 1, 1],
  ['munnar-eravikulam-view', 'Eravikulam View Villa', 'Munnar', 'Private Villa', 14800, 7, 3, 3],
  ['munnar-kolukkumalai', 'Kolukkumalai Estate Cottage', 'Munnar', 'Plantation Cottage', 9200, 4, 2, 2],
  // Manali
  ['manali-pine-peak', 'Pine & Peak Cabin', 'Manali', 'Mountain Cabin', 9800, 6, 3, 2],
  ['manali-old-manali-riverside', 'Old Manali Riverside Retreat', 'Manali', 'Riverside Retreat', 8400, 5, 2, 2],
  ['manali-solang-chalet', 'Solang Valley Chalet', 'Manali', 'Mountain Cabin', 12400, 6, 3, 3],
  ['manali-apple-orchard', 'Manali Apple Orchard Homestay', 'Manali', 'Farmstay', 5600, 4, 2, 2],
  ['manali-beas-river-view', 'Beas River View Villa', 'Manali', 'Private Villa', 13800, 7, 3, 3],
  // Rishikesh
  ['rishikesh-ganga-riverside', 'Ganga Aarti Riverside Retreat', 'Rishikesh', 'Riverside Retreat', 7400, 5, 2, 2],
  ['rishikesh-tapovan-yoga', 'Tapovan Yoga Homestay', 'Rishikesh', 'Boutique Homestay', 5900, 3, 1, 1],
  ['rishikesh-laxman-jhula', 'Laxman Jhula Mountain Cottage', 'Rishikesh', 'Mountain Cabin', 6800, 4, 2, 2],
  ['rishikesh-forest-eco', 'Rishikesh Forest Eco Retreat', 'Rishikesh', 'Eco Retreat', 8200, 4, 2, 2],
  ['rishikesh-neelkanth-valley', 'Neelkanth Valley Villa', 'Rishikesh', 'Private Villa', 11200, 6, 3, 3],
  // Coorg
  ['coorg-cedar-valley', 'Cedar Valley Hideaway', 'Coorg', 'Plantation Cottage', 10900, 6, 3, 3],
  ['coorg-coffee-estate', 'Coorg Coffee Estate Homestay', 'Coorg', 'Farmstay', 6800, 4, 2, 2],
  ['coorg-madikeri-hill', 'Madikeri Hill View Villa', 'Coorg', 'Private Villa', 12600, 7, 3, 3],
  ['coorg-abbey-falls', 'Abbey Falls Cottage', 'Coorg', 'Mountain Cabin', 7200, 4, 2, 2],
  ['coorg-spice-garden', 'Coorg Spice Garden Retreat', 'Coorg', 'Eco Retreat', 8400, 4, 2, 2],
  // Puducherry
  ['puducherry-blue-courtyard', 'The Blue Courtyard', 'Puducherry', 'Heritage Haveli', 9800, 4, 2, 2],
  ['puducherry-white-town-villa', 'White Town French Villa', 'Puducherry', 'Private Villa', 13200, 6, 3, 3],
  ['puducherry-beach-house', 'Pondicherry Beach House', 'Puducherry', 'Beach House', 10400, 5, 2, 2],
  ['puducherry-auroville-eco', 'Auroville Eco Retreat', 'Puducherry', 'Eco Retreat', 6400, 4, 2, 2],
  ['puducherry-promenade', 'Promenade Sea View Apartment', 'Puducherry', 'Luxury Apartment', 7800, 3, 1, 1],
  // Shillong
  ['shillong-pine-hill', 'Shillong Pine Hill Cottage', 'Shillong', 'Mountain Cabin', 7600, 4, 2, 2],
  ['shillong-cherrapunji-cloud', 'Cherrapunji Cloud Retreat', 'Shillong', 'Eco Retreat', 8200, 4, 2, 2],
  ['shillong-lake-view', 'Shillong Lake View Homestay', 'Shillong', 'Boutique Homestay', 5800, 3, 1, 1],
  ['shillong-mawlynnong-forest', 'Mawlynnong Forest Cabin', 'Shillong', 'Eco Retreat', 6400, 4, 2, 2],
  ['shillong-valley-villa', 'Shillong Valley Villa', 'Shillong', 'Private Villa', 11800, 6, 3, 3],
  // Srinagar
  ['srinagar-dal-lake-houseboat', 'Dal Lake Houseboat', 'Srinagar', 'Houseboat', 14800, 4, 2, 2],
  ['srinagar-cedar-lodge', 'Kashmiri Cedar Lodge', 'Srinagar', 'Mountain Cabin', 9400, 4, 2, 2],
  ['srinagar-gulmarg-view', 'Gulmarg View Villa', 'Srinagar', 'Private Villa', 16200, 7, 3, 3],
  ['srinagar-garden-retreat', 'Srinagar Garden Retreat', 'Srinagar', 'Boutique Homestay', 7200, 4, 2, 2],
  ['srinagar-pahalgam-riverside', 'Pahalgam Riverside Cottage', 'Srinagar', 'Riverside Retreat', 8800, 4, 2, 2],
];

function main() {
  const out = [];
  let idx = 0;
  for (const [id, name, dest, type, price, guests, beds, baths] of SEEDS) {
    const d = DEST[dest];
    const city = dest === 'North Goa' ? 'Assagao' : dest; // simplified
    const localityMap = {
      Udaipur: 'Old City, Udaipur', Jaipur: 'Pink City, Jaipur', Jaisalmer: 'Fort Area, Jaisalmer',
      'North Goa': 'Assagao, North Goa', Alleppey: 'Punnamada, Alleppey', Munnar: 'Chithirapuram, Munnar',
      Manali: 'Old Manali, Manali', Rishikesh: 'Tapovan, Rishikesh', Coorg: 'Madikeri, Coorg',
      Puducherry: 'White Town, Puducherry', Shillong: 'Laitumkhrah, Shillong', Srinagar: 'Dal Lake, Srinagar',
    };
    const locality = localityMap[dest];
    const amenities = AMENITY_SETS[type] || AMENITY_SETS['Boutique Homestay'];
    const host = HOSTS[idx % HOSTS.length];
    const imageNum = (idx % 28) + 1;
    const images = [`/images/properties/p${String(imageNum).padStart(2, '0')}-1.jpg`];
    const property = {
      id,
      slug: id,
      title: name,
      name,
      tagline: `A ${type.toLowerCase()} in ${dest}.`,
      city,
      state: d.state,
      locality,
      destination: dest,
      collection: dest === 'Udaipur' || dest === 'Jaipur' || dest === 'Jaisalmer' ? 'Heritage' : dest === 'North Goa' || dest === 'Puducherry' ? 'Beach' : dest === 'Alleppey' ? 'Backwaters' : 'Hills',
      type,
      propertyType: type,
      price,
      pricePerNight: price,
      cleaningFee: Math.round(price * 0.12),
      additionalGuestFee: 800,
      rating: 4.7 + (idx % 5) * 0.05,
      reviewCount: 10 + (idx % 40),
      guests,
      maxGuests: guests,
      bedrooms: beds,
      beds,
      baths,
      bathrooms: baths,
      badge: idx % 3 === 0 ? 'New' : null,
      featuredRank: null,
      featured: false,
      images,
      amenities,
      highlightKeys: amenities.slice(0, 3),
      host: { name: host, since: 2018 + (idx % 5), responseRate: '99%', responseTime: 'within an hour' },
      description: [
        `${name} is a ${type.toLowerCase()} in ${dest}, ${d.state}.`,
        `A demo listing for the Elsewhere India-first marketplace. Marked as SAMPLE LISTING.`,
      ],
      nearby: [{ name: dest, distance: 'Nearby' }],
      reviewIds: [],
      hostName: host,
      hostSince: 2018 + (idx % 5),
      status: 'Published',
      ownerUserId: '',
      ownerEmail: '',
      createdAt: new Date().toISOString(),
      dateAdded: '2026-01-01',
      address: `${locality}, ${dest}, ${d.state}, India`,
      postalCode: '',
      country: 'India',
      checkInTime: '2:00 pm',
      checkOutTime: '11:00 am',
      sampleListing: true,
      verificationStatus: 'Pending',
      lat: d.lat,
      lon: d.lon,
    };
    out.push(property);
    idx++;
  }

  const header = `// Curated Indian property catalogue for Elsewhere. All records are SAMPLE LISTINGS (demo data).\n// Prices are in INR per night.\n\nconst properties = ${JSON.stringify(out, null, 2)};\n\nexport default properties;\n\nexport const getPropertyBySlug = (slug) => properties.find((p) => p.slug === slug);\n\nexport const getPropertyById = (id) => properties.find((p) => p.id === id);\n\nconst matchesDestination = (property, destination) =>\n  property.destination.toLowerCase() === String(destination || '').toLowerCase();\n\nexport const countByDestination = (destination) =>\n  properties.filter((property) => matchesDestination(property, destination)).length;\n\nexport const priceFromDestination = (destination) => {\n  const prices = properties\n    .filter((property) => matchesDestination(property, destination))\n    .map((property) => property.pricePerNight);\n  return prices.length ? Math.min(...prices) : null;\n};\n\nexport const getFeaturedProperties = () =>\n  properties\n    .filter((p) => p.featuredRank)\n    .sort((a, b) => a.featuredRank - b.featuredRank);\n\nconst normalizePlace = (value) => String(value || '').trim().toLowerCase();\n\nexport const getSimilarProperties = (property, limit = 4) => {\n  if (!property) return [];\n  const price = property.pricePerNight || property.price || 0;\n\n  return properties\n    .filter((p) => p.id !== property.id)\n    .map((p) => {\n      let score = 0;\n      const sameCity = normalizePlace(p.city) === normalizePlace(property.city);\n      const sameDestination =\n        normalizePlace(p.destination) === normalizePlace(property.destination);\n      if (sameCity || sameDestination) score += 10;\n      else if (normalizePlace(p.state) === normalizePlace(property.state)) score += 4;\n\n      if (p.propertyType === property.propertyType) score += 5;\n      if (p.collection === property.collection) score += 2;\n      if (p.state === property.state) score += 1;\n\n      const otherPrice = p.pricePerNight || p.price || 0;\n      if (price && otherPrice) {\n        const gap = Math.abs(otherPrice - price) / price;\n        if (gap <= 0.3) score += 3;\n        else if (gap <= 0.6) score += 1.5;\n      }\n      return { property: p, score };\n    })\n    .sort(\n      (a, b) =>\n        b.score - a.score ||\n        b.property.rating - a.property.rating ||\n        b.property.reviewCount - a.property.reviewCount\n    )\n    .slice(0, limit)\n    .map((entry) => entry.property);\n};\n`;

  fs.writeFileSync(path.join(__dirname, '..', 'src', 'data', 'properties.js'), header);
  console.log('wrote properties.js with', out.length, 'records');
}

main();