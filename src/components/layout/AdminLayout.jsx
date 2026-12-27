import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  Building2,
  CreditCard,
  Database,
  FileCheck2,
  Globe2,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

const NAV = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/properties', label: 'Properties', icon: Building2 },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/hosts', label: 'Hosts', icon: ShieldCheck },
  { to: '/admin/bookings', label: 'Bookings', icon: BookOpen },
  { to: '/admin/stayproof', label: 'StayProof', icon: FileCheck2 },
  { to: '/admin/trueprice', label: 'TruePrice', icon: CreditCard },
  { to: '/admin/staycare', label: 'StayCare', icon: HeartHandshake },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/destinations', label: 'Destinations', icon: Globe2 },
  { to: '/admin/data-quality', label: 'Data Quality', icon: Database },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="tw-scope tw-min-h-screen tw-bg-shell tw-font-sans tw-text-charcoal">
      <div className="tw-flex min-h-screen">
        <aside className="tw-hidden tw-w-64 tw-flex-col tw-border-r tw-border-line tw-bg-white lg:tw-flex">
          <div className="tw-flex tw-items-center tw-gap-2 tw-border-b tw-border-line tw-px-5 tw-py-5">
            <span className="tw-grid tw-h-9 tw-w-9 tw-place-items-center tw-rounded-xl tw-bg-forest tw-text-white tw-text-sm tw-font-bold">
              E
            </span>
            <div>
              <p className="tw-text-sm tw-font-bold tw-text-charcoal">Elsewhere</p>
              <p className="tw-text-[10px] tw-uppercase tw-tracking-[0.16em] tw-text-muted">
                Admin center
              </p>
            </div>
          </div>
          <nav className="tw-flex-1 tw-overflow-y-auto tw-px-3 tw-py-4">
            {NAV.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `tw-mb-1 tw-flex tw-items-center tw-gap-3 tw-rounded-xl tw-px-3 tw-py-2.5 tw-text-sm tw-font-semibold tw-transition-colors ${
                      isActive
                        ? 'tw-bg-forest-soft tw-text-forest'
                        : 'tw-text-muted hover:tw-bg-shell hover:tw-text-charcoal'
                    }`
                  }
                >
                  <Icon size={17} aria-hidden="true" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
          <div className="tw-border-t tw-border-line tw-px-3 tw-py-4">
            <div className="tw-mb-2 tw-rounded-xl tw-bg-shell tw-px-3 tw-py-2">
              <p className="tw-text-xs tw-font-bold tw-text-charcoal">{admin?.username}</p>
              <p className="tw-text-[10px] tw-text-muted">Administrator</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="tw-flex tw-w-full tw-items-center tw-gap-3 tw-rounded-xl tw-px-3 tw-py-2.5 tw-text-sm tw-font-semibold tw-text-muted tw-transition-colors hover:tw-bg-danger/10 hover:tw-text-danger"
            >
              <LogOut size={17} aria-hidden="true" />
              Logout
            </button>
          </div>
        </aside>

        {/* Mobile top bar */}
        <div className="tw-flex tw-w-full tw-flex-col">
          <header className="tw-flex tw-items-center tw-justify-between tw-border-b tw-border-line tw-bg-white tw-px-4 tw-py-3 lg:tw-hidden">
            <span className="tw-text-sm tw-font-bold tw-text-charcoal">Elsewhere Admin</span>
            <button
              type="button"
              onClick={handleLogout}
              className="tw-rounded-lg tw-border tw-border-line tw-px-3 tw-py-1.5 tw-text-xs tw-font-bold tw-text-muted"
            >
              Logout
            </button>
          </header>
          <main className="tw-flex-1 tw-px-4 tw-py-6 sm:tw-px-6 lg:tw-px-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}