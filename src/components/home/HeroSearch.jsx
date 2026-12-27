import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, ChevronDown, MapPin, Search, Users } from 'lucide-react';
import destinations from '../../data/destinations';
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
  'tw-flex tw-flex-col tw-justify-center tw-gap-1.5 tw-rounded-2xl tw-bg-cream/80 tw-px-4 tw-py-3.5 tw-transition-colors tw-duration-200 focus-within:tw-bg-white focus-within:tw-outline focus-within:tw-outline-2 focus-within:tw-outline-aqua/40';

const LABEL_CLASS =
  'tw-flex tw-items-center tw-gap-1.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-forest';

const CONTROL_CLASS =
  'tw-w-full tw-min-w-0 tw-appearance-none tw-bg-transparent tw-text-[0.92rem] tw-font-semibold tw-leading-snug tw-text-charcoal tw-outline-none';

export default function HeroSearch() {
  const navigate = useNavigate();
  const today = todayISO();
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [error, setError] = useState('');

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

    const params = new URLSearchParams();
    if (destination) params.set('destination', destination);
    if (checkIn && checkOut) {
      params.set('checkin', checkIn);
      params.set('checkout', checkOut);
    }
    if (guests) params.set('guests', guests);
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      role="search"
      aria-label="Search stays"
      className="tw-relative tw-z-20 tw-w-full tw-rounded-[26px] tw-border tw-border-white/80 tw-bg-white tw-p-2.5 tw-shadow-float sm:tw-rounded-[32px] sm:tw-p-3"
    >
      <div className="tw-grid tw-grid-cols-1 tw-gap-2 md:tw-grid-cols-2 lg:tw-grid-cols-[1.25fr_1fr_1fr_0.95fr_auto]">
        <div className={FIELD_CLASS}>
          <label htmlFor="search-destination" className={LABEL_CLASS}>
            <MapPin size={13} aria-hidden="true" /> Destination
          </label>
          <div className="tw-flex tw-items-center tw-gap-2">
            <select
              id="search-destination"
              className={`${CONTROL_CLASS} tw-cursor-pointer`}
              value={destination}
              onChange={(event) => {
                setDestination(event.target.value);
                setError('');
              }}
            >
              <option value="">Where to?</option>
              {destinations.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}, {item.state}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="tw-shrink-0 tw-text-muted-light" aria-hidden="true" />
          </div>
        </div>

        <div className={FIELD_CLASS}>
          <label htmlFor="search-checkin" className={LABEL_CLASS}>
            <CalendarDays size={13} aria-hidden="true" /> Check-in
          </label>
          <input
            id="search-checkin"
            type="date"
            className={CONTROL_CLASS}
            min={today}
            value={checkIn}
            onChange={(event) => handleCheckIn(event.target.value)}
          />
        </div>

        <div className={FIELD_CLASS}>
          <label htmlFor="search-checkout" className={LABEL_CLASS}>
            <CalendarDays size={13} aria-hidden="true" /> Check-out
          </label>
          <input
            id="search-checkout"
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
          <label htmlFor="search-guests" className={LABEL_CLASS}>
            <Users size={13} aria-hidden="true" /> Guests
          </label>
          <div className="tw-flex tw-items-center tw-gap-2">
            <select
              id="search-guests"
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
          className="tw-inline-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-2xl tw-bg-forest tw-px-7 tw-py-4 tw-text-sm tw-font-bold tw-text-white tw-shadow-soft tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-shadow-float focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-2 focus-visible:tw-outline-aqua"
        >
          <Search size={17} aria-hidden="true" />
          Search
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="tw-px-3 tw-pb-1 tw-pt-2.5 tw-text-sm tw-font-medium tw-text-danger"
        >
          {error}
        </p>
      )}
    </form>
  );
}
