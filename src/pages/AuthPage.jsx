import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Loader2,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import AuthLayout from '../components/auth/AuthLayout';
import AuthField, { AUTH_ERROR_CLASS } from '../components/auth/AuthField';
import PasswordField from '../components/auth/PasswordField';
import PasswordStrength from '../components/auth/PasswordStrength';
import GoogleButton from '../components/auth/GoogleButton';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateLogin, validateRegister } from '../utils/authValidation';

const PRIMARY =
  'tw-inline-flex tw-w-full tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-6 tw-py-3.5 tw-text-sm tw-font-bold tw-text-white tw-shadow-soft tw-transition-all tw-duration-300 hover:tw-bg-forest-deep focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-2 focus-visible:tw-outline-forest disabled:tw-cursor-not-allowed disabled:tw-opacity-55';

const safeRedirect = (value) =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')
    ? value
    : '/dashboard';

export default function AuthPage({ mode = 'login' }) {
  const isRegister = mode === 'register';
  usePageTitle(isRegister ? 'Create your account' : 'Login');

  const navigate = useNavigate();
  const location = useLocation();
  const {
    user,
    isAuthenticated,
    login,
    register,
    logout,
    continueWithGoogle,
    demoCredentials,
  } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [remember, setRemember] = useState(true);
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const timerRef = useRef(null);

  const redirectTo = safeRedirect(location.state?.from);
  const intent = location.state?.intent;
  const reason = location.state?.reason;

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const setField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
  };

  const finishLogin = (result, tone = 'success') => {
    if (!result.ok) {
      setErrors({ form: result.error });
      setSubmitting(false);
      return;
    }
    showToast(
      isRegister
        ? `Welcome to Elsewhere, ${result.user.name.split(' ')[0]}.`
        : intent === 'reserve'
          ? 'You are logged in. Finish your reservation.'
          : `Welcome back, ${result.user.name.split(' ')[0]}.`,
      tone
    );
    navigate(redirectTo, { replace: true });
    setSubmitting(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = isRegister
      ? validateRegister({
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
          confirmPassword: form.confirmPassword,
          terms,
        })
      : validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);

    timerRef.current = window.setTimeout(() => {
      if (isRegister) {
        const result = register({
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
        });
        finishLogin(result);
      } else {
        const result = login(form.email, form.password, { remember });
        finishLogin(result);
      }
    }, 500);
  };

  const handleGoogle = () => {
    if (submitting) return;
    setSubmitting(true);
    timerRef.current = window.setTimeout(() => {
      const result = continueWithGoogle();
      showToast('Signed in with a demo Google account. This is not a real Google login.', 'info');
      finishLogin(result, 'info');
    }, 500);
  };

  const handleForgot = () => {
    showToast(
      'Password reset is not connected in this demo. Use the demo account or create a new account.',
      'info'
    );
  };

  const fillDemo = () => {
    setForm((prev) => ({
      ...prev,
      email: demoCredentials.email,
      password: demoCredentials.password,
    }));
    setErrors({});
  };

  const handleSwitchAccount = () => {
    logout();
    setForm({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
    setErrors({});
    showToast('You have been logged out. You can use another account.', 'info');
  };

  if (isAuthenticated && user) {
    return (
      <AuthLayout>
        <div className="tw-text-center">
          <span
            className="tw-mx-auto tw-grid tw-h-14 tw-w-14 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
            aria-hidden="true"
          >
            <ShieldCheck size={25} />
          </span>
          <p className="tw-mt-5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
            Already logged in
          </p>
          <h1 className="tw-mt-3 tw-font-sans tw-text-4xl tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.05em] tw-text-charcoal">
            Hello again,{' '}
            <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
              {user.name.split(' ')[0]}.
            </span>
          </h1>
          <p className="tw-mx-auto tw-mt-4 tw-max-w-[360px] tw-text-sm tw-leading-relaxed tw-text-muted">
            You are logged in as <strong className="tw-font-semibold tw-text-charcoal">{user.email}</strong>.
            Go to your dashboard to manage your trips and account.
          </p>
          <div className="tw-mt-7 tw-grid tw-gap-2.5">
            <Link to="/dashboard" className={PRIMARY}>
              Go to dashboard <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleSwitchAccount}
              className="tw-w-full tw-rounded-full tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-muted tw-transition-colors hover:tw-text-charcoal"
            >
              Log out and use another account
            </button>
          </div>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div>
        <p className="tw-flex tw-items-center tw-gap-2 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
          <span className="tw-h-1.5 tw-w-1.5 tw-rounded-full tw-bg-clay" aria-hidden="true" />
          {isRegister ? 'Join Elsewhere' : 'Welcome back'}
        </p>
        <h1 className="tw-mt-3 tw-font-sans tw-text-[2.6rem] tw-font-semibold tw-leading-[1.0] tw-tracking-[-0.055em] tw-text-charcoal sm:tw-text-5xl">
          {isRegister ? (
            <>
              Create Your{' '}
              <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">Account.</span>
            </>
          ) : (
            <>
              Welcome{' '}
              <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">Back.</span>
            </>
          )}
        </h1>
        <p className="tw-mt-3 text-sm tw-leading-relaxed tw-text-muted sm:tw-text-base">
          {isRegister
            ? 'One account for saved stays, easy bookings and a calmer way to travel.'
            : 'Log in to manage your trips, saved stays and account details.'}
        </p>

        {!isRegister && intent === 'reserve' && (
          <p className="tw-mt-5 tw-flex tw-items-start tw-gap-2 tw-rounded-2xl tw-border tw-border-forest-line tw-bg-forest-soft tw-px-4 tw-py-3 tw-text-xs tw-font-semibold tw-leading-relaxed tw-text-forest-deep">
            <Sparkles size={15} className="tw-mt-0.5 tw-shrink-0" aria-hidden="true" />
            Log in to finish your reservation. We will take you back to the home you chose.
          </p>
        )}
        {!isRegister && reason && !intent && (
          <p className="tw-mt-5 tw-flex tw-items-start tw-gap-2 tw-rounded-2xl tw-border tw-border-forest-line tw-bg-forest-soft tw-px-4 tw-py-3 tw-text-xs tw-font-semibold tw-leading-relaxed tw-text-forest-deep">
            <ShieldCheck size={15} className="tw-mt-0.5 tw-shrink-0" aria-hidden="true" />
            Log in to see this page. Your saved stays and bookings stay on this device.
          </p>
        )}

        <form className="tw-mt-7" onSubmit={handleSubmit} noValidate>
          {errors.form && (
            <p
              role="alert"
              className="tw-mb-5 tw-flex tw-items-start tw-gap-2 tw-rounded-2xl tw-border tw-border-danger/20 tw-bg-danger/5 tw-px-4 tw-py-3 tw-text-xs tw-font-semibold tw-leading-relaxed tw-text-danger"
            >
              <AlertCircle size={15} className="tw-mt-0.5 tw-shrink-0" aria-hidden="true" />
              {errors.form}
            </p>
          )}

          <div className="tw-grid tw-gap-4">
            {isRegister && (
              <AuthField
                id="auth-name"
                label="Full name"
                value={form.name}
                onChange={setField('name')}
                autoComplete="name"
                placeholder="e.g. Ananya Sharma"
                leadingIcon={UserRound}
                error={errors.name}
                required
              />
            )}

            <AuthField
              id="auth-email"
              label="Email address"
              type="email"
              value={form.email}
              onChange={setField('email')}
              autoComplete="email"
              placeholder="you@example.com"
              inputMode="email"
              leadingIcon={Mail}
              error={errors.email}
              required
            />

            {isRegister && (
              <AuthField
                id="auth-phone"
                label="Phone number"
                type="tel"
                value={form.phone}
                onChange={setField('phone')}
                autoComplete="tel"
                placeholder="+91 98450 12345"
                inputMode="tel"
                leadingIcon={Phone}
                error={errors.phone}
                required
              />
            )}

            <div>
              <PasswordField
                id="auth-password"
                label="Password"
                value={form.password}
                onChange={setField('password')}
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                placeholder={isRegister ? 'At least 8 characters' : 'Your password'}
                error={errors.password}
              />
              {isRegister && <PasswordStrength password={form.password} />}
            </div>

            {isRegister && (
              <PasswordField
                id="auth-confirm-password"
                label="Confirm password"
                value={form.confirmPassword}
                onChange={setField('confirmPassword')}
                autoComplete="new-password"
                placeholder="Type your password again"
                error={errors.confirmPassword}
              />
            )}

            {isRegister ? (
              <div>
                <label className="tw-flex tw-cursor-pointer tw-items-start tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-3.5 tw-text-xs tw-leading-relaxed tw-text-muted">
                  <input
                    type="checkbox"
                    checked={terms}
                    onChange={(event) => {
                      setTerms(event.target.checked);
                      setErrors((prev) => ({ ...prev, terms: undefined }));
                    }}
                    className="tw-mt-0.5 tw-h-4 tw-w-4 tw-cursor-pointer tw-accent-forest"
                  />
                  <span>
                    I agree to the{' '}
                    <Link to="/terms" className="tw-font-bold tw-text-forest tw-underline tw-underline-offset-2">
                      terms
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="tw-font-bold tw-text-forest tw-underline tw-underline-offset-2">
                      privacy policy
                    </Link>
                    , and to receive booking updates by email.
                  </span>
                </label>
                {errors.terms && (
                  <p role="alert" className={AUTH_ERROR_CLASS}>
                    {errors.terms}
                  </p>
                )}
              </div>
            ) : (
              <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3">
                <label className="tw-flex tw-cursor-pointer tw-items-center tw-gap-2 tw-text-xs tw-font-semibold tw-text-charcoal">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="tw-h-4 tw-w-4 tw-cursor-pointer tw-accent-forest"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={handleForgot}
                  className="tw-text-xs tw-font-bold tw-text-forest tw-transition-colors hover:tw-text-clay-deep"
                >
                  Forgot Password?
                </button>
              </div>
            )}
          </div>

          <button type="submit" disabled={submitting} className={`${PRIMARY} tw-mt-6`}>
            {submitting ? (
              <>
                <Loader2 size={17} className="tw-animate-spin" aria-hidden="true" />
                {isRegister ? 'Creating your account…' : 'Logging in…'}
              </>
            ) : (
              <>
                {isRegister ? 'Create Account' : 'Login'}
                <ArrowRight size={16} aria-hidden="true" />
              </>
            )}
          </button>
        </form>

        <div className="tw-my-6 tw-flex tw-items-center tw-gap-3">
          <span className="tw-h-px tw-flex-1 tw-bg-line" aria-hidden="true" />
          <span className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-muted-light">
            or
          </span>
          <span className="tw-h-px tw-flex-1 tw-bg-line" aria-hidden="true" />
        </div>

        <GoogleButton onClick={handleGoogle} disabled={submitting} />

        {!isRegister && (
          <div className="tw-mt-6 tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-p-4">
            <div className="tw-flex tw-flex-wrap tw-items-start tw-justify-between tw-gap-2">
              <div>
                <p className="tw-text-xs tw-font-bold tw-text-charcoal">Just exploring?</p>
                <p className="tw-mt-1 tw-text-xs tw-leading-relaxed tw-text-muted">
                  Use the demo guest account.
                </p>
              </div>
              <button
                type="button"
                onClick={fillDemo}
                className="tw-rounded-full tw-border tw-border-forest-line tw-bg-white tw-px-3 tw-py-1.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-forest tw-transition-colors hover:tw-border-forest"
              >
                Fill demo details
              </button>
            </div>
            <dl className="tw-mt-3 tw-space-y-1.5 tw-text-xs">
              <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
                <dt className="tw-text-muted">Email</dt>
                <dd className="tw-font-semibold tw-text-charcoal">{demoCredentials.email}</dd>
              </div>
              <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
                <dt className="tw-text-muted">Password</dt>
                <dd className="tw-font-semibold tw-text-charcoal">{demoCredentials.password}</dd>
              </div>
            </dl>
          </div>
        )}

        <p className="tw-mt-6 tw-text-center tw-text-sm tw-text-muted">
          {isRegister ? 'Already have an account?' : 'New to Elsewhere?'}{' '}
          <Link
            to={isRegister ? '/login' : '/register'}
            state={location.state || undefined}
            className="tw-font-bold tw-text-forest tw-transition-colors hover:tw-text-clay-deep"
          >
            {isRegister ? 'Login' : 'Create an account'}
          </Link>
        </p>

        <p className="tw-mt-5 tw-flex tw-items-start tw-justify-center tw-gap-1.5 tw-text-center tw-text-[11px] tw-leading-relaxed tw-text-muted-light">
          <ShieldCheck size={13} className="tw-mt-0.5 tw-shrink-0" aria-hidden="true" />
          Demo authentication for this frontend. Details stay in this browser only. Do not use a
          real password.
        </p>
      </div>
    </AuthLayout>
  );
}
