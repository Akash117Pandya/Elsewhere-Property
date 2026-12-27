import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Lock, ShieldCheck, Trash2 } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import PasswordField from '../components/auth/PasswordField';
import PasswordStrength from '../components/auth/PasswordStrength';
import ToggleSwitch from '../components/dashboard/ToggleSwitch';
import ConfirmDialog from '../components/booking/ConfirmDialog';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validatePasswordChange } from '../utils/authValidation';

const PRIMARY =
  'tw-inline-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep disabled:tw-cursor-not-allowed disabled:tw-opacity-55';
const CARD = 'tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6';
const EYEBROW = 'tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-clay-deep';

export default function AccountSettingsPage() {
  usePageTitle('Account Settings');
  const navigate = useNavigate();
  const { user, updateSettings, changePassword, deleteAccount } = useAuth();
  const { showToast } = useToast();

  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [savingPassword, setSavingPassword] = useState(false);
  const [notifications, setNotifications] = useState(() => ({
    emailNotifications: user?.settings?.emailNotifications ?? true,
    promotionalNotifications: user?.settings?.promotionalNotifications ?? false,
  }));
  const [privacy, setPrivacy] = useState(() => ({
    shareEmailWithHost: user?.settings?.shareEmailWithHost ?? true,
    privateProfile: user?.settings?.privateProfile ?? false,
  }));
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteText, setDeleteText] = useState('');
  const [deleteError, setDeleteError] = useState('');

  if (!user) return null;

  const updatePassword = (field) => (event) => {
    setPasswords((prev) => ({ ...prev, [field]: event.target.value }));
    setPasswordErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();
    if (savingPassword) return;
    const nextErrors = validatePasswordChange(passwords);
    setPasswordErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSavingPassword(true);
    const result = changePassword(passwords.current, passwords.next);
    setSavingPassword(false);
    if (!result.ok) {
      setPasswordErrors({ form: result.error });
      return;
    }
    setPasswords({ current: '', next: '', confirm: '' });
    showToast('Your demo password has been updated.', 'success');
  };

  const saveNotifications = () => {
    updateSettings(notifications);
    showToast('Your notification preferences have been saved.', 'success');
  };

  const savePrivacy = () => {
    updateSettings(privacy);
    showToast('Your privacy settings have been saved.', 'success');
  };

  const openDelete = () => {
    setDeleteText('');
    setDeleteError('');
    setDeleteOpen(true);
  };

  const confirmDelete = () => {
    if (deleteText.trim().toUpperCase() !== 'DELETE') {
      setDeleteError('Type DELETE in capital letters to confirm.');
      return;
    }
    const result = deleteAccount();
    if (!result.ok) {
      setDeleteError(result.error || 'We could not delete this account.');
      return;
    }
    setDeleteOpen(false);
    showToast('Your demo account has been deleted. Saved stays and bookings stay on this device.', 'info');
    navigate('/', { replace: true });
  };

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-px-5 tw-py-8 sm:tw-px-8 lg:tw-px-10 lg:tw-py-10">
      <header className="tw-max-w-[760px]">
        <p className="tw-flex tw-items-center tw-gap-2 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
          <span className="tw-h-1.5 tw-w-1.5 tw-rounded-full tw-bg-clay" aria-hidden="true" />
          Your account
        </p>
        <h1 className="tw-mt-3 tw-font-sans tw-text-[2.2rem] tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.05em] tw-text-charcoal sm:tw-text-4xl">
          Account{' '}
          <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">Settings</span>
        </h1>
        <p className="tw-mt-3 tw-text-sm tw-leading-relaxed tw-text-muted sm:tw-text-base">
          Control your password, notifications and privacy. All changes are simulated and saved in
          this browser.
        </p>
      </header>

      <div className="tw-mt-7 tw-grid tw-items-start tw-gap-5 lg:tw-grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section aria-label="Change password" className={CARD}>
          <div className="tw-flex tw-items-start tw-gap-3">
            <span
              className="tw-grid tw-h-10 tw-w-10 tw-flex-shrink-0 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
              aria-hidden="true"
            >
              <Lock size={18} />
            </span>
            <div>
              <p className={EYEBROW}>Security</p>
              <h2 className="tw-mt-1 tw-font-sans tw-text-xl tw-font-semibold tw-tracking-[-0.02em] tw-text-charcoal">
                Change password
              </h2>
            </div>
          </div>

          {user.provider === 'google' ? (
            <p className="tw-mt-5 tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-px-4 tw-py-3 tw-text-xs tw-leading-relaxed tw-text-muted">
              This demo account uses the Google sign-in flow. It has no local password. Use the
              demo guest account to try password changes.
            </p>
          ) : (
            <form className="tw-mt-5" onSubmit={handlePasswordSubmit} noValidate>
              {passwordErrors.form && (
                <p
                  role="alert"
                  className="tw-mb-4 tw-rounded-2xl tw-border tw-border-danger/20 tw-bg-danger/5 tw-px-4 tw-py-3 tw-text-xs tw-font-semibold tw-leading-relaxed tw-text-danger"
                >
                  {passwordErrors.form}
                </p>
              )}
              <div className="tw-grid tw-gap-4">
                <PasswordField
                  id="current-password"
                  label="Current password"
                  value={passwords.current}
                  onChange={updatePassword('current')}
                  autoComplete="current-password"
                  placeholder="Your current password"
                  error={passwordErrors.current}
                />
                <div>
                  <PasswordField
                    id="new-password"
                    label="New password"
                    value={passwords.next}
                    onChange={updatePassword('next')}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    error={passwordErrors.next}
                  />
                  <PasswordStrength password={passwords.next} />
                </div>
                <PasswordField
                  id="confirm-new-password"
                  label="Confirm new password"
                  value={passwords.confirm}
                  onChange={updatePassword('confirm')}
                  autoComplete="new-password"
                  placeholder="Type the new password again"
                  error={passwordErrors.confirm}
                />
              </div>
              <button type="submit" disabled={savingPassword} className={`${PRIMARY} tw-mt-5`}>
                {savingPassword ? 'Updating…' : 'Update password'}
              </button>
              <p className="tw-mt-3 tw-text-[11px] tw-leading-relaxed tw-text-muted">
                Mock only. A real product would check the old password and hash the new one on the
                server.
              </p>
            </form>
          )}
        </section>

        <section aria-label="Notification preferences" className={CARD}>
          <div className="tw-flex tw-items-start tw-gap-3">
            <span
              className="tw-grid tw-h-10 tw-w-10 tw-flex-shrink-0 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
              aria-hidden="true"
            >
              <Bell size={18} />
            </span>
            <div>
              <p className={EYEBROW}>Notifications</p>
              <h2 className="tw-mt-1 tw-font-sans tw-text-xl tw-font-semibold tw-tracking-[-0.02em] tw-text-charcoal">
                Stay in the loop
              </h2>
            </div>
          </div>

          <div className="tw-mt-3 tw-divide-y tw-divide-line">
            <ToggleSwitch
              id="email-notifications"
              label="Email notifications"
              description="Booking updates, check-in details and host messages."
              checked={notifications.emailNotifications}
              onChange={(checked) =>
                setNotifications((prev) => ({ ...prev, emailNotifications: checked }))
              }
            />
            <ToggleSwitch
              id="promo-notifications"
              label="Promotional notifications"
              description="Occasional offers, new homes and travel ideas."
              checked={notifications.promotionalNotifications}
              onChange={(checked) =>
                setNotifications((prev) => ({ ...prev, promotionalNotifications: checked }))
              }
            />
          </div>

          <button type="button" onClick={saveNotifications} className={`${PRIMARY} tw-mt-4`}>
            Save preferences
          </button>
        </section>

        <section aria-label="Account privacy" className={CARD}>
          <div className="tw-flex tw-items-start tw-gap-3">
            <span
              className="tw-grid tw-h-10 tw-w-10 tw-flex-shrink-0 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
              aria-hidden="true"
            >
              <ShieldCheck size={18} />
            </span>
            <div>
              <p className={EYEBROW}>Privacy</p>
              <h2 className="tw-mt-1 tw-font-sans tw-text-xl tw-font-semibold tw-tracking-[-0.02em] tw-text-charcoal">
                Account privacy
              </h2>
            </div>
          </div>

          <div className="tw-mt-3 tw-divide-y tw-divide-line">
            <ToggleSwitch
              id="share-email"
              label="Share my email with hosts"
              description="Let your host contact you about an active booking."
              checked={privacy.shareEmailWithHost}
              onChange={(checked) => setPrivacy((prev) => ({ ...prev, shareEmailWithHost: checked }))}
            />
            <ToggleSwitch
              id="private-profile"
              label="Keep my profile private"
              description="Hide your profile from public guest lists in this demo."
              checked={privacy.privateProfile}
              onChange={(checked) => setPrivacy((prev) => ({ ...prev, privateProfile: checked }))}
            />
          </div>

          <button type="button" onClick={savePrivacy} className={`${PRIMARY} tw-mt-4`}>
            Save privacy settings
          </button>
        </section>

        <section
          aria-label="Delete account"
          className="tw-rounded-[28px] tw-border tw-border-danger/25 tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6"
        >
          <p className={EYEBROW}>Danger zone</p>
          <h2 className="tw-mt-1 tw-font-sans tw-text-xl tw-font-semibold tw-tracking-[-0.02em] tw-text-charcoal">
            Delete account
          </h2>
          <p className="tw-mt-3 tw-text-sm tw-leading-relaxed tw-text-muted">
            Remove your demo account from this browser. Your wishlist and booking records are
            unrelated data and stay on this device.
          </p>
          <button
            type="button"
            onClick={openDelete}
            className="tw-mt-5 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-danger/40 tw-bg-danger/5 tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-danger tw-transition-colors hover:tw-bg-danger hover:tw-text-white"
          >
            <Trash2 size={15} aria-hidden="true" />
            Delete my account
          </button>
          <p className="tw-mt-3 tw-text-[11px] tw-leading-relaxed tw-text-muted-light">
            This is a simulated action. No request is sent to a server.
          </p>
        </section>
      </div>

      <ConfirmDialog
        open={deleteOpen}
        title="Delete your account?"
        description={
          <>
            This removes <strong className="tw-font-bold tw-text-charcoal">{user.email}</strong> from
            this browser. Saved properties and booking records will remain on this device. This
            action cannot be undone in the demo.
          </>
        }
        confirmLabel="Delete account"
        cancelLabel="Keep my account"
        onCancel={() => setDeleteOpen(false)}
        onConfirm={confirmDelete}
      >
        <div className="tw-mt-5">
          <label
            htmlFor="delete-confirmation"
            className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-forest"
          >
            Type DELETE to confirm
          </label>
          <input
            id="delete-confirmation"
            type="text"
            value={deleteText}
            onChange={(event) => {
              setDeleteText(event.target.value);
              setDeleteError('');
            }}
            autoComplete="off"
            placeholder="DELETE"
            className="tw-mt-2 tw-w-full tw-rounded-xl tw-border tw-border-line-strong tw-bg-white tw-px-3.5 tw-py-3 tw-text-sm tw-font-semibold tw-text-charcoal tw-outline-none focus:tw-border-danger"
          />
          {deleteError && (
            <p role="alert" className="tw-mt-1.5 tw-text-xs tw-font-semibold tw-text-danger">
              {deleteError}
            </p>
          )}
        </div>
      </ConfirmDialog>
    </div>
  );
}
