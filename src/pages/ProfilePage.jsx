import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  CalendarDays,
  Check,
  Heart,
  LogOut,
  Luggage,
  Mail,
  MapPin,
  ShieldCheck,
  UserRound,
  Users,
  Wallet,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { COLLECTIONS } from '../data/properties';
import { formatDateRange, formatTimestamp } from '../utils/dates';
import { formatINR, pluralize } from '../utils/format';

export default function ProfilePage() {
  usePageTitle('Your profile');
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, logout, updateProfile } = useAuth();
  const { getBookingsFor, cancelBooking } = useBookings();
  const { count: wishlistCount } = useWishlist();
  const { showToast } = useToast();

  const tab = searchParams.get('tab') === 'account' ? 'account' : 'trips';

  const [details, setDetails] = useState(() => ({
    name: user?.name || '',
    phone: user?.phone || '',
    city: user?.city || '',
  }));
  const [detailErrors, setDetailErrors] = useState({});
  const [preferences, setPreferences] = useState(() => user?.preferences || []);
  const [cancelTarget, setCancelTarget] = useState(null);

  if (!user) return null;

  const bookings = getBookingsFor(user.email);
  const upcomingCount = bookings.filter((booking) => booking.status === 'confirmed').length;
  const firstName = user.name.split(' ')[0];

  const setTab = (nextTab) => {
    const params = new URLSearchParams(searchParams);
    if (nextTab === 'account') params.set('tab', 'account');
    else params.delete('tab');
    setSearchParams(params, { replace: true });
  };

  const updateDetail = (field) => (event) => {
    const { value } = event.target;
    setDetails((prev) => ({ ...prev, [field]: value }));
    if (detailErrors[field]) setDetailErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSaveDetails = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (details.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    const digits = details.phone.replace(/\D/g, '');
    if (details.phone.trim() && (digits.length < 10 || digits.length > 13)) {
      nextErrors.phone = 'Enter a valid phone number with 10 to 13 digits.';
    }
    setDetailErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    updateProfile({
      name: details.name.trim(),
      phone: details.phone.trim(),
      city: details.city.trim(),
    });
    showToast('Your details have been saved.', 'success');
  };

  const togglePreference = (item) => {
    setPreferences((prev) =>
      prev.includes(item) ? prev.filter((value) => value !== item) : [...prev, item]
    );
  };

  const handleSavePreferences = () => {
    updateProfile({ preferences });
    showToast(
      preferences.length
        ? 'Your travel preferences have been saved.'
        : 'Preferences cleared. We’ll keep suggestions broad.',
      'success'
    );
  };

  const confirmCancel = () => {
    if (!cancelTarget) return;
    cancelBooking(cancelTarget.id);
    setCancelTarget(null);
    showToast('Your trip has been cancelled. We hope to see you again soon.', 'info');
  };

  const handleSignOut = () => {
    logout();
    navigate('/', { replace: true });
    showToast('You have been signed out. See you soon.', 'info');
  };

  return (
    <div className="page profile-page">
      <div className="container">
        <header className="profile-head">
          <div className="profile-head__main">
            <Avatar name={user.name} size="xl" tone="clay" />
            <div>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" aria-hidden="true" />
                Your Elsewhere
              </p>
              <h1>Hello, {firstName}.</h1>
              <p className="profile-head__meta">
                <span>
                  <Mail size={14} aria-hidden="true" /> {user.email}
                </span>
                <span>
                  <CalendarDays size={14} aria-hidden="true" /> Member since{' '}
                  {formatTimestamp(user.joinedAt)}
                </span>
              </p>
            </div>
          </div>

          <div className="profile-head__stats">
            <div>
              <strong>{upcomingCount}</strong>
              <span>Upcoming {upcomingCount === 1 ? 'trip' : 'trips'}</span>
            </div>
            <div>
              <strong>{wishlistCount}</strong>
              <span>Saved {wishlistCount === 1 ? 'stay' : 'stays'}</span>
            </div>
          </div>
        </header>

        <div className="profile-tabs" role="tablist" aria-label="Profile sections">
          <button
            type="button"
            id="tab-trips"
            role="tab"
            aria-selected={tab === 'trips'}
            aria-controls="panel-trips"
            className={`profile-tab ${tab === 'trips' ? 'is-active' : ''}`}
            onClick={() => setTab('trips')}
          >
            <Luggage size={17} aria-hidden="true" /> My trips
            <span>{bookings.length}</span>
          </button>
          <button
            type="button"
            id="tab-account"
            role="tab"
            aria-selected={tab === 'account'}
            aria-controls="panel-account"
            className={`profile-tab ${tab === 'account' ? 'is-active' : ''}`}
            onClick={() => setTab('account')}
          >
            <UserRound size={17} aria-hidden="true" /> Account details
          </button>
        </div>

        {tab === 'trips' ? (
          <section
            className="profile-panel"
            id="panel-trips"
            role="tabpanel"
            aria-labelledby="tab-trips"
          >
            {bookings.length === 0 ? (
              <EmptyState
                icon={Luggage}
                eyebrow="A blank calendar"
                title="No trips yet — only possibilities."
                text="When you reserve a home, everything you need for the trip will live here: dates, directions and your host’s details."
                className="empty-state--panel"
                action={
                  <div className="empty-state__actions">
                    <Button to="/explore">Find your next stay</Button>
                    <Button to="/wishlist" variant="secondary">
                      View wishlist
                    </Button>
                  </div>
                }
              />
            ) : (
              <>
                <div className="profile-panel__head">
                  <div>
                    <h2>Your trips</h2>
                    <p>Every Elsewhere reservation, all in one place.</p>
                  </div>
                  <Button to="/explore" variant="secondary" size="sm">
                    Plan another trip
                  </Button>
                </div>

                <div className="trips-list">
                  {bookings.map((booking) => {
                    const cancelled = booking.status === 'cancelled';
                    return (
                      <article
                        className={`trip-card ${cancelled ? 'is-cancelled' : ''}`}
                        key={booking.id}
                      >
                        <Link
                          to={`/property/${booking.propertySlug}`}
                          className="trip-card__media"
                          aria-label={`View ${booking.title}`}
                        >
                          <img src={booking.image} alt={booking.title} loading="lazy" />
                        </Link>

                        <div className="trip-card__body">
                          <div className="trip-card__top">
                            <Badge variant={cancelled ? 'neutral' : 'forest'}>
                              {cancelled ? 'Cancelled' : 'Confirmed'}
                            </Badge>
                            <span className="trip-card__ref">Ref · {booking.id}</span>
                          </div>

                          <h3>
                            <Link to={`/property/${booking.propertySlug}`}>{booking.title}</Link>
                          </h3>
                          <p className="trip-card__loc">
                            <MapPin size={14} aria-hidden="true" /> {booking.locality}
                          </p>

                          <div className="trip-card__details">
                            <div>
                              <CalendarDays size={17} aria-hidden="true" />
                              <span>
                                <small>Dates</small>
                                <strong>{formatDateRange(booking.checkIn, booking.checkOut)}</strong>
                              </span>
                            </div>
                            <div>
                              <Users size={17} aria-hidden="true" />
                              <span>
                                <small>Guests</small>
                                <strong>{pluralize(booking.guests, 'guest')}</strong>
                              </span>
                            </div>
                            <div>
                              <Wallet size={17} aria-hidden="true" />
                              <span>
                                <small>Total</small>
                                <strong>{formatINR(booking.total)}</strong>
                              </span>
                            </div>
                          </div>

                          <div className="trip-card__foot">
                            <Button
                              to={`/property/${booking.propertySlug}`}
                              variant="secondary"
                              size="sm"
                            >
                              {cancelled ? 'Book again' : 'View stay'}
                            </Button>
                            {!cancelled && (
                              <button
                                type="button"
                                className="trip-card__cancel"
                                onClick={() => setCancelTarget(booking)}
                              >
                                Cancel trip
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </>
            )}
          </section>
        ) : (
          <section
            className="profile-panel"
            id="panel-account"
            role="tabpanel"
            aria-labelledby="tab-account"
          >
            <div className="account-grid">
              <form className="account-card" onSubmit={handleSaveDetails} noValidate>
                <div className="account-card__head">
                  <h2>Personal details</h2>
                  <p>Keep these up to date so your host and our team can reach you.</p>
                </div>

                <Input
                  id="profile-name"
                  label="Full name"
                  autoComplete="name"
                  value={details.name}
                  onChange={updateDetail('name')}
                  error={detailErrors.name}
                />

                <div className="field">
                  <label className="field__label" htmlFor="profile-email">
                    Email address
                  </label>
                  <div className="input-wrap">
                    <Mail size={17} className="input-wrap__icon" aria-hidden="true" />
                    <input
                      id="profile-email"
                      type="email"
                      className="input input--with-icon input--is-disabled"
                      value={user.email}
                      disabled
                    />
                  </div>
                  <p className="field__hint">Your email is your sign-in and cannot be changed here.</p>
                </div>

                <div className="form-row">
                  <Input
                    id="profile-phone"
                    label="Phone number"
                    type="tel"
                    placeholder="+91 98450 12345"
                    autoComplete="tel"
                    value={details.phone}
                    onChange={updateDetail('phone')}
                    error={detailErrors.phone}
                  />
                  <Input
                    id="profile-city"
                    label="Home city"
                    placeholder="e.g. Bengaluru"
                    autoComplete="address-level2"
                    value={details.city}
                    onChange={updateDetail('city')}
                  />
                </div>

                <div className="account-card__foot">
                  <Button type="submit">Save changes</Button>
                  <span className="account-card__note">
                    <ShieldCheck size={14} aria-hidden="true" /> Only visible to you and your host.
                  </span>
                </div>
              </form>

              <div className="account-stack">
                <div className="account-card">
                  <div className="account-card__head">
                    <h2>Travel preferences</h2>
                    <p>Tell us what you love. We’ll use it to tune your recommendations.</p>
                  </div>
                  <div className="pref-chips" role="group" aria-label="Travel preferences">
                    {COLLECTIONS.map((item) => {
                      const active = preferences.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          className={`chip chip--lg ${active ? 'is-active' : ''}`}
                          aria-pressed={active}
                          onClick={() => togglePreference(item)}
                        >
                          {active && <Check size={14} aria-hidden="true" />}
                          {item}
                        </button>
                      );
                    })}
                  </div>
                  <p className="account-card__hint">
                    {preferences.length === 0
                      ? 'Nothing selected yet. Pick as many moods as you like.'
                      : `${pluralize(preferences.length, 'mood')} selected.`}
                  </p>
                  <Button variant="secondary" onClick={handleSavePreferences}>
                    Save preferences
                  </Button>
                </div>

                <div className="account-card account-card--session">
                  <div>
                    <h2>Session</h2>
                    <p>
                      Signed in as <strong>{user.email}</strong>. This demo keeps your account in
                      this browser only.
                    </p>
                  </div>
                  <Button variant="secondary" onClick={handleSignOut}>
                    <LogOut size={16} aria-hidden="true" /> Sign out
                  </Button>
                </div>

                <Link to="/wishlist" className="account-wishlist-link">
                  <span className="account-wishlist-link__icon" aria-hidden="true">
                    <Heart size={18} />
                  </span>
                  <span>
                    <strong>Your wishlist</strong>
                    {wishlistCount
                      ? `${pluralize(wishlistCount, 'saved stay')} waiting for you`
                      : 'Nothing saved yet'}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>

      <Modal
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        title="Cancel this trip?"
        size="sm"
      >
        {cancelTarget && (
          <div className="confirm">
            <p className="eyebrow">Cancel reservation</p>
            <h2 className="confirm__title">Cancel this trip?</h2>
            <p className="confirm__intro">
              Your reservation at <strong>{cancelTarget.title}</strong> for{' '}
              {formatDateRange(cancelTarget.checkIn, cancelTarget.checkOut)} will be released
              immediately. You can always book again, subject to availability.
            </p>
            <p className="confirm__note">
              This is a demo booking. Any refund would follow the home’s cancellation policy.
            </p>
            <div className="confirm__actions">
              <Button variant="danger" size="lg" fullWidth onClick={confirmCancel}>
                Yes, cancel trip
              </Button>
              <Button variant="ghost" fullWidth onClick={() => setCancelTarget(null)}>
                Keep my trip
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
