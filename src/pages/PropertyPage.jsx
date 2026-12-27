import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Heart,
  Home,
  Info,
  MapPin,
  Share2,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import Gallery from '../components/property/Gallery';
import BookingCard from '../components/property/BookingCard';
import NeighbourhoodMap from '../components/property/NeighbourhoodMap';
import StayProof from '../components/property/StayProof';
import LocalLens from '../components/property/LocalLens';
import ExplorePropertyCard from '../components/explore/ExplorePropertyCard';
import CompareButton from '../components/compare/CompareButton';
import AppIcon from '../components/ui/AppIcon';
import NotFoundPage from './NotFoundPage';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { getPropertyById, getPropertyBySlug } from '../services/propertyCatalog';
import { HIGHLIGHT_META, getSimilarProperties } from '../data/properties';
import { getReviewsForProperty } from '../data/content';
import {
  SAMPLE_REVIEW_NOTE,
  getDisplayAmenities,
  getGalleryImages,
  getInitials,
  getRatingBreakdown,
  getStayTimes,
} from '../utils/propertyDetails';
import { pluralize } from '../utils/format';
import { recordRecentlyViewed } from '../utils/recentlyViewed';

const SHELL = 'tw-mx-auto tw-w-full tw-max-w-[1320px] tw-px-5 sm:tw-px-8 lg:tw-px-10';
const EYEBROW =
  'tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep';
const SECTION_TITLE =
  'tw-mt-3 tw-font-sans tw-text-[1.9rem] tw-font-semibold tw-leading-[1.06] tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl';
const SECTION = 'tw-border-t tw-border-line tw-py-9 first:tw-border-t-0 first:tw-pt-0 lg:tw-py-12';
const SERIF = 'tw-font-serif tw-font-normal tw-italic tw-text-forest';

function AmenitiesSection({ property, amenities }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? amenities : amenities.slice(0, 4);
  const hasMore = amenities.length > 4;

  return (
    <section className={SECTION} aria-label="Amenities">
      <div className="tw-flex tw-flex-wrap tw-items-end tw-justify-between tw-gap-3">
        <div>
          <p className={EYEBROW}>Amenities</p>
          <h2 className={SECTION_TITLE}>
            What this place <span className={SERIF}>offers</span>
          </h2>
        </div>
        <p className="tw-text-xs tw-font-semibold tw-text-muted">
          {pluralize(amenities.length, 'amenity')} at {property.title}
        </p>
      </div>

      <ul className="tw-mt-6 tw-grid tw-grid-cols-1 tw-gap-3 sm:tw-grid-cols-2">
        {visible.map((amenity) => (
          <li
            key={amenity.label}
            className="tw-flex tw-items-center tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-px-4 tw-py-3.5"
          >
            <span
              className="tw-grid tw-h-10 tw-w-10 tw-shrink-0 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
              aria-hidden="true"
            >
              <AppIcon name={amenity.icon} size={19} />
            </span>
            <span className="tw-text-[0.95rem] tw-font-semibold tw-text-charcoal">
              {amenity.label}
            </span>
          </li>
        ))}
      </ul>

      {hasMore && (
        <button
          type="button"
          onClick={() => setShowAll((value) => !value)}
          aria-expanded={showAll}
          className="tw-mt-5 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-forest tw-bg-white tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-forest tw-transition-all tw-duration-300 hover:tw-bg-forest hover:tw-text-white"
        >
          {showAll ? 'Show fewer amenities' : `Show all ${amenities.length} amenities`}
          {showAll ? (
            <ChevronUp size={16} aria-hidden="true" />
          ) : (
            <ChevronDown size={16} aria-hidden="true" />
          )}
        </button>
      )}
    </section>
  );
}

