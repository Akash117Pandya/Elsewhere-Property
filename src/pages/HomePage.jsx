import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import HeroSearch from '../components/home/HeroSearch';
import HomeSectionHeading from '../components/home/HomeSectionHeading';
import ArchitecturalShowcase from '../components/home/ArchitecturalShowcase';
import EditorialHero from '../components/home/EditorialHero';
import StayMatch from '../components/home/StayMatch';
import FeaturedPropertyCard from '../components/home/FeaturedPropertyCard';
import {
  HERO_IMAGE,
  homeFeaturedProperties,
  hostHighlights,
  propertyTypeTiles,
  specialCollections,
  trendingDestinations,
} from '../data/home';

const SHELL =
  'tw-mx-auto tw-w-full tw-max-w-[1240px] tw-px-5 sm:tw-px-8 lg:tw-px-10';

const PILL_LINK =
  'tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-charcoal tw-shadow-sm tw-transition-all tw-duration-300 hover:tw-border-forest hover:tw-bg-forest hover:tw-text-cream';

const COLLECTION_LAYOUT = [
  'sm:tw-col-span-2 lg:tw-col-span-6 lg:tw-row-span-2 tw-min-h-[420px] sm:tw-min-h-[340px] lg:tw-min-h-0',
  'sm:tw-col-span-2 lg:tw-col-span-6 tw-min-h-[250px] lg:tw-min-h-0',
  'lg:tw-col-span-3 tw-min-h-[270px] lg:tw-min-h-0',
  'lg:tw-col-span-3 tw-min-h-[270px] lg:tw-min-h-0',
  'sm:tw-col-span-2 lg:tw-col-span-6 tw-min-h-[250px] lg:tw-min-h-0',
];

