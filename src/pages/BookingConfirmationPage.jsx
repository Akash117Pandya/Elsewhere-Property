import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Home,
  Mail,
  MapPin,
  Moon,
  Phone,
  Printer,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import BookingSteps from '../components/booking/BookingSteps';
import PriceBreakdown from '../components/booking/PriceBreakdown';
import { useBookings } from '../context/BookingContext';
import {
  formatBookingDateTime,
  getBookingLocation,
  getBookingPricing,
  getBookingStatusLabel,
  getPaymentStatusLabel,
  getStayPhase,
} from '../utils/booking';
import { formatDateRange, formatFullDate } from '../utils/dates';
import { formatINR, pluralize } from '../utils/format';

const SHELL = 'tw-mx-auto tw-w-full tw-max-w-[1100px] tw-px-5 sm:tw-px-8 lg:tw-px-10';
const CARD = 'tw-rounded-[26px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6';
const LABEL = 'tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-clay-deep';

export default function BookingConfirmationPage() {
  const { bookingId } = useParams();
  const { getBookingById } = useBookings();
  const booking = getBookingById(bookingId);
  usePageTitle(booking ? `Booking ${booking.bookingId}` : 'Booking not found');

  if (!booking) {
    return (
      <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-px-5 tw-py-16 sm:tw-px-8">
        <div className="tw-mx-auto tw-max-w-[520px] tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-8 tw-text-center tw-shadow-soft">
          <span
            className="tw-mx-auto tw-grid tw-h-14 tw-w-14 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
            aria-hidden="true"
          >
            <X size={24} />
          </span>
          <h1 className="tw-mt-4 tw-font-sans tw-text-2xl tw-font-semibold tw-tracking-[-0.03em] tw-text-charcoal">
            We could not find that booking.
          </h1>
          <p className="tw-mt-2 tw-text-sm tw-leading-relaxed tw-text-muted">
            The confirmation link may be old, or the booking may belong to another account.
          </p>
          <div className="tw-mt-5 tw-flex tw-flex-wrap tw-items-center tw-justify-center tw-gap-2.5">
            <Link
              to="/my-bookings"
              className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-white"
            >
              View My Bookings
            </Link>
            <Link
              to="/"
              className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-charcoal"
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const phase = getStayPhase(booking);
  const pricing = getBookingPricing(booking);
  const guest = booking.guestDetails || {};
  const cancelled = phase === 'cancelled';

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      <header className="tw-border-b tw-border-line tw-bg-shell">
        <div className={`${SHELL} tw-pb-8 tw-pt-6 lg:tw-pb-10`}>
          <nav
            aria-label="Breadcrumb"
            className="tw-flex tw-flex-wrap tw-items-center tw-gap-2 tw-text-xs tw-font-medium tw-text-muted"
          >
            <Link to="/" className="tw-transition-colors hover:tw-text-forest">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/my-bookings" className="tw-transition-colors hover:tw-text-forest">
              My Bookings
            </Link>
            <span aria-hidden="true">/</span>
            <span className="tw-text-charcoal">{booking.bookingId}</span>
          </nav>

          <div className="tw-mt-6 tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-4 tw-shadow-sm sm:tw-p-5">
            <BookingSteps currentStep={4} />
          </div>

          <div className="tw-mt-7 tw-text-center">
            <span
              className={`tw-mx-auto tw-grid tw-h-16 tw-w-16 tw-place-items-center tw-rounded-full ${
                cancelled ? 'tw-bg-danger/10 tw-text-danger' : 'tw-bg-forest-soft tw-text-forest'
              }`}
              aria-hidden="true"
            >
              {cancelled ? <X size={30} /> : <CheckCircle2 size={30} />}
            </span>
            <p className="tw-mt-4 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.2em] tw-text-clay-deep">
              {cancelled ? 'Booking cancelled' : 'Payment successful · Demo booking'}
            </p>
            <h1 className="tw-mx-auto tw-mt-2 tw-max-w-[680px] tw-font-sans tw-text-[2.4rem] tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.05em] tw-text-charcoal sm:tw-text-5xl">
              {cancelled ? (
                <>
                  This booking was{' '}
                  <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
                    cancelled.
                  </span>
                </>
              ) : (
                <>
                  Your booking is{' '}
                  <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
                    confirmed.
                  </span>
                </>
              )}
            </h1>
            <p className="tw-mx-auto tw-mt-3 tw-max-w-[520px] tw-text-sm tw-leading-relaxed tw-text-muted sm:tw-text-base">
              {cancelled
                ? 'This stay is no longer reserved. No refund was processed in this demo.'
                : `Pack your bags. ${booking.title} is reserved for ${formatDateRange(booking.checkIn, booking.checkOut)}.`}
            </p>

            <div className="tw-mx-auto tw-mt-5 tw-inline-flex tw-flex-wrap tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-4 tw-py-2.5">
              <span className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
                Booking reference
              </span>
              <strong className="tw-font-sans tw-text-base tw-font-bold tw-tracking-[0.02em] tw-text-forest">
                {booking.bookingId}
              </strong>
            </div>

            <div className="tw-mt-6 tw-flex tw-flex-wrap tw-items-center tw-justify-center tw-gap-2.5">
              <Link
                to="/my-bookings"
                className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-shadow-soft tw-transition-colors hover:tw-bg-forest-deep"
              >
                View My Bookings <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/"
                className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest"
              >
                <Home size={15} aria-hidden="true" /> Back to Homepage
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest"
              >
                <Printer size={15} aria-hidden="true" /> Print Confirmation
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={`${SHELL} tw-py-8 lg:tw-py-10`}>
        <div className="tw-grid tw-items-start tw-gap-5 lg:tw-grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="tw-grid tw-gap-5">
            <section className={`${CARD} tw-overflow-hidden tw-p-0`} aria-label="Property">
              <div className="tw-aspect-[16/9] tw-bg-sand">
                <img
                  src={booking.image}
                  alt={booking.title}
                  className="tw-h-full tw-w-full tw-object-cover"
                />
              </div>
              <div className="tw-p-5 sm:tw-p-6">
                <p className={LABEL}>Your stay</p>
                <h2 className="tw-mt-1.5 tw-font-sans tw-text-2xl tw-font-semibold tw-tracking-[-0.03em] tw-text-charcoal">
                  {booking.title}
                </h2>
                <p className="tw-mt-1.5 tw-flex tw-items-start tw-gap-1.5 tw-text-xs tw-leading-relaxed tw-text-muted">
                  <MapPin size={13} className="tw-mt-0.5 tw-shrink-0 tw-text-clay" aria-hidden="true" />
                  {getBookingLocation(booking)}
                </p>
                <p className="tw-mt-1 tw-text-xs tw-text-muted">
                  {booking.propertyType} · Hosted by {booking.hostName}
                </p>

                <div className="tw-mt-4 tw-grid tw-grid-cols-2 tw-gap-2.5">
                  <div className="tw-rounded-2xl tw-bg-shell tw-p-3.5">
                    <p className="tw-text-[9px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                      Check-in
                    </p>
                    <p className="tw-mt-1 tw-text-sm tw-font-bold tw-text-charcoal">
                      {formatFullDate(booking.checkIn)}
                    </p>
                    {booking.checkInTime && (
                      <p className="tw-mt-0.5 tw-text-[11px] tw-text-muted">from {booking.checkInTime}</p>
                    )}
                  </div>
                  <div className="tw-rounded-2xl tw-bg-shell tw-p-3.5">
                    <p className="tw-text-[9px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                      Check-out
                    </p>
                    <p className="tw-mt-1 tw-text-sm tw-font-bold tw-text-charcoal">
                      {formatFullDate(booking.checkOut)}
                    </p>
                    {booking.checkOutTime && (
                      <p className="tw-mt-0.5 tw-text-[11px] tw-text-muted">by {booking.checkOutTime}</p>
                    )}
                  </div>
                </div>

                <div className="tw-mt-4 tw-flex tw-flex-wrap tw-items-center tw-gap-x-5 tw-gap-y-2 tw-text-xs tw-font-semibold tw-text-muted">
                  <span className="tw-inline-flex tw-items-center tw-gap-1.5">
                    <Users size={13} className="tw-text-forest" aria-hidden="true" />
                    {pluralize(booking.numberOfGuests, 'guest')}
                  </span>
                  <span className="tw-inline-flex tw-items-center tw-gap-1.5">
                    <Moon size={13} className="tw-text-forest" aria-hidden="true" />
                    {pluralize(booking.numberOfNights, 'night')}
                  </span>
                  <span className="tw-inline-flex tw-items-center tw-gap-1.5">
                    <CalendarDays size={13} className="tw-text-forest" aria-hidden="true" />
                    {formatDateRange(booking.checkIn, booking.checkOut)}
                  </span>
                </div>

                <Link
                  to={`/property/${booking.propertySlug}`}
                  className="tw-mt-5 tw-inline-flex tw-items-center tw-gap-1.5 tw-text-xs tw-font-bold tw-text-forest hover:tw-text-clay-deep"
                >
                  Discover this stay <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </section>

            <section className={CARD} aria-label="Guest information">
              <p className={LABEL}>Guest information</p>
              <h2 className="tw-mt-1.5 tw-font-sans tw-text-xl tw-font-semibold tw-tracking-[-0.02em] tw-text-charcoal">
                Lead guest
              </h2>
              <dl className="tw-mt-4 tw-grid tw-gap-3 tw-text-sm sm:tw-grid-cols-2">
                <div>
                  <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                    Full name
                  </dt>
                  <dd className="tw-mt-1 tw-font-semibold tw-text-charcoal">{guest.fullName || 'Guest'}</dd>
                </div>
                <div>
                  <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                    Email
                  </dt>
                  <dd className="tw-mt-1 tw-break-all tw-font-semibold tw-text-charcoal">
                    {guest.email || 'Not recorded'}
                  </dd>
                </div>
                <div>
                  <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                    Phone
                  </dt>
                  <dd className="tw-mt-1 tw-font-semibold tw-text-charcoal">
                    {guest.phone || 'Not recorded'}
                  </dd>
                </div>
                <div>
                  <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                    Country
                  </dt>
                  <dd className="tw-mt-1 tw-font-semibold tw-text-charcoal">
                    {guest.country || 'Not recorded'}
                  </dd>
                </div>
                <div>
                  <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                    Adults
                  </dt>
                  <dd className="tw-mt-1 tw-font-semibold tw-text-charcoal">
                    {guest.adults ?? booking.numberOfGuests}
                  </dd>
                </div>
                <div>
                  <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                    Children
                  </dt>
                  <dd className="tw-mt-1 tw-font-semibold tw-text-charcoal">{guest.children ?? 0}</dd>
                </div>
                {guest.specialRequests && (
                  <div className="sm:tw-col-span-2">
                    <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                      Special requests
                    </dt>
                    <dd className="tw-mt-1 tw-text-xs tw-leading-relaxed tw-text-ink">
                      {guest.specialRequests}
                    </dd>
                  </div>
                )}
              </dl>
              <div className="tw-mt-4 tw-flex tw-flex-wrap tw-items-center tw-gap-x-4 tw-gap-y-2 tw-border-t tw-border-line tw-pt-4 tw-text-xs tw-text-muted">
                {guest.email && (
                  <span className="tw-inline-flex tw-items-center tw-gap-1.5">
                    <Mail size={13} aria-hidden="true" /> {guest.email}
                  </span>
                )}
                {guest.phone && (
                  <span className="tw-inline-flex tw-items-center tw-gap-1.5">
                    <Phone size={13} aria-hidden="true" /> {guest.phone}
                  </span>
                )}
              </div>
            </section>
          </div>

          <aside className="tw-grid tw-gap-5">
            <section className={CARD} aria-label="Booking status">
              <p className={LABEL}>Booking status</p>
              <span
                className={`tw-mt-2 tw-inline-flex tw-items-center tw-gap-1 tw-rounded-full tw-border tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] ${
                  cancelled
                    ? 'tw-border-danger/20 tw-bg-danger/5 tw-text-danger'
                    : 'tw-border-forest-line tw-bg-forest-soft tw-text-forest'
                }`}
              >
                {getBookingStatusLabel(booking)}
              </span>
              <dl className="tw-mt-4 tw-space-y-2.5 tw-text-xs">
                <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
                  <dt className="tw-text-muted">Reference</dt>
                  <dd className="tw-font-bold tw-text-charcoal">{booking.bookingId}</dd>
                </div>
                <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
                  <dt className="tw-text-muted">Booked on</dt>
                  <dd className="tw-text-right tw-font-semibold tw-text-charcoal">
                    {formatBookingDateTime(booking.createdAt)}
                  </dd>
                </div>
                <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
                  <dt className="tw-text-muted">Payment method</dt>
                  <dd className="tw-font-semibold tw-text-charcoal">{booking.paymentMethod}</dd>
                </div>
                <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
                  <dt className="tw-text-muted">Payment status</dt>
                  <dd className="tw-font-semibold tw-text-forest">{getPaymentStatusLabel(booking)}</dd>
                </div>
              </dl>
              {!cancelled && (
                <p className="tw-mt-4 tw-flex tw-items-start tw-gap-2 tw-rounded-2xl tw-bg-forest-soft tw-px-3.5 tw-py-2.5 tw-text-[11px] tw-leading-relaxed tw-text-forest-deep">
                  <ShieldCheck size={14} className="tw-mt-0.5 tw-shrink-0" aria-hidden="true" />
                  This is a demo booking. No real payment was taken.
                </p>
              )}
            </section>

            <section className={CARD} aria-label="Payment summary">
              <div className="tw-flex tw-items-center tw-gap-2">
                <Wallet size={16} className="tw-text-forest" aria-hidden="true" />
                <p className={LABEL}>Payment summary</p>
              </div>
              <PriceBreakdown pricing={pricing} hasNights={pricing.nights > 0} className="tw-mt-4" />
              <div className="tw-mt-4 tw-rounded-2xl tw-bg-forest tw-px-4 tw-py-3.5 tw-text-white">
                <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
                  <span className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-white/70">
                    Total amount
                  </span>
                  <strong className="tw-font-sans tw-text-2xl tw-font-bold tw-tracking-[-0.03em]">
                    {formatINR(booking.totalAmount)}
                  </strong>
                </div>
              </div>
              <p className="tw-mt-3 tw-flex tw-items-center tw-gap-1.5 tw-text-[11px] tw-text-muted">
                <Clock size={12} aria-hidden="true" />
                Paid with {booking.paymentMethod} · demo only
              </p>
            </section>
          </aside>
        </div>

        <div className="tw-mt-6 tw-flex tw-flex-wrap tw-items-center tw-justify-center tw-gap-2.5">
          <Link
            to="/my-bookings"
            className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
          >
            View My Bookings <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link
            to="/"
            className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest"
          >
            <ArrowLeft size={15} aria-hidden="true" /> Back to Homepage
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest"
          >
            <Printer size={15} aria-hidden="true" /> Print Confirmation
          </button>
        </div>
      </div>
    </div>
  );
}
