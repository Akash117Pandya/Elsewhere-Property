import { useState } from 'react';
import { ChevronDown, Info, Plus } from 'lucide-react';
import properties from '../../data/properties';
import { useCompare } from '../../context/CompareContext';
import { useToast } from '../../context/ToastContext';

/** Lets guests add another stay to the comparison from the compare page. */
export default function ComparePicker({ className = '' }) {
  const { items, addProperty, limit, isFull } = useCompare();
  const { showToast } = useToast();
  const [value, setValue] = useState('');

  const options = properties.filter((property) => !items.some((item) => item.id === property.id));
  const disabled = isFull || options.length === 0;

  const handleAdd = () => {
    if (!value) return;
    const result = addProperty(value);

    if (result.reason === 'limit') {
      showToast(
        `You can compare up to ${limit} properties. Remove one to add another.`,
        'info'
      );
      return;
    }
    if (result.reason === 'duplicate') {
      showToast(`${result.property.title} is already in your comparison.`, 'info');
      setValue('');
      return;
    }
    if (!result.ok) return;

    showToast(`${result.property.title} added to comparison.`, 'success');
    setValue('');
  };

  return (
    <div
      className={`tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-5 sm:tw-p-6 ${className}`}
    >
      <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
        Add another property
      </p>
      <h2 className="tw-mt-2 tw-font-sans tw-text-xl tw-font-semibold tw-tracking-[-0.03em] tw-text-charcoal">
        Bring in one more stay
      </h2>
      <p className="tw-mt-2 tw-text-sm tw-leading-relaxed tw-text-muted">
        Choose any stay from the collection to see it side by side.
      </p>

      <div className="tw-mt-4 tw-flex tw-flex-col tw-gap-2.5 sm:tw-flex-row">
        <div className="tw-relative tw-min-w-0 tw-flex-1">
          <label htmlFor="compare-add-property" className="tw-sr-only">
            Choose a property to add
          </label>
          <select
            id="compare-add-property"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            disabled={disabled}
            className="tw-w-full tw-cursor-pointer tw-appearance-none tw-rounded-2xl tw-border tw-border-line-strong tw-bg-cream tw-py-3 tw-pl-4 tw-pr-10 tw-text-sm tw-font-semibold tw-text-charcoal tw-outline-none tw-transition-colors focus:tw-border-forest disabled:tw-cursor-not-allowed disabled:tw-opacity-55"
          >
            <option value="">Choose a stay to compare…</option>
            {options.map((property) => (
              <option key={property.id} value={property.id}>
                {property.title} — {property.city}, {property.state}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="tw-pointer-events-none tw-absolute tw-right-3.5 tw-top-1/2 -tw-translate-y-1/2 tw-text-muted"
            aria-hidden="true"
          />
        </div>
        <button
          type="button"
          onClick={handleAdd}
          disabled={disabled || !value}
          className="tw-inline-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-2xl tw-bg-forest tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep disabled:tw-cursor-not-allowed disabled:tw-opacity-55"
        >
          <Plus size={16} aria-hidden="true" />
          Add
        </button>
      </div>

      {isFull && (
        <p
          role="status"
          className="tw-mt-3 tw-flex tw-items-start tw-gap-2 tw-rounded-2xl tw-bg-clay-soft tw-px-3.5 tw-py-2.5 tw-text-xs tw-font-semibold tw-leading-relaxed tw-text-clay-deep"
        >
          <Info size={14} className="tw-mt-0.5 tw-shrink-0" aria-hidden="true" />
          You have reached the comparison limit of {limit} properties. Remove one to add another.
        </p>
      )}
    </div>
  );
}
