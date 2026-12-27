import { useId } from 'react';

export default function Input({
  label,
  id,
  error,
  hint,
  leadingIcon: LeadingIcon,
  className = '',
  ...rest
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className={`field ${error ? 'has-error' : ''} ${className}`}>
      {label && (
        <label className="field__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <div className="input-wrap">
        {LeadingIcon && <LeadingIcon size={17} className="input-wrap__icon" aria-hidden="true" />}
        <input
          id={inputId}
          className={`input ${LeadingIcon ? 'input--with-icon' : ''}`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          {...rest}
        />
      </div>
      {error && (
        <p className="field__error" id={errorId}>
          {error}
        </p>
      )}
      {hint && !error && (
        <p className="field__hint" id={hintId}>
          {hint}
        </p>
      )}
    </div>
  );
}
