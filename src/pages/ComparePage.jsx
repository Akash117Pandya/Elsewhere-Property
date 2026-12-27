import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import ComparePicker from '../components/compare/ComparePicker';
import { useCompare } from '../context/CompareContext';
import { getDisplayAmenities } from '../utils/propertyDetails';
import {
  getViewType,
  hasParking,
  hasSwimmingPool,
  hasWifi,
  normalizeCompareValue,
} from '../utils/compare';
import { formatINR, pluralize } from '../utils/format';

const SHELL = 'tw-mx-auto tw-w-full tw-max-w-[1320px] tw-px-5 sm:tw-px-8 lg:tw-px-10';

const ROWS = [
  {
    key: 'location',
    label: 'Location',
    raw: (property) => `${property.city}, ${property.state}`,
  },
  { key: 'type', label: 'Property type', raw: (property) => property.type },
  {
    key: 'price',
    label: 'Price per night',
    raw: (property) => property.price,
    render: (property) => `${formatINR(property.price)} / night`,
  },
  {
    key: 'rating',
    label: 'Guest rating',
    raw: (property) => property.rating,
    render: (property) => `${property.rating.toFixed(2)} out of 5`,
  },
  {
    key: 'reviews',
    label: 'Review count',
    raw: (property) => property.reviewCount,
    render: (property) => pluralize(property.reviewCount, 'review'),
  },
  {
    key: 'guests',
    label: 'Guest capacity',
    raw: (property) => property.guests,
    render: (property) => pluralize(property.guests, 'guest'),
  },
  {
    key: 'bedrooms',
    label: 'Bedrooms',
    raw: (property) => property.bedrooms,
    render: (property) => pluralize(property.bedrooms, 'bedroom'),
  },
  {
    key: 'bathrooms',
    label: 'Bathrooms',
    raw: (property) => property.baths,
    render: (property) => pluralize(property.baths, 'bathroom'),
  },
  {
    key: 'amenities',
    label: 'Amenities',
    raw: (property) =>
      getDisplayAmenities(property)
        .map((amenity) => amenity.label)
        .sort()
        .join('|'),
  },
  {
    key: 'pool',
    label: 'Swimming pool',
    raw: (property) => hasSwimmingPool(property),
    boolean: true,
  },
  {
    key: 'parking',
    label: 'Parking',
    raw: (property) => hasParking(property),
    boolean: true,
  },
  {
    key: 'wifi',
    label: 'Wi-Fi',
    raw: (property) => hasWifi(property),
    boolean: true,
  },
  {
    key: 'view',
    label: 'View type',
    raw: (property) => getViewType(property),
  },
];

