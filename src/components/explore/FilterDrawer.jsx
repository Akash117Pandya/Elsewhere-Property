import { useEffect } from 'react';
import { X } from 'lucide-react';

/** Slide-out filter panel for mobile and tablet screens. */
export default function FilterDrawer({ open, onClose, children }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="tw-scope tw-fixed tw-inset-0 tw-z-[900] tw-font-sans lg:tw-hidden">
      <div
        className="explore-drawer-overlay tw-absolute tw-inset-0 tw-bg-charcoal/45 tw-backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-drawer-title"
        className="explore-drawer-panel tw-absolute tw-right-0 tw-top-0 tw-flex tw-h-full tw-w-[min(92vw,390px)] tw-flex-col tw-bg-white tw-shadow-deep"
      >
        <div className="tw-flex tw-items-center tw-justify-between tw-gap-4 tw-border-b tw-border-line tw-px-6 tw-py-5">
          <div>
            <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
              Refine your search
            </p>
            <h2
              id="filter-drawer-title"
              className="tw-mt-1 tw-font-sans tw-text-xl tw-font-semibold tw-tracking-[-0.03em] tw-text-charcoal"
            >
              Filters
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="tw-grid tw-h-10 tw-w-10 tw-place-items-center tw-rounded-full tw-border tw-border-line tw-bg-cream tw-text-charcoal tw-transition-colors hover:tw-bg-sand"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="tw-flex-1 tw-overflow-y-auto tw-px-6 tw-py-6">{children}</div>
      </aside>
    </div>
  );
}
