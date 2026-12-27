import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  CreditCard,
  Info,
  Landmark,
  Loader2,
  Lock,
  MapPin,
  Moon,
  ShieldCheck,
  Smartphone,
  Star,
  Users,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import BookingSteps from '../components/booking/BookingSteps';
import OrderSummary from '../components/booking/OrderSummary';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { useToast } from '../context/ToastContext';
import { getPropertyById, getPropertyBySlug } from '../data/properties';
import {
  COUNTRIES,
  PAYMENT_METHODS,
  computeBookingPricing,
  getPaymentMethod,
  syncGuestSplit,
  validateGuestDetails,
  validateReservation,
} from '../utils/booking';
import { addDays, nightsBetween, todayISO } from '../utils/dates';
import { formatINR, pluralize } from '../utils/format';

const SHELL = 'tw-mx-auto tw-w-full tw-max-w-[1320px] tw-px-5 sm:tw-px-8 lg:tw-px-10';
const EYEBROW = 'tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep';
const LABEL =
  'tw-flex tw-items-center tw-gap-1.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-forest';
const INPUT =
  'tw-mt-2 tw-w-full tw-min-w-0 tw-rounded-xl tw-border tw-border-line-strong tw-bg-white tw-px-3.5 tw-py-3 tw-text-sm tw-font-semibold tw-text-charcoal tw-outline-none tw-transition-colors placeholder:tw-font-medium placeholder:tw-text-muted-light focus:tw-border-forest focus:tw-ring-2 focus:tw-ring-forest/10';
const INPUT_ERROR =
  'tw-border-danger/60 focus:tw-border-danger focus:tw-ring-danger/10';
const ERROR_TEXT = 'tw-mt-1.5 tw-text-xs tw-font-semibold tw-leading-relaxed tw-text-danger';
const PRIMARY =
  'tw-inline-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-shadow-soft tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-gap-3 focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-2 focus-visible:tw-outline-forest disabled:tw-cursor-not-allowed disabled:tw-opacity-55 disabled:hover:tw-gap-2';
const SECONDARY =
  'tw-inline-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-2 focus-visible:tw-outline-forest';

function buildInitialState(property, searchParams, savedDraft, user) {
  const queryCheckIn = searchParams.get('checkin') || '';
  const queryCheckOut = searchParams.get('checkout') || '';
  const queryGuestsRaw = Number(searchParams.get('guests'));
  const queryGuests =
    Number.isFinite(queryGuestsRaw) && queryGuestsRaw > 0
      ? Math.min(Math.floor(queryGuestsRaw), property.guests)
      : null;

  const draft =
    savedDraft && savedDraft.propertyId === property.id && savedDraft.step
      ? savedDraft
      : null;
  const matchesDraft = Boolean(
    draft &&
      draft.checkIn === queryCheckIn &&
      draft.checkOut === queryCheckOut &&
      String(draft.guests ?? '') === String(queryGuests ?? '')
  );

  const defaultGuests = queryGuests ?? Math.min(2, property.guests);
  const step = matchesDraft && [1, 2, 3].includes(Number(draft.step)) ? Number(draft.step) : 1;
  const checkIn = matchesDraft ? draft.checkIn || '' : queryCheckIn;
  const checkOut = matchesDraft ? draft.checkOut || '' : queryCheckOut;
  const guests =
    matchesDraft && Number(draft.guests) > 0 ? Number(draft.guests) : defaultGuests;

  const baseDetails = {
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    country: 'India',
    adults: guests,
    children: 0,
    specialRequests: '',
  };

  let guestDetails = baseDetails;
  if (matchesDraft && draft.guestDetails) {
    const merged = { ...baseDetails, ...draft.guestDetails };
    const adults = Number(merged.adults) || 0;
    const children = Number(merged.children) || 0;
    guestDetails =
      adults + children > 0 ? { ...merged, adults, children } : { ...merged, adults: guests, children: 0 };
  }

  const paymentMethod =
    matchesDraft && draft.paymentMethod && getPaymentMethod(draft.paymentMethod)
      ? draft.paymentMethod
      : 'upi';

  return { step, checkIn, checkOut, guests, guestDetails, paymentMethod };
}

