import { Check } from 'lucide-react';
import Select from '../ui/Select';
import destinations from '../../data/destinations';
import properties, {
  COLLECTIONS,
  FILTER_AMENITIES,
  PROPERTY_TYPES,
} from '../../data/properties';
import { formatINR, pluralize } from '../../utils/format';

export const MIN_PRICE = 5000;
export const MAX_PRICE = 20000;
export const PRICE_STEP = 500;

export const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
];

const GUEST_OPTIONS = Array.from({ length: 8 }, (_, i) => ({
  value: String(i + 1),
  label: `${pluralize(i + 1, 'guest')}+`,
}));

export default function FilterPanel({ filters, updateFilters, clearFilters, activeCount = 0 }) {
  const toggleAmenity = (amenity) => {
    const next = filters.amenities.includes(amenity)
      ? filters.amenities.filter((item) => item !== amenity)
      : [...filters.amenities, amenity];
    updateFilters({ amenities: next });
  };

  return (
    <div className="filters">
      <div className="filters__head">
        <h2 className="filters__title">Filters</h2>
        {activeCount > 0 && (
          <button type="button" className="filters__clear" onClick={clearFilters}>
            Clear all
          </button>
        )}
      </div>

      <fieldset className="filters__group">
        <legend>Destination</legend>
        <Select
          id="filter-destination"
          className="field--bare"
          options={destinations.map((destination) => ({
            value: destination.name,
            label: `${destination.name}, ${destination.state}`,
          }))}
          placeholder="All destinations"
          value={filters.destination}
          onChange={(event) => updateFilters({ destination: event.target.value })}
        />
      </fieldset>

      <fieldset className="filters__group">
        <legend>Mood of the stay</legend>
        <div className="chip-grid">
          {COLLECTIONS.map((collection) => {
            const count = properties.filter((p) => p.collection === collection).length;
            const isActive = filters.collection === collection;
            return (
              <button
                key={collection}
                type="button"
                className={`chip ${isActive ? 'is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => updateFilters({ collection: isActive ? '' : collection })}
              >
                {collection}
                <span aria-hidden="true">{count}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="filters__group">
        <legend>Property type</legend>
        <Select
          id="filter-type"
          className="field--bare"
          options={PROPERTY_TYPES.map((type) => ({
            value: type,
            label: `${type} (${properties.filter((p) => p.type === type).length})`,
          }))}
          placeholder="Any property type"
          value={filters.type}
          onChange={(event) => updateFilters({ type: event.target.value })}
        />
      </fieldset>

      <fieldset className="filters__group">
        <legend>Price per night</legend>
        <div className="price-filter">
          <div className="price-filter__labels">
            <span>{formatINR(MIN_PRICE)}</span>
            <strong>
              {filters.maxPrice >= MAX_PRICE ? 'Any price' : `Up to ${formatINR(filters.maxPrice)}`}
            </strong>
          </div>
          <input
            type="range"
            className="range"
            min={MIN_PRICE}
            max={MAX_PRICE}
            step={PRICE_STEP}
            value={filters.maxPrice}
            onChange={(event) => updateFilters({ maxPrice: Number(event.target.value) })}
            aria-label="Maximum price per night"
            aria-valuetext={
              filters.maxPrice >= MAX_PRICE
                ? 'Any price'
                : `Up to ${formatINR(filters.maxPrice)} per night`
            }
          />
        </div>
      </fieldset>

      <fieldset className="filters__group">
        <legend>Guests</legend>
        <Select
          id="filter-guests"
          className="field--bare"
          options={GUEST_OPTIONS}
          placeholder="Any number of guests"
          value={filters.guests ? String(filters.guests) : ''}
          onChange={(event) =>
            updateFilters({ guests: event.target.value ? Number(event.target.value) : 0 })
          }
        />
      </fieldset>

      <fieldset className="filters__group">
        <legend>Must-have amenities</legend>
        <div className="check-list">
          {FILTER_AMENITIES.map((amenity) => (
            <label className="check-row" key={amenity}>
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={() => toggleAmenity(amenity)}
              />
              <span className="check-row__box" aria-hidden="true">
                <Check size={12} />
              </span>
              <span className="check-row__label">{amenity}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
