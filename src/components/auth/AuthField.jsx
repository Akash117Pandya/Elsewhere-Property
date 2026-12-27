export const AUTH_INPUT_CLASS =
  'tw-w-full tw-rounded-2xl tw-border tw-border-line-strong tw-bg-white tw-px-4 tw-py-3 tw-text-sm tw-font-medium tw-text-charcoal tw-outline-none tw-transition-colors placeholder:tw-font-normal placeholder:tw-text-muted-light focus:tw-border-forest focus:tw-ring-2 focus:tw-ring-forest/10';
export const AUTH_INPUT_ERROR_CLASS = 'tw-border-danger/60 focus:tw-border-danger focus:tw-ring-danger/10';
export const AUTH_LABEL_CLASS =
  'tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-forest';
export const AUTH_ERROR_CLASS =
  'tw-mt-1.5 tw-text-xs tw-font-semibold tw-leading-relaxed tw-text-danger';
export const AUTH_HINT_CLASS = 'tw-mt-1.5 tw-text-xs tw-leading-relaxed tw-text-muted';

/** Reusable labelled input for the authentication and profile forms. */
export default function AuthField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  hint,
  autoComplete,
  placeholder,
  inputMode,
  leadingIcon: LeadingIcon,
  max,
  min,
  maxLength,
  disabled = false,
  required = false,
}) {
  return (
    <div>
      <label htmlFor={id} className={AUTH_LABEL_CLASS}>
        {label}
        {required && <span className="tw-sr-only"> (required)</span>}
      </label>
      <div className="tw-relative tw-mt-2">
        {LeadingIcon && (
          <LeadingIcon
            size={17}
            className="tw-pointer-events-none tw-absolute tw-left-3.5 tw-top-1/2 -tw-translate-y-1/2 tw-text-muted-light"
            aria-hidden="true"
          />
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          inputMode={inputMode}
          min={min}
          max={max}
          maxLength={maxLength}
          disabled={disabled}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`${AUTH_INPUT_CLASS} ${LeadingIcon ? 'tw-pl-11' : ''} ${
            error ? AUTH_INPUT_ERROR_CLASS : ''
          } ${disabled ? 'tw-cursor-not-allowed tw-bg-shell tw-text-muted' : ''}`}
        />
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className={AUTH_ERROR_CLASS}>
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className={AUTH_HINT_CLASS}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
