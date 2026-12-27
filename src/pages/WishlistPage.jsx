import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Share2 } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import WishlistCard from '../components/wishlist/WishlistCard';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getPropertyById } from '../data/properties';

const SHELL = 'tw-mx-auto tw-w-full tw-max-w-[1320px] tw-px-5 sm:tw-px-8 lg:tw-px-10';

export default function WishlistPage() {
  usePageTitle('Your Saved Places');
  const { wishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const saved = wishlist.map(getPropertyById).filter(Boolean);

  const handleShare = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Wishlist link copied. Share it with your travel crew.', 'success');
        return;
      }
    } catch {
      // Clipboard access can be blocked; fall through to the hint.
    }
    showToast('Copy this page link from your browser to share your list.', 'info');
  };

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      <header className="tw-relative tw-overflow-hidden tw-border-b tw-border-line tw-bg-shell">
        <div
          className="tw-pointer-events-none tw-absolute -tw-right-24 -tw-top-24 tw-h-[380px] tw-w-[380px] tw-rounded-full tw-border tw-border-forest-line/60"
          aria-hidden="true"
        />
        <div
          className="tw-pointer-events-none tw-absolute -tw-left-16 tw-bottom-0 tw-h-56 tw-w-56 tw-rounded-full tw-bg-forest-soft/50"
          aria-hidden="true"
        />

        <div className={`${SHELL} tw-relative tw-pb-10 tw-pt-8 lg:tw-pb-12 lg:tw-pt-10`}>
          <nav
            aria-label="Breadcrumb"
            className="tw-flex tw-items-center tw-gap-2 tw-text-xs tw-font-medium tw-text-muted"
          >
            <Link to="/" className="tw-transition-colors hover:tw-text-forest">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="tw-text-charcoal">
              Wishlist
            </span>
          </nav>

          <div className="tw-mt-7 tw-flex tw-flex-col tw-gap-6 lg:tw-flex-row lg:tw-items-end lg:tw-justify-between">
            <div className="tw-max-w-[680px]">
              <p className="tw-inline-flex tw-items-center tw-gap-2.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-forest">
                <Heart size={14} className="tw-text-clay" aria-hidden="true" />
                Your collection
              </p>
              <h1 className="tw-mt-4 tw-font-sans tw-text-[2.6rem] tw-font-semibold tw-leading-[1.0] tw-tracking-[-0.05em] tw-text-charcoal sm:tw-text-5xl lg:tw-text-[3.8rem]">
                Your Saved{' '}
                <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
                  Places
                </span>
              </h1>
              <p className="tw-mt-4 tw-max-w-[560px] tw-text-base tw-leading-relaxed tw-text-muted sm:tw-text-lg">
                Keep the places that call you.
              </p>
              <p className="tw-mt-4 tw-text-sm tw-text-muted">
                <strong className="tw-font-sans tw-text-2xl tw-font-bold tw-tracking-[-0.03em] tw-text-charcoal">
                  {saved.length}
                </strong>{' '}
                {saved.length === 1 ? 'property saved' : 'properties saved'}
                <span className="tw-text-muted-light"> · kept on this device</span>
              </p>
            </div>

            {saved.length > 0 && (
              <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2.5">
                <button
                  type="button"
                  onClick={handleShare}
                  className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest hover:tw-text-forest"
                >
                  <Share2 size={15} aria-hidden="true" />
                  Share list
                </button>
                <Link
                  to="/explore"
                  className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-gap-3"
                >
                  Explore Stays <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className={`${SHELL} tw-py-10 lg:tw-py-14`}>
        {!isAuthenticated && saved.length > 0 && (
          <p className="tw-mb-6 tw-flex tw-flex-wrap tw-items-center tw-gap-2 tw-rounded-2xl tw-border tw-border-forest-line tw-bg-forest-soft tw-px-4 tw-py-3 tw-text-sm tw-leading-relaxed tw-text-forest-deep">
            <Heart size={15} className="tw-shrink-0" aria-hidden="true" />
            Your list is saved on this device.{' '}
            <Link
              to="/login"
              state={{ from: '/wishlist' }}
              className="tw-font-bold tw-text-forest tw-underline tw-underline-offset-2"
            >
              Sign in
            </Link>{' '}
            so it is easy to find when you come back.
          </p>
        )}

        {saved.length === 0 ? (
          <div className="tw-rounded-[30px] tw-border tw-border-line tw-bg-white tw-px-6 tw-py-14 tw-text-center tw-shadow-soft sm:tw-px-10 sm:tw-py-20">
            <span
              className="tw-mx-auto tw-grid tw-h-16 tw-w-16 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest"
              aria-hidden="true"
            >
              <Heart size={26} />
            </span>
            <p className="tw-mt-5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
              Nothing saved yet
            </p>
            <h2 className="tw-mx-auto tw-mt-3 tw-max-w-[520px] tw-font-sans tw-text-3xl tw-font-semibold tw-leading-tight tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl">
              Start with a place that catches your eye.
            </h2>
            <p className="tw-mx-auto tw-mt-4 tw-max-w-[460px] tw-text-sm tw-leading-relaxed tw-text-muted sm:tw-text-base">
              Tap the heart on any stay to keep it here. Your saved places stay on this device, even
              after you refresh the page.
            </p>
            <div className="tw-mt-7 tw-flex tw-flex-wrap tw-items-center tw-justify-center tw-gap-3">
              <Link
                to="/explore"
                className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-shadow-soft tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-gap-3"
              >
                Explore Stays <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                to="/destinations"
                className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest"
              >
                Browse destinations
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3 tw-border-b tw-border-line tw-pb-6">
              <p className="tw-text-sm tw-text-muted">
                <strong className="tw-font-sans tw-text-lg tw-font-bold tw-text-charcoal">
                  {saved.length}
                </strong>{' '}
                {saved.length === 1 ? 'saved property' : 'saved properties'} in your collection
              </p>
              <span className="tw-text-xs tw-text-muted">
                Tap the heart or Remove to take a stay off your list.
              </span>
            </div>

            <div className="tw-mt-7 tw-grid tw-grid-cols-1 tw-gap-5 sm:tw-grid-cols-2 lg:tw-grid-cols-3 lg:tw-gap-6">
              {saved.map((property) => (
                <WishlistCard key={property.id} property={property} />
              ))}
            </div>

            <div className="tw-mt-10 tw-flex tw-flex-col tw-items-center tw-gap-3 tw-text-center">
              <p className="tw-text-sm tw-text-muted">
                Still looking for “the one”? There are plenty more homes to meet.
              </p>
              <Link
                to="/explore"
                className="tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-font-bold tw-text-forest tw-transition-colors hover:tw-text-clay-deep"
              >
                Browse all stays <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
