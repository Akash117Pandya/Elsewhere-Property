import { ArrowLeftRight, Check } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { useToast } from '../../context/ToastContext';
import { COMPARE_LIMIT } from '../../utils/compare';

/**
 * Reusable compare toggle. Uses the shared comparison state and reports a
 * clear message when the three-property limit is reached.
 */
export default function CompareButton({ property, variant = 'pill', className = '' }) {
  const { isCompared, toggleCompare } = useCompare();
  const { showToast } = useToast();
  const selected = isCompared(property.id);

  const label = selected
    ? `Remove ${property.title} from comparison`
    : `Add ${property.title} to comparison`;

  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const result = toggleCompare(property.id);

    if (result.reason === 'limit') {
      showToast(
        `You can compare up to ${COMPARE_LIMIT} properties. Remove one to add another.`,
        'info'
      );
      return;
    }
    if (!result.ok) return;

    showToast(
      result.added
        ? `${property.title} added to comparison.`
        : `${property.title} removed from comparison.`,
      result.added ? 'success' : 'info'
    );
  };

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={selected}
        aria-label={label}
        title={selected ? 'Remove from comparison' : 'Add to comparison'}
        className={`tw-grid tw-h-11 tw-w-11 tw-place-items-center tw-rounded-full tw-border tw-shadow-sm tw-backdrop-blur-md tw-transition-all tw-duration-300 hover:tw-scale-105 ${
          selected
            ? 'tw-border-white tw-bg-white tw-text-forest'
            : 'tw-border-white/60 tw-bg-cream/90 tw-text-charcoal hover:tw-bg-white'
        } ${className}`}
      >
        {selected ? (
          <Check size={18} aria-hidden="true" />
        ) : (
          <ArrowLeftRight size={17} aria-hidden="true" />
        )}
      </button>
    );
  }

  const compact = variant === 'compact';

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={selected}
      aria-label={label}
      className={`tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-border tw-font-bold tw-transition-all tw-duration-300 focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-forest ${
        compact ? 'tw-px-3 tw-py-1.5 tw-text-[11px]' : 'tw-px-4 tw-py-2.5 tw-text-sm'
      } ${
        selected
          ? 'tw-border-forest tw-bg-forest tw-text-white hover:tw-bg-forest-deep'
          : 'tw-border-line-strong tw-bg-white tw-text-charcoal hover:tw-border-forest hover:tw-text-forest'
      } ${className}`}
    >
      {selected ? (
        <Check size={compact ? 12 : 15} aria-hidden="true" />
      ) : (
        <ArrowLeftRight size={compact ? 12 : 15} aria-hidden="true" />
      )}
      {selected ? (compact ? 'Added' : 'Added to compare') : 'Compare'}
    </button>
  );
}
