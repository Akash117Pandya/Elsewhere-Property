import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Star } from 'lucide-react';
import Logo from '../ui/Logo';

/** Split-screen shell shared by login and registration. */
export default function AuthLayout({ children }) {
  return (
    <div className="tw-scope tw-min-h-screen tw-bg-cream tw-font-sans tw-text-charcoal">
      <div className="tw-grid tw-min-h-screen lg:tw-grid-cols-[1.04fr_1fr]">
        <aside className="tw-relative tw-hidden tw-overflow-hidden tw-bg-forest-deep lg:tw-block">
          <img
            src="images/site/auth-pool.jpg"
            alt="A calm pool deck with loungers looking out to sea at dusk"
            className="tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover"
          />
          <div
            className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-[#07130f] tw-via-[#07130f]/45 tw-to-[#07130f]/10"
            aria-hidden="true"
          />

          <div className="tw-relative tw-flex tw-h-full tw-flex-col tw-justify-between tw-p-10 xl:tw-p-14">
            <Link to="/" className="tw-inline-flex tw-w-fit tw-items-center tw-gap-2.5 tw-text-white">
              <span
                className="tw-grid tw-h-9 tw-w-9 tw-place-items-center tw-rounded-xl tw-border tw-border-white/20 tw-bg-white/10 tw-backdrop-blur-sm"
                aria-hidden="true"
              >
                <Compass size={18} />
              </span>
              <span className="tw-font-sans tw-text-lg tw-font-bold tw-tracking-[-0.02em]">
                Elsewhere
              </span>
            </Link>

            <div className="tw-max-w-[440px]">
              <p className="tw-flex tw-items-center tw-gap-2 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.2em] tw-text-white/75">
                <span className="tw-h-1.5 tw-w-1.5 tw-rounded-full tw-bg-clay" aria-hidden="true" />
                Curated stays across India
              </p>
              <blockquote className="tw-mt-4 tw-font-serif tw-text-4xl tw-font-normal tw-italic tw-leading-[1.08] tw-text-white xl:tw-text-5xl">
                “The best mornings begin slowly — coffee, open windows and nowhere else to be.”
              </blockquote>
              <p className="tw-mt-5 tw-text-sm tw-font-medium tw-text-white/70">
                Sunset deck · Vembanad Pool Villa · Alleppey, Kerala
              </p>
            </div>

            <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-x-6 tw-gap-y-3 tw-border-t tw-border-white/15 tw-pt-6">
              <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-text-sm tw-font-bold tw-text-white">
                <Star size={14} fill="currentColor" className="tw-text-gold" aria-hidden="true" />
                4.9 / 5
                <span className="tw-font-medium tw-text-white/60">from 12,000+ travellers</span>
              </span>
              <span className="tw-text-xs tw-font-semibold tw-text-white/70">
                12 destinations · 28 homes
              </span>
            </div>
          </div>
        </aside>

        <main className="tw-flex tw-flex-col tw-items-center tw-justify-center tw-px-5 tw-py-8 sm:tw-px-8 sm:tw-py-12">
          <div className="tw-w-full tw-max-w-[440px]">
            <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3">
              <Logo />
              <Link
                to="/"
                className="tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-3.5 tw-py-2 tw-text-xs tw-font-bold tw-text-muted tw-transition-colors hover:tw-border-forest hover:tw-text-forest"
              >
                <ArrowLeft size={13} aria-hidden="true" />
                Back to site
              </Link>
            </div>
            <div className="tw-mt-9 sm:tw-mt-12">{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
}