export default function HomePage() {
  usePageTitle('Find a place that feels like yours');

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <EditorialHero />

      {/* ── Search ───────────────────────────────────────────────────────── */}
      <section className="tw-bg-cream tw-py-10 sm:tw-py-12" aria-label="Search stays">
        <div className={SHELL}>
          <div className="glass-strong tw-rounded-[24px] tw-p-2 sm:tw-rounded-[30px] sm:tw-p-3">
            <HeroSearch />
          </div>
        </div>
      </section>

      {/* ── Architectural showcase ───────────────────────────────────────── */}
      <ArchitecturalShowcase />

      {/* ── StayMatch ───────────────────────────────────────────────────── */}
      <StayMatch />

      {/* ── Editorial destination ────────────────────────────────────────── */}
      <section className="tw-bg-forest-deep tw-py-20 sm:tw-py-24 lg:tw-py-28" aria-label="Editorial destination">
        <div className={SHELL}>
          <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-white/55">
            Somewhere in India
          </p>
          <h2 className="tw-mt-3 tw-max-w-[720px] tw-font-sans tw-text-4xl tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.045em] tw-text-white sm:tw-text-5xl">
            Something beautiful is waiting.
          </h2>
          <p className="tw-mt-4 tw-max-w-[590px] tw-text-base tw-leading-relaxed tw-text-white/65">
            From Rajasthan’s heritage courtyards to Kerala’s quiet backwaters, discover stays worth travelling for.
          </p>
        </div>
      </section>

      {/* ── Trending destinations ────────────────────────────────────────── */}
      <section className="tw-py-20 sm:tw-py-24 lg:tw-py-28" aria-label="Trending destinations">
        <div className={SHELL}>
          <HomeSectionHeading
            eyebrow="Where travellers are going"
            title={
              <>
                Trending{' '}
                <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
                  destinations
                </span>
              </>
            }
            description="Six places our travellers keep coming back to — for the light, the food, the quiet and the stories they bring home."
            action={
              <Link to="/destinations" className={PILL_LINK}>
                All destinations <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            }
          />

          <div className="tw-mt-12 tw-grid tw-grid-cols-1 tw-gap-5 sm:tw-grid-cols-2 lg:tw-grid-cols-3 lg:tw-gap-6">
            {trendingDestinations.map((destination) => (
              <article
                key={destination.id}
                className="tw-group tw-relative tw-overflow-hidden tw-rounded-[28px] tw-bg-forest-deep tw-shadow-card tw-transition-shadow tw-duration-500 hover:tw-shadow-deep"
              >
                <Link
                  to={destination.to}
                  aria-label={`Explore stays in ${destination.name}, ${destination.state}`}
                  className="tw-block tw-h-full"
                >
                  <div className="tw-relative tw-aspect-[4/5] tw-overflow-hidden">
                    <img
                      src={destination.image}
                      alt={`${destination.name}, ${destination.state}`}
                      loading="lazy"
                      decoding="async"
                      className="tw-h-full tw-w-full tw-object-cover tw-transition-transform tw-duration-700 tw-ease-out group-hover:tw-scale-[1.06]"
                    />
                    <div
                      className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-forest-deep tw-via-forest-deep/50 tw-to-transparent"
                      aria-hidden="true"
                    />

                    <span className="tw-absolute tw-left-5 tw-top-5 tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-border tw-border-white/30 tw-bg-white/15 tw-px-3 tw-py-1.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-cream tw-backdrop-blur-md">
                      <MapPin size={12} aria-hidden="true" /> {destination.state}
                    </span>

                    <div className="tw-absolute tw-inset-x-0 tw-bottom-0 tw-p-6 sm:tw-p-7">
                      <h3 className="tw-font-sans tw-text-[2rem] tw-font-semibold tw-leading-none tw-tracking-[-0.04em] tw-text-cream">
                        {destination.name}
                      </h3>
                      <p className="tw-mt-3 tw-max-w-[300px] tw-text-sm tw-leading-relaxed tw-text-cream/85">
                        {destination.description}
                      </p>
                      <span className="tw-mt-5 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-cream tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-forest tw-shadow-soft tw-transition-all tw-duration-300 group-hover:tw-gap-3 group-hover:tw-bg-white">
                        Explore <ArrowRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured properties ──────────────────────────────────────────── */}
      <section className="tw-bg-shell tw-py-20 sm:tw-py-24 lg:tw-py-28" aria-label="Featured properties">
        <div className={SHELL}>
          <HomeSectionHeading
            eyebrow="Handpicked stays"
            title={
              <>
                Featured{' '}
                <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
                  properties
                </span>
              </>
            }
            description="A small selection from our collection of 20 homes — each visited, photographed and priced with care."
            action={
              <Link to="/explore" className={PILL_LINK}>
                View all stays <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            }
          />

          <div className="tw-mt-12 tw-grid tw-grid-cols-1 tw-gap-6 md:tw-grid-cols-2 lg:tw-grid-cols-3 lg:tw-gap-7">
            {homeFeaturedProperties.map((property) => (
              <FeaturedPropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Explore by property type ─────────────────────────────────────── */}
      <section className="tw-py-20 sm:tw-py-24 lg:tw-py-28" aria-label="Explore by property type">
        <div className={SHELL}>
          <HomeSectionHeading
            eyebrow="Stay your way"
            title={
              <>
                Explore by{' '}
                <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
                  property type
                </span>
              </>
            }
            description="From cliffside villas to courtyard havelis — start with the kind of home that suits the trip you have in mind."
            action={
              <Link to="/explore" className={PILL_LINK}>
                Browse all stays <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            }
          />

          <div className="tw-mt-12 tw-grid tw-grid-cols-1 tw-gap-5 sm:tw-grid-cols-2 lg:tw-grid-cols-3 lg:tw-gap-6">
            {propertyTypeTiles.map((tile) => (
              <Link
                key={tile.title}
                to={tile.to}
                aria-label={`Explore ${tile.title}`}
                className="tw-group tw-relative tw-block tw-aspect-[16/10] tw-overflow-hidden tw-rounded-[26px] tw-bg-forest-deep tw-shadow-card tw-transition-shadow tw-duration-500 hover:tw-shadow-deep sm:tw-aspect-[4/3]"
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  loading="lazy"
                  decoding="async"
                  className="tw-h-full tw-w-full tw-object-cover tw-transition-transform tw-duration-700 tw-ease-out group-hover:tw-scale-[1.06]"
                />
                <div
                  className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-forest-deep tw-via-forest-deep/50 tw-to-transparent"
                  aria-hidden="true"
                />
                <div className="tw-absolute tw-inset-x-0 tw-bottom-0 tw-flex tw-flex-col tw-items-start tw-p-6">
                  <h3 className="tw-font-sans tw-text-[1.55rem] tw-font-semibold tw-leading-tight tw-tracking-[-0.035em] tw-text-cream">
                    {tile.title}
                  </h3>
                  <p className="tw-mt-1.5 tw-text-sm tw-leading-relaxed tw-text-cream/85">
                    {tile.description}
                  </p>
                  <span className="tw-mt-4 tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-font-bold tw-text-cream">
                    Explore
                    <span className="tw-grid tw-h-8 tw-w-8 tw-place-items-center tw-rounded-full tw-bg-cream tw-text-forest tw-transition-transform tw-duration-300 group-hover:tw-translate-x-1">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Special collections ──────────────────────────────────────────── */}
      <section className="tw-bg-sand tw-py-20 sm:tw-py-24 lg:tw-py-28" aria-label="Special collections">
        <div className={SHELL}>
          <HomeSectionHeading
            eyebrow="Special collections"
            title={
              <>
                Find Your Kind of{' '}
                <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
                  Escape.
                </span>
              </>
            }
            description="Not sure where to begin? Start with the feeling you are after. Each collection is a small, considered edit of homes that deliver it."
          />

          <div className="tw-mt-12 tw-grid tw-grid-cols-1 tw-gap-4 sm:tw-grid-cols-2 lg:tw-grid-cols-12 lg:tw-auto-rows-[230px] lg:tw-gap-5">
            {specialCollections.map((collection, index) => (
              <Link
                key={collection.title}
                to={collection.to}
                aria-label={`Explore ${collection.title}`}
                className={`tw-group tw-relative tw-block tw-overflow-hidden tw-rounded-[28px] tw-bg-forest-deep tw-shadow-card tw-transition-shadow tw-duration-500 hover:tw-shadow-deep ${COLLECTION_LAYOUT[index]}`}
              >
                <img
                  src={collection.image}
                  alt={collection.title}
                  loading="lazy"
                  decoding="async"
                  className="tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover tw-transition-transform tw-duration-700 tw-ease-out group-hover:tw-scale-[1.05]"
                />
                <div
                  className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-forest-deep tw-via-forest-deep/50 tw-to-forest-deep/10"
                  aria-hidden="true"
                />

                <div className="tw-relative tw-flex tw-h-full tw-flex-col tw-justify-between tw-p-5 sm:tw-p-6">
                  <span className="tw-self-start tw-rounded-full tw-border tw-border-white/30 tw-bg-white/10 tw-px-3 tw-py-1.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-cream tw-backdrop-blur-md">
                    {collection.kicker}
                  </span>

                  <div>
                    <h3
                      className={`tw-font-sans tw-font-semibold tw-leading-[1.05] tw-tracking-[-0.04em] tw-text-cream ${
                        index === 0
                          ? 'tw-text-[2.3rem] sm:tw-text-5xl lg:tw-text-[3.4rem]'
                          : 'tw-text-[1.65rem] sm:tw-text-2xl'
                      }`}
                    >
                      {collection.title}
                    </h3>
                    <p
                      className={`tw-mt-2 tw-max-w-[360px] tw-text-sm tw-leading-relaxed tw-text-cream/85 ${
                        index >= 2 ? 'lg:tw-hidden' : ''
                      }`}
                    >
                      {collection.description}
                    </p>
                    <span className="tw-mt-4 tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-font-bold tw-text-cream">
                      Explore
                      <span className="tw-grid tw-h-8 tw-w-8 tw-place-items-center tw-rounded-full tw-bg-cream tw-text-forest tw-transition-transform tw-duration-300 group-hover:tw-translate-x-1">
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Become a host ────────────────────────────────────────────────── */}
      <section className="tw-py-20 sm:tw-py-24 lg:tw-py-28" aria-label="Become a host">
        <div className={SHELL}>
          <div className="tw-relative tw-overflow-hidden tw-rounded-[32px] tw-bg-forest tw-shadow-deep sm:tw-rounded-[40px]">
            <div className="tw-grid tw-items-stretch lg:tw-grid-cols-[1.05fr_0.95fr]">
              <div className="tw-relative tw-z-10 tw-px-6 tw-py-12 sm:tw-px-10 sm:tw-py-16 lg:tw-px-14 lg:tw-py-20">
                <p className="tw-inline-flex tw-items-center tw-gap-2.5 tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-[#F3D4BD]">
                  <span className="tw-h-1.5 tw-w-1.5 tw-rounded-full tw-bg-[#E09A6E]" aria-hidden="true" />
                  For homeowners &amp; hosts
                </p>

                <h2 className="tw-mt-5 tw-max-w-[580px] tw-font-sans tw-text-[2.1rem] tw-font-semibold tw-leading-[1.08] tw-tracking-[-0.045em] tw-text-cream sm:tw-text-5xl">
                  Have a beautiful place?{' '}
                  <span className="tw-font-serif tw-text-[1.06em] tw-font-normal tw-italic tw-tracking-[-0.02em] tw-text-[#F3D4BD]">
                    Let the world discover it.
                  </span>
                </h2>

                <p className="tw-mt-5 tw-max-w-[500px] tw-text-base tw-leading-relaxed tw-text-cream/75">
                  Share your villa, cabin, haveli or family home with travellers who value the
                  details. We handle the photography, pricing and guest care, so you can keep doing
                  what you love.
                </p>

                <ul className="tw-mt-7 tw-space-y-3">
                  {hostHighlights.map((highlight) => (
                    <li key={highlight} className="tw-flex tw-items-start tw-gap-3 tw-text-sm tw-leading-relaxed tw-text-cream/85">
                      <span className="tw-mt-0.5 tw-grid tw-h-5 tw-w-5 tw-shrink-0 tw-place-items-center tw-rounded-full tw-bg-white/12 tw-text-[#F3D4BD]">
                        <Check size={12} aria-hidden="true" />
                      </span>
                      {highlight}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/about#become-a-host"
                  className="tw-mt-9 tw-inline-flex tw-items-center tw-gap-2.5 tw-rounded-full tw-bg-cream tw-px-7 tw-py-3.5 tw-text-sm tw-font-bold tw-text-forest tw-shadow-soft tw-transition-all tw-duration-300 hover:tw-gap-3.5 hover:tw-bg-white"
                >
                  Become a Host <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>

              <div className="tw-relative tw-min-h-[300px] lg:tw-min-h-[520px]">
                <img
                  src="images/site/host-home.jpg"
                  alt="A modern courtyard home with a large old tree in the garden"
                  loading="lazy"
                  decoding="async"
                  className="tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover"
                />
                <div
                  className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-forest-deep/60 tw-via-transparent tw-to-transparent lg:tw-bg-gradient-to-r lg:tw-from-forest/45 lg:tw-via-transparent"
                  aria-hidden="true"
                />
                <div className="tw-absolute tw-bottom-5 tw-left-5 tw-right-5 tw-rounded-2xl tw-border tw-border-white/25 tw-bg-forest-deep/75 tw-p-4 tw-text-cream tw-backdrop-blur-md sm:tw-bottom-6 sm:tw-left-auto sm:tw-right-6 sm:tw-w-[250px]">
                  <span className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-[#F3D4BD]">
                    Host earnings
                  </span>
                  <p className="tw-mt-1.5 tw-font-sans tw-text-2xl tw-font-semibold tw-tracking-[-0.03em] tw-text-cream">
                    ₹78,000 <span className="tw-text-sm tw-font-medium tw-text-cream/65">/ month</span>
                  </p>
                  <p className="tw-mt-1 tw-text-xs tw-text-cream/60">
                    Average across our top-earning homes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
