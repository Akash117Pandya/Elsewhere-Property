import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Trash2,
  UserRound,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import ToggleSwitch from '../components/dashboard/ToggleSwitch';
import Button from '../components/ui/Button';

const COUNTRIES = ['India', 'United States', 'United Kingdom', 'Canada', 'Australia', 'Singapore', 'United Arab Emirates'];

export default function HostProfilePage() {
  usePageTitle('Host Profile');
  const { user, updateProfile, updateSettings, changePassword, deleteAccount } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    country: user?.country || 'India',
    dateOfBirth: user?.dateOfBirth || '',
    gender: user?.gender || '',
  });
  const [settings, setSettings] = useState(user?.settings || {});
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [passwordError, setPasswordError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setForm({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      country: user.country || 'India',
      dateOfBirth: user.dateOfBirth || '',
      gender: user.gender || '',
    });
    setSettings(user.settings || {});
  }, [user]);

  if (!user) return null;

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleProfileSave = (event) => {
    event.preventDefault();
    setSaving(true);
    const result = updateProfile(form);
    setSaving(false);
    showToast(result.ok ? 'Profile updated.' : result.error || 'Could not update profile.', result.ok ? 'success' : 'error');
  };

  const handleSetting = (key, value) => {
    const next = { ...settings, [key]: value };
    setSettings(next);
    updateSettings({ [key]: value });
  };

  const handlePassword = (event) => {
    event.preventDefault();
    setPasswordError('');
    if (passwords.next.length < 8) {
      setPasswordError('Use at least 8 characters for the new password.');
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setPasswordError('New passwords do not match.');
      return;
    }
    const result = changePassword(passwords.current, passwords.next);
    if (!result.ok) {
      setPasswordError(result.error || 'Could not change password.');
      return;
    }
    setPasswords({ current: '', next: '', confirm: '' });
    showToast('Password updated.', 'success');
  };

  const handleDelete = () => {
    if (!window.confirm('Delete your account? This cannot be undone in the demo.')) return;
    deleteAccount();
    showToast('Account deleted.', 'info');
  };

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-px-5 tw-py-8 sm:tw-px-8 lg:tw-px-10">
      <div className="tw-mb-6">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">Host profile</p>
        <h1 className="tw-mt-2 tw-font-sans tw-text-4xl tw-font-semibold tw-tracking-[-0.05em] tw-text-charcoal">
          Profile & settings
        </h1>
      </div>

      <div className="tw-grid tw-gap-6 lg:tw-grid-cols-[1fr_360px]">
        <form onSubmit={handleProfileSave} className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-6 tw-shadow-soft">
          <h2 className="tw-font-sans tw-text-xl tw-font-semibold tw-text-charcoal">Personal information</h2>
          <div className="tw-mt-5 tw-space-y-4">
            <Input label="Full name" value={form.name} onChange={(e) => update('name', e.target.value)} />
            <Input label="Email address" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
            <Input label="Phone number" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
            <Select label="Country" value={form.country} onChange={(e) => update('country', e.target.value)} options={COUNTRIES} />
            <Input label="Date of birth" type="date" value={form.dateOfBirth} onChange={(e) => update('dateOfBirth', e.target.value)} />
            <Select label="Gender" value={form.gender} onChange={(e) => update('gender', e.target.value)} options={['', 'Female', 'Male', 'Non-binary', 'Prefer not to say']} placeholder="Optional" />
          </div>
          <Button type="submit" className="tw-mt-6" disabled={saving}>
            <CheckCircle2 size={16} className="tw-mr-2" />
            {saving ? 'Saving...' : 'Save profile'}
          </Button>
        </form>

        <div className="tw-space-y-6">
          <section className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-6 tw-shadow-soft">
            <h2 className="tw-font-sans tw-text-xl tw-font-semibold tw-text-charcoal">Notifications</h2>
            <div className="tw-mt-4 tw-space-y-4">
              <ToggleSwitch
                label="Email notifications"
                description="Booking and account updates"
                checked={Boolean(settings.emailNotifications)}
                onChange={(value) => handleSetting('emailNotifications', value)}
              />
              <ToggleSwitch
                label="Promotional notifications"
                description="Offers and product news"
                checked={Boolean(settings.promotionalNotifications)}
                onChange={(value) => handleSetting('promotionalNotifications', value)}
              />
            </div>
          </section>

          <section className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-6 tw-shadow-soft">
            <h2 className="tw-font-sans tw-text-xl tw-font-semibold tw-text-charcoal">Change password</h2>
            <form onSubmit={handlePassword} className="tw-mt-4 tw-space-y-3">
              <Input label="Current password" type="password" value={passwords.current} onChange={(e) => setPasswords((p) => ({ ...p, current: e.target.value }))} />
              <Input label="New password" type="password" value={passwords.next} onChange={(e) => setPasswords((p) => ({ ...p, next: e.target.value }))} />
              <Input label="Confirm new password" type="password" value={passwords.confirm} onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))} />
              {passwordError && <p className="tw-text-xs tw-font-semibold tw-text-danger">{passwordError}</p>}
              <Button type="submit" variant="secondary">
                <Lock size={16} className="tw-mr-2" /> Update password
              </Button>
            </form>
          </section>

          <section className="tw-rounded-[28px] tw-border tw-border-danger/30 tw-bg-white tw-p-6 tw-shadow-soft">
            <h2 className="tw-font-sans tw-text-xl tw-font-semibold tw-text-danger">Danger zone</h2>
            <p className="tw-mt-2 tw-text-sm tw-text-muted">Delete your demo account and all local data associated with it.</p>
            <Button variant="danger" className="tw-mt-4" onClick={handleDelete}>
              <Trash2 size={16} className="tw-mr-2" /> Delete account
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
}