import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bird,
  Building2,
  CalendarDays,
  Coffee,
  Compass,
  Droplets,
  Flame,
  Flower2,
  Footprints,
  Landmark,
  MapPin,
  Mountain,
  Palette,
  Ship,
  ShoppingBag,
  Sparkles,
  Sun,
  Umbrella,
  UtensilsCrossed,
  Waves,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { getStateBySlug } from '../data/destinations';
import { usePropertyCatalog } from '../context/PropertyCatalogContext';
import CityCard from '../components/destinations/CityCard';
import ExplorePropertyCard from '../components/explore/ExplorePropertyCard';
import {
  exploreStateCategoryLink,
  exploreStateLink,
  getFeaturedStateProperties,
  getStateCategories,
  getStatePropertyCount,
} from '../utils/destinationStats';

const SHELL = 'tw-mx-auto tw-w-full tw-max-w-[1320px] tw-px-5 sm:tw-px-8 lg:tw-px-10';

const ICONS = {
  beach: Umbrella,
  bird: Bird,
  boat: Ship,
  city: Building2,
  coffee: Coffee,
  craft: Palette,
  fire: Flame,
  food: UtensilsCrossed,
  fort: Landmark,
  lake: Waves,
  landmark: Landmark,
  monastery: Landmark,
  mountain: Mountain,
  museum: Building2,
  raft: Waves,
  river: Droplets,
  shopping: ShoppingBag,
  sun: Sun,
  tea: Coffee,
  temple: Landmark,
  trail: Footprints,
  waterfall: Droplets,
  waves: Waves,
  wildlife: Bird,
  yoga: Flower2,
};

