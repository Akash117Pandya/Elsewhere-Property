import { Link } from 'react-router-dom';
import { ArrowUpRight, Bath, BedDouble, Heart, MapPin, Star, Users } from 'lucide-react';
import { buildStayLink } from '../property/PropertyCard';
import CompareButton from '../compare/CompareButton';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { formatINR, pluralize } from '../../utils/format';

/** Property card used in the Explore results grid. */
export default function ExplorePropertyCard({ property, trip }) {
  const { isSaved, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const saved = isSaved(property.id);
  const to = buildStayLink(property, trip);

  const handleWishlist = () => {
    const added = toggleWishlist(property.id);
    showToast(
      added
        ? `${property.name} added to your wishlist.`
        : `${property.name} removed from your wishlist.`,
      added ? 'success' : 'info'
    );
  };

  return (
    <article className="tw-group tw-flex tw-flex-col tw-overflow-hidden tw-rounded-[26px] tw-border tw-border-line tw-bg-white tw-shadow-soft tw-transition-all tw-duration-500 hover:tw-shadow-card">
      <div className="tw-relative tw-aspect-[4/3] tw-overflow-hidden tw-bg-sand">
        <Link to={to} aria-label={`View ${property.name} in ${property.city}`} className="tw-block tw-h-full tw-w-full">
          <img
            src={property.images[0]}
            alt={`${property.name} — ${property.tagline}`}
            loading="lazy"
            decoding="async"
            className="tw-h-full tw-w-full tw-object-cover tw-transition-transform tw-duration-700 tw-ease-out group-hover:tw-scale-[1.05]"
          />
        </Link>

        {property.badge && (
          <span className="tw-absolute tw-left-4 tw-top-4 tw-inline-flex tw-items-center tw-rounded-full tw-border tw-border-white/55 tw-bg-cream/95 tw-px-3.5 tw-py-1.5 tw-text-[11px] tw-font-semibold tw-leading-snug tw-text-charcoal tw-shadow-sm tw-backdrop-blur-md">
            {property.badge}
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${property.name} from wishlist` : `Save ${property.name} to wishlist`}
          className={`tw-absolute tw-right-4 tw-top-4 tw-grid tw-h-11 tw-w-11 tw-place-items-center tw-rounded-full tw-border tw-shadow-sm tw-backdrop-blur-md tw-transition-all tw-duration-300 hover:tw-scale-105 ${
            saved
              ? 'tw-border-white tw-bg-white tw-text-clay-deep'
              : 'tw-border-white/60 tw-bg-cream/90 tw-text-charcoal hover:tw-bg-white'
          }`}
        >
          <Heart size={18} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="tw-flex tw-flex-1 tw-flex-col tw-p-5 sm:tw-p-6">
        <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
          <p className="tw-flex tw-min-w-0 tw-items-start tw-gap-1.5 tw-text-[0.8rem] tw-font-medium tw-leading-snug tw-text-muted">
            <MapPin size={14} className="tw-mt-0.5 tw-shrink-0 tw-text-clay" aria-hidden="true" />
            <span>
              {property.city}, {property.state}
            </span>
          </p>
          <span className="tw-inline-flex tw-shrink-0 tw-items-center tw-gap-1 tw-text-sm tw-font-bold tw-text-charcoal">
            <Star size={14} fill="currentColor" className="tw-text-gold" aria-hidden="true" />
            {property.rating.toFixed(2)}
            <span className="tw-text-xs tw-font-medium tw-text-muted">({property.reviewCount})</span>
          </span>
        </div>

        <h3 className="tw-mt-2.5 tw-font-sans tw-text-[1.35rem] tw-font-semibold tw-leading-tight tw-tracking-[-0.035em] tw-text-charcoal">
          <Link to={to} className="tw-transition-colors tw-duration-200 hover:tw-text-forest">
            {property.name}
          </Link>
        </h3>

        <div className="tw-mt-3 tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-2">
          <span className="tw-inline-flex tw-items-center tw-rounded-full tw-border tw-border-forest-line tw-bg-forest-soft tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-forest">
            {property.propertyType}
          </span>
          <CompareButton property={property} variant="compact" />
        </div>

        <p className="tw-mt-4 tw-flex tw-flex-wrap tw-items-center tw-gap-x-4 tw-gap-y-1.5 tw-text-sm tw-text-muted">
          <span className="tw-inline-flex tw-items-center tw-gap-1.5">
            <Users size={15} className="tw-text-forest" aria-hidden="true" />
            {pluralize(property.maxGuests, 'guest')}
          </span>
          <span className="tw-inline-flex tw-items-center tw-gap-1.5">
            <BedDouble size={15} className="tw-text-forest" aria-hidden="true" />
            {pluralize(property.bedrooms, 'bedroom')}
          </span>
          <span className="tw-inline-flex tw-items-center tw-gap-1.5">
            <Bath size={15} className="tw-text-forest" aria-hidden="true" />
            {pluralize(property.bathrooms, 'bathroom')}
          </span>
        </p>

        <div className="tw-mt-auto tw-flex tw-items-center tw-justify-between tw-gap-3 tw-border-t tw-border-line tw-pt-5">
          <p className="tw-flex tw-flex-wrap tw-items-baseline tw-gap-1 tw-text-sm tw-text-muted">
            <strong className="tw-font-sans tw-text-[1.3rem] tw-font-bold tw-tracking-[-0.03em] tw-text-charcoal">
              {formatINR(property.pricePerNight)}
            </strong>
            <span>/ night</span>
          </p>
          <Link
            to={to}
            className="tw-inline-flex tw-flex-shrink-0 tw-items-center tw-gap-1.5 tw-rounded-full tw-bg-forest tw-px-4 tw-py-2.5 tw-text-xs tw-font-bold tw-text-white tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-gap-2"
          >
            View Details <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
