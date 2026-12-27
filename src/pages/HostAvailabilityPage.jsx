import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { usePropertyCatalog } from '../context/PropertyCatalogContext';
import { formatINR } from '../utils/format';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function monthLabel(date) {
  return date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
}

function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

export default function HostAvailabilityPage() {
  usePageTitle('Availability');
  const { user } = useAuth();
  const { bookings: allBookings } = useBookings();
  const { getPropertiesForOwner, updateProperty } = usePropertyCatalog();

  const ownerId = user?.id || user?.email || '';
  const properties = getPropertiesForOwner(ownerId);
  const [selectedId, setSelectedId] = useState(properties[0]?.id || '');
  const property = properties.find((item) => item.id === selectedId) || null;

  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const reservations = (allBookings || []).filter(
    (booking) => booking.propertyId === selectedId
  );

  const unavailable = new Set(property?.unavailableDates || []);

  const days = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    const leading = first.getDay();
    const result = [];
    for (let i = 0; i < leading; i += 1) result.push(null);
    for (let day = 1; day <= last.getDate(); day += 1) {
      result.push(new Date(year, month, day));
    }
    return result;
  }, [cursor]);

  const toggleDate = (date) => {
    if (!property) return;
    const key = isoDate(date);
    const next = new Set(unavailable);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    updateProperty(property.id, ownerId, { unavailableDates: Array.from(next) });
  };

  const today = isoDate(new Date());

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-px-5 tw-py-8 sm:tw-px-8 lg:tw-px-10">
      <div className="tw-mb-6 tw-flex tw-flex-col tw-gap-4 sm:tw-flex-row sm:tw-items-end sm:tw-justify-between">
        <div>
          <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">Availability</p>
          <h1 className="tw-mt-2 tw-font-sans tw-text-4xl tw-font-semibold tw-tracking-[-0.05em] tw-text-charcoal">
            Manage dates
          </h1>
        </div>
        <div className="tw-w-full sm:tw-w-72">
          <Select
            label="Property"
            value={selectedId}
            onChange={(event) => setSelectedId(event.target.value)}
            options={properties.map((item) => ({ value: item.id, label: item.title }))}
            placeholder="Select property"
          />
        </div>
      </div>

      {!property ? (
        <p className="tw-text-muted">Select a property to manage availability.</p>
      ) : (
        <div className="tw-grid tw-gap-6 lg:tw-grid-cols-[minmax(0,1fr)_360px]">
          <section className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6">
            <div className="tw-flex tw-items-center tw-justify-between">
              <button
                type="button"
                onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
                className="tw-grid tw-h-9 tw-w-9 tw-place-items-center tw-rounded-full tw-border tw-border-line tw-text-charcoal"
                aria-label="Previous month"
              >
                <ChevronLeft size={18} />
              </button>
              <h2 className="tw-font-sans tw-text-xl tw-font-semibold tw-text-charcoal">{monthLabel(cursor)}</h2>
              <button
                type="button"
                onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
                className="tw-grid tw-h-9 tw-w-9 tw-place-items-center tw-rounded-full tw-border tw-border-line tw-text-charcoal"
                aria-label="Next month"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="tw-mt-5 tw-grid tw-grid-cols-7 tw-gap-2 text-center">
              {WEEKDAYS.map((day) => (
                <div key={day} className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                  {day}
                </div>
              ))}
              {days.map((date, index) => {
                if (!date) return <div key={`empty-${index}`} />;
                const key = isoDate(date);
                const isUnavailable = unavailable.has(key);
                const isPast = key < today;
                const isBooked = reservations.some(
                  (booking) => booking.checkIn <= key && booking.checkOut > key
                );
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={isPast || isBooked}
                    onClick={() => toggleDate(date)}
                    className={`tw-aspect-square tw-rounded-xl tw-text-xs tw-font-semibold tw-transition-colors ${
                      isBooked
                        ? 'tw-bg-forest-soft tw-text-forest'
                        : isUnavailable
                          ? 'tw-bg-danger tw-text-white'
                          : isPast
                            ? 'tw-bg-shell tw-text-muted-light'
                            : 'tw-bg-white tw-text-charcoal hover:tw-bg-shell'
                    }`}
                    title={isBooked ? 'Booked' : isUnavailable ? 'Unavailable' : 'Available'}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>

            <div className="tw-mt-5 tw-flex tw-flex-wrap tw-gap-3 tw-text-xs tw-text-muted">
              <span className="tw-flex tw-items-center tw-gap-2">
                <span className="tw-h-3 tw-w-3 tw-rounded tw-bg-white tw-border tw-border-line" /> Available
              </span>
              <span className="tw-flex tw-items-center tw-gap-2">
                <span className="tw-h-3 tw-w-3 tw-rounded tw-bg-danger" /> Unavailable
              </span>
              <span className="tw-flex tw-items-center tw-gap-2">
                <span className="tw-h-3 tw-w-3 tw-rounded tw-bg-forest-soft" /> Booked
              </span>
            </div>
          </section>

          <section className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6">
            <h2 className="tw-font-sans tw-text-xl tw-font-semibold tw-text-charcoal">Demo reservations</h2>
            {reservations.length === 0 ? (
              <p className="tw-mt-4 tw-text-sm tw-text-muted">No reservations for this property.</p>
            ) : (
              <ul className="tw-mt-4 tw-space-y-3">
                {reservations.map((booking) => (
                  <li key={booking.bookingId} className="tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-p-4">
                    <p className="tw-text-sm tw-font-semibold tw-text-charcoal">{booking.guestDetails?.fullName || 'Guest'}</p>
                    <p className="tw-mt-1 tw-text-xs tw-text-muted">
                      {booking.checkIn} to {booking.checkOut} · {booking.numberOfGuests} guests
                    </p>
                    <p className="tw-mt-1 tw-text-xs tw-font-semibold tw-text-forest">
                      {formatINR(booking.totalAmount)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}