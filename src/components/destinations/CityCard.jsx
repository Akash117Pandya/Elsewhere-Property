import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass } from 'lucide-react';
import {
  exploreCityLink,
  exploreStateLink,
  getCityPropertyCount,
} from '../../utils/destinationStats';

/** Editorial city card used inside a state guide. */
export default function CityCard({ state, city, index = 0 }) {
  const stays = getCityPropertyCount(state.name, city.name);
  const to = stays ? exploreCityLink(state.name, city.name) : exploreStateLink(state.name);
  const featured = index === 0;

  return (
    <Link
      to={to}
      className={`tw-group tw-relative tw-flex tw-min-h-[190px] tw-flex-col tw-justify-between tw-overflow-hidden tw-rounded-[24px] tw-border tw-p-5 tw-transition-all tw-duration-300 sm:tw-p-6 ${
        featured
          ? 'tw-border-forest tw-bg-forest tw-text-white hover:tw-bg-forest-deep'
          : 'tw-border-line tw-bg-white tw-text-charcoal hover:tw-border-forest-line hover:tw-shadow-soft'
      }`}
      aria-label={
        stays
          ? `Explore ${city.name} — ${stays} ${stays === 1 ? 'stay' : 'stays'}`
          : `Explore ${state.name} stays`
      }
    >
      <div className="tw-flex tw-items-start tw-justify-between tw-gap-3">
        <span
          className={`tw-font-serif tw-text-lg tw-italic ${
            featured ? 'tw-text-white/55' : 'tw-text-clay'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <span
          className={`tw-grid tw-h-9 tw-w-9 tw-place-items-center tw-rounded-full tw-transition-transform tw-duration-300 group-hover:tw-translate-x-0.5 group-hover:-tw-translate-y-0.5 ${
            featured
              ? 'tw-border tw-border-white/25 tw-bg-white/10 tw-text-white'
              : 'tw-border tw-border-line tw-bg-cream tw-text-forest'
          }`}
        >
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </div>

      <div className="tw-mt-8">
        <h3
          className={`tw-font-sans tw-text-2xl tw-font-semibold tw-leading-tight tw-tracking-[-0.035em] ${
            featured ? 'tw-text-white' : 'tw-text-charcoal'
          }`}
        >
          {city.name}
        </h3>
        <p
          className={`tw-mt-1.5 tw-text-sm tw-leading-relaxed ${
            featured ? 'tw-text-white/70' : 'tw-text-muted'
          }`}
        >
          {city.tagline}
        </p>
        <p
          className={`tw-mt-4 tw-flex tw-items-center tw-gap-1.5 tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.12em] ${
            featured ? 'tw-text-white/60' : 'tw-text-muted'
          }`}
        >
          <Compass size={12} aria-hidden="true" />
          {stays
            ? `${stays} ${stays === 1 ? 'stay' : 'stays'} · Explore city`
            : `Explore ${state.name} stays`}
        </p>
      </div>
    </Link>
  );
}
