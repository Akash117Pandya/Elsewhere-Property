import { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import {
  AUTH_ERROR_CLASS,
  AUTH_HINT_CLASS,
  AUTH_INPUT_CLASS,
  AUTH_INPUT_ERROR_CLASS,
  AUTH_LABEL_CLASS,
} from './AuthField';

/** Password input with a show/hide control and validation message. */
export default function PasswordField({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  autoComplete = 'current-password',
  placeholder = 'Your password',
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className={AUTH_LABEL_CLASS}>
        {label}
      </label>
      <div className="tw-relative tw-mt-2">
        <Lock
          size={17}
          className="tw-pointer-events-none tw-absolute tw-left-3.5 tw-top-1/2 -tw-translate-y-1/2 tw-text-muted-light"
          aria-hidden="true"
        />
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`${AUTH_INPUT_CLASS} tw-pl-11 tw-pr-12 ${
            error ? AUTH_INPUT_ERROR_CLASS : ''
          }`}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="tw-absolute tw-right-2.5 tw-top-1/2 tw-grid tw-h-8 tw-w-8 -tw-translate-y-1/2 tw-place-items-center tw-rounded-full tw-text-muted tw-transition-colors hover:tw-bg-shell hover:tw-text-charcoal"
        >
          {visible ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
        </button>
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
