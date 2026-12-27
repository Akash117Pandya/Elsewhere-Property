export const SERVICE_FEE_RATE = 0.05;
export const GST_RATE = 0.12;
export const PROMO_CODES = {
  STAY10: 0.10,
  WELCOME5: 0.05,
};

export function getNightlyRate(property, options = {}) {
  let rate = property.price;
  const date = options.checkIn ? new Date(options.checkIn) : null;
  if (date && !Number.isNaN(date.getTime())) {
    const day = date.getDay();
    if (day === 5 || day === 6) rate = Math.round(rate * 1.12); // weekend
    const month = date.getMonth();
    if ([11, 0, 4, 5].includes(month)) rate = Math.round(rate * 1.15); // peak season
  }
  return rate;
}

export function calculatePricing(property, nights, options = {}) {
  const safeNights = Math.max(0, Number(nights) || 0);
  const nightlyRate = getNightlyRate(property, options);
  const stayTotal = nightlyRate * safeNights;
  const extraGuests = Math.max(0, (options.guests || 1) - 2);
  const extraGuestCharge = extraGuests * 500 * safeNights;
  const cleaningFee = safeNights > 0 ? (property.cleaningFee || 0) : 0;
  const serviceFee = Math.round(stayTotal * SERVICE_FEE_RATE);
  const promoRate = PROMO_CODES[options.promoCode] || 0;
  const discount = Math.round((stayTotal + extraGuestCharge) * promoRate);
  const taxable = stayTotal + extraGuestCharge + cleaningFee + serviceFee - discount;
  const taxes = Math.round(taxable * GST_RATE);
  const total = taxable + taxes;
  return {
    nightlyRate,
    stayTotal,
    extraGuestCharge,
    cleaningFee,
    serviceFee,
    discount,
    taxes,
    total,
    nights: safeNights,
  };
}

export function calculateCancellationFee(booking, daysBeforeCheckIn) {
  if (daysBeforeCheckIn >= 7) return 0;
  if (daysBeforeCheckIn >= 2) return Math.round((booking.totalAmount || 0) * 0.5);
  return booking.totalAmount || 0;
}

export const makeBookingReference = () => {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `SS-${code}`;
};