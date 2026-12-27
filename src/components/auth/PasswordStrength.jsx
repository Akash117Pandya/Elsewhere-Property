import { getPasswordStrength } from '../../utils/authValidation';

const BAR_TONES = {
  danger: 'tw-bg-danger',
  clay: 'tw-bg-clay',
  gold: 'tw-bg-gold',
  forest: 'tw-bg-forest',
};

const TEXT_TONES = {
  danger: 'tw-text-danger',
  clay: 'tw-text-clay-deep',
  gold: 'tw-text-clay-deep',
  forest: 'tw-text-forest',
};

/** Four-bar password strength meter for the registration form. */
export default function PasswordStrength({ password }) {
  const strength = getPasswordStrength(password);
  if (!password) return null;

  const activeBars = Math.max(1, Math.ceil((strength.score / 5) * 4));

  return (
    <div className="tw-mt-2.5" aria-live="polite">
      <div className="tw-flex tw-gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((bar) => (
          <span
            key={bar}
            className={`tw-h-1.5 tw-flex-1 tw-rounded-full tw-transition-colors ${
              bar <= activeBars ? BAR_TONES[strength.tone] : 'tw-bg-line'
            }`}
          />
        ))}
      </div>
      <p className={`tw-mt-1.5 tw-text-xs tw-font-semibold ${TEXT_TONES[strength.tone]}`}>
        Password strength: {strength.label}
      </p>
    </div>
  );
}
