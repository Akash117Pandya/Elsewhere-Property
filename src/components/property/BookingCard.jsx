import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BadgeCheck,
  CalendarDays,
  ChevronDown,
  Info,
  MessageCircle,
  Moon,
  Star,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { calculatePricing } from '../../utils/pricing';
import { formatINR, pluralize } from '../../utils/format';
import {
  addDays,
  formatFullDate,
  isPastDate,
  isValidStayRange,
  nightsBetween,
  todayISO,
} from '../../utils/dates';

const LABEL =
  'tw-flex tw-items-center tw-gap-1.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-forest';
const INPUT =
  'tw-mt-2 tw-w-full tw-min-w-0 tw-rounded-xl tw-border tw-border-line-strong tw-bg-white tw-px-3 tw-py-2.5 tw-text-sm tw-font-semibold tw-text-charcoal tw-outline-none tw-transition-colors focus:tw-border-forest';

export default function BookingCard({ property, initialTrip }) {
  const today = todayISO();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const seedValid = isValidStayRange(initialTrip?.checkIn, initialTrip?.checkOut);
  const seedCheckIn = seedValid && !isPastDate(initialTrip.checkIn) ? initialTrip.checkIn : '';
  const seedCheckOut = seedCheckIn ? initialTrip.checkOut : '';
  const seedGuests = Math.min(Math.max(Number(initialTrip?.guests) || 2, 1), property.guests);

  const [checkIn, setCheckIn] = useState(seedCheckIn);
  const [checkOut, setCheckOut] = useState(seedCheckOut);
  const [guests, setGuests] = useState(seedGuests);
  const [error, setError] = useState('');

  const nights = nightsBetween(checkIn, checkOut);
  const rangeValid = nights > 0 && Boolean(checkIn) && !isPastDate(checkIn);
  const pricing = calculatePricing(property, rangeValid ? nights : 0, { guests });

  const freeCancelDate = checkIn ? addDays(checkIn, -7) : '';
  const freeCancelCopy =
    freeCancelDate && freeCancelDate >= today
      ? `Free cancellation until ${formatFullDate(freeCancelDate)}`
      : 'Free cancellation within 24 hours of booking';

  const handleCheckIn = (value) => {
    setCheckIn(value);
    setError('');
    if (checkOut && value && nightsBetween(value, checkOut) <= 0) setCheckOut('');
  };

  const handleCheckOut = (value) => {
    setError('');
    if (!value) {
      setCheckOut('');
      return;
    }
    if (checkIn && nightsBetween(checkIn, value) <= 0) {
      setError('Check-out must be after check-in.');
      return;
    }
    setCheckOut(value);
  };

  const validate = () => {
    if (isPastDate(checkIn)) return 'Check-in cannot be in the past.';
    if (!checkIn || !checkOut) return 'Choose your check-in and check-out dates first.';
    if (nights <= 0) return 'Check-out must be after check-in.';
    if (guests < 1) return 'Add at least one guest.';
    if (guests > property.guests) {
      return `This home welcomes up to ${property.guests} guests.`;
    }
    return '';
  };

  const handleReserve = () => {
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    setError('');

    const params = new URLSearchParams({
      checkin: checkIn,
      checkout: checkOut,
      guests: String(guests),
    });
    const bookingPath = `/booking/${property.id}?${params.toString()}`;

    if (!isAuthenticated) {
      showToast('Log in to reserve your stay.', 'info');
      navigate('/login', {
        state: { from: bookingPath, intent: 'reserve' },
      });
      return;
    }

    navigate(bookingPath);
  };

  return (
    <aside
      id="booking"
      aria-label="Reserve this stay"
      className="tw-scroll-mt-28 lg:tw-sticky lg:tw-top-24"
    >
      <div className="glass-strong tw-rounded-[28px] tw-p-5 sm:tw-p-6">
        <div className="tw-flex tw-flex-wrap tw-items-end tw-justify-between tw-gap-3">
          <p className="tw-flex tw-items-baseline tw-gap-1.5">
            <strong className="tw-font-sans tw-text-[2rem] tw-font-bold tw-leading-none tw-tracking-[-0.04em] tw-text-charcoal">
              {formatINR(property.price)}
            </strong>
            <span className="tw-text-sm tw-text-muted">/ night</span>
          </p>
          <span className="tw-inline-flex tw-items-center tw-gap-1 tw-text-sm tw-font-bold tw-text-charcoal">
            <Star size={14} fill="currentColor" className="tw-text-gold" aria-hidden="true" />
            {property.rating.toFixed(2)}
            <span className="tw-text-xs tw-font-medium tw-text-muted">
              ({property.reviewCount})
            </span>
          </span>
        </div>

        <div className="tw-mt-5 tw-grid tw-grid-cols-2 tw-gap-3">
          <div>
            <label htmlFor="booking-checkin" className={LABEL}>
              Check-in
            </label>
            <input
              id="booking-checkin"
              type="date"
              className={INPUT}
              min={today}
              value={checkIn}
              onChange={(event) => handleCheckIn(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="booking-checkout" className={LABEL}>
              Check-out
            </label>
            <input
              id="booking-checkout"
              type="date"
              className={INPUT}
              min={checkIn ? addDays(checkIn, 1) : addDays(today, 1)}
              value={checkOut}
              onChange={(event) => handleCheckOut(event.target.value)}
            />
          </div>
        </div>

        <div className="tw-mt-3">
          <label htmlFor="booking-guests" className={LABEL}>
            Guests
          </label>
          <div className="tw-relative">
            <select
              id="booking-guests"
              className={`${INPUT} tw-cursor-pointer tw-appearance-none tw-pr-10`}
              value={guests}
              onChange={(event) => setGuests(Number(event.target.value))}
            >
              {Array.from({ length: property.guests }, (_, i) => i + 1).map((count) => (
                <option key={count} value={count}>
                  {pluralize(count, 'guest')}
                  {count === property.guests ? ' (maximum)' : ''}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="tw-pointer-events-none tw-absolute tw-right-3.5 tw-top-1/2 tw-mt-1 -tw-translate-y-1/2 tw-text-muted"
              aria-hidden="true"
            />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="tw-mt-3 tw-rounded-xl tw-border tw-border-danger/20 tw-bg-danger/5 tw-px-3 tw-py-2.5 tw-text-xs tw-font-semibold tw-leading-relaxed tw-text-danger"
          >
            {error}
          </p>
        )}

        <div className="tw-mt-5 tw-flex tw-items-center tw-justify-between tw-gap-3 tw-rounded-2xl tw-bg-forest-soft tw-px-4 tw-py-3">
          <span className="tw-flex tw-items-center tw-gap-2 tw-text-sm tw-font-semibold tw-text-forest-deep">
            <Moon size={15} aria-hidden="true" />
            Number of nights
          </span>
          <span className="tw-text-sm tw-font-bold tw-text-forest-deep">
            {rangeValid ? nights : '—'}
          </span>
        </div>

        {rangeValid ? (
          <>
            <dl className="tw-mt-4 tw-space-y-3 tw-text-sm" aria-label="Price breakdown">
              <div className="tw-flex tw-items-start tw-justify-between tw-gap-3">
                <dt className="tw-text-muted">
                  {formatINR(property.price)} × {pluralize(nights, 'night')}
                </dt>
                <dd className="tw-font-semibold tw-text-charcoal">
                  {formatINR(pricing.stayTotal)}
                </dd>
              </div>
              <div className="tw-flex tw-items-start tw-justify-between tw-gap-3">
                <dt className="tw-text-muted">Cleaning fee</dt>
                <dd className="tw-font-semibold tw-text-charcoal">
                  {formatINR(pricing.cleaningFee)}
                </dd>
              </div>
              <div className="tw-flex tw-items-start tw-justify-between tw-gap-3">
                <dt className="tw-text-muted">Service fee</dt>
                <dd className="tw-font-semibold tw-text-charcoal">
                  {formatINR(pricing.serviceFee)}
                </dd>
              </div>
              <div className="tw-flex tw-items-start tw-justify-between tw-gap-3">
                <dt className="tw-text-muted">Taxes (GST 12%)</dt>
                <dd className="tw-font-semibold tw-text-charcoal">
                  {formatINR(pricing.taxes)}
                </dd>
              </div>
              <div className="tw-flex tw-items-start tw-justify-between tw-gap-3 tw-border-t tw-border-line tw-pt-3">
                <dt className="tw-text-base tw-font-bold tw-text-charcoal">Estimated total</dt>
                <dd className="tw-text-base tw-font-bold tw-text-charcoal">
                  {formatINR(pricing.total)}
                </dd>
              </div>
            </dl>
            <p className="tw-mt-4 tw-flex tw-items-start tw-gap-2 tw-text-xs tw-leading-relaxed tw-text-forest">
              <BadgeCheck size={15} className="tw-mt-0.5 tw-shrink-0" aria-hidden="true" />
              {freeCancelCopy}
            </p>
          </>
        ) : (
          <p className="tw-mt-4 tw-flex tw-items-start tw-gap-2 tw-text-xs tw-leading-relaxed tw-text-muted">
            <CalendarDays size={15} className="tw-mt-0.5 tw-shrink-0" aria-hidden="true" />
            Add your dates to see the full price, including fees and taxes.
          </p>
        )}

        <button
          type="button"
          onClick={handleReserve}
          className="tw-mt-5 tw-flex tw-w-full tw-items-center tw-justify-center tw-gap-2 tw-rounded-2xl tw-bg-forest tw-px-5 tw-py-3.5 tw-text-sm tw-font-bold tw-text-white tw-shadow-soft tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-shadow-card focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-2 focus-visible:tw-outline-clay-deep"
        >
          {rangeValid ? `Reserve · ${formatINR(pricing.total)}` : 'Reserve'}
        </button>

        <p className="tw-mt-3 tw-flex tw-items-start tw-justify-center tw-gap-1.5 tw-text-center tw-text-xs tw-leading-relaxed tw-text-muted">
          <Info size={13} className="tw-mt-0.5 tw-shrink-0" aria-hidden="true" />
          You won’t be charged yet. This is a demo checkout.
        </p>

        <p className="tw-mt-4 tw-flex tw-items-center tw-justify-center tw-gap-2 tw-border-t tw-border-line tw-pt-4 tw-text-xs tw-text-muted">
          <MessageCircle size={14} className="tw-shrink-0" aria-hidden="true" />
          <span>
            Questions about this home?{' '}
            <Link to="/contact" className="tw-font-bold tw-text-forest hover:tw-text-clay-deep">
              Talk to a real person
            </Link>
          </span>
        </p>
      </div>
    </aside>
  );
}