export default function PropertyPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const property = getPropertyBySlug(slug) || getPropertyById(slug);

  usePageTitle(property ? property.title : 'Stay not found');
  const { isSaved, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  useEffect(() => {
    if (property?.id) recordRecentlyViewed(property.id);
  }, [property?.id]);

  if (!property) {
    return <NotFoundPage />;
  }

  const saved = isSaved(property.id);
  const host = property.host || {
    name: 'Elsewhere Host',
    since: 2020,
    responseRate: '100%',
    responseTime: 'within an hour',
  };
  const reviews = getReviewsForProperty(property);
  const similar = getSimilarProperties(property, 4);
  const gallery = getGalleryImages(property);
  const amenities = getDisplayAmenities(property);
  const breakdown = getRatingBreakdown(property);
  const stayTimes = getStayTimes(property);

  const rawGuests = Number(searchParams.get('guests'));
  const trip = {
    checkIn: searchParams.get('checkin') || '',
    checkOut: searchParams.get('checkout') || '',
    guests: rawGuests > 0 ? rawGuests : undefined,
  };

  const facts = [
    { icon: Building2, label: 'Property type', value: property.type },
    { icon: Users, label: 'Maximum guests', value: pluralize(property.guests, 'guest') },
    { icon: Home, label: 'Bedrooms', value: pluralize(property.bedrooms, 'bedroom') },
    { icon: BedDouble, label: 'Beds', value: pluralize(property.beds, 'bed') },
    { icon: Bath, label: 'Bathrooms', value: pluralize(property.baths, 'bathroom') },
  ];

  const locationLine = property.locality
    .toLowerCase()
    .includes(property.city.toLowerCase())
    ? `${property.locality}, ${property.state}`
    : `${property.locality}, ${property.city}, ${property.state}`;

  const ruleGroups = [
    {
      title: 'House rules',
      items: [
        `Check-in after ${stayTimes.checkIn}`,
        `Check-out before ${stayTimes.checkOut}`,
        'Primary guest must be 18 or older',
        'Quiet hours after 10:00 pm',
      ],
    },
    {
      title: 'Safety & home',
      items: [
        'Smoke alarm and fire extinguisher',
        'First-aid kit on site',
        'Host available by phone, 24/7',
        'Exact address shared after booking',
      ],
    },
    {
      title: 'Cancellation',
      items: [
        'Free cancellation up to 7 days before check-in',
        '50% refund within 7 days of check-in',
        'No refund within 48 hours of check-in',
        'Date changes subject to availability',
      ],
    },
  ];

  const handleShare = async () => {
    const url = window.location.href;
    const shareData = {
      title: property.title,
      text: `${property.title} — ${property.tagline}`,
      url,
    };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error?.name === 'AbortError') return;
        // Sharing failed for another reason; fall through to copying the link.
      }
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        showToast('Link copied. Share it with your travel crew.', 'success');
        return;
      }
    } catch {
      // Clipboard can be blocked by browser permissions; fall through to the hint.
    }
    showToast('Copy this page link from your browser to share it.', 'info');
  };

  const handleSave = () => {
    const added = toggleWishlist(property.id);
    showToast(
      added
        ? `${property.title} added to your wishlist.`
        : `${property.title} removed from your wishlist.`,
      added ? 'success' : 'info'
    );
  };

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      <header className="tw-border-b tw-border-line tw-bg-shell">
        <div className={`${SHELL} tw-pt-6`}>
          <nav
            aria-label="Breadcrumb"
            className="tw-flex tw-flex-wrap tw-items-center tw-gap-2 tw-text-xs tw-font-medium tw-text-muted"
          >
            <Link to="/" className="tw-transition-colors hover:tw-text-forest">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/explore" className="tw-transition-colors hover:tw-text-forest">
              Explore
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to={`/explore?destination=${encodeURIComponent(property.destination)}`}
              className="tw-transition-colors hover:tw-text-forest"
            >
              {property.destination}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="tw-text-charcoal">
              {property.title}
            </span>
          </nav>
        </div>

        <div
          className={`${SHELL} tw-grid tw-gap-6 tw-pb-8 tw-pt-6 lg:tw-grid-cols-[minmax(0,1fr)_auto] lg:tw-items-end lg:tw-pb-10`}
        >
          <div className="tw-min-w-0">
            <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2.5">
              {property.badge && (
                <span className="tw-inline-flex tw-items-center tw-rounded-full tw-border tw-border-forest-line tw-bg-forest-soft tw-px-3 tw-py-1.5 tw-text-[11px] tw-font-bold tw-text-forest">
                  {property.badge}
                </span>
              )}
              <span className="tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-clay-deep">
                {property.type} · {property.collection}
              </span>
            </div>

            <h1 className="tw-mt-4 tw-font-sans tw-text-[2.4rem] tw-font-semibold tw-leading-[1.0] tw-tracking-[-0.05em] tw-text-charcoal sm:tw-text-5xl lg:tw-text-[3.6rem]">
              {property.title}
            </h1>

            <p className="tw-mt-3 tw-max-w-[640px] tw-text-base tw-leading-relaxed tw-text-muted sm:tw-text-lg">
              {property.tagline}
            </p>

            <div className="tw-mt-5 tw-flex tw-flex-wrap tw-items-center tw-gap-x-4 tw-gap-y-2.5 tw-text-sm">
              <a
                href="#reviews"
                className="tw-inline-flex tw-items-center tw-gap-1.5 tw-font-semibold tw-text-charcoal tw-transition-colors hover:tw-text-forest"
              >
                <Star size={15} fill="currentColor" className="tw-text-gold" aria-hidden="true" />
                {property.rating.toFixed(2)}
                <span className="tw-font-medium tw-text-muted">
                  ({pluralize(property.reviewCount, 'review')})
                </span>
              </a>
              <span className="tw-hidden tw-h-4 tw-w-px tw-bg-line-strong sm:tw-block" aria-hidden="true" />
              <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-text-muted">
                <MapPin size={15} className="tw-text-clay" aria-hidden="true" />
                {property.city}, {property.state}
              </span>
              <span className="tw-hidden tw-h-4 tw-w-px tw-bg-line-strong sm:tw-block" aria-hidden="true" />
              <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-text-muted">
                <ShieldCheck size={15} className="tw-text-forest" aria-hidden="true" />
                Superhost
              </span>
            </div>
          </div>

          <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2.5">
            <CompareButton property={property} />
            <button
              type="button"
              onClick={handleShare}
              className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-4 tw-py-2.5 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-all tw-duration-300 hover:tw-border-forest hover:tw-text-forest"
            >
              <Share2 size={15} aria-hidden="true" />
              Share
            </button>
            <button
              type="button"
              onClick={handleSave}
              aria-pressed={saved}
              aria-label={
                saved
                  ? `Remove ${property.title} from wishlist`
                  : `Save ${property.title} to wishlist`
              }
              className={`tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-px-4 tw-py-2.5 tw-text-sm tw-font-bold tw-transition-all tw-duration-300 ${
                saved
                  ? 'tw-border-forest tw-bg-forest tw-text-white hover:tw-bg-forest-deep'
                  : 'tw-border-line-strong tw-bg-white tw-text-charcoal hover:tw-border-forest hover:tw-text-forest'
              }`}
            >
              <Heart size={15} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
              {saved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </header>

      <section aria-label="Photo gallery" className={`${SHELL} tw-pt-6 lg:tw-pt-8`}>
        <Gallery images={gallery} title={property.title} />
      </section>

      <div
        className={`${SHELL} tw-grid tw-gap-8 tw-py-9 lg:tw-grid-cols-[minmax(0,1fr)_360px] lg:tw-gap-12 lg:tw-py-14 xl:tw-grid-cols-[minmax(0,1fr)_380px]`}
      >
        <div className="tw-order-2 tw-min-w-0 lg:tw-order-1">
          <section className={SECTION} aria-label="Overview">
            <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-4">
              <div className="tw-flex tw-items-center tw-gap-4">
                <span
                  className="tw-grid tw-h-14 tw-w-14 tw-shrink-0 tw-place-items-center tw-rounded-full tw-bg-forest tw-font-sans tw-text-base tw-font-bold tw-text-cream"
                  aria-hidden="true"
                >
                  {getInitials(host.name)}
                </span>
                <div>
                  <h2 className="tw-font-sans tw-text-2xl tw-font-semibold tw-leading-tight tw-tracking-[-0.03em] tw-text-charcoal">
                    Hosted by {host.name}
                  </h2>
                  <p className="tw-mt-1 tw-text-sm tw-text-muted">
                    {property.type} · {pluralize(property.guests, 'guest')} ·{' '}
                    {pluralize(property.bedrooms, 'bedroom')}
                  </p>
                </div>
              </div>
              <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-border tw-border-forest-line tw-bg-forest-soft tw-px-3.5 tw-py-1.5 tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-forest">
                <ShieldCheck size={13} aria-hidden="true" />
                Superhost
              </span>
            </div>

            <div className="tw-mt-7 tw-grid tw-grid-cols-2 tw-gap-3 sm:tw-grid-cols-3 lg:tw-grid-cols-5">
              {facts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4"
                  >
                    <span
                      className="tw-grid tw-h-9 tw-w-9 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
                      aria-hidden="true"
                    >
                      <Icon size={17} />
                    </span>
                    <p className="tw-mt-3 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-muted">
                      {fact.label}
                    </p>
                    <p className="tw-mt-1 tw-text-sm tw-font-bold tw-text-charcoal">{fact.value}</p>
                  </div>
                );
              })}
            </div>

            <div className="tw-mt-6 tw-grid tw-gap-3 sm:tw-grid-cols-2 lg:tw-grid-cols-3">
              {(property.highlightKeys || []).map((key) => {
                const meta = HIGHLIGHT_META[key];
                if (!meta) return null;
                return (
                  <div
                    key={key}
                    className="tw-flex tw-items-start tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-p-4"
                  >
                    <span
                      className="tw-grid tw-h-10 tw-w-10 tw-shrink-0 tw-place-items-center tw-rounded-full tw-bg-white tw-text-forest tw-shadow-sm"
                      aria-hidden="true"
                    >
                      <AppIcon name={meta.icon} size={19} />
                    </span>
                    <div>
                      <p className="tw-text-sm tw-font-bold tw-text-charcoal">{key}</p>
                      <p className="tw-mt-1 tw-text-xs tw-leading-relaxed tw-text-muted">
                        {meta.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className={SECTION} aria-label="About this home">
            <p className={EYEBROW}>The home</p>
            <h2 className={SECTION_TITLE}>
              About this <span className={SERIF}>home</span>
            </h2>
            <div className="tw-mt-5 tw-max-w-[760px] tw-space-y-4">
              {(property.description || []).map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="tw-text-base tw-leading-[1.8] tw-text-muted sm:tw-text-[1.05rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          <section className={SECTION} aria-label="Stay details">
            <p className={EYEBROW}>Good to know</p>
            <h2 className={SECTION_TITLE}>
              Stay <span className={SERIF}>details</span>
            </h2>

            <div className="tw-mt-6 tw-grid tw-gap-4 sm:tw-grid-cols-2">
              <div className="tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-5 sm:tw-p-6">
                <h3 className="tw-flex tw-items-center tw-gap-2 tw-font-sans tw-text-lg tw-font-semibold tw-tracking-[-0.02em] tw-text-charcoal">
                  <Clock size={17} className="tw-text-forest" aria-hidden="true" />
                  Check-in &amp; check-out
                </h3>
                <dl className="tw-mt-3 tw-text-sm">
                  <div className="tw-flex tw-items-center tw-justify-between tw-gap-4 tw-border-b tw-border-line tw-py-3">
                    <dt className="tw-text-muted">Check-in</dt>
                    <dd className="tw-font-semibold tw-text-charcoal">After {stayTimes.checkIn}</dd>
                  </div>
                  <div className="tw-flex tw-items-center tw-justify-between tw-gap-4 tw-py-3">
                    <dt className="tw-text-muted">Check-out</dt>
                    <dd className="tw-font-semibold tw-text-charcoal">Before {stayTimes.checkOut}</dd>
                  </div>
                </dl>
                <p className="tw-mt-2 tw-text-xs tw-leading-relaxed tw-text-muted">
                  Self check-in with a lockbox. Exact directions are shared after you reserve.
                </p>
              </div>

              <div className="tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-5 sm:tw-p-6">
                <h3 className="tw-flex tw-items-center tw-gap-2 tw-font-sans tw-text-lg tw-font-semibold tw-tracking-[-0.02em] tw-text-charcoal">
                  <ShieldCheck size={17} className="tw-text-forest" aria-hidden="true" />
                  Your host
                </h3>
                <div className="tw-mt-3 tw-flex tw-items-center tw-gap-3">
                  <span
                    className="tw-grid tw-h-11 tw-w-11 tw-shrink-0 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-xs tw-font-bold tw-text-forest"
                    aria-hidden="true"
                  >
                    {getInitials(host.name)}
                  </span>
                  <div className="tw-min-w-0">
                    <p className="tw-truncate tw-text-sm tw-font-bold tw-text-charcoal">
                      {host.name}
                    </p>
                    <p className="tw-mt-0.5 tw-text-xs tw-text-muted">
                      Superhost · Hosting since {host.since}
                    </p>
                  </div>
                </div>
                <dl className="tw-mt-3 tw-text-sm">
                  <div className="tw-flex tw-items-center tw-justify-between tw-gap-4 tw-border-b tw-border-line tw-py-3">
                    <dt className="tw-text-muted">Responds</dt>
                    <dd className="tw-font-semibold tw-text-charcoal">{host.responseTime}</dd>
                  </div>
                  <div className="tw-flex tw-items-center tw-justify-between tw-gap-4 tw-py-3">
                    <dt className="tw-text-muted">Response rate</dt>
                    <dd className="tw-font-semibold tw-text-charcoal">{host.responseRate}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          <AmenitiesSection key={property.id} property={property} amenities={amenities} />

          <StayProof property={property} />

          <section className={SECTION} aria-label="Location">
            <p className={EYEBROW}>Neighbourhood</p>
            <h2 className={SECTION_TITLE}>
              Where you’ll <span className={SERIF}>be</span>
            </h2>
            <p className="tw-mt-4 tw-max-w-[640px] tw-text-base tw-leading-relaxed tw-text-muted">
              {locationLine} — {property.tagline}
            </p>

            <div className="tw-mt-6 tw-grid tw-gap-5 lg:tw-grid-cols-[1.15fr_0.85fr]">
              <div className="tw-relative tw-overflow-hidden tw-rounded-[26px] tw-border tw-border-line tw-bg-[#edf0e7]">
                <NeighbourhoodMap locality={property.locality} city={property.state} />
              </div>

              <div className="tw-flex tw-flex-col tw-gap-4">
                <div className="tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-5 sm:tw-p-6">
                  <p className={EYEBROW}>Property address</p>
                  <p className="tw-mt-3 tw-flex tw-items-start tw-gap-2 tw-text-sm tw-font-semibold tw-leading-relaxed tw-text-charcoal">
                    <MapPin size={16} className="tw-mt-0.5 tw-shrink-0 tw-text-clay" aria-hidden="true" />
                    {property.address}
                  </p>
                  <p className="tw-mt-2 tw-text-xs tw-leading-relaxed tw-text-muted">
                    Approximate area shown. The exact address and directions are shared once your
                    reservation is confirmed.
                  </p>
                </div>

                <div className="tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-5 sm:tw-p-6">
                  <p className={EYEBROW}>Nearby attractions</p>
                  <ul className="tw-mt-3 tw-space-y-3">
                    {(property.nearby || []).map((place) => (
                      <li
                        key={place.name}
                        className="tw-flex tw-items-center tw-justify-between tw-gap-3 tw-text-sm"
                      >
                        <span className="tw-flex tw-min-w-0 tw-items-center tw-gap-2 tw-leading-snug tw-text-charcoal">
                          <MapPin size={14} className="tw-shrink-0 tw-text-clay" aria-hidden="true" />
                          {place.name}
                        </span>
                        <span className="tw-shrink-0 tw-rounded-full tw-bg-forest-soft tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-bold tw-text-forest">
                          {place.distance}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
                    </section>

          <LocalLens property={property} />

          <section id="reviews" className={`${SECTION} tw-scroll-mt-28`} aria-label="Guest reviews">
            <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-3">
              <p className={EYEBROW}>Guest reviews</p>
              <span className="tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                Sample data
              </span>
            </div>
            <h2 className={SECTION_TITLE}>
              What <span className={SERIF}>guests</span> say
            </h2>

            <div className="tw-mt-6 tw-grid tw-gap-6 lg:tw-grid-cols-[250px_minmax(0,1fr)] lg:tw-gap-10">
              <div className="tw-h-fit tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-5 sm:tw-p-6">
                <div className="tw-flex tw-items-end tw-gap-3">
                  <span className="tw-font-serif tw-text-5xl tw-leading-none tw-text-forest">
                    {property.rating.toFixed(2)}
                  </span>
                  <div className="tw-pb-0.5">
                    <span className="tw-flex tw-items-center tw-gap-1 tw-text-sm tw-font-bold tw-text-charcoal">
                      <Star size={14} fill="currentColor" className="tw-text-gold" aria-hidden="true" />
                      Out of 5
                    </span>
                    <p className="tw-mt-1 tw-text-xs tw-text-muted">
                      {pluralize(property.reviewCount, 'review')}
                    </p>
                  </div>
                </div>

                <div className="tw-mt-5 tw-space-y-3.5" aria-label="Rating breakdown by category">
                  {breakdown.map((item) => (
                    <div key={item.label}>
                      <div className="tw-flex tw-items-center tw-justify-between tw-gap-3 tw-text-xs">
                        <span className="tw-font-medium tw-text-muted">{item.label}</span>
                        <strong className="tw-font-bold tw-text-charcoal">
                          {item.value.toFixed(1)}
                        </strong>
                      </div>
                      <div
                        className="tw-mt-1.5 tw-h-1.5 tw-overflow-hidden tw-rounded-full tw-bg-sand"
                        aria-hidden="true"
                      >
                        <span
                          className="tw-block tw-h-full tw-rounded-full tw-bg-forest"
                          style={{ width: `${(item.value / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="tw-grid tw-gap-4">
                  {reviews.map((review) => (
                    <article
                      key={review.id}
                      className="tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-5 sm:tw-p-6"
                    >
                      <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3">
                        <div className="tw-flex tw-items-center tw-gap-3">
                          <span
                            className="tw-grid tw-h-10 tw-w-10 tw-shrink-0 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-xs tw-font-bold tw-text-forest"
                            aria-hidden="true"
                          >
                            {getInitials(review.name)}
                          </span>
                          <div>
                            <p className="tw-text-sm tw-font-bold tw-text-charcoal">{review.name}</p>
                            <p className="tw-mt-0.5 tw-text-xs tw-text-muted">
                              {review.city} · {review.date}
                            </p>
                          </div>
                        </div>
                        <span
                          className="tw-flex tw-items-center tw-gap-0.5"
                          aria-label={`Rated ${review.rating} out of 5`}
                        >
                          {[0, 1, 2, 3, 4].map((i) => (
                            <Star
                              key={i}
                              size={13}
                              fill={i < review.rating ? 'currentColor' : 'none'}
                              className={i < review.rating ? 'tw-text-gold' : 'tw-text-line-strong'}
                              aria-hidden="true"
                            />
                          ))}
                        </span>
                      </div>
                      <p className="tw-mt-4 tw-text-sm tw-leading-[1.75] tw-text-muted">
                        {review.text}
                      </p>
                    </article>
                  ))}
                </div>
                <p className="tw-mt-4 tw-flex tw-items-start tw-gap-2 tw-text-xs tw-leading-relaxed tw-text-muted">
                  <Info size={14} className="tw-mt-0.5 tw-shrink-0" aria-hidden="true" />
                  {SAMPLE_REVIEW_NOTE}
                </p>
              </div>
            </div>
          </section>

          <section className={SECTION} aria-label="Things to know">
            <p className={EYEBROW}>Before you book</p>
            <h2 className={SECTION_TITLE}>
              Things to <span className={SERIF}>know</span>
            </h2>
            <div className="tw-mt-6 tw-grid tw-gap-4 sm:tw-grid-cols-2 lg:tw-grid-cols-3">
              {ruleGroups.map((group) => (
                <div
                  key={group.title}
                  className="tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-5"
                >
                  <h3 className="tw-flex tw-items-center tw-gap-2 tw-font-sans tw-text-base tw-font-semibold tw-tracking-[-0.02em] tw-text-charcoal">
                    {group.title === 'House rules' && (
                      <Clock size={16} className="tw-text-forest" aria-hidden="true" />
                    )}
                    {group.title === 'Safety & home' && (
                      <ShieldCheck size={16} className="tw-text-forest" aria-hidden="true" />
                    )}
                    {group.title === 'Cancellation' && (
                      <CheckCircle2 size={16} className="tw-text-forest" aria-hidden="true" />
                    )}
                    {group.title}
                  </h3>
                  <ul className="tw-mt-3 tw-space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="tw-text-sm tw-leading-relaxed tw-text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="tw-order-1 tw-min-w-0 lg:tw-order-2">
          <BookingCard key={property.id} property={property} initialTrip={trip} />
        </div>
      </div>

      <section
        className="tw-border-t tw-border-line tw-bg-shell tw-py-14 lg:tw-py-20"
        aria-label="Similar properties"
      >
        <div className={SHELL}>
          <div className="tw-flex tw-flex-col tw-gap-5 tw-border-b tw-border-line tw-pb-8 sm:tw-flex-row sm:tw-items-end sm:tw-justify-between sm:tw-gap-8">
            <div className="tw-max-w-[640px]">
              <p className={EYEBROW}>More from Elsewhere</p>
              <h2 className="tw-mt-3 tw-font-sans tw-text-4xl tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.045em] tw-text-charcoal sm:tw-text-5xl">
                You Might <span className={SERIF}>Also Like</span>
              </h2>
              <p className="tw-mt-4 tw-max-w-[560px] tw-text-base tw-leading-relaxed tw-text-muted">
                Handpicked stays with a similar feel, a nearby location and a comparable price.
              </p>
            </div>
            <Link
              to={`/explore?state=${encodeURIComponent(property.state)}`}
              className="tw-inline-flex tw-w-fit tw-items-center tw-gap-2 tw-text-sm tw-font-bold tw-text-forest tw-transition-colors hover:tw-text-clay-deep"
            >
              Explore more stays in {property.state}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="tw-mt-8 tw-grid tw-grid-cols-1 tw-gap-5 sm:tw-grid-cols-2 lg:tw-mt-10 lg:tw-gap-6 xl:tw-grid-cols-4">
            {similar.map((item) => (
              <ExplorePropertyCard key={item.id} property={item} />
            ))}
          </div>

          <div className="tw-mt-10 tw-flex tw-flex-wrap tw-items-center tw-justify-center tw-gap-3">
            <Link
              to="/explore"
              className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
            >
              Browse all stays <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/destinations"
              className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest"
            >
              Explore destinations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
