import { getPropertyById, getPropertyBySlug } from '../services/propertyCatalog';
import { calculatePricing, makeBookingReference } from './pricing';
import { isPastDate, nightsBetween, todayISO } from './dates';

/**
 * Booking business logic: pricing, validation, record creation and display
 * helpers. Kept free of React so the same functions can move to a FastAPI
 * client later without touching the UI.
 */

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const PAYMENT_METHODS = [
  {
    id: 'upi',
    label: 'UPI',
    description: 'Pay with any UPI app',
    note: 'A demo UPI request is simulated. No UPI ID is needed or stored.',
  },
  {
    id: 'credit-card',
    label: 'Credit Card',
    description: 'Visa, Mastercard, Amex',
    note: 'No card number, expiry date or CVV is collected or stored in this demo.',
  },
  {
    id: 'debit-card',
    label: 'Debit Card',
    description: 'All major banks',
    note: 'No card number, expiry date or PIN is collected or stored in this demo.',
  },
  {
    id: 'netbanking',
    label: 'Net Banking',
    description: 'Pay from your bank account',
    note: 'No bank login or account details are needed or stored in this demo.',
  },
];

export const COUNTRIES = [
  'India',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Singapore',
  'United Arab Emirates',
  'Germany',
  'France',
  'Japan',
  'Other',
];

export const getPaymentMethod = (idOrLabel) =>
  PAYMENT_METHODS.find(
    (method) => method.id === idOrLabel || method.label === idOrLabel
  ) || null;

/** Full price breakdown for a stay, using the same rules as the property page. */
export function computeBookingPricing(property, nights) {
  const safeNights = Math.max(0, Math.floor(Number(nights) || 0));
  const base = calculatePricing(property, safeNights);
  return {
    pricePerNight: Number(property?.price) || 0,
    nights: safeNights,
    subtotal: base.stayTotal,
    cleaningFee: base.cleaningFee,
    serviceFee: base.serviceFee,
    taxes: base.taxes,
    totalAmount: base.total,
  };
}

/** Validate step one: dates and guest count. */
export function validateReservation({ checkIn, checkOut, guests }, property) {
  const errors = {};

  if (!checkIn) {
    errors.checkIn = 'Choose a check-in date.';
  } else if (isPastDate(checkIn)) {
    errors.checkIn = 'Check-in cannot be in the past.';
  }

  if (!checkOut) {
    errors.checkOut = 'Choose a check-out date.';
  } else if (checkIn && nightsBetween(checkIn, checkOut) <= 0) {
    errors.checkOut = 'Check-out must be after check-in.';
  }

  const count = Number(guests);
  if (!Number.isFinite(count) || count < 1) {
    errors.guests = 'Add at least one guest.';
  } else if (count > property.guests) {
    errors.guests = `This home welcomes up to ${property.guests} guests.`;
  }

  return errors;
}

/** Validate step two: guest information. */
export function validateGuestDetails(details, property) {
  const errors = {};
  const fullName = String(details.fullName || '').trim();
  const email = String(details.email || '').trim();
  const phoneDigits = String(details.phone || '').replace(/\D/g, '');
  const adults = Number(details.adults);
  const children = Number(details.children);

  if (fullName.length < 2) {
    errors.fullName = 'Enter your full name.';
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    errors.phone = 'Enter a valid phone number with 10 to 13 digits.';
  }
  if (!details.country) {
    errors.country = 'Select your country.';
  }
  if (!Number.isInteger(adults) || adults < 1) {
    errors.adults = 'At least one adult is required.';
  } else if (adults > property.guests) {
    errors.adults = `This home welcomes up to ${property.guests} guests.`;
  }
  if (!Number.isInteger(children) || children < 0) {
    errors.children = 'Enter the number of children (0 or more).';
  } else if (
    !errors.adults &&
    Number.isInteger(adults) &&
    adults + children > property.guests
  ) {
    errors.guests = `This home welcomes up to ${property.guests} guests in total.`;
  }
  if (String(details.specialRequests || '').length > 500) {
    errors.specialRequests = 'Keep special requests under 500 characters.';
  }

  return errors;
}

