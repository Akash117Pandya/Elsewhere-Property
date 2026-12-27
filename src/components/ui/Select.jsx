import { useId } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Accessible native select with consistent styling.
 * `options` can be strings or { value, label } objects. Use `placeholder` for an empty value.
 */
export default function Select({
  label,
  id,
  error,
  hint,
  options = [],
  placeholder,
  className = '',
  ...rest
}) {
  const generatedId = useId();
  const selectId = id || generatedId;
  const errorId = `${selectId}-error`;
  const hintId = `${selectId}-hint`;

  return (
    <div className={`field ${error ? 'has-error' : ''} ${className}`}>
      {label && (
        <label className="field__label" htmlFor={selectId}>
          {label}
        </label>
      )}
      <div className="select-wrap">
        <select
          id={selectId}
          className="input select"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          {...rest}
        >
          {placeholder != null && <option value="">{placeholder}</option>}
          {options.map((option) => {
            const item = typeof option === 'string' ? { value: option, label: option } : option;
            return (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            );
          })}
        </select>
        <ChevronDown size={17} className="select-wrap__icon" aria-hidden="true" />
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
