import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronRight, Heart, Menu, Sparkles, X } from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import Avatar from '../ui/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';

const primaryLinks = [
  { label: 'Explore', to: '/explore' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { count } = useWishlist();

  useLockBodyScroll(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const firstName = user?.name?.split(' ')[0] || '';

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav">
          <Logo onClick={closeMenu} />

          <nav className="nav__links" aria-label="Primary">
            {primaryLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `nav__link ${
                    isActive ||
                    (link.to === '/explore' &&
                      (location.pathname.startsWith('/stays/') ||
                        location.pathname.startsWith('/property/')))
                      ? 'is-active'
                      : ''
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav__actions">
            <Link to="/become-a-host" className="nav__host">
              Become a Host <ArrowUpRight size={14} aria-hidden="true" />
            </Link>

            <Link
              to="/wishlist"
              className="nav__icon"
              aria-label={`Wishlist${count ? `, ${count} saved ${count === 1 ? 'stay' : 'stays'}` : ''}`}
            >
              <Heart size={20} aria-hidden="true" />
              {count > 0 && <span className="nav__badge">{count}</span>}
            </Link>

            {isAuthenticated ? (
              <Link to="/dashboard" className="nav__user" aria-label={`Your dashboard, ${user.name}`}>
                <Avatar name={user.name} size="sm" />
                <span className="nav__user-name">{firstName}</span>
              </Link>
            ) : (
              <Button to="/login" size="sm" className="nav__auth">
                Login / Sign Up
              </Button>
            )}

            <button
              type="button"
              className="nav__toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="drawer" id="mobile-menu">
          <button
            type="button"
            className="drawer__scrim"
            onClick={closeMenu}
            aria-label="Close menu"
            tabIndex={-1}
          />
          <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Site menu">
            <div className="drawer__head">
              <Logo onClick={closeMenu} />
              <button type="button" className="drawer__close" onClick={closeMenu} aria-label="Close menu">
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <nav className="drawer__links" aria-label="Mobile">
              {primaryLinks.slice(0, 2).map((link) => (
                <NavLink key={link.to} to={link.to} className="drawer__link" onClick={closeMenu}>
                  {link.label}
                  <ChevronRight size={18} aria-hidden="true" />
                </NavLink>
              ))}
              <Link to="/about#become-a-host" className="drawer__link" onClick={closeMenu}>
                Become a Host
                <ChevronRight size={18} aria-hidden="true" />
              </Link>
              {primaryLinks.slice(2).map((link) => (
                <NavLink key={link.to} to={link.to} className="drawer__link" onClick={closeMenu}>
                  {link.label}
                  <ChevronRight size={18} aria-hidden="true" />
                </NavLink>
              ))}
            </nav>

            <div className="drawer__actions">
              {isAuthenticated ? (
                <Link to="/dashboard" className="drawer__profile" onClick={closeMenu}>
                  <Avatar name={user.name} size="md" />
                  <span className="drawer__profile-text">
                    <strong>{user.name}</strong>
                    <small>View your dashboard &amp; trips</small>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              ) : (
                <Button to="/login" fullWidth onClick={closeMenu}>
                  Login / Sign Up
                </Button>
              )}

              <Link to="/wishlist" className="drawer__wishlist" onClick={closeMenu}>
                <span>
                  <Heart size={18} aria-hidden="true" /> Your wishlist
                </span>
                <span className="drawer__wishlist-count">{count} saved</span>
              </Link>
            </div>

            <p className="drawer__note">
              Handpicked villas, heritage homes and houseboats across India.
            </p>
          </aside>
        </div>
      )}
    </>
  );
}
