import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { getStatePropertyCount } from '../../utils/destinationStats';

/** Large image-led state card used in the bento grid on the Destinations page. */
export default function StateCard({ state, featured = false, index = 0 }) {
  const stays = getStatePropertyCount(state.name);

  return (
    <article
      className={`tw-group tw-relative tw-overflow-hidden tw-rounded-[28px] tw-bg-forest-deep tw-shadow-soft tw-transition-shadow tw-duration-500 hover:tw-shadow-card ${
        featured
          ? 'tw-min-h-[420px] sm:tw-col-span-2 lg:tw-col-span-6 lg:tw-row-span-2 lg:tw-min-h-0'
          : 'tw-min-h-[300px] lg:tw-col-span-3 lg:tw-min-h-0'
      }`}
      style={{ '--i': index }}
    >
      <Link
        to={`/destinations/${state.slug}`}
        aria-label={`Explore ${state.name} — ${stays} ${stays === 1 ? 'stay' : 'stays'}`}
        className="tw-absolute tw-inset-0 tw-flex tw-flex-col tw-justify-between tw-p-5 tw-text-white sm:tw-p-6"
      >
        <img
          src={state.heroImage}
          alt={`${state.name} — ${state.shortDescription}`}
          loading={featured ? 'eager' : 'lazy'}
          decoding="async"
          style={{ objectPosition: state.imagePosition }}
          className="tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover tw-transition-transform tw-duration-[900ms] tw-ease-out group-hover:tw-scale-[1.04]"
        />
        <div
          className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-[#071b14]/90 tw-via-[#071b14]/30 tw-to-[#071b14]/5"
          aria-hidden="true"
        />

        <div className="tw-relative tw-flex tw-items-start tw-justify-between tw-gap-3">
          <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-border tw-border-white/25 tw-bg-black/15 tw-px-3 tw-py-1.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-white/90 tw-backdrop-blur-md">
            <MapPin size={11} aria-hidden="true" />
            {state.region}
          </span>
          <span className="tw-inline-flex tw-shrink-0 tw-items-center tw-rounded-full tw-border tw-border-white/30 tw-bg-cream/95 tw-px-3 tw-py-1.5 tw-text-[11px] tw-font-bold tw-text-forest-deep tw-shadow-sm">
            {stays} {stays === 1 ? 'stay' : 'stays'}
          </span>
        </div>

        <div className="tw-relative">
          <h3
            className={`tw-font-sans tw-font-semibold tw-leading-[0.98] tw-tracking-[-0.045em] tw-text-white ${
              featured ? 'tw-text-[2.35rem] sm:tw-text-5xl' : 'tw-text-[1.65rem] sm:tw-text-3xl'
            }`}
          >
            {state.name}
          </h3>
          <p
            className={`tw-mt-2 tw-text-white/80 ${
              featured
                ? 'tw-max-w-[470px] tw-text-base tw-leading-relaxed'
                : 'tw-line-clamp-2 tw-text-[13px] tw-leading-relaxed'
            }`}
          >
            {state.shortDescription}
          </p>
          <span className="tw-mt-4 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-white/35 tw-bg-white/10 tw-px-4 tw-py-2 tw-text-xs tw-font-bold tw-text-white tw-backdrop-blur-sm tw-transition-colors tw-duration-300 group-hover:tw-bg-white group-hover:tw-text-forest-deep">
            Explore State
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="tw-transition-transform tw-duration-300 group-hover:tw-translate-x-0.5 group-hover:-tw-translate-y-0.5"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
