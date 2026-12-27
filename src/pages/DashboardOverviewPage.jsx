import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Compass,
  Heart,
  MapPin,
  Settings,
  UserRound,
  Users,
  Wallet,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import UserAvatar from '../components/dashboard/UserAvatar';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { useWishlist } from '../context/WishlistContext';
import { getPropertyById } from '../data/properties';
import { getBookingLocation, getStayPhase } from '../utils/booking';
import { formatDateRange, formatTimestamp } from '../utils/dates';
import { formatINR, pluralize } from '../utils/format';
import { getRecentlyViewedIds } from '../utils/recentlyViewed';

const SHELL = 'tw-px-5 tw-py-8 sm:tw-px-8 lg:tw-px-10 lg:tw-py-10';

export default function DashboardOverviewPage() {
  usePageTitle('Dashboard');
  const { user } = useAuth();
  const { getBookingsFor } = useBookings();
  const { wishlist } = useWishlist();

  if (!user) return null;

  const firstName = user.name.split(' ')[0];
  const bookings = getBookingsFor(user.email);
  const upcoming = bookings
    .filter((booking) => getStayPhase(booking) === 'upcoming')
    .sort((a, b) => new Date(a.checkIn) - new Date(b.checkIn));
  const completed = bookings.filter((booking) => getStayPhase(booking) === 'completed');
  const cancelled = bookings.filter((booking) => getStayPhase(booking) === 'cancelled');
  const nextBooking = upcoming[0];

  const savedProperties = wishlist.map(getPropertyById).filter(Boolean);
  const recentProperties = getRecentlyViewedIds()
    .map(getPropertyById)
    .filter(Boolean)
    .slice(0, 4);

  const stats = [
    {
      label: 'Upcoming bookings',
      value: upcoming.length,
      hint: upcoming.length ? 'Trips ahead of you' : 'No trips planned yet',
      icon: CalendarDays,
    },
    {
      label: 'Total bookings',
      value: bookings.length,
      hint: 'Every stay and trip',
      icon: Wallet,
    },
    {
      label: 'Saved properties',
      value: savedProperties.length,
      hint: 'Waiting in your wishlist',
      icon: Heart,
    },
    {
      label: 'Recently viewed',
      value: recentProperties.length,
      hint: 'Across the collection',
      icon: Compass,
    },
  ];

  const mix = [
    { label: 'Upcoming', count: upcoming.length, bar: 'tw-bg-forest' },
    { label: 'Completed', count: completed.length, bar: 'tw-bg-clay' },
    { label: 'Cancelled', count: cancelled.length, bar: 'tw-bg-muted-light' },
  ];

  return (
    <div className={`tw-scope tw-bg-cream tw-font-sans tw-text-charcoal ${SHELL}`}>
      <header className="tw-flex tw-flex-col tw-gap-5 sm:tw-flex-row sm:tw-items-end sm:tw-justify-between">
        <div>
          <p className="tw-flex tw-items-center tw-gap-2 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
            <span className="tw-h-1.5 tw-w-1.5 tw-rounded-full tw-bg-clay" aria-hidden="true" />
            Your Elsewhere
          </p>
          <h1 className="tw-mt-3 tw-font-sans tw-text-[2.4rem] tw-font-semibold tw-leading-[1.0] tw-tracking-[-0.055em] tw-text-charcoal sm:tw-text-5xl">
            Welcome back,{' '}
            <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
              {firstName}.
            </span>
          </h1>
          <p className="tw-mt-3 tw-max-w-[520px] tw-text-sm tw-leading-relaxed tw-text-muted sm:tw-text-base">
            Here is a calm look at your trips, saved places and account. Everything stays on this
            device in the demo.
          </p>
        </div>
        <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2.5">
          <Link
            to="/my-bookings"
            className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest"
          >
            My bookings
          </Link>
          <Link
            to="/explore"
            className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-white tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-gap-3"
          >
            Explore stays <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <div className="tw-mt-7 tw-grid tw-grid-cols-2 tw-gap-3 lg:tw-grid-cols-4 lg:tw-gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-4 tw-shadow-soft sm:tw-p-5"
            >
              <span
                className="tw-grid tw-h-9 tw-w-9 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
                aria-hidden="true"
              >
                <Icon size={17} />
              </span>
              <p className="tw-mt-4 tw-font-sans tw-text-3xl tw-font-bold tw-leading-none tw-tracking-[-0.04em] tw-text-charcoal">
                {stat.value}
              </p>
              <p className="tw-mt-1.5 tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                {stat.label}
              </p>
              <p className="tw-mt-1 tw-text-[11px] tw-leading-snug tw-text-muted-light">{stat.hint}</p>
            </div>
          );
        })}
      </div>

      <div className="tw-mt-5 tw-grid tw-gap-5 lg:tw-grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section
          aria-label="Next trip"
          className="tw-overflow-hidden tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-shadow-soft"
        >
          {nextBooking ? (
            <>
              <div className="tw-relative tw-h-44 tw-overflow-hidden tw-bg-sand sm:tw-h-52">
                <img
                  src={nextBooking.image}
                  alt={`${nextBooking.title} — ${nextBooking.locality}`}
                  className="tw-h-full tw-w-full tw-object-cover"
                />
                <div
                  className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-[#07130f]/60 tw-to-transparent"
                  aria-hidden="true"
                />
                <span className="tw-absolute tw-left-4 tw-top-4 tw-rounded-full tw-bg-cream/95 tw-px-3 tw-py-1 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-forest">
                  Next trip
                </span>
                <p className="tw-absolute tw-bottom-4 tw-left-4 tw-right-4 tw-text-xs tw-font-semibold tw-text-white/85">
                  <Clock size={13} className="tw-mr-1 tw-inline" aria-hidden="true" />
                  {formatDateRange(nextBooking.checkIn, nextBooking.checkOut)}
                </p>
              </div>
              <div className="tw-p-5 sm:tw-p-6">
                <div className="tw-flex tw-flex-wrap tw-items-start tw-justify-between tw-gap-2">
                  <h2 className="tw-font-sans tw-text-2xl tw-font-semibold tw-leading-tight tw-tracking-[-0.03em] tw-text-charcoal">
                    {nextBooking.title}
                  </h2>
                  <span className="tw-inline-flex tw-items-center tw-gap-1 tw-rounded-full tw-border tw-border-forest-line tw-bg-forest-soft tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-forest">
                    <CheckCircle2 size={12} aria-hidden="true" />
                    Confirmed
                  </span>
                </div>
                <p className="tw-mt-1.5 tw-flex tw-items-start tw-gap-1.5 tw-text-xs tw-leading-relaxed tw-text-muted">
                  <MapPin size={13} className="tw-mt-0.5 tw-shrink-0 tw-text-clay" aria-hidden="true" />
                  {getBookingLocation(nextBooking)} · Ref {nextBooking.bookingId}
                </p>

                <div className="tw-mt-5 tw-grid tw-grid-cols-2 tw-gap-2 sm:tw-grid-cols-3">
                  <div className="tw-rounded-2xl tw-bg-shell tw-p-3">
                    <p className="tw-text-[9px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                      Guests
                    </p>
                    <p className="tw-mt-1 tw-flex tw-items-center tw-gap-1.5 tw-text-sm tw-font-bold tw-text-charcoal">
                      <Users size={13} aria-hidden="true" />
                      {pluralize(nextBooking.numberOfGuests, 'guest')}
                    </p>
                  </div>
                  <div className="tw-rounded-2xl tw-bg-shell tw-p-3">
                    <p className="tw-text-[9px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                      Nights
                    </p>
                    <p className="tw-mt-1 tw-text-sm tw-font-bold tw-text-charcoal">
                      {pluralize(nextBooking.numberOfNights, 'night')}
                    </p>
                  </div>
                  <div className="tw-col-span-2 tw-rounded-2xl tw-bg-shell tw-p-3 sm:tw-col-span-1">
                    <p className="tw-text-[9px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                      Total
                    </p>
                    <p className="tw-mt-1 tw-text-sm tw-font-bold tw-text-charcoal">
                      {formatINR(nextBooking.totalAmount)}
                    </p>
                  </div>
                </div>

                <div className="tw-mt-5 tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3">
                  <Link
                    to={`/my-bookings/${nextBooking.bookingId}`}
                    className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-xs tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
                  >
                    View booking <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/property/${nextBooking.propertySlug}`}
                    className="tw-text-xs tw-font-bold tw-text-forest hover:tw-text-clay-deep"
                  >
                    Open the stay
                  </Link>
                </div>
              </div>
            </>
          ) : (
            <div className="tw-flex tw-flex-col tw-items-center tw-justify-center tw-px-6 tw-py-14 tw-text-center">
              <span
                className="tw-grid tw-h-14 tw-w-14 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
                aria-hidden="true"
              >
                <Compass size={24} />
              </span>
              <p className="tw-mt-4 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-clay-deep">
                A blank calendar
              </p>
              <h2 className="tw-mt-2 tw-font-sans tw-text-2xl tw-font-semibold tw-tracking-[-0.03em] tw-text-charcoal">
                No upcoming trips yet.
              </h2>
              <p className="tw-mt-2 tw-max-w-[360px] tw-text-sm tw-leading-relaxed tw-text-muted">
                When you book a stay, your next trip will appear here with all the details.
              </p>
              <Link
                to="/explore"
                className="tw-mt-5 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-xs tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
              >
                Find your next stay <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          )}
        </section>

        <div className="tw-grid tw-gap-5">
          <section
            aria-label="Account information"
            className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6"
          >
            <div className="tw-flex tw-items-center tw-gap-3.5">
              <UserAvatar name={user.name} photo={user.photo} size="lg" />
              <div className="tw-min-w-0">
                <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-clay-deep">
                  Account
                </p>
                <h2 className="tw-mt-1 tw-truncate tw-font-sans tw-text-lg tw-font-semibold tw-leading-tight tw-tracking-[-0.02em] tw-text-charcoal">
                  {user.name}
                </h2>
                <p className="tw-truncate tw-text-xs tw-text-muted">{user.email}</p>
              </div>
            </div>

            <dl className="tw-mt-5 tw-space-y-2.5 tw-border-t tw-border-line tw-pt-4 tw-text-xs">
              <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
                <dt className="tw-text-muted">Phone</dt>
                <dd className="tw-text-right tw-font-semibold tw-text-charcoal">
                  {user.phone || 'Not added'}
                </dd>
              </div>
              <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
                <dt className="tw-text-muted">Country</dt>
                <dd className="tw-text-right tw-font-semibold tw-text-charcoal">
                  {user.country || 'India'}
                </dd>
              </div>
              <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
                <dt className="tw-text-muted">Member since</dt>
                <dd className="tw-text-right tw-font-semibold tw-text-charcoal">
                  {formatTimestamp(user.joinedAt)}
                </dd>
              </div>
            </dl>

            <Link
              to="/dashboard/personal-information"
              className="tw-mt-5 tw-inline-flex tw-w-full tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-4 tw-py-2.5 tw-text-xs tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest hover:tw-text-forest"
            >
              <UserRound size={14} aria-hidden="true" />
              Edit personal information
            </Link>
          </section>

          <section
            aria-label="Booking activity"
            className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6"
          >
            <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
              <div>
                <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-clay-deep">
                  Activity
                </p>
                <h2 className="tw-mt-1 tw-font-sans tw-text-lg tw-font-semibold tw-tracking-[-0.02em] tw-text-charcoal">
                  Booking mix
                </h2>
              </div>
              <span className="tw-rounded-full tw-bg-shell tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-text-muted">
                {bookings.length} total
              </span>
            </div>

            <div className="tw-mt-4 tw-space-y-3">
              {mix.map((item) => {
                const percent = bookings.length
                  ? Math.round((item.count / bookings.length) * 100)
                  : 0;
                return (
                  <div key={item.label}>
                    <div className="tw-flex tw-items-center tw-justify-between tw-gap-3 tw-text-xs">
                      <span className="tw-font-semibold tw-text-muted">{item.label}</span>
                      <strong className="tw-font-bold tw-text-charcoal">
                        {item.count} <span className="tw-font-medium tw-text-muted-light">({percent}%)</span>
                      </strong>
                    </div>
                    <div className="tw-mt-1.5 tw-h-2 tw-overflow-hidden tw-rounded-full tw-bg-shell" aria-hidden="true">
                      <span
                        className={`tw-block tw-h-full tw-rounded-full ${item.bar}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      <section className="tw-mt-7" aria-label="Recently viewed properties">
        <div className="tw-flex tw-flex-wrap tw-items-end tw-justify-between tw-gap-3">
          <div>
            <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-clay-deep">
              Pick up where you left off
            </p>
            <h2 className="tw-mt-1.5 tw-font-sans tw-text-2xl tw-font-semibold tw-tracking-[-0.03em] tw-text-charcoal">
              Recently viewed
            </h2>
          </div>
          <Link
            to="/explore"
            className="tw-inline-flex tw-items-center tw-gap-1.5 tw-text-xs tw-font-bold tw-text-forest hover:tw-text-clay-deep"
          >
            Explore all stays <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        {recentProperties.length ? (
          <div className="tw-mt-4 tw-grid tw-grid-cols-1 tw-gap-4 sm:tw-grid-cols-2 xl:tw-grid-cols-4">
            {recentProperties.map((property) => (
              <Link
                key={property.id}
                to={`/property/${property.slug}`}
                className="tw-group tw-overflow-hidden tw-rounded-[22px] tw-border tw-border-line tw-bg-white tw-shadow-soft tw-transition-transform tw-duration-300 hover:-tw-translate-y-1"
              >
                <div className="tw-aspect-[4/3] tw-overflow-hidden tw-bg-sand">
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="tw-h-full tw-w-full tw-object-cover tw-transition-transform tw-duration-500 group-hover:tw-scale-105"
                  />
                </div>
                <div className="tw-p-4">
                  <h3 className="tw-truncate tw-font-sans tw-text-sm tw-font-bold tw-text-charcoal">
                    {property.title}
                  </h3>
                  <p className="tw-mt-0.5 tw-flex tw-items-center tw-gap-1 tw-truncate tw-text-xs tw-text-muted">
                    <MapPin size={11} className="tw-shrink-0 tw-text-clay" aria-hidden="true" />
                    {property.city}, {property.state}
                  </p>
                  <p className="tw-mt-2 tw-text-xs tw-font-bold tw-text-forest">
                    {formatINR(property.price)} <span className="tw-font-medium tw-text-muted">/ night</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="tw-mt-4 tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-4 tw-rounded-[22px] tw-border tw-border-dashed tw-border-line-strong tw-bg-white tw-p-5">
            <div className="tw-flex tw-items-center tw-gap-3">
              <span
                className="tw-grid tw-h-11 tw-w-11 tw-flex-shrink-0 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
                aria-hidden="true"
              >
                <Compass size={19} />
              </span>
              <div>
                <p className="tw-text-sm tw-font-bold tw-text-charcoal">No recent views yet.</p>
                <p className="tw-mt-0.5 tw-text-xs tw-text-muted">
                  Open a stay and it will be waiting for you here.
                </p>
              </div>
            </div>
            <Link to="/explore" className="tw-text-xs tw-font-bold tw-text-forest hover:tw-text-clay-deep">
              Explore properties
            </Link>
          </div>
        )}
      </section>

      <section className="tw-mt-7" aria-label="Saved properties">
        <div className="tw-flex tw-flex-wrap tw-items-end tw-justify-between tw-gap-3">
          <div>
            <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-clay-deep">
              Your wishlist
            </p>
            <h2 className="tw-mt-1.5 tw-font-sans tw-text-2xl tw-font-semibold tw-tracking-[-0.03em] tw-text-charcoal">
              Saved properties
            </h2>
          </div>
          <Link
            to="/wishlist"
            className="tw-inline-flex tw-items-center tw-gap-1.5 tw-text-xs tw-font-bold tw-text-forest hover:tw-text-clay-deep"
          >
            View wishlist <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        {savedProperties.length ? (
          <div className="tw-mt-4 tw-grid tw-grid-cols-1 tw-gap-4 sm:tw-grid-cols-2 xl:tw-grid-cols-3">
            {savedProperties.slice(0, 3).map((property) => (
              <Link
                key={property.id}
                to={`/property/${property.slug}`}
                className="tw-flex tw-items-center tw-gap-3 tw-rounded-[22px] tw-border tw-border-line tw-bg-white tw-p-3 tw-shadow-soft tw-transition-colors hover:tw-border-forest"
              >
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="tw-h-16 tw-w-20 tw-flex-shrink-0 tw-rounded-xl tw-object-cover"
                />
                <div className="tw-min-w-0">
                  <h3 className="tw-truncate tw-font-sans tw-text-sm tw-font-bold tw-text-charcoal">
                    {property.title}
                  </h3>
                  <p className="tw-mt-0.5 tw-truncate tw-text-xs tw-text-muted">{property.locality}</p>
                  <p className="tw-mt-1 tw-text-xs tw-font-bold tw-text-forest">
                    {formatINR(property.price)} <span className="tw-font-medium tw-text-muted">/ night</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="tw-mt-4 tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-4 tw-rounded-[22px] tw-border tw-border-dashed tw-border-line-strong tw-bg-white tw-p-5">
            <div className="tw-flex tw-items-center tw-gap-3">
              <span
                className="tw-grid tw-h-11 tw-w-11 tw-flex-shrink-0 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
                aria-hidden="true"
              >
                <Heart size={19} />
              </span>
              <div>
                <p className="tw-text-sm tw-font-bold tw-text-charcoal">Nothing saved yet.</p>
                <p className="tw-mt-0.5 tw-text-xs tw-text-muted">
                  Tap the heart on any stay to keep it here.
                </p>
              </div>
            </div>
            <Link to="/explore" className="tw-text-xs tw-font-bold tw-text-forest hover:tw-text-clay-deep">
              Find a place to love
            </Link>
          </div>
        )}
      </section>

      <section className="tw-mt-7 tw-grid tw-gap-3 sm:tw-grid-cols-3" aria-label="Quick links">
        <Link
          to="/my-bookings"
          className="tw-flex tw-items-center tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4 tw-transition-colors hover:tw-border-forest"
        >
          <CalendarDays size={17} className="tw-text-forest" aria-hidden="true" />
          <span className="tw-text-sm tw-font-bold tw-text-charcoal">All bookings</span>
        </Link>
        <Link
          to="/dashboard/personal-information"
          className="tw-flex tw-items-center tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4 tw-transition-colors hover:tw-border-forest"
        >
          <UserRound size={17} className="tw-text-forest" aria-hidden="true" />
          <span className="tw-text-sm tw-font-bold tw-text-charcoal">Personal details</span>
        </Link>
        <Link
          to="/dashboard/settings"
          className="tw-flex tw-items-center tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4 tw-transition-colors hover:tw-border-forest"
        >
          <Settings size={17} className="tw-text-forest" aria-hidden="true" />
          <span className="tw-text-sm tw-font-bold tw-text-charcoal">Account settings</span>
        </Link>
      </section>
    </div>
  );
}