export default function StatePage() {
  const { stateSlug } = useParams();
  const state = getStateBySlug(stateSlug);
  const { properties } = usePropertyCatalog();
  usePageTitle(state ? `${state.name} — Discover ${state.discoverLabel}` : 'Destination not found');

  if (!state) {
    return (
      <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
        <div className={`${SHELL} tw-py-24 lg:tw-py-32`}>
          <div className="tw-mx-auto tw-max-w-[560px] tw-rounded-[30px] tw-border tw-border-line tw-bg-white tw-p-8 tw-text-center tw-shadow-soft sm:tw-p-12">
            <span className="tw-mx-auto tw-grid tw-h-16 tw-w-16 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest">
              <Compass size={26} aria-hidden="true" />
            </span>
            <h1 className="tw-mt-5 tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal">
              This destination is not in our guide yet.
            </h1>
            <p className="tw-mx-auto tw-mt-3 tw-max-w-[400px] tw-text-sm tw-leading-relaxed tw-text-muted">
              Pick a state from the destination guide to see its cities, stays and experiences.
            </p>
            <Link
              to="/destinations"
              className="tw-mt-7 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
            >
              Back to destinations <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const stayCount = getStatePropertyCount(state.name, properties);
  const featured = getFeaturedStateProperties(state.name, 3, properties);
  const categories = getStateCategories(state.name, properties);

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      <header className="tw-relative tw-overflow-hidden tw-bg-forest-deep">
        <img
          src={state.heroImage}
          alt={`${state.name} — ${state.shortDescription}`}
          loading="eager"
          decoding="async"
          style={{ objectPosition: state.imagePosition }}
          className="tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover"
        />
        <div
          className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-[#071b14]/95 tw-via-[#071b14]/55 tw-to-[#071b14]/25"
          aria-hidden="true"
        />
        <div
          className="tw-pointer-events-none tw-absolute -tw-right-24 -tw-top-24 tw-h-[420px] tw-w-[420px] tw-rounded-full tw-border tw-border-white/10"
          aria-hidden="true"
        />

        <div className={`${SHELL} tw-relative tw-flex tw-min-h-[560px] tw-flex-col tw-justify-between tw-pb-10 tw-pt-8 sm:tw-min-h-[620px] lg:tw-pb-14 lg:tw-pt-10`}>
          <nav
            aria-label="Breadcrumb"
            className="tw-flex tw-flex-wrap tw-items-center tw-gap-2 tw-text-xs tw-font-medium tw-text-white/70"
          >
            <Link to="/" className="tw-transition-colors hover:tw-text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/destinations" className="tw-transition-colors hover:tw-text-white">
              Destinations
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="tw-text-white">
              {state.name}
            </span>
          </nav>

          <div className="tw-mt-16 tw-max-w-[760px]">
            <p className="tw-inline-flex tw-items-center tw-gap-2.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-white/70">
              <MapPin size={13} className="tw-text-white/80" aria-hidden="true" />
              {state.region}
            </p>
            <h1 className="tw-mt-4 tw-font-sans tw-text-[2.6rem] tw-font-semibold tw-leading-[0.98] tw-tracking-[-0.05em] tw-text-white sm:tw-text-6xl lg:tw-text-[4.25rem]">
              {state.name}{' '}
              <span className="tw-font-serif tw-font-normal tw-italic tw-text-white/85">
                — Discover {state.discoverLabel}
              </span>
            </h1>
            <p className="tw-mt-5 tw-max-w-[560px] tw-text-base tw-leading-relaxed tw-text-white/80 sm:tw-text-lg">
              {state.shortDescription}
            </p>

            <div className="tw-mt-8 tw-flex tw-flex-wrap tw-items-center tw-gap-3">
              <Link
                to={exploreStateLink(state.name)}
                className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-cream tw-px-6 tw-py-3.5 tw-text-sm tw-font-bold tw-text-forest-deep tw-shadow-soft tw-transition-all tw-duration-300 hover:tw-bg-white hover:tw-gap-3"
              >
                Explore {stayCount} {stayCount === 1 ? 'stay' : 'stays'} in {state.name}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href="#popular-cities"
                className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-white/35 tw-bg-white/10 tw-px-6 tw-py-3.5 tw-text-sm tw-font-bold tw-text-white tw-backdrop-blur-sm tw-transition-colors hover:tw-bg-white/20"
              >
                See popular cities
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="tw-relative tw-z-10 tw-border-b tw-border-line tw-bg-shell">
        <div className={`${SHELL} tw-grid tw-grid-cols-2 tw-gap-5 tw-py-7 lg:grid-cols-4 lg:gap-8`}>
          <div>
            <p className="tw-flex tw-items-center tw-gap-1.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-muted">
              <Compass size={13} className="tw-text-clay" aria-hidden="true" /> Region
            </p>
            <p className="tw-mt-2 tw-text-base tw-font-semibold tw-text-charcoal">{state.region}</p>
          </div>
          <div>
            <p className="tw-flex tw-items-center tw-gap-1.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-muted">
              <CalendarDays size={13} className="tw-text-clay" aria-hidden="true" /> Best time
            </p>
            <p className="tw-mt-2 tw-text-base tw-font-semibold tw-text-charcoal">{state.bestTime}</p>
          </div>
          <div>
            <p className="tw-flex tw-items-center tw-gap-1.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-muted">
              <Sparkles size={13} className="tw-text-clay" aria-hidden="true" /> Curated stays
            </p>
            <p className="tw-mt-2 tw-text-base tw-font-semibold tw-text-charcoal">
              {stayCount} {stayCount === 1 ? 'property' : 'properties'}
            </p>
          </div>
          <div>
            <p className="tw-flex tw-items-center tw-gap-1.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-muted">
              <MapPin size={13} className="tw-text-clay" aria-hidden="true" /> Cities to explore
            </p>
            <p className="tw-mt-2 tw-text-base tw-font-semibold tw-text-charcoal">
              {state.cities.length} {state.cities.length === 1 ? 'city' : 'cities'}
            </p>
          </div>
        </div>
      </section>

      <section className="tw-py-14 lg:tw-py-20">
        <div className={`${SHELL} tw-grid tw-gap-10 lg:tw-grid-cols-[minmax(0,1fr)_340px] lg:gap-14`}>
          <div className="tw-max-w-[720px]">
            <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
              A slower look
            </p>
            <h2 className="tw-mt-3 tw-font-sans tw-text-3xl tw-font-semibold tw-leading-[1.04] tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl">
              Why {state.name}{' '}
              <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
                stays with you
              </span>
            </h2>
            <p className="tw-mt-5 tw-text-base tw-leading-[1.8] tw-text-muted sm:tw-text-lg">
              {state.intro}
            </p>

            <div className="tw-mt-8 tw-flex tw-flex-wrap tw-items-center tw-gap-3">
              <Link
                to={exploreStateLink(state.name)}
                className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-gap-3"
              >
                Browse {state.name} stays <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/destinations"
                className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest"
              >
                All destinations <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside
            aria-label={`Planning notes for ${state.name}`}
            className="tw-h-fit tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-6 tw-shadow-soft lg:tw-sticky lg:tw-top-24 sm:tw:p-7"
          >
            <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
              Plan the trip
            </p>
            <h3 className="tw-mt-2 tw-font-serif tw-text-2xl tw-italic tw-leading-tight tw-text-forest">
              Good to know
            </h3>
            <dl className="tw-mt-5 tw-space-y-4">
              <div className="tw-flex tw-items-start tw-justify-between tw-gap-4 tw-border-b tw-border-line tw-pb-4">
                <dt className="tw-text-sm tw-text-muted">Best time to visit</dt>
                <dd className="tw-text-right tw-text-sm tw-font-semibold tw-text-charcoal">
                  {state.bestTime}
                </dd>
              </div>
              <div className="tw-flex tw-items-start tw-justify-between tw-gap-4 tw-border-b tw-border-line tw-pb-4">
                <dt className="tw-text-sm tw-text-muted">Region</dt>
                <dd className="tw-text-right tw-text-sm tw-font-semibold tw-text-charcoal">
                  {state.region}
                </dd>
              </div>
              <div className="tw-flex tw-items-start tw-justify-between tw-gap-4">
                <dt className="tw-text-sm tw-text-muted">Stay categories</dt>
                <dd className="tw-text-right tw-text-sm tw-font-semibold tw-text-charcoal">
                  {categories.length}
                </dd>
              </div>
            </dl>
            <Link
              to={exploreStateLink(state.name)}
              className="tw-mt-6 tw-flex tw-w-full tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
            >
              Check all stays <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      <section id="popular-cities" className="tw-scroll-mt-24 tw-border-t tw-border-line tw-bg-shell tw-py-14 lg:tw-py-20">
        <div className={SHELL}>
          <div className="tw-flex tw-flex-col tw-gap-4 tw-border-b tw-border-line tw-pb-8 sm:tw-flex-row sm:tw-items-end sm:tw-justify-between sm:tw-gap-8">
            <div className="tw-max-w-[640px]">
              <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
                Where to go
              </p>
              <h2 className="tw-mt-3 tw-font-sans tw-text-3xl tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl">
                Popular{' '}
                <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">cities</span>{' '}
                in {state.name}
              </h2>
              <p className="tw-mt-3 tw-max-w-[540px] tw-text-base tw-leading-relaxed tw-text-muted">
                Start with the cities guests ask for most, then let the map open up.
              </p>
            </div>
            <Link
              to={exploreStateLink(state.name)}
              className="tw-inline-flex tw-w-fit tw-items-center tw-gap-2 tw-text-sm tw-font-bold tw-text-forest tw-transition-colors hover:tw-text-clay-deep"
            >
              All {stayCount} {stayCount === 1 ? 'stay' : 'stays'} in {state.name}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="tw-mt-8 tw-grid tw-grid-cols-1 tw-gap-4 sm:tw-grid-cols-2 lg:tw-mt-10 lg:tw-grid-cols-4">
            {state.cities.map((city, index) => (
              <CityCard key={city.name} state={state} city={city} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="tw-py-14 lg:tw-py-20">
        <div className={SHELL}>
          <div className="tw-flex tw-flex-col tw-gap-4 tw-border-b tw-border-line tw-pb-8 sm:tw-flex-row sm:tw-items-end sm:tw-justify-between sm:tw-gap-8">
            <div className="tw-max-w-[640px]">
              <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
                Featured properties
              </p>
              <h2 className="tw-mt-3 tw-font-sans tw-text-3xl tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl">
                Stays we{' '}
                <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">love</span>{' '}
                in {state.name}
              </h2>
              <p className="tw-mt-3 tw-max-w-[540px] tw-text-base tw-leading-relaxed tw-text-muted">
                Every home is visited by our team before it joins Elsewhere.
              </p>
            </div>
            <Link
              to={exploreStateLink(state.name)}
              className="tw-inline-flex tw-w-fit tw-items-center tw-gap-2 tw-text-sm tw-font-bold tw-text-forest tw-transition-colors hover:tw-text-clay-deep"
            >
              See all {state.name} stays
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {featured.length > 0 ? (
            <div className="tw-mt-8 tw-grid tw-grid-cols-1 tw-gap-5 sm:tw-grid-cols-2 lg:tw-mt-10 lg:tw-gap-6 xl:tw-grid-cols-3">
              {featured.map((property) => (
                <ExplorePropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <p className="tw-mt-8 tw-rounded-[26px] tw-border tw-border-line tw-bg-white tw-p-8 tw-text-center tw-text-sm tw-text-muted">
              New stays in {state.name} are being visited. Check back soon.
            </p>
          )}
        </div>
      </section>

      <section className="tw-border-y tw-border-line tw-bg-forest-deep tw-py-14 lg:tw-py-20">
        <div className={SHELL}>
          <div className="tw-max-w-[640px]">
            <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-white/55">
              Things to do
            </p>
            <h2 className="tw-mt-3 tw-font-sans tw-text-3xl tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.04em] tw-text-white sm:tw-text-4xl">
              Experiences in{' '}
              <span className="tw-font-serif tw-font-normal tw-italic tw-text-white/80">
                {state.name}
              </span>
            </h2>
          </div>

          <div className="tw-mt-9 tw-grid tw-grid-cols-1 tw-gap-4 sm:tw-grid-cols-2 lg:grid-cols-4">
            {state.experiences.map((experience) => {
              const Icon = ICONS[experience.icon] || Sparkles;
              return (
                <article
                  key={experience.title}
                  className="tw-flex tw-h-full tw-flex-col tw-rounded-[24px] tw-border tw-border-white/10 tw-bg-white/[0.06] tw-p-6 tw-backdrop-blur-sm"
                >
                  <span className="tw-grid tw-h-11 tw-w-11 tw-place-items-center tw-rounded-full tw-border tw-border-white/15 tw-bg-white/10 tw-text-white">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <h3 className="tw-mt-5 tw-font-sans tw-text-lg tw-font-semibold tw-leading-snug tw-tracking-[-0.02em] tw-text-white">
                    {experience.title}
                  </h3>
                  <p className="tw-mt-2.5 tw-text-sm tw-leading-relaxed tw-text-white/65">
                    {experience.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="tw-py-14 lg:tw-py-20">
        <div className={`${SHELL} tw-grid tw-gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-14`}>
          <div>
            <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
              Available property categories
            </p>
            <h2 className="tw-mt-3 tw-font-sans tw-text-3xl tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl">
              Choose the kind of{' '}
              <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">stay</span>
            </h2>
            <p className="tw-mt-4 tw-max-w-[500px] tw-text-base tw-leading-relaxed tw-text-muted">
              Filter {state.name} by the category that fits your trip. Counts come from the live
              Elsewhere collection.
            </p>
            <div className="tw-mt-7 tw-flex tw-flex-wrap tw-gap-2.5">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  to={exploreStateCategoryLink(state.name, category.name)}
                  className="tw-group tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-4 tw-py-2.5 tw-text-sm tw-font-semibold tw-text-charcoal tw-transition-all tw-duration-300 hover:tw-border-forest hover:tw-bg-forest hover:tw-text-white"
                >
                  {category.name}
                  <span className="tw-grid tw-h-5 tw-min-w-5 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-px-1.5 tw-text-[10px] tw-font-bold tw-text-forest group-hover:tw-bg-white/20 group-hover:tw-text-white">
                    {category.count}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="tw-relative tw-overflow-hidden tw-rounded-[30px] tw-bg-forest-deep tw-shadow-float">
            <img
              src={state.heroImage}
              alt={`A view of ${state.name}`}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: state.imagePosition }}
              className="tw-h-[320px] tw-w-full tw-object-cover sm:tw-h-[380px]"
            />
            <div
              className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-[#071b14]/90 tw-via-[#071b14]/35 tw-to-transparent"
              aria-hidden="true"
            />
            <div className="tw-absolute tw-inset-x-0 tw-bottom-0 tw-p-6 sm:tw-p-8">
              <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-white/65">
                {stayCount} {stayCount === 1 ? 'stay' : 'stays'} · {state.cities.length}{' '}
                {state.cities.length === 1 ? 'city' : 'cities'}
              </p>
              <h3 className="tw-mt-2 tw-font-serif tw-text-3xl tw-italic tw-leading-tight tw-text-white">
                Your {state.name} stay starts here.
              </h3>
              <Link
                to={exploreStateLink(state.name)}
                className="tw-mt-5 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-cream tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-forest-deep tw-transition-all tw-duration-300 hover:tw-bg-white hover:tw-gap-3"
              >
                Explore {state.name} stays <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="tw-border-t tw-border-line tw-bg-shell tw-py-12 lg:tw-py-16">
        <div className={`${SHELL} tw-flex tw-flex-col tw-items-start tw-justify-between tw-gap-6 sm:tw-flex-row sm:tw-items-center`}>
          <div>
            <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
              Keep exploring
            </p>
            <h2 className="tw-mt-2 tw-font-sans tw-text-2xl tw-font-semibold tw-leading-tight tw-tracking-[-0.035em] tw-text-charcoal sm:tw-text-3xl">
              Where to next, after {state.name}?
            </h2>
          </div>
          <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-3">
            <Link
              to="/destinations"
              className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
            >
              Explore all destinations <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/explore"
              className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest"
            >
              Browse all stays
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
