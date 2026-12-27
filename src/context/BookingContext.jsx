import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { makeBookingReference } from '../utils/pricing';
import { buildBookingRecord, normalizeBooking } from '../utils/booking';

const BookingContext = createContext(null);

const asArray = (value) => (Array.isArray(value) ? value.filter(Boolean) : []);

/**
 * Central booking state. Records and the in-progress booking draft are stored
 * in localStorage. Every saved record is normalized to the full booking model.
 */
export function BookingProvider({ children }) {
  const [rawBookings, setRawBookings] = useLocalStorage('stayscape:bookings', []);
  const [draft, setDraft] = useLocalStorage('stayscape:booking-draft', null);

  const bookings = useMemo(
    () => asArray(rawBookings).map((record) => normalizeBooking(record)),
    [rawBookings]
  );

  const addBooking = useCallback(
    (input) => {
      const entry = input?.guestDetails
        ? normalizeBooking(input)
        : normalizeBooking({
            ...input,
            id: makeBookingReference(),
            status: 'confirmed',
            createdAt: new Date().toISOString(),
          });
      setRawBookings((prev) => [entry, ...asArray(prev)]);
      return entry;
    },
    [setRawBookings]
  );

  /** Create a new booking from checked-out flow data. Returns the saved record. */
  const createBooking = useCallback(
    (payload) => {
      const existing = new Set(bookings.map((booking) => booking.bookingId));
      let bookingId = makeBookingReference();
      let guard = 0;
      while (existing.has(bookingId) && guard < 20) {
        bookingId = makeBookingReference();
        guard += 1;
      }
      const record = buildBookingRecord({ ...payload, bookingId });
      setRawBookings((prev) => [record, ...asArray(prev)]);
      return normalizeBooking(record);
    },
    [bookings, setRawBookings]
  );

  const cancelBooking = useCallback(
    (id) => {
      const timestamp = new Date().toISOString();
      setRawBookings((prev) =>
        asArray(prev).map((booking) => {
          if (bookingIdOf(booking) !== id) return booking;
          return {
            ...booking,
            bookingStatus: 'cancelled',
            status: 'cancelled',
            cancelledAt: booking.cancelledAt || timestamp,
          };
        })
      );
    },
    [setRawBookings]
  );

  const getBookingById = useCallback(
    (id) =>
      bookings.find((booking) => booking.bookingId === id || booking.id === id) || null,
    [bookings]
  );

  const getBookingsFor = useCallback(
    (email) =>
      email
        ? bookings
            .filter(
              (booking) =>
                String(booking.userEmail || booking.guestDetails?.email || '').toLowerCase() ===
                String(email).toLowerCase()
            )
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        : [],
    [bookings]
  );

  const saveDraft = useCallback((next) => setDraft(next), [setDraft]);
  const clearDraft = useCallback(() => setDraft(null), [setDraft]);

  const value = useMemo(
    () => ({
      bookings,
      draft,
      addBooking,
      createBooking,
      cancelBooking,
      getBookingById,
      getBookingsFor,
      saveDraft,
      clearDraft,
    }),
    [
      bookings,
      draft,
      addBooking,
      createBooking,
      cancelBooking,
      getBookingById,
      getBookingsFor,
      saveDraft,
      clearDraft,
    ]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

function bookingIdOf(booking) {
  return booking.bookingId || booking.id;
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBookings must be used inside BookingProvider');
  return context;
}
