import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, ShieldCheck } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { EMAIL_PATTERN } from '../utils/authValidation';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';

const CONTACT_METHODS = ['Email', 'Phone', 'WhatsApp'];

export default function HostRegistrationPage() {
  usePageTitle('Become a Host');
  const navigate = useNavigate();
  const { user, becomeHost } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    ownershipConfirmed: false,
    contactMethod: 'Email',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Enter your full name.';
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (form.phone.replace(/\\D/g, '').length < 10) next.phone = 'Enter a valid phone number.';
    if (!form.ownershipConfirmed) {
      next.ownershipConfirmed = 'Confirm that you own or manage the property.';
    }
    if (!CONTACT_METHODS.includes(form.contactMethod)) {
      next.contactMethod = 'Choose a contact method.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const result = becomeHost({
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      preferredContact: form.contactMethod,
      ownershipConfirmed: form.ownershipConfirmed,
    });
    setSubmitting(false);
    if (!result.ok) {
      showToast(result.error || 'Could not create host account.', 'error');
      return;
    }
    showToast('Your host account is ready.', 'success');
    navigate('/host/dashboard', { replace: true });
  };

  if (!user) {
    return (
      <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
        <div className="tw-mx-auto tw-max-w-[560px] tw-px-5 tw-py-20 tw-text-center">
          <h1 className="tw-font-sans tw-text-3xl tw-font-semibold">Log in first</h1>
          <p className="tw-mt-3 tw-text-muted">You need an account before you can register as a host.</p>
          <Button to="/login" className="tw-mt-6">Log in</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      <div className="tw-mx-auto tw-max-w-[720px] tw-px-5 tw-py-12 sm:tw-px-8">
        <div className="tw-rounded-[32px] tw-border tw-border-line tw-bg-white tw-p-6 tw-shadow-soft sm:tw-p-8">
          <div className="tw-flex tw-items-center tw-gap-3">
            <span className="tw-grid tw-h-12 tw-w-12 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest">
              <Building2 size={22} />
            </span>
            <div>
              <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
                Host registration
              </p>
              <h1 className="tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal">
                Create your host profile
              </h1>
            </div>
          </div>

          <p className="tw-mt-4 tw-text-sm tw-leading-relaxed tw-text-muted">
            This is a demo registration. Your host profile is saved in this browser only.
          </p>

          <form className="tw-mt-6 tw-space-y-4" onSubmit={handleSubmit} noValidate>
            <Input
              label="Full name"
              value={form.fullName}
              onChange={(event) => update('fullName', event.target.value)}
              error={errors.fullName}
              autoComplete="name"
            />
            <Input
              label="Email address"
              type="email"
              value={form.email}
              onChange={(event) => update('email', event.target.value)}
              error={errors.email}
              autoComplete="email"
            />
            <Input
              label="Phone number"
              value={form.phone}
              onChange={(event) => update('phone', event.target.value)}
              error={errors.phone}
              autoComplete="tel"
            />
            <Select
              label="Preferred contact method"
              value={form.contactMethod}
              onChange={(event) => update('contactMethod', event.target.value)}
              options={CONTACT_METHODS}
              error={errors.contactMethod}
            />
            <label className="tw-flex tw-items-start tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-p-4">
              <input
                type="checkbox"
                checked={form.ownershipConfirmed}
                onChange={(event) => update('ownershipConfirmed', event.target.checked)}
                className="tw-mt-1 tw-h-4 tw-w-4"
              />
              <span className="tw-text-sm tw-leading-relaxed tw-text-charcoal">
                I confirm that I own or manage the property I plan to list.
              </span>
            </label>
            {errors.ownershipConfirmed && (
              <p className="tw-text-xs tw-font-semibold tw-text-danger">{errors.ownershipConfirmed}</p>
            )}

            <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3 tw-pt-2">
              <Link to="/become-a-host" className="tw-text-sm tw-font-semibold tw-text-muted hover:tw-text-forest">
                Back
              </Link>
              <Button type="submit" disabled={submitting} onClick={handleSubmit}>
                {submitting ? 'Creating...' : 'Create host account'}
                <ArrowRight size={16} className="tw-ml-2" />
              </Button>
            </div>
          </form>

          <div className="tw-mt-6 tw-flex tw-items-start tw-gap-3 tw-rounded-2xl tw-border tw-border-forest-line tw-bg-forest-soft tw-p-4">
            <ShieldCheck size={18} className="tw-mt-0.5 tw-text-forest" />
            <p className="tw-text-xs tw-leading-relaxed tw-text-forest-deep">
              Demo mode only. No real verification, payments or server-side permissions are used.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}