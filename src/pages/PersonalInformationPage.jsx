import { useState } from 'react';
import { Camera, ShieldCheck, Trash2, UserRound } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import AuthField, {
  AUTH_ERROR_CLASS,
  AUTH_INPUT_CLASS,
  AUTH_LABEL_CLASS,
} from '../components/auth/AuthField';
import UserAvatar from '../components/dashboard/UserAvatar';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateProfile } from '../utils/authValidation';
import { COUNTRIES } from '../utils/countries';

const GENDERS = ['Female', 'Male', 'Non-binary', 'Prefer not to say'];
const PRIMARY =
  'tw-inline-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-shadow-soft tw-transition-all tw-duration-300 hover:tw-bg-forest-deep disabled:tw-cursor-not-allowed disabled:tw-opacity-55';
const SECONDARY =
  'tw-inline-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest';

export default function PersonalInformationPage() {
  usePageTitle('Personal Information');
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState(() => ({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    country: user?.country || 'India',
    dateOfBirth: user?.dateOfBirth || '',
    gender: user?.gender || '',
    photo: user?.photo || '',
  }));
  const [errors, setErrors] = useState({});
  const [photoError, setPhotoError] = useState('');
  const [saving, setSaving] = useState(false);

  if (!user) return null;

  const updateField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
  };

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError('Choose an image file, such as a JPG or PNG.');
      return;
    }
    if (file.size > 500 * 1024) {
      setPhotoError('Use an image smaller than 500 KB.');
      return;
    }
    setPhotoError('');
    const reader = new FileReader();
    reader.onload = () => setForm((prev) => ({ ...prev, photo: String(reader.result || '') }));
    reader.onerror = () => setPhotoError('We could not read that image. Try another one.');
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (saving) return;
    const nextErrors = validateProfile(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    const result = updateProfile(form);
    setSaving(false);
    if (!result.ok) {
      setErrors({ form: result.error });
      showToast(result.error, 'error');
      return;
    }
    showToast('Your personal information has been saved.', 'success');
  };

  const handleReset = () => {
    setForm({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      country: user.country || 'India',
      dateOfBirth: user.dateOfBirth || '',
      gender: user.gender || '',
      photo: user.photo || '',
    });
    setErrors({});
    setPhotoError('');
  };

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-px-5 tw-py-8 sm:tw-px-8 lg:tw-px-10 lg:tw-py-10">
      <header className="tw-max-w-[760px]">
        <p className="tw-flex tw-items-center tw-gap-2 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
          <span className="tw-h-1.5 tw-w-1.5 tw-rounded-full tw-bg-clay" aria-hidden="true" />
          Your details
        </p>
        <h1 className="tw-mt-3 tw-font-sans tw-text-[2.2rem] tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.05em] tw-text-charcoal sm:tw-text-4xl">
          Personal{' '}
          <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">Information</span>
        </h1>
        <p className="tw-mt-3 tw-text-sm tw-leading-relaxed tw-text-muted sm:tw-text-base">
          Keep your details up to date so hosts can reach you. Changes are saved in this browser
          for the demo.
        </p>
      </header>

      <div className="tw-mt-7 tw-grid tw-items-start tw-gap-5 lg:tw-grid-cols-[minmax(0,1fr)_320px]">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6 lg:tw:p-7"
        >
          {errors.form && (
            <p
              role="alert"
              className="tw-mb-5 tw-rounded-2xl tw-border tw-border-danger/20 tw-bg-danger/5 tw-px-4 tw-py-3 tw-text-xs tw-font-semibold tw-leading-relaxed tw-text-danger"
            >
              {errors.form}
            </p>
          )}

          <div className="tw-flex tw-flex-col tw-gap-4 tw-border-b tw-border-line tw-pb-6 sm:tw-flex-row sm:tw-items-center">
            <UserAvatar name={form.name || user.name} photo={form.photo} size="xl" />
            <div className="tw-min-w-0">
              <p className={AUTH_LABEL_CLASS}>Profile photo</p>
              <p className="tw-mt-1.5 tw-text-xs tw-leading-relaxed tw-text-muted">
                A JPG or PNG up to 500 KB. The photo is stored only in this browser.
              </p>
              <div className="tw-mt-3 flex tw-flex-wrap tw-items-center tw-gap-2">
                <label className="tw-inline-flex tw-cursor-pointer tw-items-center tw-gap-1.5 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-3.5 tw-py-2 tw-text-xs tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest">
                  <Camera size={14} aria-hidden="true" />
                  Upload photo
                  <input type="file" accept="image/*" onChange={handlePhoto} className="tw-sr-only" />
                </label>
                {form.photo && (
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, photo: '' }))}
                    className="tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-px-3 tw-py-2 tw-text-xs tw-font-bold tw-text-muted tw-transition-colors hover:tw-text-clay-deep"
                  >
                    <Trash2 size={13} aria-hidden="true" /> Remove
                  </button>
                )}
              </div>
              {photoError && (
                <p role="alert" className={AUTH_ERROR_CLASS}>
                  {photoError}
                </p>
              )}
            </div>
          </div>

          <div className="tw-mt-6 tw-grid tw-gap-4 sm:tw-grid-cols-2">
            <div className="sm:tw-col-span-2">
              <AuthField
                id="profile-name"
                label="Full name"
                value={form.name}
                onChange={updateField('name')}
                autoComplete="name"
                leadingIcon={UserRound}
                error={errors.name}
              />
            </div>

            <AuthField
              id="profile-email"
              label="Email address"
              type="email"
              value={form.email}
              onChange={updateField('email')}
              autoComplete="email"
              inputMode="email"
              error={errors.email}
              hint="This is also your login email."
            />

            <AuthField
              id="profile-phone"
              label="Phone number"
              type="tel"
              value={form.phone}
              onChange={updateField('phone')}
              autoComplete="tel"
              inputMode="tel"
              placeholder="+91 98450 12345"
              error={errors.phone}
            />

            <div>
              <label htmlFor="profile-country" className={AUTH_LABEL_CLASS}>
                Country
              </label>
              <select
                id="profile-country"
                value={form.country}
                onChange={updateField('country')}
                autoComplete="country-name"
                aria-invalid={errors.country ? 'true' : undefined}
                className={`tw-mt-2 ${AUTH_INPUT_CLASS} tw-cursor-pointer ${
                  errors.country ? 'tw-border-danger/60' : ''
                }`}
              >
                <option value="">Select your country</option>
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
              {errors.country && (
                <p role="alert" className={AUTH_ERROR_CLASS}>
                  {errors.country}
                </p>
              )}
            </div>

            <AuthField
              id="profile-dob"
              label="Date of birth"
              type="date"
              value={form.dateOfBirth}
              onChange={updateField('dateOfBirth')}
              autoComplete="bday"
              max={new Date().toISOString().slice(0, 10)}
              error={errors.dateOfBirth}
            />

            <div className="sm:tw-col-span-2">
              <label htmlFor="profile-gender" className={AUTH_LABEL_CLASS}>
                Gender <span className="tw-font-semibold tw-normal-case tw-tracking-normal tw-text-muted-light">(optional)</span>
              </label>
              <select
                id="profile-gender"
                value={form.gender}
                onChange={updateField('gender')}
                className={`tw-mt-2 ${AUTH_INPUT_CLASS} tw-cursor-pointer`}
              >
                <option value="">Prefer not to say</option>
                {GENDERS.map((gender) => (
                  <option key={gender} value={gender}>
                    {gender}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="tw-mt-7 tw-flex tw-flex-col-reverse tw-gap-2.5 tw-border-t tw-border-line tw-pt-6 sm:tw-flex-row sm:tw-items-center sm:justify-between">
            <button type="button" onClick={handleReset} className={SECONDARY}>
              Reset changes
            </button>
            <button type="submit" disabled={saving} className={PRIMARY}>
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </form>

        <aside className="tw-grid tw-gap-5">
          <div className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft">
            <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-clay-deep">
              Profile preview
            </p>
            <div className="tw-mt-4 tw-flex tw-flex-col tw-items-center tw-text-center">
              <UserAvatar name={form.name || user.name} photo={form.photo} size="xl" />
              <h2 className="tw-mt-3 tw-font-sans tw-text-xl tw-font-semibold tw-leading-tight tw-tracking-[-0.03em] tw-text-charcoal">
                {form.name || user.name}
              </h2>
              <p className="tw-mt-1 tw-break-all tw-text-xs tw-text-muted">{form.email || user.email}</p>
              <span className="tw-mt-3 tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-bg-forest-soft tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-forest">
                <ShieldCheck size={12} aria-hidden="true" />
                {user.provider === 'google' ? 'Google demo account' : 'Demo member'}
              </span>
            </div>
          </div>

          <div className="tw-rounded-[28px] tw-border tw-border-forest-line tw-bg-forest-soft tw-p-5">
            <div className="tw-flex tw-items-start tw-gap-2.5">
              <ShieldCheck size={17} className="tw-mt-0.5 tw-shrink-0 tw-text-forest" aria-hidden="true" />
              <div>
                <h2 className="tw-text-sm tw-font-bold tw-text-forest-deep">Your data is local</h2>
                <p className="tw-mt-1.5 tw-text-xs tw-leading-relaxed tw-text-forest-deep/80">
                  This frontend demo stores your profile in this browser only. When the Elsewhere
                  backend is ready, these updates will go to a secure server instead.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
