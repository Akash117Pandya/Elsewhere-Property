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

export default function SearchBar({ variant = 'hero' }) {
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
    params.set('guests', guests);
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <form
      className={`search-bar search-bar--${variant}`}
      onSubmit={handleSubmit}
      noValidate
      role="search"
      aria-label="Search stays"
    >
      <div className="search-bar__field">
        <label htmlFor="search-destination">
          <MapPin size={14} aria-hidden="true" /> Destination
        </label>
        <div className="select-wrap">
          <select
            id="search-destination"
            className="search-bar__control"
            value={destination}
            onChange={(event) => {
              setDestination(event.target.value);
              setError('');
            }}
          >
            <option value="">Anywhere in India</option>
            {destinations.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}, {item.state}
              </option>
            ))}
          </select>
          <ChevronDown size={17} className="select-wrap__icon" aria-hidden="true" />
        </div>
      </div>

      <div className="search-bar__field">
        <label htmlFor="search-checkin">
          <CalendarDays size={14} aria-hidden="true" /> Check in
        </label>
        <input
          id="search-checkin"
          type="date"
          className="search-bar__control search-bar__control--date"
          min={today}
          value={checkIn}
          onChange={(event) => handleCheckIn(event.target.value)}
        />
      </div>

      <div className="search-bar__field">
        <label htmlFor="search-checkout">
          <CalendarDays size={14} aria-hidden="true" /> Check out
        </label>
        <input
          id="search-checkout"
          type="date"
          className="search-bar__control search-bar__control--date"
          min={checkIn ? addDays(checkIn, 1) : addDays(today, 1)}
          value={checkOut}
          onChange={(event) => {
            setCheckOut(event.target.value);
            setError('');
          }}
        />
      </div>

      <div className="search-bar__field">
        <label htmlFor="search-guests">
          <Users size={14} aria-hidden="true" /> Guests
        </label>
        <div className="select-wrap">
          <select
            id="search-guests"
            className="search-bar__control"
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
          >
            {GUEST_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown size={17} className="select-wrap__icon" aria-hidden="true" />
        </div>
      </div>

      <button type="submit" className="btn btn--primary search-bar__submit">
        <Search size={17} aria-hidden="true" />
        Search stays
      </button>

      {error && (
        <p className="search-bar__error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
