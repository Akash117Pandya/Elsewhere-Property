import { useEffect, useState } from 'react';
import { Check, ChevronDown, RotateCcw } from 'lucide-react';
import {
  AMENITY_FILTERS,
  BEDROOM_OPTIONS,
  EMPTY_FILTERS,
  GUEST_OPTIONS,
  PRICE_MAX,
  PRICE_MIN,
  PRICE_STEP,
  PROPERTY_TYPE_OPTIONS,
  RATING_OPTIONS,
} from '../../utils/propertyFilters';
import { formatINR } from '../../utils/format';

function FilterSection({ title, count = 0, children }) {
  return (
    <section className="tw-border-b tw-border-line tw-py-6 first:tw-pt-0 last:tw-border-0">
      <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
        <h3 className="tw-font-sans tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-charcoal">
          {title}
        </h3>
        {count > 0 && (
          <span className="tw-grid tw-h-5 tw-min-w-5 tw-place-items-center tw-rounded-full tw-bg-forest tw-px-1.5 tw-text-[10px] tw-font-bold tw-text-white">
            {count}
          </span>
        )}
      </div>
      <div className="tw-mt-4">{children}</div>
    </section>
  );
}

function FilterSelect({ id, label, value, onChange, placeholder, options }) {
  return (
    <div>
      <label htmlFor={id} className="tw-mb-1.5 tw-block tw-text-[11px] tw-font-medium tw-text-muted">
        {label}
      </label>
      <div className="tw-relative">
        <select
          id={id}
          value={value}
          onChange={onChange}
          className="tw-w-full tw-appearance-none tw-rounded-xl tw-border tw-border-line tw-bg-cream tw-py-2.5 tw-pl-3 tw-pr-9 tw-text-[13px] tw-font-medium tw-text-charcoal tw-outline-none tw-transition-colors focus:tw-border-forest focus:tw-bg-white"
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          className="tw-pointer-events-none tw-absolute tw-right-3 tw-top-1/2 -tw-translate-y-1/2 tw-text-muted"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

function CheckRow({ checked, onChange, children }) {
  return (
    <label className="tw-flex tw-cursor-pointer tw-items-start tw-gap-2.5 tw-text-[13px] tw-leading-snug tw-text-ink">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="tw-mt-0.5 tw-h-4 tw-w-4 tw-shrink-0 tw-cursor-pointer tw-rounded tw-border-line-strong tw-accent-forest"
      />
      <span>{children}</span>
    </label>
  );
}

/**
 * Reusable filter form. It edits a draft and only commits when Apply is pressed,
 * so the results page stays stable while several filters are changed.
 */
export default function ExploreFilterPanel({
  filters,
  appliedKey,
  facets,
  onApply,
  onClear,
  idPrefix = 'filter',
}) {
  const [draft, setDraft] = useState(filters);

  useEffect(() => {
    setDraft(filters);
    // Sync only when the applied URL changes, not on every parent render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appliedKey]);

  const set = (key, value) => setDraft((previous) => ({ ...previous, [key]: value }));

  const toggleType = (type) => {
    setDraft((previous) => ({
      ...previous,
      types: previous.types.includes(type)
        ? previous.types.filter((item) => item !== type)
        : [...previous.types, type],
    }));
  };

  const toggleAmenity = (amenity) => {
    setDraft((previous) => ({
      ...previous,
      amenities: previous.amenities.includes(amenity)
        ? previous.amenities.filter((item) => item !== amenity)
        : [...previous.amenities, amenity],
    }));
  };

  const locationCount = [draft.destination, draft.state, draft.city, draft.collection].filter(Boolean)
    .length;
  const priceCount = draft.minPrice > PRICE_MIN || draft.maxPrice < PRICE_MAX ? 1 : 0;
  const stayCount = (draft.guests ? 1 : 0) + (draft.bedrooms ? 1 : 0);

  const minPercent = ((draft.minPrice - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const maxPercent = ((draft.maxPrice - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;

  const handleClear = () => {
    setDraft({ ...EMPTY_FILTERS });
    onClear();
  };

  const stateOptions = facets.states.map((state) => ({ value: state, label: state }));
  const cityOptions = facets.cities.map((city) => ({ value: city, label: city }));
  const destinationOptions = facets.destinationOptions.map((destination) => ({
    value: destination.value,
    label: destination.value,
  }));

  return (
    <div>
      <FilterSection title="Location" count={locationCount}>
        <div className="tw-space-y-3">
          <FilterSelect
            id={`${idPrefix}-state`}
            label="State"
            placeholder="All states"
            value={draft.state}
            options={stateOptions}
            onChange={(event) => set('state', event.target.value)}
          />
          <FilterSelect
            id={`${idPrefix}-city`}
            label="City"
            placeholder="All cities"
            value={draft.city}
            options={cityOptions}
            onChange={(event) => set('city', event.target.value)}
          />
          <FilterSelect
            id={`${idPrefix}-destination`}
            label="Destination"
            placeholder="All destinations"
            value={draft.destination}
            options={destinationOptions}
            onChange={(event) => set('destination', event.target.value)}
          />
        </div>
      </FilterSection>

      <FilterSection title="Price per night" count={priceCount}>
        <div className="tw-grid tw-grid-cols-2 tw-gap-2">
          <div className="tw-rounded-xl tw-border tw-border-line tw-bg-cream tw-px-3 tw-py-2">
            <span className="tw-block tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
              Minimum
            </span>
            <span className="tw-mt-0.5 tw-block tw-font-sans tw-text-sm tw-font-bold tw-text-charcoal">
              {formatINR(draft.minPrice)}
            </span>
          </div>
          <div className="tw-rounded-xl tw-border tw-border-line tw-bg-cream tw-px-3 tw-py-2">
            <span className="tw-block tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
              Maximum
            </span>
            <span className="tw-mt-0.5 tw-block tw-font-sans tw-text-sm tw-font-bold tw-text-charcoal">
              {formatINR(draft.maxPrice)}
            </span>
          </div>
        </div>

        <div className="explore-price-range tw-mt-4">
          <span className="explore-price-range__rail" aria-hidden="true" />
          <span
            className="explore-price-range__fill"
            style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
            aria-hidden="true"
          />
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={PRICE_STEP}
            value={draft.minPrice}
            onChange={(event) =>
              set('minPrice', Math.min(Number(event.target.value), draft.maxPrice))
            }
            aria-label="Minimum price per night"
            aria-valuetext={`${formatINR(draft.minPrice)} per night`}
          />
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={PRICE_STEP}
            value={draft.maxPrice}
            onChange={(event) =>
              set('maxPrice', Math.max(Number(event.target.value), draft.minPrice))
            }
            aria-label="Maximum price per night"
            aria-valuetext={`${formatINR(draft.maxPrice)} per night`}
          />
        </div>
        <p className="tw-mt-2 tw-text-[11px] tw-leading-relaxed tw-text-muted">
          Drag either handle to set the lowest and highest nightly rate.
        </p>
      </FilterSection>

      <FilterSection title="Property type" count={draft.types.length}>
        <div className="tw-grid tw-grid-cols-2 tw-gap-x-3 tw-gap-y-2.5">
          {PROPERTY_TYPE_OPTIONS.map((type) => {
            const count = facets.types.find((item) => item.value === type)?.count || 0;
            return (
              <CheckRow
                key={type}
                checked={draft.types.includes(type)}
                onChange={() => toggleType(type)}
              >
                {type}
                {count > 0 && <span className="tw-text-muted"> ({count})</span>}
              </CheckRow>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Guests & bedrooms" count={stayCount}>
        <div className="tw-space-y-3">
          <FilterSelect
            id={`${idPrefix}-guests`}
            label="Guests"
            placeholder="Any number"
            value={draft.guests ? String(draft.guests) : ''}
            options={GUEST_OPTIONS.filter((option) => option.value !== '0')}
            onChange={(event) => set('guests', Number(event.target.value) || 0)}
          />
          <FilterSelect
            id={`${idPrefix}-bedrooms`}
            label="Bedrooms"
            placeholder="Any number"
            value={draft.bedrooms ? String(draft.bedrooms) : ''}
            options={BEDROOM_OPTIONS.filter((option) => option.value !== '0')}
            onChange={(event) => set('bedrooms', Number(event.target.value) || 0)}
          />
        </div>
      </FilterSection>

      <FilterSection title="Amenities" count={draft.amenities.length}>
        <div className="tw-space-y-2.5">
          {AMENITY_FILTERS.map((amenity) => (
            <CheckRow
              key={amenity.key}
              checked={draft.amenities.includes(amenity.key)}
              onChange={() => toggleAmenity(amenity.key)}
            >
              {amenity.label}
            </CheckRow>
          ))}
        </div>
        <p className="tw-mt-3 tw-text-[11px] tw-leading-relaxed tw-text-muted">
          Homes must have every facility you select.
        </p>
      </FilterSection>

      <FilterSection title="Guest rating" count={draft.rating ? 1 : 0}>
        <div className="tw-grid tw-grid-cols-3 tw-gap-2">
          {RATING_OPTIONS.map((option) => {
            const active = draft.rating === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => set('rating', active ? 0 : option.value)}
                className={`tw-inline-flex tw-items-center tw-justify-center tw-gap-1 tw-rounded-xl tw-border tw-px-2 tw-py-2.5 tw-text-xs tw-font-semibold tw-transition-all tw-duration-200 ${
                  active
                    ? 'tw-border-forest tw-bg-forest tw-text-white'
                    : 'tw-border-line tw-bg-cream tw-text-charcoal hover:tw-border-forest-line'
                }`}
              >
                {active && <Check size={12} aria-hidden="true" />}
                {option.label}
              </button>
            );
          })}
        </div>
      </FilterSection>

      <div className="tw-mt-2 tw-flex tw-flex-col tw-gap-2.5">
        <button
          type="button"
          onClick={() => onApply(draft)}
          className="tw-inline-flex tw-w-full tw-items-center tw-justify-center tw-gap-2 tw-rounded-xl tw-bg-forest tw-px-5 tw-py-3.5 tw-text-sm tw-font-bold tw-text-white tw-shadow-soft tw-transition-all tw-duration-300 hover:tw-bg-forest-deep"
        >
          Apply Filters
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="tw-inline-flex tw-w-full tw-items-center tw-justify-center tw-gap-2 tw-rounded-xl tw-px-5 tw-py-2.5 tw-text-sm tw-font-semibold tw-text-muted tw-transition-colors hover:tw-text-forest"
        >
          <RotateCcw size={14} aria-hidden="true" /> Clear All
        </button>
      </div>
    </div>
  );
}
