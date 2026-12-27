import { formatINR, pluralize } from '../../utils/format';

/**
 * Complete pricing breakdown: price per night, nights, subtotal, cleaning fee,
 * service fee, taxes and final amount payable.
 */
export default function PriceBreakdown({
  pricing,
  hasNights = pricing.nights > 0,
  className = '',
}) {
  const dash = '—';
  const rowClass = 'tw-flex tw-items-start tw-justify-between tw-gap-4';
  const labelClass = 'tw-text-muted';
  const valueClass = 'tw-shrink-0 tw-font-semibold tw-text-charcoal';

  return (
    <dl className={`tw-space-y-2.5 tw-text-sm ${className}`} aria-label="Price breakdown">
      <div className={rowClass}>
        <dt className={labelClass}>Price per night</dt>
        <dd className={valueClass}>{formatINR(pricing.pricePerNight)}</dd>
      </div>
      <div className={rowClass}>
        <dt className={labelClass}>Number of nights</dt>
        <dd className={valueClass}>
          {hasNights ? pluralize(pricing.nights, 'night') : dash}
        </dd>
      </div>
      <div className={rowClass}>
        <dt className={labelClass}>Subtotal</dt>
        <dd className={valueClass}>{hasNights ? formatINR(pricing.subtotal) : dash}</dd>
      </div>
      <div className={rowClass}>
        <dt className={labelClass}>Cleaning fee</dt>
        <dd className={valueClass}>{hasNights ? formatINR(pricing.cleaningFee) : dash}</dd>
      </div>
      <div className={rowClass}>
        <dt className={labelClass}>Service fee</dt>
        <dd className={valueClass}>{hasNights ? formatINR(pricing.serviceFee) : dash}</dd>
      </div>
      <div className={rowClass}>
        <dt className={labelClass}>Taxes (GST 12%)</dt>
        <dd className={valueClass}>{hasNights ? formatINR(pricing.taxes) : dash}</dd>
      </div>
      <div className="tw-flex tw-items-start tw-justify-between tw-gap-4 tw-border-t tw-border-line tw-pt-3">
        <dt className="tw-text-base tw-font-bold tw-text-charcoal">Final amount payable</dt>
        <dd className="tw-shrink-0 tw-text-base tw-font-bold tw-text-charcoal">
          {hasNights ? formatINR(pricing.totalAmount) : dash}
        </dd>
      </div>
    </dl>
  );
}
