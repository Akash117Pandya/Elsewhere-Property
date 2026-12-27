import { useId } from 'react';

export default function Textarea({ label, id, error, hint, rows = 4, className = '', ...rest }) {
  const generatedId = useId();
  const textareaId = id || generatedId;

  return (
    <div className={`field ${error ? 'has-error' : ''} ${className}`}>
      {label && (
        <label className="field__label" htmlFor={textareaId}>
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        className="input textarea"
        aria-invalid={error ? 'true' : undefined}
        {...rest}
      />
      {error && <p className="field__error">{error}</p>}
      {hint && !error && <p className="field__hint">{hint}</p>}
    </div>
  );
}
