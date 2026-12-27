import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, Users } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { usePropertyCatalog } from '../context/PropertyCatalogContext';
import { formatINR, pluralize } from '../utils/format';
import { formatDateRange } from '../utils/dates';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';

const SHELL = 'tw-px-5 tw-py-8 sm:tw-px-8 lg:tw-px-10';

export default function HostBookingsPage() {
  usePageTitle('Host Bookings');
  const { user } = useAuth();
  const { bookings: allBookings } = useBookings();
  const { getPropertiesForOwner } = usePropertyCatalog();

  if (!user) return null;
  const ownerId = user.id || user.email;
  const properties = getPropertiesForOwner(ownerId);
  const propertyIds = new Set(properties.map((property) => property.id));
  const bookings = (allBookings || [])
    .filter((booking) => propertyIds.has(booking.propertyId))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div className={`tw-scope tw-bg-cream tw-font-sans tw-text-charcoal ${SHELL}`}>
      <div className="tw-mb-6">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">Host bookings</p>
        <h1 className="tw-mt-2 tw-font-sans tw-text-4xl tw-font-semibold tw-tracking-[-0.05em] tw-text-charcoal">
          Reservation requests
        </h1>
      </div>

      {bookings.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="No bookings yet"
          text="Reservations for your properties will appear here."
        />
      ) : (
        <div className="tw-space-y-4">
          {bookings.map((booking) => (
            <article key={booking.bookingId} className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6">
              <div className="tw-flex tw-flex-col tw-gap-4 sm:tw-flex-row sm:tw-items-start sm:tw-justify-between">
                <div className="tw-flex tw-gap-4">
                  <img
                    src={booking.image}
                    alt={booking.title}
                    className="tw-h-20 tw-w-24 tw-flex-shrink-0 tw-rounded-2xl tw-object-cover"
                  />
                  <div>
                    <h2 className="tw-font-sans tw-text-lg tw-font-semibold tw-text-charcoal">{booking.title}</h2>
                    <p className="tw-mt-1 tw-flex tw-items-center tw-gap-1.5 tw-text-xs tw-text-muted">
                      <MapPin size={12} className="tw-text-clay" />
                      {booking.locality}, {booking.city}, {booking.state}
                    </p>
                    <p className="tw-mt-2 tw-text-xs tw-font-semibold tw-text-muted">
                      Ref {booking.bookingId} · {booking.guestDetails?.fullName || 'Guest'}
                    </p>
                  </div>
                </div>
                <span className="tw-rounded-full tw-bg-forest-soft tw-px-3 tw-py-1 tw-text-xs tw-font-bold tw-text-forest">
                  {booking.bookingStatus}
                </span>
              </div>

              <div className="tw-mt-4 tw-grid tw-gap-3 sm:tw-grid-cols-4">
                <div className="tw-rounded-xl tw-bg-shell tw-p-3">
                  <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">Dates</p>
                  <p className="tw-mt-1 tw-text-xs tw-font-semibold tw-text-charcoal">
                    {formatDateRange(booking.checkIn, booking.checkOut)}
                  </p>
                </div>
                <div className="tw-rounded-xl tw-bg-shell tw-p-3">
                  <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">Guests</p>
                  <p className="tw-mt-1 tw-flex tw-items-center tw-gap-1.5 tw-text-xs tw-font-semibold tw-text-charcoal">
                    <Users size={13} /> {pluralize(booking.numberOfGuests, 'guest')}
                  </p>
                </div>
                <div className="tw-rounded-xl tw-bg-shell tw-p-3">
                  <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">Nights</p>
                  <p className="tw-mt-1 tw-text-xs tw-font-semibold tw-text-charcoal">{booking.numberOfNights}</p>
                </div>
                <div className="tw-rounded-xl tw-bg-shell tw-p-3">
                  <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">Total</p>
                  <p className="tw-mt-1 tw-text-xs tw-font-semibold tw-text-charcoal">{formatINR(booking.totalAmount)}</p>
                </div>
              </div>

              <div className="tw-mt-4 tw-flex tw-justify-end">
                <Button to={`/my-bookings/${booking.bookingId}`} variant="secondary" size="sm">
                  View details
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}