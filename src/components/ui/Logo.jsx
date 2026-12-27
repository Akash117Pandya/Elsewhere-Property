import { Link } from 'react-router-dom';

export default function Logo({ variant = 'dark', className = '', onClick }) {
  return (
    <Link
      to="/"
      className={`logo logo--${variant} ${className}`}
      aria-label="Elsewhere — home"
      onClick={onClick}
    >
      <svg className="logo__mark" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="12" className="logo__tile" />
        <path
          d="M11 27.5V19c0-5.3 3.6-8.8 9-8.8s9 3.5 9 8.8v8.5"
          fill="none"
          className="logo__arch"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="M11 28h18" className="logo__arch" strokeWidth="3" strokeLinecap="round" />
        <circle cx="26.5" cy="13.5" r="3.6" fill="#D98E62" />
      </svg>
      <span className="logo__word">
        Else<span className="logo__word-strong">where</span>
      </span>
    </Link>
  );
}