export default function ComparePage() {
  usePageTitle('Compare Properties');
  const { items, limit, removeProperty, clearCompare } = useCompare();

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      <header className="tw-relative tw-overflow-hidden tw-border-b tw-border-line tw-bg-shell">
        <div
          className="tw-pointer-events-none tw-absolute -tw-right-24 -tw-top-24 tw-h-[380px] tw-w-[380px] tw-rounded-full tw-border tw-border-forest-line/60"
          aria-hidden="true"
        />
        <div
          className="tw-pointer-events-none tw-absolute -tw-left-16 tw-bottom-0 tw-h-56 tw-w-56 tw-rounded-full tw-bg-forest-soft/50"
          aria-hidden="true"
        />

        <div className={`${SHELL} tw-relative tw-pb-10 tw-pt-8 lg:tw-pb-12 lg:tw-pt-10`}>
          <nav
            aria-label="Breadcrumb"
            className="tw-flex tw-items-center tw-gap-2 tw-text-xs tw-font-medium tw-text-muted"
          >
            <Link to="/" className="tw-transition-colors hover:tw-text-forest">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="tw-text-charcoal">
              Compare
            </span>
          </nav>

          <div className="tw-mt-7 tw-flex tw-flex-col tw-gap-6 lg:tw-flex-row lg:tw-items-end lg:tw-justify-between">
            <div className="tw-max-w-[700px]">
              <p className="tw-inline-flex tw-items-center tw-gap-2.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-forest">
                <ArrowLeftRight size={14} className="tw-text-clay" aria-hidden="true" />
                Side by side
              </p>
              <h1 className="tw-mt-4 tw-font-sans tw-text-[2.6rem] tw-font-semibold tw-leading-[1.0] tw-tracking-[-0.05em] tw-text-charcoal sm:tw-text-5xl lg:tw-text-[3.8rem]">
                Compare your{' '}
                <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
                  favourite stays.
                </span>
              </h1>
              <p className="tw-mt-4 tw-max-w-[580px] tw-text-base tw-leading-relaxed tw-text-muted sm:tw-text-lg">
                See price, space and amenities side by side, and spot what makes each stay
                different.
              </p>
            </div>

            {items.length > 0 && (
              <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2.5">
                <button
                  type="button"
                  onClick={clearCompare}
                  className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-clay hover:tw-text-clay-deep"
                >
                  <Trash2 size={15} aria-hidden="true" />
                  Clear Comparison
                </button>
                <Link
                  to="/explore"
                  className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-gap-3"
                >
                  Add more stays <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className={`${SHELL} tw-py-10 lg:tw-py-14`}>
        {items.length === 0 ? (
          <div className="tw-mx-auto tw-max-w-[640px] tw-rounded-[30px] tw-border tw-border-line tw-bg-white tw-p-7 tw-shadow-soft sm:tw-p-10">
            <div className="tw-text-center">
              <span
                className="tw-mx-auto tw-grid tw-h-16 tw-w-16 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
                aria-hidden="true"
              >
                <ArrowLeftRight size={26} />
              </span>
              <p className="tw-mt-5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
                Nothing to compare yet
              </p>
              <h2 className="tw-mt-3 tw-font-sans tw-text-3xl tw-font-semibold tw-leading-tight tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl">
                Pick up to three stays to see them side by side.
              </h2>
              <p className="tw-mx-auto tw-mt-4 tw-max-w-[440px] tw-text-sm tw-leading-relaxed tw-text-muted sm:tw-text-base">
                Tap Compare on any property card, or choose a stay below to start your shortlist.
              </p>
              <div className="tw-mt-7 tw-flex tw-flex-wrap tw-items-center tw-justify-center tw-gap-3">
                <Link
                  to="/explore"
                  className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-shadow-soft tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-gap-3"
                >
                  Explore Stays <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/destinations"
                  className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest"
                >
                  Browse destinations
                </Link>
              </div>
            </div>

            <div className="tw-mt-8 tw-border-t tw-border-line tw-pt-7">
              <ComparePicker />
            </div>
          </div>
        ) : (
          <>
            <div className="tw-flex tw-flex-col tw-gap-3 sm:tw-flex-row sm:tw-items-center sm:tw-justify-between">
              <p className="tw-text-sm tw-text-muted">
                Comparing{' '}
                <strong className="tw-font-sans tw-text-lg tw-font-bold tw-text-charcoal">
                  {items.length} of {limit}
                </strong>{' '}
                properties
              </p>
              <p className="tw-inline-flex tw-items-center tw-gap-2 tw-text-xs tw-leading-relaxed tw-text-muted">
                <span className="tw-h-2 tw-w-2 tw-shrink-0 tw-rounded-full tw-bg-clay" aria-hidden="true" />
                Highlighted rows show where the stays differ.
              </p>
            </div>

            <div className="tw-mt-5 tw-overflow-x-auto tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-shadow-soft">
              <table className="tw-w-full tw-min-w-[720px] tw-border-collapse tw-text-left">
                <caption className="tw-sr-only">
                  Side-by-side comparison of selected properties
                </caption>
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="tw-sticky tw-left-0 tw-z-10 tw-w-[168px] tw-border-b tw-border-line tw-bg-shell tw-p-5 tw-align-bottom tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-muted"
                    >
                      Stay details
                    </th>

                    {items.map((property) => (
                      <th
                        key={property.id}
                        scope="col"
                        className="tw-min-w-[236px] tw-border-b tw-border-l tw-border-line tw-bg-white tw-p-4 tw-align-top"
                      >
                        <div className="tw-relative tw-aspect-[4/3] tw-overflow-hidden tw-rounded-[18px] tw-bg-sand">
                          <img
                            src={property.images[0]}
                            alt={`${property.title} — ${property.tagline}`}
                            decoding="async"
                            className="tw-h-full tw-w-full tw-object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeProperty(property.id)}
                            aria-label={`Remove ${property.title} from comparison`}
                            className="tw-absolute tw-right-2.5 tw-top-2.5 tw-grid tw-h-8 tw-w-8 tw-place-items-center tw-rounded-full tw-border tw-border-white/60 tw-bg-cream/95 tw-text-charcoal tw-shadow-sm tw-transition-colors hover:tw-bg-white"
                          >
                            <X size={15} aria-hidden="true" />
                          </button>
                        </div>
                        <h2 className="tw-mt-3 tw-font-sans tw-text-xl tw-font-semibold tw-leading-tight tw-tracking-[-0.03em] tw-text-charcoal">
                          {property.title}
                        </h2>
                        <Link
                          to={`/property/${property.slug}`}
                          className="tw-mt-2.5 tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-bg-forest tw-px-3.5 tw-py-2 tw-text-xs tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
                        >
                          Discover This Stay <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {ROWS.map((row) => {
                    const rawValues = items.map((property) => row.raw(property));
                    const differs =
                      new Set(rawValues.map((value) => normalizeCompareValue(value))).size > 1;

                    return (
                      <tr key={row.key} className={differs ? 'tw-bg-clay-soft/45' : ''}>
                        <th
                          scope="row"
                          className={`tw-sticky tw-left-0 tw-z-10 tw-border-t tw-border-line tw-p-4 tw-align-top tw-text-xs tw-font-bold tw-leading-snug tw-text-charcoal ${
                            differs ? 'tw-bg-[#f6e9df]' : 'tw-bg-white'
                          }`}
                        >
                          <span className="tw-flex tw-flex-col tw-gap-1.5">
                            {row.label}
                            {differs && (
                              <span className="tw-inline-flex tw-w-fit tw-items-center tw-gap-1 tw-rounded-full tw-bg-clay/20 tw-px-2 tw-py-0.5 tw-text-[9px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-clay-deep">
                                <span
                                  className="tw-h-1 tw-w-1 tw-rounded-full tw-bg-clay-deep"
                                  aria-hidden="true"
                                />
                                Differs
                              </span>
                            )}
                          </span>
                        </th>

                        {items.map((property, index) => (
                          <td
                            key={property.id}
                            className={`tw-border-t tw-border-l tw-border-line tw-p-4 tw-align-top tw-text-sm tw-leading-relaxed ${
                              differs
                                ? 'tw-font-semibold tw-text-charcoal'
                                : 'tw-font-medium tw-text-ink'
                            }`}
                          >
                            {row.boolean ? (
                              rawValues[index] ? (
                                <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-border tw-border-forest-line tw-bg-forest-soft tw-px-2.5 tw-py-1 tw-text-xs tw-font-bold tw-text-forest">
                                  <Check size={13} aria-hidden="true" /> Yes
                                </span>
                              ) : (
                                <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-border tw-border-line tw-bg-shell tw-px-2.5 tw-py-1 tw-text-xs tw-font-semibold tw-text-muted">
                                  <X size={13} aria-hidden="true" /> No
                                </span>
                              )
                            ) : row.key === 'amenities' ? (
                              <ul className="tw-flex tw-flex-wrap tw-gap-1.5">
                                {getDisplayAmenities(property).map((amenity) => (
                                  <li
                                    key={amenity.label}
                                    className="tw-rounded-full tw-border tw-border-line tw-bg-shell tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-semibold tw-leading-snug tw-text-charcoal"
                                  >
                                    {amenity.label}
                                  </li>
                                ))}
                              </ul>
                            ) : row.key === 'location' ? (
                              <span className="tw-inline-flex tw-items-start tw-gap-1.5">
                                <MapPin
                                  size={14}
                                  className="tw-mt-0.5 tw-shrink-0 tw-text-clay"
                                  aria-hidden="true"
                                />
                                {row.raw(property)}
                              </span>
                            ) : row.key === 'rating' ? (
                              <span className="tw-inline-flex tw-items-center tw-gap-1.5">
                                <Star
                                  size={14}
                                  fill="currentColor"
                                  className="tw-text-gold"
                                  aria-hidden="true"
                                />
                                {row.render(property)}
                              </span>
                            ) : row.render ? (
                              row.render(property)
                            ) : (
                              row.raw(property)
                            )}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="tw-mt-6 tw-grid tw-gap-5 lg:tw-grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:tw-items-start">
              <ComparePicker />

              <div className="tw-rounded-[24px] tw-border tw-border-line tw-bg-forest-soft tw-p-5 sm:tw-p-6">
                <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-forest">
                  Need a closer look?
                </p>
                <h2 className="tw-mt-2 tw-font-serif tw-text-2xl tw-italic tw-leading-tight tw-text-forest-deep">
                  Open any stay to read its full story.
                </h2>
                <p className="tw-mt-3 tw-text-sm tw-leading-relaxed tw-text-forest-deep/75">
                  Photos, guest reviews and availability are waiting on each property page.
                </p>
                <div className="tw-mt-5 tw-flex tw-flex-wrap tw-items-center tw-gap-3">
                  <Link
                    to="/explore"
                    className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-xs tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
                  >
                    Explore all stays <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={clearCompare}
                    className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-forest-line tw-bg-white tw-px-5 tw-py-2.5 tw-text-xs tw-font-bold tw-text-forest tw-transition-colors hover:tw-border-forest"
                  >
                    <Trash2 size={13} aria-hidden="true" />
                    Clear Comparison
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
