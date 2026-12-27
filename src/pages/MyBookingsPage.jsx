import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  Wallet,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import {
  getBookingLocation,
  getBookingStatusLabel,
  getStayPhase,
} from '../utils/booking';
import { formatDateRange } from '../utils/dates';
import { formatINR, pluralize } from '../utils/format';

const TABS = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
];

const STATUS_STYLES = {
  upcoming: 'tw-border-forest-line tw-bg-forest-soft tw-text-forest',
  completed: 'tw-border-clay/25 tw-bg-clay-soft tw-text-clay-deep',
  cancelled: 'tw-border-danger/20 tw-bg-danger/5 tw-text-danger',
};

const EMPTY_COPY = {
  upcoming: {
    title: 'No upcoming stays yet.',
    text: 'Your next trip will appear here with dates, guests and booking reference.',
  },
  completed: {
    title: 'No completed stays yet.',
    text: 'When a trip ends, it moves here so you can look back on it.',
  },
  cancelled: {
    title: 'No cancelled bookings.',
    text: 'Any booking you cancel in the demo will be listed here.',
  },
};

export default function MyBookingsPage() {
  usePageTitle('My Bookings');
  const { user } = useAuth();
  const { getBookingsFor } = useBookings();
  const [searchParams, setSearchParams] = useSearchParams();

  if (!user) return null;

  const requestedTab = searchParams.get('tab');
  const activeTab = TABS.some((tab) => tab.id === requestedTab) ? requestedTab : 'upcoming';

  const bookings = getBookingsFor(user.email);
  const groups = {
    upcoming: bookings
      .filter((booking) => getStayPhase(booking) === 'upcoming')
      .sort((a, b) => new Date(a.checkIn) - new Date(b.checkIn)),
    completed: bookings
      .filter((booking) => getStayPhase(booking) === 'completed')
      .sort((a, b) => new Date(b.checkOut) - new Date(a.checkOut)),
    cancelled: bookings
      .filter((booking) => getStayPhase(booking) === 'cancelled')
      .sort((a, b) => new Date(b.cancelledAt || b.createdAt) - new Date(a.cancelledAt || a.createdAt)),
  };

  const visible = groups[activeTab];
  const empty = EMPTY_COPY[activeTab];

  const setTab = (tab) => {
    const params = new URLSearchParams(searchParams);
    if (tab === 'upcoming') params.delete('tab');
    else params.set('tab', tab);
    setSearchParams(params, { replace: true });
  };

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-px-5 tw-py-8 sm:tw-px-8 lg:tw-px-10 lg:tw-py-10">
      <header className="tw-flex tw-flex-col tw-gap-5 sm:tw-flex-row sm:tw-items-end sm:tw-justify-between">
        <div>
          <p className="tw-flex tw-items-center tw-gap-2 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
            <span className="tw-h-1.5 tw-w-1.5 tw-rounded-full tw-bg-clay" aria-hidden="true" />
            Your trips
          </p>
          <h1 className="tw-mt-3 tw-font-sans tw-text-[2.2rem] tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.05em] tw-text-charcoal sm:tw-text-4xl">
            My{' '}
            <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">Bookings</span>
          </h1>
          <p className="tw-mt-3 tw-max-w-[540px] tw-text-sm tw-leading-relaxed tw-text-muted sm:tw-text-base">
            Every reservation on this device, sorted by what is next, what is done and what was
            cancelled.
          </p>
        </div>
        <Link
          to="/explore"
          className="tw-inline-flex tw-w-fit tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-white tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-gap-3"
        >
          Book another stay <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </header>

      <div
        className="tw-mt-7 tw-flex tw-flex-wrap tw-items-center tw-gap-2 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-1.5 tw-shadow-soft"
        role="tablist"
        aria-label="Booking groups"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(tab.id)}
              className={`tw-inline-flex tw-flex-1 tw-items-center tw-justify-center tw-gap-2 tw-rounded-xl tw-px-3 tw-py-2.5 tw-text-xs tw-font-bold tw-transition-colors sm:tw-flex-none sm:tw-px-5 ${
                active
                  ? 'tw-bg-forest tw-text-white tw-shadow-sm'
                  : 'tw-text-muted hover:tw-bg-shell hover:tw-text-charcoal'
              }`}
            >
              {tab.label}
              <span
                className={`tw-rounded-full tw-px-1.5 tw-py-0.5 tw-text-[10px] ${
                  active ? 'tw-bg-white/20 tw-text-white' : 'tw-bg-shell tw-text-muted'
                }`}
              >
                {groups[tab.id].length}
              </span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="tw-mt-5 tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-px-6 tw-py-14 tw-text-center tw-shadow-soft">
          <span
            className="tw-mx-auto tw-grid tw-h-14 tw-w-14 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
            aria-hidden="true"
          >
            <CalendarDays size={24} />
          </span>
          <h2 className="tw-mt-4 tw-font-sans tw-text-2xl tw-font-semibold tw-tracking-[-0.03em] tw-text-charcoal">
            {empty.title}
          </h2>
          <p className="tw-mx-auto tw-mt-2 tw-max-w-[380px] tw-text-sm tw-leading-relaxed tw-text-muted">
            {empty.text}
          </p>
          <Link
            to="/explore"
            className="tw-mt-5 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-xs tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
          >
            Explore Stays <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="tw-mt-5 tw-grid tw-gap-4">
          {visible.map((booking) => {
            const phase = getStayPhase(booking);
            return (
              <article
                key={booking.bookingId}
                className="tw-overflow-hidden tw-rounded-[26px] tw-border tw-border-line tw-bg-white tw-shadow-soft"
              >
                <div className="tw-flex tw-flex-col sm:tw-flex-row">
                  <Link
                    to={`/my-bookings/${booking.bookingId}`}
                    className="tw-block tw-h-44 tw-w-full tw-flex-shrink-0 tw-overflow-hidden tw-bg-sand sm:tw-h-auto sm:tw-w-56"
                    aria-label={`Open booking at ${booking.title}`}
                  >
                    <img
                      src={booking.image}
                      alt={booking.title}
                      className="tw-h-full tw-w-full tw-object-cover"
                    />
                  </Link>

                  <div className="tw-flex tw-min-w-0 tw-flex-1 tw-flex-col tw-p-4 sm:tw-p-5">
                    <div className="tw-flex tw-flex-wrap tw-items-start tw-justify-between tw-gap-2">
                      <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2">
                        <span
                          className={`tw-inline-flex tw-items-center tw-gap-1 tw-rounded-full tw-border tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] ${STATUS_STYLES[phase]}`}
                        >
                          {getBookingStatusLabel(booking)}
                        </span>
                        <span className="tw-text-[11px] tw-font-semibold tw-text-muted">
                          Ref · {booking.bookingId}
                        </span>
                      </div>
                      <span className="tw-text-xs tw-font-bold tw-text-charcoal">
                        {formatINR(booking.totalAmount)}
                      </span>
                    </div>

                    <h2 className="tw-mt-2 tw-font-sans tw-text-xl tw-font-semibold tw-leading-tight tw-tracking-[-0.03em] tw-text-charcoal">
                      {booking.title}
                    </h2>
                    <p className="tw-mt-1 tw-flex tw-items-start tw-gap-1.5 tw-text-xs tw-leading-relaxed tw-text-muted">
                      <MapPin size={13} className="tw-mt-0.5 tw-shrink-0 tw-text-clay" aria-hidden="true" />
                      {getBookingLocation(booking)}
                    </p>

                    <div className="tw-mt-4 tw-grid tw-grid-cols-1 tw-gap-2 tw-text-xs tw-text-charcoal sm:tw-grid-cols-3">
                      <span className="tw-flex tw-items-center tw-gap-2">
                        <CalendarDays size={14} className="tw-shrink-0 tw-text-forest" aria-hidden="true" />
                        {formatDateRange(booking.checkIn, booking.checkOut)}
                      </span>
                      <span className="tw-flex tw-items-center tw-gap-2">
                        <Users size={14} className="tw-shrink-0 tw-text-forest" aria-hidden="true" />
                        {pluralize(booking.numberOfGuests, 'guest')}
                      </span>
                      <span className="tw-flex tw-items-center tw-gap-2">
                        <Wallet size={14} className="tw-shrink-0 tw-text-forest" aria-hidden="true" />
                        {pluralize(booking.numberOfNights, 'night')}
                      </span>
                    </div>

                    <div className="tw-mt-4 tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3 tw-border-t tw-border-line tw-pt-4">
                      <Link
                        to={`/property/${booking.propertySlug}`}
                        className="tw-text-xs tw-font-bold tw-text-muted tw-transition-colors hover:tw-text-forest"
                      >
                        Discover this stay
                      </Link>
                      <Link
                        to={`/my-bookings/${booking.bookingId}`}
                        className="tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-bg-forest tw-px-4 tw-py-2 tw-text-xs tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
                      >
                        Booking details <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