/** Keep the adults/children split equal to the total guest count. */
export function syncGuestSplit(details, totalGuests) {
  const total = Math.max(1, Math.min(Math.floor(Number(totalGuests) || 1), 50));
  const currentAdults = Math.max(1, Number(details.adults) || 1);
  const currentChildren = Math.max(0, Number(details.children) || 0);
  if (currentAdults + currentChildren === total) return details;

  const children = Math.min(currentChildren, Math.max(0, total - 1));
  const adults = Math.max(1, total - children);
  return { ...details, adults, children };
}

export function normalizeGuestDetails(details = {}) {
  return {
    fullName: String(details.fullName || '').trim(),
    email: String(details.email || '').trim(),
    phone: String(details.phone || '').trim(),
    country: String(details.country || '').trim(),
    adults: Number(details.adults) || 0,
    children: Number(details.children) || 0,
    specialRequests: String(details.specialRequests || '').trim(),
  };
}

/**
 * Build a complete booking record (the centralized booking data model).
 * Legacy alias fields are included so the older profile trips view keeps working.
 */
export function buildBookingRecord({
  bookingId,
  property,
  checkIn,
  checkOut,
  guestDetails,
  paymentMethod,
  userEmail = '',
}) {
  const guests = normalizeGuestDetails(guestDetails);
  const numberOfGuests = Math.max(1, guests.adults + guests.children);
  const numberOfNights = Math.max(0, nightsBetween(checkIn, checkOut));
  const pricing = computeBookingPricing(property, numberOfNights);
  const method = getPaymentMethod(paymentMethod) || PAYMENT_METHODS[0];
  const id = bookingId || makeBookingReference();
  const createdAt = new Date().toISOString();

  return {
    bookingId: id,
    id,
    propertyId: property.id,
    propertySlug: property.slug,
    guestDetails: guests,
    checkIn,
    checkOut,
    numberOfGuests,
    numberOfNights,
    pricePerNight: pricing.pricePerNight,
    subtotal: pricing.subtotal,
    cleaningFee: pricing.cleaningFee,
    serviceFee: pricing.serviceFee,
    taxes: pricing.taxes,
    totalAmount: pricing.totalAmount,
    paymentMethod: method.label,
    paymentMethodId: method.id,
    paymentStatus: 'paid',
    paymentMode: 'demo',
    bookingStatus: 'confirmed',
    createdAt,
    userEmail: userEmail || guests.email,

    // Property snapshot for stable display after later data changes.
    title: property.title,
    image: property.images?.[0] || '',
    locality: property.locality,
    city: property.city,
    state: property.state,
    destination: property.destination,
    propertyType: property.type,
    hostName: property.host?.name || 'Elsewhere Host',
    checkInTime: property.checkInTime || '',
    checkOutTime: property.checkOutTime || '',

    // Legacy aliases used by the older profile trips view.
    guests: numberOfGuests,
    nights: numberOfNights,
    nightlyPrice: pricing.pricePerNight,
    total: pricing.totalAmount,
    status: 'confirmed',
  };
}

