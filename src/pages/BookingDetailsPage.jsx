import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Moon,
  Phone,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import ConfirmDialog from '../components/booking/ConfirmDialog';
import PriceBreakdown from '../components/booking/PriceBreakdown';
import StayCare from '../components/booking/StayCare';
import { useBookings } from '../context/BookingContext';
import { useToast } from '../context/ToastContext';
import {
  formatBookingDateTime,
  getBookingLocation,
  getBookingPricing,
  getBookingStatusLabel,
  getPaymentStatusLabel,
  getStayPhase,
} from '../utils/booking';
import { formatDateRange, formatFullDate } from '../utils/dates';
import { pluralize } from '../utils/format';

const CARD = 'tw-rounded-[26px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6';
const STATUS_STYLES = {
  upcoming: 'tw-border-forest-line tw-bg-forest-soft tw-text-forest',
  completed: 'tw-border-clay/25 tw-bg-clay-soft tw-text-clay-deep',
  cancelled: 'tw-border-danger/20 tw-bg-danger/5 tw-text-danger',
};
const LABEL = 'tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-clay-deep';

export default function BookingDetailsPage() {
  const { bookingId } = useParams();
  const { getBookingById, cancelBooking } = useBookings();
  const { showToast } = useToast();
  const booking = getBookingById(bookingId);
  usePageTitle(booking ? `Booking ${booking.bookingId}` : 'Booking not found');
  const [cancelOpen, setCancelOpen] = useState(false);

  if (!booking) {
    return (
      <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-px-5 tw-py-16 sm:tw-px-8">
        <div className="tw-mx-auto tw-max-w-[520px] tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-7 tw-text-center tw-shadow-soft">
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
            The booking may belong to another account, or the link may be old.
          </p>
          <Link
            to="/my-bookings"
            className="tw-mt-5 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
          >
            Back to My Bookings
          </Link>
        </div>
      </div>
    );
  }

  const phase = getStayPhase(booking);
  const pricing = getBookingPricing(booking);
  const guest = booking.guestDetails || {};

  const handleCancel = () => {
    cancelBooking(booking.bookingId);
    setCancelOpen(false);
    showToast(`Booking ${booking.bookingId} has been cancelled. No refund was processed.`, 'info');
  };

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-px-5 tw-py-8 sm:tw-px-8 lg:tw-px-10 lg:tw-py-10">
      <Link
        to="/my-bookings"
        className="tw-inline-flex tw-items-center tw-gap-1.5 tw-text-xs tw-font-bold tw-text-muted tw-transition-colors hover:tw-text-forest"
      >
        <ArrowLeft size={14} aria-hidden="true" /> Back to My Bookings
      </Link>

      <header className="tw-mt-4 tw-flex tw-flex-col tw-gap-4 sm:tw-flex-row sm:tw-items-end sm:tw-justify-between">
        <div>
          <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2">
            <span
              className={`tw-inline-flex tw-items-center tw-gap-1 tw-rounded-full tw-border tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] ${STATUS_STYLES[phase]}`}
            >
              {getBookingStatusLabel(booking)}
            </span>
            <span className="tw-text-xs tw-font-semibold tw-text-muted">
              Booking reference · {booking.bookingId}
            </span>
          </div>
          <h1 className="tw-mt-3 tw-font-sans tw-text-[2.1rem] tw-font-semibold tw-leading-[1.04] tw-tracking-[-0.05em] tw-text-charcoal sm:tw-text-4xl">
            {booking.title}
          </h1>
          <p className="tw-mt-2 tw-flex tw-items-start tw-gap-1.5 tw-text-sm tw-leading-relaxed tw-text-muted">
            <MapPin size={15} className="tw-mt-0.5 tw-shrink-0 tw-text-clay" aria-hidden="true" />
            {getBookingLocation(booking)}
          </p>
        </div>

        <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2.5">
          <Link
            to={`/property/${booking.propertySlug}`}
            className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-4 tw-py-2.5 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest"
          >
            Discover this stay
          </Link>
          {phase === 'upcoming' && (
            <button
              type="button"
              onClick={() => setCancelOpen(true)}
              className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-danger/40 tw-bg-danger/5 tw-px-4 tw-py-2.5 tw-text-sm tw-font-bold tw-text-danger tw-transition-colors hover:tw-bg-danger hover:tw-text-white"
            >
              Request cancellation
            </button>
          )}
        </div>
      </header>

      {phase === 'cancelled' && (
        <div className="tw-mt-5 tw-flex tw-items-start tw-gap-3 tw-rounded-2xl tw-border tw-border-danger/20 tw-bg-danger/5 tw-p-4">
          <X size={18} className="tw-mt-0.5 tw-shrink-0 tw-text-danger" aria-hidden="true" />
          <div>
            <p className="tw-text-sm tw-font-bold tw-text-charcoal">This booking was cancelled.</p>
            <p className="tw-mt-1 tw-text-xs tw-leading-relaxed tw-text-muted">
              Cancelled on {formatBookingDateTime(booking.cancelledAt)}. This is a demo
              cancellation, so no refund was processed.
            </p>
          </div>
        </div>
      )}

      {phase === 'completed' && (
        <div className="tw-mt-5 tw-flex tw-items-start tw-gap-3 tw-rounded-2xl tw-border tw-border-clay/25 tw-bg-clay-soft tw-p-4">
          <CheckCircle2 size={18} className="tw-mt-0.5 tw-shrink-0 tw-text-clay-deep" aria-hidden="true" />
          <p className="tw-text-sm tw-leading-relaxed tw-text-ink">
            This stay is complete. Completed bookings cannot be cancelled.
          </p>
        </div>
      )}

      <div className="tw-mt-6 tw-grid tw-items-start tw-gap-5 lg:tw-grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="tw-grid tw-gap-5">
          <section className={`${CARD} tw-overflow-hidden tw-p-0`} aria-label="Property">
            <div className="tw-aspect-[16/9] tw-bg-sand sm:tw-aspect-[2/1]">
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
              <p className="tw-mt-1.5 tw-text-xs tw-text-muted">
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
            </div>
          </section>

          <section className={CARD} aria-label="Guest information">
            <p className={LABEL}>Guest information</p>
            <h2 className="tw-mt-1.5 tw-font-sans tw-text-xl tw-font-semibold tw-tracking-[-0.02em] tw-text-charcoal">
              Lead guest
            </h2>
            <dl className="tw-mt-4 tw-grid tw-gap-3 tw-text-sm sm:tw-grid-cols-2">
              <div>
                <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">Full name</dt>
                <dd className="tw-mt-1 tw-font-semibold tw-text-charcoal">{guest.fullName || 'Guest'}</dd>
              </div>
              <div>
                <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">Email</dt>
                <dd className="tw-mt-1 tw-break-all tw-font-semibold tw-text-charcoal">{guest.email || 'Not recorded'}</dd>
              </div>
              <div>
                <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">Phone</dt>
                <dd className="tw-mt-1 tw-font-semibold tw-text-charcoal">{guest.phone || 'Not recorded'}</dd>
              </div>
              <div>
                <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">Country</dt>
                <dd className="tw-mt-1 tw-font-semibold tw-text-charcoal">{guest.country || 'Not recorded'}</dd>
              </div>
              <div>
                <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">Adults</dt>
                <dd className="tw-mt-1 tw-font-semibold tw-text-charcoal">{guest.adults ?? booking.numberOfGuests}</dd>
              </div>
              <div>
                <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">Children</dt>
                <dd className="tw-mt-1 tw-font-semibold tw-text-charcoal">{guest.children ?? 0}</dd>
              </div>
              {guest.specialRequests && (
                <div className="sm:tw-col-span-2">
                  <dt className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">Special requests</dt>
                  <dd className="tw-mt-1 tw-text-xs tw-leading-relaxed tw-text-ink">{guest.specialRequests}</dd>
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
              className={`tw-mt-2 tw-inline-flex tw-items-center tw-gap-1 tw-rounded-full tw-border tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] ${STATUS_STYLES[phase]}`}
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
                <dt className="tw-text-muted">Payment</dt>
                <dd className="tw-font-semibold tw-text-charcoal">{booking.paymentMethod}</dd>
              </div>
              <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
                <dt className="tw-text-muted">Payment status</dt>
                <dd className="tw-font-semibold tw-text-forest">{getPaymentStatusLabel(booking)}</dd>
              </div>
            </dl>
            <p className="tw-mt-4 tw-flex tw-items-start tw-gap-2 tw-rounded-2xl tw-bg-forest-soft tw-px-3.5 tw-py-2.5 tw-text-[11px] tw-leading-relaxed tw-text-forest-deep">
              <ShieldCheck size={14} className="tw-mt-0.5 tw-shrink-0" aria-hidden="true" />
              Demo booking. No real payment or refund takes place.
            </p>
          </section>

          <StayCare booking={booking} />

          <section className={CARD} aria-label="Payment summary">
            <div className="tw-flex tw-items-center tw-gap-2">
              <Wallet size={16} className="tw-text-forest" aria-hidden="true" />
              <p className={LABEL}>Payment summary</p>
            </div>
            <PriceBreakdown pricing={pricing} hasNights={pricing.nights > 0} className="tw-mt-4" />
            <p className="tw-mt-4 tw-flex tw-items-center tw-gap-1.5 tw-border-t tw-border-line tw-pt-4 tw-text-xs tw-text-muted">
              <Clock size={13} aria-hidden="true" />
              Payment method: <strong className="tw-font-semibold tw-text-charcoal">{booking.paymentMethod}</strong>
            </p>
          </section>
        </aside>
      </div>

      <ConfirmDialog
        open={cancelOpen}
        title="Cancel this booking?"
        description={
          <>
            Booking <strong className="tw-font-bold tw-text-charcoal">{booking.bookingId}</strong> at{' '}
            <strong className="tw-font-bold tw-text-charcoal">{booking.title}</strong> for{' '}
            {formatDateRange(booking.checkIn, booking.checkOut)} will be marked as cancelled.
            This is a demo cancellation. No refund will be processed.
          </>
        }
        confirmLabel="Yes, cancel booking"
        cancelLabel="Keep my booking"
        onConfirm={handleCancel}
        onCancel={() => setCancelOpen(false)}
      >
        <p className="tw-mt-4 tw-rounded-2xl tw-bg-forest-soft tw-px-3.5 tw-py-2.5 tw-text-[11px] tw-leading-relaxed tw-text-forest-deep">
          You can book this stay again at any time, subject to availability.
        </p>
      </ConfirmDialog>
    </div>
  );
}
