/** Accessible on/off switch used by account settings. */
export default function ToggleSwitch({ id, label, description, checked, onChange }) {
  return (
    <div className="tw-flex tw-items-start tw-justify-between tw-gap-5 tw-py-4">
      <div className="tw-min-w-0">
        <p className="tw-text-sm tw-font-bold tw-text-charcoal">{label}</p>
        {description && (
          <p className="tw-mt-1 tw-text-xs tw-leading-relaxed tw-text-muted">{description}</p>
        )}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`tw-relative tw-h-6 tw-w-11 tw-flex-shrink-0 tw-rounded-full tw-transition-colors focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-2 focus-visible:tw-outline-forest ${
          checked ? 'tw-bg-forest' : 'tw-bg-line-strong'
        }`}
      >
        <span
          className={`tw-absolute tw-top-0.5 tw-h-5 tw-w-5 tw-rounded-full tw-bg-white tw-shadow-sm tw-transition-all tw-duration-200 ${
            checked ? 'tw-left-[1.375rem]' : 'tw-left-0.5'
          }`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
