import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle } from 'lucide-react';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';

/** Accessible confirmation dialog used for demo cancellations. */
export default function ConfirmDialog({
  open,
  title,
  description,
  children,
  confirmLabel = 'Confirm',
  cancelLabel = 'Go back',
  onConfirm,
  onCancel,
}) {
  const panelRef = useRef(null);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onCancel?.();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div
      className="tw-scope tw-fixed tw-inset-0 tw-z-[1200] tw-flex tw-items-center tw-justify-center tw-bg-[#07130f]/70 tw-p-4 tw-font-sans tw-text-charcoal tw-backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel?.();
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="tw-w-full tw-max-w-[480px] tw-rounded-[28px] tw-border tw-border-line tw-bg-cream tw-p-6 tw-shadow-deep tw-outline-none sm:tw-p-7"
      >
        <span
          className="tw-grid tw-h-12 tw-w-12 tw-place-items-center tw-rounded-full tw-bg-clay-soft tw-text-clay-deep"
          aria-hidden="true"
        >
          <AlertCircle size={24} />
        </span>
        <h2
          id="confirm-dialog-title"
          className="tw-mt-4 tw-font-sans tw-text-2xl tw-font-semibold tw-leading-tight tw-tracking-[-0.03em] tw-text-charcoal"
        >
          {title}
        </h2>
        {description && (
          <div className="tw-mt-3 tw-text-sm tw-leading-relaxed tw-text-muted">{description}</div>
        )}
        {children}

        <div className="tw-mt-6 tw-grid tw-gap-2.5 sm:tw-grid-cols-2">
          <button
            type="button"
            onClick={onConfirm}
            className="tw-inline-flex tw-w-full tw-items-center tw-justify-center tw-rounded-full tw-bg-danger tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-[#983a2f] focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-2 focus-visible:tw-outline-danger"
          >
            {confirmLabel}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="tw-inline-flex tw-w-full tw-items-center tw-justify-center tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-2 focus-visible:tw-outline-forest"
          >
            {cancelLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
