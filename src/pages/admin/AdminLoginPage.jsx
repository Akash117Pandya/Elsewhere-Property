import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

export default function AdminLoginPage() {
  const { isAdminAuthenticated, login } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAdminAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    const result = login(username, password);
    setLoading(false);
    if (result.ok) {
      const from = location.state?.from || '/admin/dashboard';
      navigate(from, { replace: true });
    } else {
      setError(result.error || 'Login failed.');
    }
  };

  return (
    <div className="tw-scope tw-min-h-screen tw-bg-shell tw-font-sans tw-text-charcoal">
      <div className="tw-grid min-h-screen lg:tw-grid-cols-[1fr_1fr]">
        <aside className="tw-relative tw-hidden tw-overflow-hidden tw-bg-forest-deep lg:tw-block">
          <div className="tw-absolute tw-inset-0 tw-bg-gradient-to-br tw-from-forest-deep tw-to-deep-teal" />
          <div className="tw-relative tw-flex tw-h-full tw-flex-col tw-justify-between tw-p-12">
            <div className="tw-flex tw-items-center tw-gap-2.5">
              <span className="tw-grid tw-h-10 tw-w-10 tw-place-items-center tw-rounded-xl tw-bg-white/10 tw-text-white tw-text-lg tw-font-bold">
                E
              </span>
              <span className="tw-text-lg tw-font-bold tw-text-white">Elsewhere</span>
            </div>
            <div>
              <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.2em] tw-text-white/60">
                Administration
              </p>
              <h1 className="tw-mt-3 tw-font-sans tw-text-4xl tw-font-semibold tw-leading-tight tw-tracking-[-0.04em] tw-text-white">
                Control center for the Elsewhere marketplace.
              </h1>
              <p className="tw-mt-4 tw-max-w-[420px] tw-text-sm tw-leading-relaxed tw-text-white/70">
                Manage users, hosts, properties, bookings, verification, pricing, and support from
                one place.
              </p>
            </div>
            <div className="tw-flex tw-items-center tw-gap-2 tw-text-xs tw-text-white/50">
              <ShieldCheck size={14} aria-hidden="true" />
              Restricted area. Authorized administrators only.
            </div>
          </div>
        </aside>

        <main className="tw-flex tw-items-center tw-justify-center tw-px-5 tw-py-10">
          <div className="tw-w-full tw-max-w-[400px]">
            <div className="tw-mb-8">
              <span className="tw-grid tw-h-12 tw-w-12 tw-place-items-center tw-rounded-2xl tw-bg-forest-soft tw-text-forest">
                <Lock size={22} aria-hidden="true" />
              </span>
              <h2 className="tw-mt-4 tw-font-sans tw-text-2xl tw-font-semibold tw-tracking-[-0.03em] tw-text-charcoal">
                Administrator sign in
              </h2>
              <p className="tw-mt-1 tw-text-sm tw-text-muted">
                Enter your administrator credentials to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="tw-space-y-4">
              <div>
                <label className="tw-mb-1.5 tw-block tw-text-xs tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                  className="tw-w-full tw-rounded-xl tw-border tw-border-line tw-bg-white tw-px-4 tw-py-3 tw-text-sm tw-text-charcoal tw-outline-none tw-transition-colors focus:tw-border-forest"
                />
              </div>
              <div>
                <label className="tw-mb-1.5 tw-block tw-text-xs tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  className="tw-w-full tw-rounded-xl tw-border tw-border-line tw-bg-white tw-px-4 tw-py-3 tw-text-sm tw-text-charcoal tw-outline-none tw-transition-colors focus:tw-border-forest"
                />
              </div>

              {error && (
                <p className="tw-rounded-xl tw-bg-danger/10 tw-px-3 tw-py-2 tw-text-xs tw-font-semibold tw-text-danger">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="tw-w-full tw-rounded-xl tw-bg-forest tw-px-4 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep disabled:tw-opacity-60"
              >
                {loading ? 'Signing in…' : 'Sign in to admin'}
              </button>
            </form>

            <p className="tw-mt-6 tw-text-xs tw-leading-relaxed tw-text-muted">
              This is a demo-only control center. Production authentication must use secure
              server-side password hashing and role-based authorization.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}