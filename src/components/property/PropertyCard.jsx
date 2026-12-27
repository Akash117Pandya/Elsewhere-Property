import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, MapPin } from 'lucide-react';
import Badge from '../ui/Badge';
import Rating from '../ui/Rating';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { formatINR, pluralize } from '../../utils/format';
import { isValidStayRange } from '../../utils/dates';

export function buildStayLink(property, trip) {
  const params = new URLSearchParams();
  if (isValidStayRange(trip?.checkIn, trip?.checkOut)) {
    params.set('checkin', trip.checkIn);
    params.set('checkout', trip.checkOut);
  }
  if (trip?.guests) params.set('guests', String(trip.guests));
  const query = params.toString();
  return `/property/${property.slug}${query ? `?${query}` : ''}`;
}

export default function PropertyCard({ property, trip, index = 0, className = '' }) {
  const { isSaved, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const saved = isSaved(property.id);
  const to = buildStayLink(property, trip);

  const handleToggle = () => {
    const added = toggleWishlist(property.id);
    showToast(
      added
        ? `${property.title} added to your wishlist.`
        : `${property.title} removed from your wishlist.`,
      added ? 'success' : 'info'
    );
  };

  return (
    <article className={`stay-card reveal-item ${className}`} style={{ '--i': index }}>
      <div className="stay-card__media">
        <Link to={to} aria-label={`View ${property.title} in ${property.locality}`}>
          <img
            src={property.images[0]}
            alt={`${property.title} — ${property.tagline}`}
            loading="lazy"
            decoding="async"
          />
        </Link>
        {property.badge && (
          <Badge variant="glass" className="stay-card__badge">
            {property.badge}
          </Badge>
        )}
        <button
          type="button"
          className={`stay-card__fav ${saved ? 'is-saved' : ''}`}
          onClick={handleToggle}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${property.title} from wishlist` : `Save ${property.title} to wishlist`}
        >
          <Heart size={18} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="stay-card__body">
        <div className="stay-card__top">
          <span className="stay-card__loc">
            <MapPin size={13} aria-hidden="true" />
            {property.locality}
          </span>
          <Rating value={property.rating} size={13} />
        </div>
        <h3 className="stay-card__title">
          <Link to={to}>{property.title}</Link>
        </h3>
        <p className="stay-card__specs">
          {property.type} · {pluralize(property.beds, 'bed')} · {pluralize(property.guests, 'guest')}
        </p>
        <div className="stay-card__foot">
          <p className="stay-card__price">
            <strong>{formatINR(property.price)}</strong>
            <span> / night</span>
          </p>
          <Link to={to} className="stay-card__arrow" tabIndex={-1} aria-hidden="true">
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}