function BookingNotFound() {
  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      <div className={`${SHELL} tw-flex tw-flex-col tw-items-center tw-py-20 tw-text-center lg:tw-py-28`}>
        <span
          className="tw-grid tw-h-16 tw-w-16 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
          aria-hidden="true"
        >
          <Info size={26} />
        </span>
        <p className={`tw-mt-5 ${EYEBROW}`}>Stay not found</p>
        <h1 className="tw-mt-3 tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl">
          We could not find that stay.
        </h1>
        <p className="tw-mt-3 tw-max-w-[460px] tw-text-sm tw-leading-relaxed tw-text-muted sm:tw-text-base">
          The property link may be old or incorrect. Explore our collection to start a new
          reservation.
        </p>
        <div className="tw-mt-7 tw-flex tw-flex-wrap tw-items-center tw-justify-center tw-gap-3">
          <Link to="/explore" className={PRIMARY}>
            Explore Stays <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/" className={SECONDARY}>
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function BookingFlowPage() {
  const { propertyId } = useParams();
  const property = getPropertyById(propertyId) || getPropertyBySlug(propertyId);

  if (!property) return <BookingNotFound />;
  return <BookingFlow key={property.id} property={property} />;
}

function BookingFlow({ property }) {
  usePageTitle(`Book ${property.title}`);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();
  const { draft, createBooking, saveDraft, clearDraft } = useBookings();
  const { showToast } = useToast();

  const initial = useMemo(
    () => buildInitialState(property, searchParams, draft, user),
    // Initial values are captured once; later edits live in component state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [property.id]
  );

  const [step, setStep] = useState(initial.step);
  const [checkIn, setCheckIn] = useState(initial.checkIn);
  const [checkOut, setCheckOut] = useState(initial.checkOut);
  const [guests, setGuests] = useState(initial.guests);
  const [guestDetails, setGuestDetails] = useState(initial.guestDetails);
  const [paymentMethod, setPaymentMethod] = useState(initial.paymentMethod);
  const [reservationErrors, setReservationErrors] = useState({});
  const [guestErrors, setGuestErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const submittingRef = useRef(false);
  const timerRef = useRef(null);

  const today = todayISO();
  const nights = Math.max(0, nightsBetween(checkIn, checkOut));
  const hasNights = Boolean(checkIn && checkOut) && nights > 0;
  const pricing = computeBookingPricing(property, hasNights ? nights : 0);
  const selectedMethod = getPaymentMethod(paymentMethod) || PAYMENT_METHODS[0];

  const locationLine = property.locality
    .toLowerCase()
    .includes(property.city.toLowerCase())
    ? `${property.locality}, ${property.state}`
    : `${property.locality}, ${property.city}, ${property.state}`;

  // Save the in-progress draft so a refresh keeps the step and guest form.
  useEffect(() => {
    saveDraft({
      propertyId: property.id,
      step,
      checkIn,
      checkOut,
      guests,
      guestDetails,
      paymentMethod,
    });
  }, [
    property.id,
    step,
    checkIn,
    checkOut,
    guests,
    guestDetails,
    paymentMethod,
    saveDraft,
  ]);

  // Keep reservation values in the URL so refresh and sharing keep the trip.
  useEffect(() => {
    const currentIn = searchParams.get('checkin') || '';
    const currentOut = searchParams.get('checkout') || '';
    const currentGuests = searchParams.get('guests') || '';
    if (
      currentIn === checkIn &&
      currentOut === checkOut &&
      currentGuests === String(guests || '')
    ) {
      return;
    }
    const params = new URLSearchParams(searchParams);
    if (checkIn) params.set('checkin', checkIn);
    else params.delete('checkin');
    if (checkOut) params.set('checkout', checkOut);
    else params.delete('checkout');
    if (guests) params.set('guests', String(guests));
    else params.delete('guests');
    setSearchParams(params, { replace: true });
  }, [checkIn, checkOut, guests, searchParams, setSearchParams]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCheckInChange = (value) => {
    setCheckIn(value);
    setReservationErrors((prev) => ({ ...prev, checkIn: undefined, checkOut: undefined }));
  };

  const handleCheckOutChange = (value) => {
    setCheckOut(value);
    setReservationErrors((prev) => ({ ...prev, checkOut: undefined }));
  };

  const handleGuestsChange = (value) => {
    setGuests(Number(value) || 0);
    setReservationErrors((prev) => ({ ...prev, guests: undefined }));
  };

  const handleReservationContinue = () => {
    const errors = validateReservation({ checkIn, checkOut, guests }, property);
    setReservationErrors(errors);
    if (Object.keys(errors).length > 0) {
      showToast('Please fix the reservation details before continuing.', 'error');
      return;
    }
    setGuestDetails((prev) => syncGuestSplit(prev, Number(guests)));
    setGuestErrors({});
    setStep(2);
  };

  const updateGuestField = (field) => (event) => {
    const raw = event.target.value;
    const value =
      field === 'adults' || field === 'children'
        ? Math.max(0, Math.floor(Number(raw) || 0))
        : raw;
    const next = { ...guestDetails, [field]: value };
    setGuestDetails(next);

    if (field === 'adults' || field === 'children') {
      const total = (Number(next.adults) || 0) + (Number(next.children) || 0);
      if (total > 0) setGuests(total);
    }

    setGuestErrors((prev) => {
      const touchesCount = field === 'adults' || field === 'children';
      if (!prev[field] && !(touchesCount && prev.guests)) return prev;
      const cleared = { ...prev, [field]: undefined };
      if (touchesCount) cleared.guests = undefined;
      return cleared;
    });
  };

  const handleGuestContinue = () => {
    const errors = validateGuestDetails(guestDetails, property);
    setGuestErrors(errors);
    if (Object.keys(errors).length > 0) {
      showToast('Please check the guest details before continuing.', 'error');
      return;
    }
    setGuests(Number(guestDetails.adults) + Number(guestDetails.children));
    setStep(3);
  };

  const handlePay = () => {
    if (submittingRef.current) return;

    const details = syncGuestSplit(guestDetails, Number(guests));
    const reservationProblems = validateReservation({ checkIn, checkOut, guests }, property);
    if (Object.keys(reservationProblems).length > 0) {
      setReservationErrors(reservationProblems);
      setStep(1);
      showToast('Check your dates and guests again before paying.', 'error');
      return;
    }

    const detailsProblems = validateGuestDetails(details, property);
    if (Object.keys(detailsProblems).length > 0) {
      setGuestErrors(detailsProblems);
      setStep(2);
      showToast('Check the guest details again before paying.', 'error');
      return;
    }

    const method = getPaymentMethod(paymentMethod);
    if (!method) {
      showToast('Choose a payment method to continue.', 'error');
      return;
    }

    submittingRef.current = true;
    setProcessing(true);

    timerRef.current = window.setTimeout(() => {
      try {
        const booking = createBooking({
          property,
          checkIn,
          checkOut,
          guestDetails: details,
          paymentMethod: method.id,
          userEmail: user?.email || details.email,
        });
        clearDraft();
        showToast('Demo payment successful. Your booking is confirmed.', 'success');
        navigate(`/booking-confirmation/${booking.bookingId}`, { replace: true });
      } catch {
        submittingRef.current = false;
        setProcessing(false);
        showToast('We could not complete the demo payment. Please try again.', 'error');
      }
    }, 1200);
  };

  const maxGuestOptions = Math.max(property.guests, Number(guests) || 0);

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      <header className="tw-relative tw-overflow-hidden tw-border-b tw-border-line tw-bg-shell">
        <div
          className="tw-pointer-events-none tw-absolute -tw-right-24 -tw-top-24 tw-h-[360px] tw-w-[360px] tw-rounded-full tw-border tw-border-forest-line/60"
          aria-hidden="true"
        />
        <div
          className="tw-pointer-events-none tw-absolute -tw-left-16 tw-bottom-0 tw-h-48 tw-w-48 tw-rounded-full tw-bg-forest-soft/50"
          aria-hidden="true"
        />

        <div className={`${SHELL} tw-relative tw-pb-8 tw-pt-6 lg:tw-pb-10 lg:tw-pt-8`}>
          <nav
            aria-label="Breadcrumb"
            className="tw-flex tw-flex-wrap tw-items-center tw-gap-2 tw-text-xs tw-font-medium tw-text-muted"
          >
            <Link to="/" className="tw-transition-colors hover:tw-text-forest">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to={`/property/${property.slug}`}
              className="tw-transition-colors hover:tw-text-forest"
            >
              {property.title}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="tw-text-charcoal">
              Booking
            </span>
          </nav>

          <div className="tw-mt-6 tw-flex tw-flex-col tw-gap-4 lg:tw-flex-row lg:tw-items-end lg:tw-justify-between">
            <div className="tw-max-w-[640px]">
              <p className={`tw-flex tw-items-center tw-gap-2.5 ${EYEBROW}`}>
                <ShieldCheck size={14} className="tw-text-forest" aria-hidden="true" />
                Secure demo checkout
              </p>
              <h1 className="tw-mt-3 tw-font-sans tw-text-[2.3rem] tw-font-semibold tw-leading-[1.0] tw-tracking-[-0.05em] tw-text-charcoal sm:tw-text-5xl">
                Complete your{' '}
                <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
                  booking
                </span>
              </h1>
              <p className="tw-mt-3 tw-max-w-[540px] tw-text-sm tw-leading-relaxed tw-text-muted sm:tw-text-base">
                Reserve {property.title} in a few simple steps. You can review everything before
                you pay.
              </p>
            </div>
            <p className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-4 tw-py-2 tw-text-xs tw-font-semibold tw-text-muted">
              <Lock size={13} className="tw-text-forest" aria-hidden="true" />
              No real payment is taken in this demo
            </p>
          </div>

          <div className="tw-mt-7 tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-4 tw-shadow-sm sm:tw-p-5">
            <BookingSteps currentStep={step} />
          </div>
        </div>
      </header>

      <div className={`${SHELL} tw-py-8 lg:tw-py-12`}>
        <div className="tw-grid tw-items-start tw-gap-6 lg:tw-grid-cols-[minmax(0,1fr)_380px] lg:tw-gap-10">
          <div className="tw-order-2 tw-min-w-0 lg:tw-order-1">
            <section className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-7 lg:tw-p-8">
              {step === 1 && (
                <div>
                  <p className={EYEBROW}>Step 1 · Reservation</p>
                  <h2 className="tw-mt-2 tw-font-sans tw-text-2xl tw-font-semibold tw-leading-tight tw-tracking-[-0.03em] tw-text-charcoal sm:tw-text-3xl">
                    Review your reservation
                  </h2>
                  <p className="tw-mt-2 tw-text-sm tw-leading-relaxed tw-text-muted">
                    Check the stay and adjust your dates or guest count before you continue.
                  </p>

                  <div className="tw-mt-6 tw-grid tw-items-center tw-gap-4 tw-rounded-[24px] tw-border tw-border-line tw-bg-shell tw-p-3 sm:tw-grid-cols-[190px_minmax(0,1fr)]">
                    <div className="tw-relative tw-aspect-[4/3] tw-overflow-hidden tw-rounded-[18px] tw-bg-sand">
                      <img
                        src={property.images[0]}
                        alt={`${property.title} — ${property.tagline}`}
                        className="tw-h-full tw-w-full tw-object-cover"
                      />
                    </div>
                    <div className="tw-min-w-0 tw-pb-1 tw-px-1 sm:tw-px-0 sm:tw-pb-0">
                      <span className="tw-inline-flex tw-flex-wrap tw-items-center tw-gap-1.5 tw-rounded-full tw-border tw-border-forest-line tw-bg-white tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-forest">
                        {property.type} · {property.collection}
                      </span>
                      <h3 className="tw-mt-2 tw-font-sans tw-text-xl tw-font-semibold tw-leading-tight tw-tracking-[-0.03em] tw-text-charcoal sm:tw-text-2xl">
                        {property.title}
                      </h3>
                      <p className="tw-mt-1.5 tw-flex tw-items-start tw-gap-1.5 tw-text-xs tw-leading-relaxed tw-text-muted">
                        <MapPin size={14} className="tw-mt-0.5 tw-shrink-0 tw-text-clay" aria-hidden="true" />
                        {locationLine}
                      </p>
                      <p className="tw-mt-2 tw-flex flex-wrap tw-items-center tw-gap-x-3 tw-gap-y-1 tw-text-xs tw-text-muted">
                        <span className="tw-inline-flex tw-items-center tw-gap-1 tw-font-semibold tw-text-charcoal">
                          <Star size={12} fill="currentColor" className="tw-text-gold" aria-hidden="true" />
                          {property.rating.toFixed(2)}
                        </span>
                        <span>Hosted by {property.host?.name || 'Elsewhere Host'}</span>
                      </p>
                    </div>
                  </div>

                  <div className="tw-mt-6 tw-grid tw-gap-4 sm:tw-grid-cols-2">
                    <div>
                      <label htmlFor="booking-flow-checkin" className={LABEL}>
                        <CalendarDays size={13} aria-hidden="true" /> Check-in date
                      </label>
                      <input
                        id="booking-flow-checkin"
                        type="date"
                        min={today}
                        value={checkIn}
                        onChange={(event) => handleCheckInChange(event.target.value)}
                        aria-invalid={reservationErrors.checkIn ? 'true' : undefined}
                        aria-describedby={reservationErrors.checkIn ? 'booking-flow-checkin-error' : undefined}
                        className={`${INPUT} ${reservationErrors.checkIn ? INPUT_ERROR : ''}`}
                      />
                      {reservationErrors.checkIn && (
                        <p id="booking-flow-checkin-error" role="alert" className={ERROR_TEXT}>
                          {reservationErrors.checkIn}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-flow-checkout" className={LABEL}>
                        <CalendarDays size={13} aria-hidden="true" /> Check-out date
                      </label>
                      <input
                        id="booking-flow-checkout"
                        type="date"
                        min={checkIn ? addDays(checkIn, 1) : addDays(today, 1)}
                        value={checkOut}
                        onChange={(event) => handleCheckOutChange(event.target.value)}
                        aria-invalid={reservationErrors.checkOut ? 'true' : undefined}
                        aria-describedby={
                          reservationErrors.checkOut ? 'booking-flow-checkout-error' : undefined
                        }
                        className={`${INPUT} ${reservationErrors.checkOut ? INPUT_ERROR : ''}`}
                      />
                      {reservationErrors.checkOut && (
                        <p id="booking-flow-checkout-error" role="alert" className={ERROR_TEXT}>
                          {reservationErrors.checkOut}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="tw-mt-4 tw-max-w-[340px]">
                    <label htmlFor="booking-flow-guests" className={LABEL}>
                      <Users size={13} aria-hidden="true" /> Number of guests
                    </label>
                    <div className="tw-relative">
                      <select
                        id="booking-flow-guests"
                        value={guests}
                        onChange={(event) => handleGuestsChange(event.target.value)}
                        aria-invalid={reservationErrors.guests ? 'true' : undefined}
                        aria-describedby={reservationErrors.guests ? 'booking-flow-guests-error' : undefined}
                        className={`${INPUT} tw-cursor-pointer tw-appearance-none tw-pr-10 ${
                          reservationErrors.guests ? INPUT_ERROR : ''
                        }`}
                      >
                        {Array.from({ length: maxGuestOptions }, (_, index) => index + 1).map(
                          (count) => (
                            <option key={count} value={count}>
                              {pluralize(count, 'guest')}
                              {count === property.guests ? ' (maximum)' : ''}
                            </option>
                          )
                        )}
                      </select>
                      <ChevronDown
                        size={16}
                        className="tw-pointer-events-none tw-absolute tw-right-3.5 tw-top-[2.55rem] tw-text-muted"
                        aria-hidden="true"
                      />
                    </div>
                    {reservationErrors.guests && (
                      <p id="booking-flow-guests-error" role="alert" className={ERROR_TEXT}>
                        {reservationErrors.guests}
                      </p>
                    )}
                  </div>

                  <div className="tw-mt-5 tw-flex tw-flex-wrap tw-items-center tw-gap-2">
                    <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-bg-forest-soft tw-px-3 tw-py-1.5 tw-text-xs tw-font-bold tw-text-forest">
                      <Moon size={13} aria-hidden="true" />
                      {hasNights ? pluralize(nights, 'night') : 'Select dates to see nights'}
                    </span>
                    <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-bg-shell tw-px-3 tw-py-1.5 tw-text-xs tw-font-semibold tw-text-muted">
                      <Users size={13} aria-hidden="true" />
                      Up to {pluralize(property.guests, 'guest')}
                    </span>
                  </div>

                  {hasNights && (
                    <p className="tw-mt-4 tw-rounded-2xl tw-bg-shell tw-px-4 tw-py-3 tw-text-xs tw-leading-relaxed tw-text-muted">
                      {formatINR(property.price)} per night × {pluralize(nights, 'night')}. Fees
                      and taxes are shown in your price breakdown.
                    </p>
                  )}

                  <div className="tw-mt-7 tw-flex tw-flex-col-reverse tw-gap-2.5 sm:tw-flex-row sm:tw-items-center sm:tw-justify-between">
                    <Link to={`/property/${property.slug}`} className={SECONDARY}>
                      <ChevronLeft size={16} aria-hidden="true" />
                      Back to property
                    </Link>
                    <button type="button" onClick={handleReservationContinue} className={PRIMARY}>
                      Continue to guest details <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <p className={EYEBROW}>Step 2 · Guest information</p>
                  <h2 className="tw-mt-2 tw-font-sans tw-text-2xl tw-font-semibold tw-leading-tight tw-tracking-[-0.03em] tw-text-charcoal sm:tw-text-3xl">
                    Tell us who is coming
                  </h2>
                  <p className="tw-mt-2 tw-text-sm tw-leading-relaxed tw-text-muted">
                    The lead guest gets the booking updates. All fields are needed unless marked
                    optional.
                  </p>

                  <form
                    className="tw-mt-6"
                    noValidate
                    onSubmit={(event) => {
                      event.preventDefault();
                      handleGuestContinue();
                    }}
                  >
                    <div className="tw-grid tw-gap-4 sm:tw-grid-cols-2">
                      <div className="sm:tw-col-span-2">
                        <label htmlFor="guest-full-name" className={LABEL}>
                          Full name
                        </label>
                        <input
                          id="guest-full-name"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g. Ananya Sharma"
                          value={guestDetails.fullName}
                          onChange={updateGuestField('fullName')}
                          aria-invalid={guestErrors.fullName ? 'true' : undefined}
                          aria-describedby={guestErrors.fullName ? 'guest-full-name-error' : undefined}
                          className={`${INPUT} ${guestErrors.fullName ? INPUT_ERROR : ''}`}
                        />
                        {guestErrors.fullName && (
                          <p id="guest-full-name-error" role="alert" className={ERROR_TEXT}>
                            {guestErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="guest-email" className={LABEL}>
                          Email address
                        </label>
                        <input
                          id="guest-email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={guestDetails.email}
                          onChange={updateGuestField('email')}
                          aria-invalid={guestErrors.email ? 'true' : undefined}
                          aria-describedby={guestErrors.email ? 'guest-email-error' : undefined}
                          className={`${INPUT} ${guestErrors.email ? INPUT_ERROR : ''}`}
                        />
                        {guestErrors.email && (
                          <p id="guest-email-error" role="alert" className={ERROR_TEXT}>
                            {guestErrors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="guest-phone" className={LABEL}>
                          Phone number
                        </label>
                        <input
                          id="guest-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="+91 98450 12345"
                          value={guestDetails.phone}
                          onChange={updateGuestField('phone')}
                          aria-invalid={guestErrors.phone ? 'true' : undefined}
                          aria-describedby={guestErrors.phone ? 'guest-phone-error' : undefined}
                          className={`${INPUT} ${guestErrors.phone ? INPUT_ERROR : ''}`}
                        />
                        {guestErrors.phone && (
                          <p id="guest-phone-error" role="alert" className={ERROR_TEXT}>
                            {guestErrors.phone}
                          </p>
                        )}
                      </div>

                      <div className="sm:tw-col-span-2">
                        <label htmlFor="guest-country" className={LABEL}>
                          Country
                        </label>
                        <div className="tw-relative">
                          <select
                            id="guest-country"
                            autoComplete="country-name"
                            value={guestDetails.country}
                            onChange={updateGuestField('country')}
                            aria-invalid={guestErrors.country ? 'true' : undefined}
                            aria-describedby={guestErrors.country ? 'guest-country-error' : undefined}
                            className={`${INPUT} tw-cursor-pointer tw-appearance-none tw-pr-10 ${
                              guestErrors.country ? INPUT_ERROR : ''
                            }`}
                          >
                            <option value="">Select your country</option>
                            {COUNTRIES.map((country) => (
                              <option key={country} value={country}>
                                {country}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            size={16}
                            className="tw-pointer-events-none tw-absolute tw-right-3.5 tw-top-[2.55rem] tw-text-muted"
                            aria-hidden="true"
                          />
                        </div>
                        {guestErrors.country && (
                          <p id="guest-country-error" role="alert" className={ERROR_TEXT}>
                            {guestErrors.country}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="guest-adults" className={LABEL}>
                          Number of adults
                        </label>
                        <input
                          id="guest-adults"
                          type="number"
                          min="1"
                          max={property.guests}
                          step="1"
                          inputMode="numeric"
                          value={guestDetails.adults}
                          onChange={updateGuestField('adults')}
                          aria-invalid={guestErrors.adults || guestErrors.guests ? 'true' : undefined}
                          aria-describedby={
                            guestErrors.adults
                              ? 'guest-adults-error'
                              : guestErrors.guests
                                ? 'guest-count-error'
                                : undefined
                          }
                          className={`${INPUT} ${
                            guestErrors.adults || guestErrors.guests ? INPUT_ERROR : ''
                          }`}
                        />
                        {guestErrors.adults && (
                          <p id="guest-adults-error" role="alert" className={ERROR_TEXT}>
                            {guestErrors.adults}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="guest-children" className={LABEL}>
                          Number of children
                        </label>
                        <input
                          id="guest-children"
                          type="number"
                          min="0"
                          max={property.guests}
                          step="1"
                          inputMode="numeric"
                          value={guestDetails.children}
                          onChange={updateGuestField('children')}
                          aria-invalid={guestErrors.children || guestErrors.guests ? 'true' : undefined}
                          aria-describedby={
                            guestErrors.children
                              ? 'guest-children-error'
                              : guestErrors.guests
                                ? 'guest-count-error'
                                : undefined
                          }
                          className={`${INPUT} ${
                            guestErrors.children || guestErrors.guests ? INPUT_ERROR : ''
                          }`}
                        />
                        {guestErrors.children && (
                          <p id="guest-children-error" role="alert" className={ERROR_TEXT}>
                            {guestErrors.children}
                          </p>
                        )}
                      </div>

                      <div className="sm:tw-col-span-2">
                        {guestErrors.guests && (
                          <p
                            id="guest-count-error"
                            role="alert"
                            className="tw-rounded-2xl tw-border tw-border-danger/20 tw-bg-danger/5 tw-px-3.5 tw-py-2.5 tw-text-xs tw-font-semibold tw-leading-relaxed tw-text-danger"
                          >
                            {guestErrors.guests}
                          </p>
                        )}
                        <p className="tw-mt-2 tw-flex tw-wrap tw-items-center tw-gap-1.5 tw-text-xs tw-leading-relaxed tw-text-muted">
                          <Users size={13} className="tw-shrink-0" aria-hidden="true" />
                          {(Number(guestDetails.adults) || 0) + (Number(guestDetails.children) || 0)}{' '}
                          of {property.guests} guests allowed at this home.
                        </p>
                      </div>

                      <div className="sm:tw-col-span-2">
                        <label htmlFor="guest-requests" className={LABEL}>
                          Special requests
                          <span className="tw-font-semibold tw-normal-case tw-tracking-normal tw-text-muted-light">
                            (optional)
                          </span>
                        </label>
                        <textarea
                          id="guest-requests"
                          rows={4}
                          maxLength={500}
                          placeholder="Arrival time, dietary needs, a special occasion…"
                          value={guestDetails.specialRequests}
                          onChange={updateGuestField('specialRequests')}
                          aria-invalid={guestErrors.specialRequests ? 'true' : undefined}
                          aria-describedby={
                            guestErrors.specialRequests ? 'guest-requests-error' : 'guest-requests-hint'
                          }
                          className={`${INPUT} tw-resize-y ${
                            guestErrors.specialRequests ? INPUT_ERROR : ''
                          }`}
                        />
                        <div className="tw-mt-1.5 tw-flex tw-items-start tw-justify-between tw-gap-3">
                          {guestErrors.specialRequests ? (
                            <p id="guest-requests-error" role="alert" className={ERROR_TEXT}>
                              {guestErrors.specialRequests}
                            </p>
                          ) : (
                            <p id="guest-requests-hint" className="tw-text-xs tw-leading-relaxed tw-text-muted">
                              The host will try to help. Requests are not guaranteed.
                            </p>
                          )}
                          <span className="tw-shrink-0 tw-text-xs tw-text-muted-light">
                            {String(guestDetails.specialRequests || '').length}/500
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="tw-mt-7 tw-flex tw-flex-col-reverse tw-gap-2.5 sm:tw-flex-row sm:tw-items-center sm:tw-justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className={SECONDARY}
                      >
                        <ChevronLeft size={16} aria-hidden="true" />
                        Back to reservation
                      </button>
                      <button type="submit" className={PRIMARY}>
                        Continue to payment <ArrowRight size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {step === 3 && (
                <div>
                  <p className={EYEBROW}>Step 3 · Payment</p>
                  <h2 className="tw-mt-2 tw-font-sans tw-text-2xl tw-font-semibold tw-leading-tight tw-tracking-[-0.03em] tw-text-charcoal sm:tw-text-3xl">
                    Choose a payment method
                  </h2>
                  <p className="tw-mt-2 tw-text-sm tw-leading-relaxed tw-text-muted">
                    Pick how you would pay in a live checkout. This demo simulates the payment so
                    you can see the full flow.
                  </p>

                  <div className="tw-mt-5 tw-flex tw-items-start tw-gap-3 tw-rounded-2xl tw-border tw-border-clay/25 tw-bg-clay-soft tw-p-4">
                    <span
                      className="tw-grid tw-h-10 tw-w-10 tw-shrink-0 tw-place-items-center tw-rounded-full tw-bg-white tw-text-clay-deep"
                      aria-hidden="true"
                    >
                      <ShieldCheck size={19} />
                    </span>
                    <div>
                      <p className="tw-flex tw-flex-wrap tw-items-center tw-gap-2 tw-text-sm tw-font-bold tw-text-charcoal">
                        Demonstration mode
                        <span className="tw-rounded-full tw-bg-clay-deep tw-px-2 tw-py-0.5 tw-text-[9px] tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-white">
                          Demo
                        </span>
                      </p>
                      <p className="tw-mt-1.5 tw-text-xs tw-leading-relaxed tw-text-ink">
                        This is a simulated payment. No real money is taken, and no card, UPI or
                        bank details are collected or stored.
                      </p>
                    </div>
                  </div>

                  <fieldset className="tw-mt-6 tw-border-0 tw-p-0" disabled={processing}>
                    <legend className={LABEL}>Payment options</legend>
                    <div className="tw-mt-3 tw-grid tw-gap-3 sm:tw-grid-cols-2">
                      {PAYMENT_METHODS.map((method) => {
                        const Icon =
                          method.id === 'upi'
                            ? Smartphone
                            : method.id === 'netbanking'
                              ? Landmark
                              : CreditCard;
                        const selected = paymentMethod === method.id;
                        return (
                          <label
                            key={method.id}
                            className={`tw-relative tw-flex tw-items-start tw-gap-3 tw-rounded-2xl tw-border tw-p-4 tw-transition-all tw-duration-200 ${
                              selected
                                ? 'tw-border-forest tw-bg-forest-soft tw-shadow-sm'
                                : 'tw-border-line tw-bg-white hover:tw-border-forest'
                            } ${
                              processing
                                ? 'tw-pointer-events-none tw-opacity-55'
                                : 'tw-cursor-pointer'
                            } focus-within:tw-ring-2 focus-within:tw-ring-forest/30`}
                          >
                            <input
                              type="radio"
                              name="payment-method"
                              value={method.id}
                              checked={selected}
                              onChange={() => setPaymentMethod(method.id)}
                              className="tw-sr-only"
                            />
                            <span
                              className={`tw-grid tw-h-10 tw-w-10 tw-shrink-0 tw-place-items-center tw-rounded-full ${
                                selected
                                  ? 'tw-bg-forest tw-text-white'
                                  : 'tw-bg-shell tw-text-forest'
                              }`}
                              aria-hidden="true"
                            >
                              <Icon size={18} />
                            </span>
                            <span className="tw-min-w-0 tw-flex-1">
                              <span className="tw-flex tw-items-center tw-justify-between tw-gap-2">
                                <strong className="tw-text-sm tw-font-bold tw-text-charcoal">
                                  {method.label}
                                </strong>
                                <span
                                  className={`tw-grid tw-h-5 tw-w-5 tw-shrink-0 tw-place-items-center tw-rounded-full tw-border ${
                                    selected
                                      ? 'tw-border-forest tw-bg-forest tw-text-white'
                                      : 'tw-border-line-strong tw-bg-white tw-text-transparent'
                                  }`}
                                  aria-hidden="true"
                                >
                                  <Check size={12} />
                                </span>
                              </span>
                              <span className="tw-mt-1 tw-block tw-text-xs tw-leading-relaxed tw-text-muted">
                                {method.description}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="tw-mt-4 tw-flex tw-items-start tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-cream tw-p-4">
                    <span
                      className="tw-grid tw-h-9 tw-w-9 tw-shrink-0 tw-place-items-center tw-rounded-full tw-bg-white tw-text-forest tw-shadow-sm"
                      aria-hidden="true"
                    >
                      <Info size={17} />
                    </span>
                    <div className="tw-min-w-0">
                      <p className="tw-text-sm tw-font-bold tw-text-charcoal">
                        {selectedMethod.label} selected
                      </p>
                      <p className="tw-mt-1 tw-text-xs tw-leading-relaxed tw-text-muted">
                        {selectedMethod.note}
                      </p>
                    </div>
                  </div>

                  <div className="tw-mt-5 tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3 tw-rounded-2xl tw-bg-forest tw-px-4 tw-py-3.5 tw-text-white sm:tw-px-5">
                    <span className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-white/75">
                      Final amount payable
                    </span>
                    <strong className="tw-font-sans tw-text-2xl tw-font-bold tw-leading-none tw-tracking-[-0.03em]">
                      {hasNights ? formatINR(pricing.totalAmount) : '—'}
                    </strong>
                  </div>
                  <p className="tw-mt-2 tw-text-xs tw-leading-relaxed tw-text-muted">
                    Includes {hasNights ? pluralize(nights, 'night') : 'your stay'}, cleaning fee,
                    service fee and taxes. The full breakdown is shown in your booking summary.
                  </p>

                  {processing && (
                    <p
                      role="status"
                      className="tw-mt-4 tw-flex tw-items-center tw-gap-2.5 tw-rounded-2xl tw-border tw-border-forest-line tw-bg-forest-soft tw-px-4 tw-py-3 tw-text-sm tw-font-semibold tw-text-forest-deep"
                    >
                      <Loader2 size={17} className="tw-animate-spin" aria-hidden="true" />
                      Simulating your demo payment… Please keep this page open.
                    </p>
                  )}

                  <div className="tw-mt-7 tw-flex tw-flex-col-reverse tw-gap-2.5 sm:tw-flex-row sm:tw-items-center sm:tw-justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      disabled={processing}
                      className={`${SECONDARY} disabled:tw-cursor-not-allowed disabled:tw-opacity-55`}
                    >
                      <ChevronLeft size={16} aria-hidden="true" />
                      Back to guest details
                    </button>
                    <button
                      type="button"
                      onClick={handlePay}
                      disabled={processing}
                      aria-busy={processing}
                      className={PRIMARY}
                    >
                      {processing ? (
                        <>
                          <Loader2 size={16} className="tw-animate-spin" aria-hidden="true" />
                          Processing demo payment…
                        </>
                      ) : (
                        <>
                          <Lock size={15} aria-hidden="true" />
                          Pay {hasNights ? formatINR(pricing.totalAmount) : ''} (Demo)
                        </>
                      )}
                    </button>
                  </div>
                  <p className="tw-mt-3 tw-text-center tw-text-xs tw-leading-relaxed tw-text-muted sm:tw-text-right">
                    Pressing Pay confirms a demo booking. You will get a booking reference right
                    away.
                  </p>
                </div>
              )}
            </section>
          </div>

          <div className="tw-order-1 tw-min-w-0 lg:tw-order-2 lg:tw-sticky lg:tw-top-24">
            <OrderSummary
              property={property}
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
