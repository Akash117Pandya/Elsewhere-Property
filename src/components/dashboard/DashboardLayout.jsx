import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  CalendarDays,
  Compass,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  UserRound,
  X,
} from 'lucide-react';
import Logo from '../ui/Logo';
import UserAvatar from './UserAvatar';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';

const NAV_ITEMS = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'My Bookings', to: '/my-bookings', icon: CalendarDays },
  { label: 'Wishlist', to: '/wishlist', icon: Heart },
  { label: 'Personal Information', to: '/dashboard/personal-information', icon: UserRound },
  { label: 'Account Settings', to: '/dashboard/settings', icon: Settings },
];

function SidebarContent({ user, wishlistCount, bookingCount, onNavigate, onLogout }) {
  return (
    <div className="tw-flex tw-h-full tw-flex-col">
      <div className="tw-flex tw-items-center tw-justify-between tw-gap-3 tw-border-b tw-border-line tw-px-5 tw-py-5">
        <Logo onClick={onNavigate} />
        <span className="tw-rounded-full tw-bg-forest-soft tw-px-2 tw-py-0.5 tw-text-[9px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-forest">
          Guest
        </span>
      </div>

      {user && (
        <div className="tw-flex tw-items-center tw-gap-3 tw-px-5 tw-py-4">
          <UserAvatar name={user.name} photo={user.photo} size="md" />
          <div className="tw-min-w-0">
            <p className="tw-truncate tw-text-sm tw-font-bold tw-text-charcoal">{user.name}</p>
            <p className="tw-truncate tw-text-[11px] tw-text-muted">{user.email}</p>
          </div>
        </div>
      )}

      <nav className="tw-flex-1 tw-px-3 tw-py-2" aria-label="Dashboard">
        <ul className="tw-space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const badge =
              item.label === 'My Bookings'
                ? bookingCount
                : item.label === 'Wishlist'
                  ? wishlistCount
                  : 0;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `tw-flex tw-items-center tw-gap-3 tw-rounded-2xl tw-px-3.5 tw-py-2.5 tw-text-sm tw-font-semibold tw-transition-colors ${
                      isActive
                        ? 'tw-bg-forest tw-text-white tw-shadow-soft'
                        : 'tw-text-muted hover:tw-bg-shell hover:tw-text-charcoal'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon size={17} aria-hidden="true" />
                      <span className="tw-min-w-0 tw-flex-1 tw-truncate">{item.label}</span>
                      {badge > 0 && (
                        <span
                          className={`tw-rounded-full tw-px-1.5 tw-py-0.5 tw-text-[10px] tw-font-bold ${
                            isActive ? 'tw-bg-white/20 tw-text-white' : 'tw-bg-shell tw-text-muted'
                          }`}
                        >
                          {badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="tw-border-t tw-border-line tw-p-3">
        <button
          type="button"
          onClick={onLogout}
          className="tw-flex tw-w-full tw-items-center tw-gap-3 tw-rounded-2xl tw-px-3.5 tw-py-2.5 tw-text-left tw-text-sm tw-font-semibold tw-text-muted tw-transition-colors hover:tw-bg-clay-soft hover:tw-text-clay-deep"
        >
          <LogOut size={17} aria-hidden="true" />
          Logout
        </button>
        <NavLink
          to="/explore"
          onClick={onNavigate}
          className="tw-mt-1 tw-flex tw-items-center tw-gap-3 tw-rounded-2xl tw-px-3.5 tw-py-2.5 tw-text-xs tw-font-semibold tw-text-muted tw-transition-colors hover:tw-text-forest"
        >
          <Compass size={15} aria-hidden="true" />
          Back to exploring
        </NavLink>
      </div>
    </div>
  );
}

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { getBookingsFor } = useBookings();
  const { count: wishlistCount } = useWishlist();
  const { showToast } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  useLockBodyScroll(menuOpen);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const bookingsCount = user ? getBookingsFor(user.email).length : 0;

  const handleLogout = () => {
    setMenuOpen(false);
    navigate('/', { replace: true });
    logout();
    showToast('You have been logged out.', 'info');
  };

  return (
    <div className="tw-scope tw-min-h-screen tw-bg-cream tw-font-sans tw-text-charcoal">
      <div className="lg:tw-grid lg:tw-grid-cols-[264px_minmax(0,1fr)]">
        <aside className="tw-sticky lg:tw-top-24 tw-hidden tw-h-screen lg:tw-h-[calc(100vh-6rem)] tw-border-r tw-border-line tw-bg-white lg:tw-block">
          <SidebarContent
            user={user}
            wishlistCount={wishlistCount}
            bookingCount={bookingsCount}
            onNavigate={() => setMenuOpen(false)}
            onLogout={handleLogout}
          />
        </aside>

        <div className="tw-min-w-0">
          <div className="tw-flex tw-items-center tw-justify-between tw-gap-3 tw-border-b tw-border-line tw-bg-white tw-px-5 tw-py-3.5 lg:tw-hidden">
            <Logo />
            <div className="tw-flex tw-items-center tw-gap-2.5">
              {user && <UserAvatar name={user.name} photo={user.photo} size="sm" />}
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open dashboard menu"
                aria-expanded={menuOpen}
                aria-controls="dashboard-menu"
                className="tw-grid tw-h-9 tw-w-9 tw-place-items-center tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-text-charcoal"
              >
                <Menu size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <main id="main-content">
            <Outlet />
          </main>
        </div>
      </div>

      {menuOpen && (
        <div id="dashboard-menu" className="tw-fixed tw-inset-0 tw-z-[1200] lg:tw-hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close dashboard menu"
            className="tw-absolute tw-inset-0 tw-bg-[#07130f]/60 tw-backdrop-blur-sm"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Dashboard menu"
            className="tw-relative tw-ml-auto tw-flex tw-h-full tw-w-[290px] tw-max-w-[86vw] tw-flex-col tw-bg-white tw-shadow-deep"
          >
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close dashboard menu"
              className="tw-absolute tw-right-3 tw-top-3 tw-z-10 tw-grid tw-h-9 tw-w-9 tw-place-items-center tw-rounded-full tw-bg-white tw-text-muted tw-shadow-sm"
            >
              <X size={18} aria-hidden="true" />
            </button>
            <SidebarContent
              user={user}
              wishlistCount={wishlistCount}
              bookingCount={bookingsCount}
              onNavigate={() => setMenuOpen(false)}
              onLogout={handleLogout}
            />
          </aside>
        </div>
      )}
    </div>
  );
}
