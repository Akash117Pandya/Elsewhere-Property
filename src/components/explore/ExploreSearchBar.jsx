import { useEffect, useState } from 'react';
import { CalendarDays, ChevronDown, MapPin, Search, Users } from 'lucide-react';
import { addDays, isPastDate, nightsBetween, todayISO } from '../../utils/dates';

const GUEST_OPTIONS = [
  { value: '1', label: '1 guest' },
  { value: '2', label: '2 guests' },
  { value: '3', label: '3 guests' },
  { value: '4', label: '4 guests' },
  { value: '5', label: '5 guests' },
  { value: '6', label: '6 guests' },
  { value: '7', label: '7 guests' },
  { value: '8', label: '8+ guests' },
];

const FIELD_CLASS =
  'tw-flex tw-flex-col tw-justify-center tw-gap-1.5 tw-rounded-2xl tw-bg-cream/80 tw-px-4 tw-py-3.5 tw-transition-colors tw-duration-200 focus-within:tw-bg-white focus-within:tw-outline focus-within:tw-outline-2 focus-within:tw-outline-clay/40';
const LABEL_CLASS =
  'tw-flex tw-items-center tw-gap-1.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-forest';
const CONTROL_CLASS =
  'tw-w-full tw-min-w-0 tw-appearance-none tw-bg-transparent tw-text-[0.92rem] tw-font-semibold tw-leading-snug tw-text-charcoal tw-outline-none';

/** Search bar at the top of Explore. It only reports the chosen trip upward. */
export default function ExploreSearchBar({ filters, destinations, onSearch }) {
  const today = todayISO();
  // A destination link can arrive as a state or city filter, so show that
  // location in the field too and keep the filter until the user changes it.
  const currentLocation =
    filters.destination ||
    (filters.city && filters.state
      ? `${filters.city}, ${filters.state}`
      : filters.city || filters.state || '');
  const [destination, setDestination] = useState(currentLocation);
  const [checkIn, setCheckIn] = useState(filters.checkIn || '');
  const [checkOut, setCheckOut] = useState(filters.checkOut || '');
  const [guests, setGuests] = useState(String(filters.guests || 2));
  const [error, setError] = useState('');

  useEffect(() => {
    setDestination(currentLocation);
    setCheckIn(filters.checkIn || '');
    setCheckOut(filters.checkOut || '');
    setGuests(String(filters.guests || 2));
    setError('');
  }, [
    currentLocation,
    filters.checkIn,
    filters.checkOut,
    filters.guests,
    filters.destination,
    filters.state,
    filters.city,
  ]);

  const hasExactOption = destinations.some((item) => item.value === currentLocation);
  const options =
    currentLocation && !hasExactOption
      ? [
          { value: currentLocation, state: '' },
          ...destinations.filter((item) => !(filters.city && item.value === filters.city)),
        ]
      : destinations;

  const handleCheckIn = (value) => {
    setCheckIn(value);
    setError('');
    if (checkOut && value && nightsBetween(value, checkOut) <= 0) setCheckOut('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (checkIn && isPastDate(checkIn)) {
      setError('Check-in cannot be in the past.');
      return;
    }
    if (checkIn && !checkOut) {
      setError('Add a check-out date to search for those dates.');
      return;
    }
    if (!checkIn && checkOut) {
      setError('Add a check-in date to search for those dates.');
      return;
    }
    if (checkIn && checkOut && nightsBetween(checkIn, checkOut) <= 0) {
      setError('Check-out must be after check-in.');
      return;
    }
    setError('');
    onSearch({
      destination,
      locationChanged: destination !== currentLocation,
      checkIn,
      checkOut,
      guests: Number(guests) || 0,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      role="search"
      aria-label="Search properties"
      className="tw-relative tw-z-10 tw-w-full tw-rounded-[26px] tw-border tw-border-white/80 tw-bg-white tw-p-2.5 tw-shadow-float sm:tw-rounded-[30px] sm:tw-p-3"
    >
      <div className="tw-grid tw-grid-cols-1 tw-gap-2 md:tw-grid-cols-2 lg:tw-grid-cols-[1.25fr_1fr_1fr_0.95fr_auto]">
        <div className={FIELD_CLASS}>
          <label htmlFor="explore-destination" className={LABEL_CLASS}>
            <MapPin size={13} aria-hidden="true" /> Destination
          </label>
          <div className="tw-flex tw-items-center tw-gap-2">
            <select
              id="explore-destination"
              className={`${CONTROL_CLASS} tw-cursor-pointer`}
              value={destination}
              onChange={(event) => {
                setDestination(event.target.value);
                setError('');
              }}
            >
              <option value="">Anywhere in India</option>
              {options.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.value}
                  {item.state ? `, ${item.state}` : ''}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="tw-shrink-0 tw-text-muted-light" aria-hidden="true" />
          </div>
        </div>

        <div className={FIELD_CLASS}>
          <label htmlFor="explore-checkin" className={LABEL_CLASS}>
            <CalendarDays size={13} aria-hidden="true" /> Check-in
          </label>
          <input
            id="explore-checkin"
            type="date"
            className={CONTROL_CLASS}
            min={today}
            value={checkIn}
            onChange={(event) => handleCheckIn(event.target.value)}
          />
        </div>

        <div className={FIELD_CLASS}>
          <label htmlFor="explore-checkout" className={LABEL_CLASS}>
            <CalendarDays size={13} aria-hidden="true" /> Check-out
          </label>
          <input
            id="explore-checkout"
            type="date"
            className={CONTROL_CLASS}
            min={checkIn ? addDays(checkIn, 1) : addDays(today, 1)}
            value={checkOut}
            onChange={(event) => {
              setCheckOut(event.target.value);
              setError('');
            }}
          />
        </div>

        <div className={FIELD_CLASS}>
          <label htmlFor="explore-guests" className={LABEL_CLASS}>
            <Users size={13} aria-hidden="true" /> Guests
          </label>
          <div className="tw-flex tw-items-center tw-gap-2">
            <select
              id="explore-guests"
              className={`${CONTROL_CLASS} tw-cursor-pointer`}
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
            >
              {GUEST_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="tw-shrink-0 tw-text-muted-light" aria-hidden="true" />
          </div>
        </div>

        <button
          type="submit"
          className="tw-inline-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-2xl tw-bg-forest tw-px-7 tw-py-4 tw-text-sm tw-font-bold tw-text-white tw-shadow-soft tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-shadow-float focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-2 focus-visible:tw-outline-clay-deep"
        >
          <Search size={17} aria-hidden="true" />
          Search
        </button>
      </div>

      {error && (
        <p role="alert" className="tw-px-3 tw-pb-1 tw-pt-2.5 tw-text-sm tw-font-medium tw-text-danger">
          {error}
        </p>
      )}
    </form>
  );
}
