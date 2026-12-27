import { Star } from 'lucide-react';

export default function Rating({
  value,
  count,
  size = 14,
  showCount = false,
  className = '',
  mutedCount = true,
}) {
  return (
    <span className={`rating ${className}`} aria-label={`Rated ${Number(value).toFixed(2)} out of 5`}>
      <Star size={size} className="rating__star" aria-hidden="true" />
      <span className="rating__value">{Number(value).toFixed(2)}</span>
      {showCount && count != null && (
        <span className={mutedCount ? 'rating__count' : 'rating__count rating__count--plain'}>
          ({count} {count === 1 ? 'review' : 'reviews'})
        </span>
      )}
    </span>
  );
}
