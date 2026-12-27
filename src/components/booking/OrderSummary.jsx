import { CalendarDays, MapPin, Moon, Star, Users } from 'lucide-react';
import PriceBreakdown from './PriceBreakdown';
import { computeBookingPricing } from '../../utils/booking';
import { formatFullDate, nightsBetween } from '../../utils/dates';
import { formatINR, pluralize } from '../../utils/format';

/** Sticky stay and price summary shown beside the booking steps. */
export default function OrderSummary({ property, checkIn, checkOut, guests }) {
  const nights = Math.max(0, nightsBetween(checkIn, checkOut));
  const hasNights = Boolean(checkIn && checkOut) && nights > 0;
  const pricing = computeBookingPricing(property, hasNights ? nights : 0);
  const location = property.locality
    .toLowerCase()
    .includes(property.city.toLowerCase())
    ? `${property.locality}, ${property.state}`
    : `${property.locality}, ${property.city}, ${property.state}`;

  return (
    <aside
      aria-label="Booking summary"
      className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-4 tw-shadow-soft sm:tw-p-5"
    >
      <div className="tw-relative tw-aspect-[16/10] tw-overflow-hidden tw-rounded-[20px] tw-bg-sand">
        <img
          src={property.images[0]}
          alt={`${property.title} — ${property.tagline}`}
          className="tw-h-full tw-w-full tw-object-cover"
        />
        <span className="tw-absolute tw-left-3 tw-top-3 tw-rounded-full tw-border tw-border-white/60 tw-bg-cream/95 tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-forest">
          {property.type}
        </span>
      </div>

      <div className="tw-mt-4">
        <div className="tw-flex tw-items-start tw-justify-between tw-gap-3">
          <h2 className="tw-font-sans tw-text-xl tw-font-semibold tw-leading-tight tw-tracking-[-0.03em] tw-text-charcoal">
            {property.title}
          </h2>
          <span className="tw-inline-flex tw-shrink-0 tw-items-center tw-gap-1 tw-rounded-full tw-bg-shell tw-px-2.5 tw-py-1 tw-text-xs tw-font-bold tw-text-charcoal">
            <Star size={12} fill="currentColor" className="tw-text-gold" aria-hidden="true" />
            {property.rating.toFixed(2)}
          </span>
        </div>
        <p className="tw-mt-1.5 tw-flex tw-items-start tw-gap-1.5 tw-text-xs tw-leading-relaxed tw-text-muted">
          <MapPin size={13} className="tw-mt-0.5 tw-shrink-0 tw-text-clay" aria-hidden="true" />
          {location}
        </p>
      </div>

      <dl className="tw-mt-4 tw-grid tw-grid-cols-2 tw-gap-2 tw-text-xs">
        <div className="tw-rounded-2xl tw-bg-shell tw-p-3">
          <dt className="tw-flex tw-items-center tw-gap-1.5 tw-font-semibold tw-text-muted">
            <CalendarDays size={13} aria-hidden="true" /> Check-in
          </dt>
          <dd className="tw-mt-1 tw-font-bold tw-leading-snug tw-text-charcoal">
            {checkIn ? formatFullDate(checkIn) : 'Not set'}
          </dd>
        </div>
        <div className="tw-rounded-2xl tw-bg-shell tw-p-3">
          <dt className="tw-flex tw-items-center tw-gap-1.5 tw-font-semibold tw-text-muted">
            <CalendarDays size={13} aria-hidden="true" /> Check-out
          </dt>
          <dd className="tw-mt-1 tw-font-bold tw-leading-snug tw-text-charcoal">
            {checkOut ? formatFullDate(checkOut) : 'Not set'}
          </dd>
        </div>
        <div className="tw-rounded-2xl tw-bg-shell tw-p-3">
          <dt className="tw-flex tw-items-center tw-gap-1.5 tw-font-semibold tw-text-muted">
            <Users size={13} aria-hidden="true" /> Guests
          </dt>
          <dd className="tw-mt-1 tw-font-bold tw-text-charcoal">
            {guests ? pluralize(guests, 'guest') : 'Not set'}
          </dd>
        </div>
        <div className="tw-rounded-2xl tw-bg-shell tw-p-3">
          <dt className="tw-flex tw-items-center tw-gap-1.5 tw-font-semibold tw-text-muted">
            <Moon size={13} aria-hidden="true" /> Nights
          </dt>
          <dd className="tw-mt-1 tw-font-bold tw-text-charcoal">
            {hasNights ? nights : '—'}
          </dd>
        </div>
      </dl>

      <div className="tw-mt-5 tw-border-t tw-border-line tw-pt-4">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-clay-deep">
          Price breakdown
        </p>
        <PriceBreakdown pricing={pricing} hasNights={hasNights} className="tw-mt-3" />
        {!hasNights && (
          <p className="tw-mt-3 tw-text-xs tw-leading-relaxed tw-text-muted">
            Add valid dates to see your total.
          </p>
        )}
      </div>

      {hasNights && (
        <p className="tw-mt-4 tw-rounded-2xl tw-bg-forest-soft tw-px-3.5 tw-py-2.5 tw-text-xs tw-leading-relaxed tw-text-forest-deep">
          Total for {pluralize(nights, 'night')}:{' '}
          <strong className="tw-font-bold">{formatINR(pricing.totalAmount)}</strong>
        </p>
      )}
    </aside>
  );
}
