import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import Badge from '../ui/Badge';
import { countByDestination, priceFromDestination } from '../../data/properties';
import { formatINR, pluralize } from '../../utils/format';

/**
 * Destination card in two forms:
 * - "standard": image on top, copy underneath (Destinations page).
 * - "overlay": full-bleed image with text over a gradient (Homepage mosaic).
 */
export default function DestinationCard({ destination, variant = 'standard', index = 0, className = '' }) {
  const stays = countByDestination(destination.name);
  const from = priceFromDestination(destination.name);
  const to = `/explore?destination=${encodeURIComponent(destination.name)}`;

  if (variant === 'overlay') {
    return (
      <article
        className={`dest-card dest-card--overlay reveal-item ${className}`}
        style={{ '--i': index }}
      >
        <Link to={to} className="dest-card__link" aria-label={`Explore stays in ${destination.name}`}>
          <img
            src={destination.image}
            alt={`${destination.name}, ${destination.state}`}
            loading="lazy"
            decoding="async"
          />
          <div className="dest-card__shade" aria-hidden="true" />
          <Badge variant="glass" className="dest-card__region">
            {destination.region}
          </Badge>
          <div className="dest-card__overlay-content">
            <span className="dest-card__state">{destination.state}</span>
            <div className="dest-card__overlay-row">
              <h3>{destination.name}</h3>
              <span className="dest-card__arrow" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </div>
            <p className="dest-card__tagline">{destination.tagline}</p>
            <p className="dest-card__meta">
              {pluralize(stays, 'stay')} · from {formatINR(from)} / night
            </p>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article
      className={`dest-card dest-card--standard reveal-item ${className}`}
      style={{ '--i': index }}
    >
      <Link to={to} className="dest-card__link" aria-label={`Explore stays in ${destination.name}`}>
        <div className="dest-card__media">
          <img
            src={destination.image}
            alt={`${destination.name}, ${destination.state}`}
            loading="lazy"
            decoding="async"
          />
          <Badge variant="glass" className="dest-card__region">
            {destination.region}
          </Badge>
        </div>
        <div className="dest-card__body">
          <div className="dest-card__heading">
            <div>
              <h3>{destination.name}</h3>
              <p className="dest-card__state">
                <MapPin size={13} aria-hidden="true" /> {destination.state}
              </p>
            </div>
            <span className="dest-card__arrow" aria-hidden="true">
              <ArrowUpRight size={19} />
            </span>
          </div>
          <p className="dest-card__tagline">{destination.tagline}</p>
          <div className="dest-card__foot">
            <span>
              {pluralize(stays, 'stay')} · from <strong>{formatINR(from)}</strong> / night
            </span>
            <span className="dest-card__season">{destination.bestTime}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
