import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';

/** Floating comparison tray. Appears when at least one property is selected. */
export default function CompareBar() {
  const { items, count, limit, isFull, removeProperty } = useCompare();
  const location = useLocation();

  if (count === 0 || location.pathname === '/compare') return null;

  return (
    <div className="tw-scope tw-pointer-events-none tw-fixed tw-inset-x-0 tw-bottom-0 tw-z-[450] tw-flex tw-justify-center tw-px-3 tw-pb-4">
      <div className="tw-pointer-events-auto tw-w-full tw-max-w-[1080px] tw-rounded-[26px] tw-border tw-border-line tw-bg-white/95 tw-p-3 tw-font-sans tw-text-charcoal tw-shadow-deep tw-backdrop-blur-md sm:tw-p-3.5">
        <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-3">
          <div className="tw-flex tw-min-w-0 tw-flex-1 tw-items-center tw-gap-2 tw-overflow-x-auto tw-pb-0.5">
            <span className="tw-hidden tw-flex-col tw-pr-1 sm:tw-flex">
              <span className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-clay-deep">
                Compare
              </span>
              <span className="tw-text-xs tw-font-semibold tw-text-charcoal">
                {count} of {limit} selected
              </span>
            </span>

            {items.map((property) => (
              <div
                key={property.id}
                className="tw-flex tw-shrink-0 tw-items-center tw-gap-2 tw-rounded-2xl tw-border tw-border-line tw-bg-cream tw-py-1.5 tw-pl-1.5 tw-pr-2"
              >
                <img
                  src={property.images[0]}
                  alt=""
                  className="tw-h-10 tw-w-12 tw-shrink-0 tw-rounded-xl tw-object-cover"
                />
                <span className="tw-max-w-[110px] tw-truncate tw-text-xs tw-font-bold tw-text-charcoal sm:tw-max-w-[150px]">
                  {property.title}
                </span>
                <button
                  type="button"
                  onClick={() => removeProperty(property.id)}
                  aria-label={`Remove ${property.title} from comparison`}
                  className="tw-grid tw-h-6 tw-w-6 tw-shrink-0 tw-place-items-center tw-rounded-full tw-text-muted tw-transition-colors hover:tw-bg-white hover:tw-text-charcoal"
                >
                  <X size={13} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          <div className="tw-flex tw-w-full tw-items-center tw-justify-end tw-gap-3 sm:tw:w-auto">
            {isFull && (
              <span className="tw-text-[11px] tw-font-semibold tw-text-clay-deep">Limit reached</span>
            )}
            <Link
              to="/compare"
              className="tw-inline-flex tw-flex-1 tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-white tw-transition-all tw-duration-300 hover:tw-bg-forest-deep sm:tw-flex-none"
            >
              Compare Now <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
