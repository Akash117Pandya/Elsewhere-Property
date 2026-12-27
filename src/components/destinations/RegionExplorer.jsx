import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { getStatePropertyCount } from '../../utils/destinationStats';

const REGION_ORDER = [
  'All India',
  'North India',
  'Himalayan North',
  'West India',
  'South India',
  'Northeast India',
];

/**
 * Geographic selector for the regions section. This is intentionally a clean
 * region-and-state picker, not a decorative map with inaccurate borders.
 */
export default function RegionExplorer({ states }) {
  const [region, setRegion] = useState('All India');
  const [activeSlug, setActiveSlug] = useState('rajasthan');

  const visibleStates =
    region === 'All India' ? states : states.filter((state) => state.region === region);
  const activeState =
    states.find((state) => state.slug === activeSlug) || visibleStates[0] || states[0];
  const activeCount = getStatePropertyCount(activeState.name);

  const selectRegion = (nextRegion) => {
    setRegion(nextRegion);
    const nextStates =
      nextRegion === 'All India' ? states : states.filter((state) => state.region === nextRegion);
    if (nextStates.length && !nextStates.some((state) => state.slug === activeSlug)) {
      setActiveSlug(nextStates[0].slug);
    }
  };

  return (
    <div className="tw-grid tw-gap-8 lg:tw-grid-cols-[1.15fr_0.85fr] lg:tw-items-start lg:tw-gap-10">
      <div>
        <div className="tw-flex tw-flex-wrap tw-gap-2" role="group" aria-label="Choose a region">
          {REGION_ORDER.map((name) => {
            const count =
              name === 'All India'
                ? states.length
                : states.filter((state) => state.region === name).length;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={region === name}
                onClick={() => selectRegion(name)}
                className={`tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-px-3.5 tw-py-2 tw-text-xs tw-font-semibold tw-transition-all tw-duration-300 ${
                  region === name
                    ? 'tw-border-white tw-bg-white tw-text-forest-deep'
                    : 'tw-border-white/20 tw-bg-white/5 tw-text-white/80 hover:tw-border-white/45 hover:tw-bg-white/10 hover:tw-text-white'
                }`}
              >
                {name}
                <span
                  className={`tw-grid tw-h-5 tw-min-w-5 tw-place-items-center tw-rounded-full tw-px-1.5 tw-text-[10px] ${
                    region === name ? 'tw-bg-forest-soft tw-text-forest' : 'tw-bg-white/10 tw-text-white/70'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="tw-mt-7 tw-grid tw-grid-cols-1 tw-gap-2 sm:tw-grid-cols-2">
          {visibleStates.map((state) => {
            const count = getStatePropertyCount(state.name);
            const active = state.slug === activeState.slug;
            return (
              <Link
                key={state.slug}
                to={`/destinations/${state.slug}`}
                onMouseEnter={() => setActiveSlug(state.slug)}
                onFocus={() => setActiveSlug(state.slug)}
                aria-label={`Explore ${state.name}, ${count} ${count === 1 ? 'stay' : 'stays'}`}
                className={`tw-group tw-flex tw-items-center tw-justify-between tw-gap-3 tw-rounded-2xl tw-border tw-px-4 tw-py-3.5 tw-transition-all tw-duration-300 ${
                  active
                    ? 'tw-border-white tw-bg-white tw-text-forest-deep tw-shadow-soft'
                    : 'tw-border-white/10 tw-bg-white/[0.035] tw-text-white hover:tw-border-white/35 hover:tw-bg-white/10'
                }`}
              >
                <span className="tw-flex tw-min-w-0 tw-items-center tw-gap-2.5">
                  <MapPin
                    size={14}
                    className={active ? 'tw-text-clay-deep' : 'tw-text-white/55'}
                    aria-hidden="true"
                  />
                  <span className="tw-min-w-0">
                    <span className="tw-block tw-truncate tw-text-sm tw-font-semibold">
                      {state.name}
                    </span>
                    <span
                      className={`tw-mt-0.5 tw-block tw-text-[11px] ${
                        active ? 'tw-text-muted' : 'tw-text-white/60'
                      }`}
                    >
                      {state.region} · {count} {count === 1 ? 'stay' : 'stays'}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  className={`tw-shrink-0 tw-transition-transform tw-duration-300 group-hover:tw-translate-x-0.5 group-hover:-tw-translate-y-0.5 ${
                    active ? 'tw-text-forest' : 'tw-text-white/55'
                  }`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>

        <p className="tw-mt-6 tw-flex tw-items-center tw-gap-2 tw-text-xs tw-leading-relaxed tw-text-white/50">
          <Compass size={14} aria-hidden="true" />
          Hover a state to preview it. Select it to open the full guide.
        </p>
      </div>

      <div className="tw-relative tw-overflow-hidden tw-rounded-[28px] tw-border tw-border-white/15 tw-bg-white/5">
        <img
          key={activeState.slug}
          src={activeState.heroImage}
          alt={`${activeState.name} landscape`}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: activeState.imagePosition }}
          className="tw-h-[300px] tw-w-full tw-object-cover sm:tw-h-[380px] lg:tw-h-[480px]"
        />
        <div
          className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-[#071b14] tw-via-[#071b14]/35 tw-to-transparent"
          aria-hidden="true"
        />
        <div className="tw-absolute tw-inset-x-0 tw-bottom-0 tw-p-6 sm:tw-p-8">
          <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-white/65">
            {activeState.region}
          </p>
          <div className="tw-mt-2 tw-flex tw-flex-wrap tw-items-end tw-justify-between tw-gap-3">
            <h3 className="tw-font-sans tw-text-3xl tw-font-semibold tw-leading-none tw-tracking-[-0.04em] tw-text-white sm:tw-text-4xl">
              {activeState.name}
            </h3>
            <span className="tw-rounded-full tw-border tw-border-white/25 tw-bg-white/10 tw-px-3 tw-py-1.5 tw-text-xs tw-font-bold tw-text-white tw-backdrop-blur-sm">
              {activeCount} {activeCount === 1 ? 'stay' : 'stays'}
            </span>
          </div>
          <p className="tw-mt-3 tw-max-w-[360px] tw-text-sm tw-leading-relaxed tw-text-white/70">
            {activeState.shortDescription}
          </p>
          <Link
            to={`/destinations/${activeState.slug}`}
            className="tw-mt-5 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-cream tw-px-4 tw-py-2.5 tw-text-xs tw-font-bold tw-text-forest-deep tw-transition-all tw-duration-300 hover:tw-bg-white hover:tw-gap-3"
          >
            Open state guide
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