/** Accept both new records and older saved bookings, and return one full shape. */
export function normalizeBooking(record = {}) {
  const property =
    getPropertyById(record.propertyId) ||
    getPropertyBySlug(record.propertySlug) ||
    null;

  const bookingId = record.bookingId || record.id || '';
  const checkIn = record.checkIn || '';
  const checkOut = record.checkOut || '';
  const numberOfNights = Math.max(
    0,
    Number(record.numberOfNights ?? record.nights ?? nightsBetween(checkIn, checkOut)) || 0
  );
  const guestDetailsRaw = record.guestDetails || {};
  const fallbackGuests = Number(record.numberOfGuests ?? record.guests) || 0;
  const adults =
    Number(guestDetailsRaw.adults) ||
    fallbackGuests ||
    Math.max(1, (Number(guestDetailsRaw.children) || 0) + 1);
  const children = Number(guestDetailsRaw.children) || 0;
  const numberOfGuests = Math.max(
    1,
    Number(record.numberOfGuests ?? record.guests ?? adults + children) || adults + children
  );

  const pricePerNight = Number(record.pricePerNight ?? record.nightlyPrice ?? property?.price) || 0;
  const fallbackPricing = calculatePricing(
    { price: pricePerNight, cleaningFee: property?.cleaningFee ?? 0 },
    numberOfNights
  );
  const subtotal = Number(record.subtotal ?? fallbackPricing.stayTotal) || 0;
  const cleaningFee = Number(record.cleaningFee ?? fallbackPricing.cleaningFee) || 0;
  const serviceFee = Number(record.serviceFee ?? fallbackPricing.serviceFee) || 0;
  const taxes = Number(record.taxes ?? fallbackPricing.taxes) || 0;
  const totalAmount =
    Number(record.totalAmount ?? record.total ?? subtotal + cleaningFee + serviceFee + taxes) || 0;

  const bookingStatus =
    (record.bookingStatus || record.status) === 'cancelled' ? 'cancelled' : 'confirmed';

  const guestDetails = {
    fullName:
      guestDetailsRaw.fullName ||
      record.guestName ||
      (record.userEmail ? String(record.userEmail).split('@')[0] : 'Guest'),
    email: guestDetailsRaw.email || record.userEmail || '',
    phone: guestDetailsRaw.phone || '',
    country: guestDetailsRaw.country || '',
    adults,
    children,
    specialRequests: guestDetailsRaw.specialRequests || '',
  };

  return {
    ...record,
    bookingId,
    id: record.id || bookingId,
    propertyId: record.propertyId || property?.id || record.propertySlug || '',
    propertySlug: record.propertySlug || property?.slug || '',
    guestDetails,
    checkIn,
    checkOut,
    numberOfGuests,
    numberOfNights,
    pricePerNight,
    subtotal,
    cleaningFee,
    serviceFee,
    taxes,
    totalAmount,
    paymentMethod: record.paymentMethod || 'Demo booking',
    paymentMethodId: record.paymentMethodId || '',
    paymentStatus: record.paymentStatus || 'demo',
    paymentMode: record.paymentMode || 'demo',
    bookingStatus,
    createdAt: record.createdAt || new Date().toISOString(),
    userEmail: record.userEmail || guestDetails.email || '',
    title: record.title || property?.title || 'Elsewhere stay',
    image: record.image || property?.images?.[0] || '',
    locality: record.locality || property?.locality || '',
    city: record.city || property?.city || property?.destination || '',
    state: record.state || property?.state || '',
    destination: record.destination || property?.destination || record.city || '',
    propertyType: record.propertyType || property?.type || '',
    hostName: record.hostName || property?.host?.name || 'Elsewhere Host',
    checkInTime: record.checkInTime || property?.checkInTime || '',
    checkOutTime: record.checkOutTime || property?.checkOutTime || '',
    guests: numberOfGuests,
    nights: numberOfNights,
    nightlyPrice: pricePerNight,
    total: totalAmount,
    status: bookingStatus,
  };
}

/** upcoming | completed | cancelled — derived from dates and status. */
export function getStayPhase(booking, today = todayISO()) {
  if (!booking) return 'upcoming';
  if (booking.bookingStatus === 'cancelled') return 'cancelled';
  if (booking.checkOut && booking.checkOut < today) return 'completed';
  return 'upcoming';
}

export function getBookingStatusLabel(booking) {
  const phase = getStayPhase(booking);
  if (phase === 'cancelled') return 'Cancelled';
  if (phase === 'completed') return 'Completed';
  return 'Confirmed';
}

export function getPaymentStatusLabel(booking) {
  if (booking?.paymentStatus === 'paid') return 'Paid (demo)';
  if (booking?.paymentStatus === 'pending') return 'Pending';
  if (booking?.paymentStatus === 'failed') return 'Failed';
  return 'Recorded (demo)';
}

/** "Chithirapuram, Munnar, Kerala" with duplicate place names removed. */
export function getBookingLocation(booking) {
  if (!booking) return '';
  const locality = booking.locality || '';
  const city = booking.city || '';
  const state = booking.state || '';
  const parts = [locality];

  if (city && !(locality && locality.toLowerCase().includes(city.toLowerCase()))) {
    parts.push(city);
  }
  if (state && !(city && city.toLowerCase().includes(state.toLowerCase()))) {
    parts.push(state);
  }
  return parts.filter(Boolean).join(', ');
}

export function getBookingPricing(booking) {
  return {
    pricePerNight: booking.pricePerNight,
    nights: booking.numberOfNights,
    subtotal: booking.subtotal,
    cleaningFee: booking.cleaningFee,
    serviceFee: booking.serviceFee,
    taxes: booking.taxes,
    totalAmount: booking.totalAmount,
  };
}

export function formatBookingDateTime(iso) {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}
