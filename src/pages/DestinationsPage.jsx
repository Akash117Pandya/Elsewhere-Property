import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Compass, MapPin, Sparkles } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { usePropertyCatalog } from '../context/PropertyCatalogContext';
import { states } from '../data/destinations';
import DestinationSearch from '../components/destinations/DestinationSearch';
import StateCard from '../components/destinations/StateCard';
import RegionExplorer from '../components/destinations/RegionExplorer';
import { getTotalCityCount } from '../utils/destinationStats';

const SHELL = 'tw-mx-auto tw-w-full tw-max-w-[1320px] tw-px-5 sm:tw-px-8 lg:tw-px-10';

export default function DestinationsPage() {
  usePageTitle('Explore Destinations');
  const totalCities = getTotalCityCount(states);
  const { properties } = usePropertyCatalog();

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      <header className="tw-relative tw-overflow-hidden tw-border-b tw-border-line tw-bg-shell">
        <div
          className="tw-pointer-events-none tw-absolute -tw-left-28 tw-top-24 tw-h-[440px] tw-w-[440px] tw-rounded-full tw-border tw-border-forest-line/60"
          aria-hidden="true"
        />
        <div
          className="tw-pointer-events-none tw-absolute -tw-right-32 -tw-top-24 tw-h-[520px] tw-w-[520px] tw-rounded-full tw-bg-forest-soft/45 tw-blur-[2px]"
          aria-hidden="true"
        />
        <div
          className="tw-pointer-events-none tw-absolute tw-bottom-16 tw-right-[38%] tw-h-48 tw-w-48 tw-rounded-full tw-border tw-border-clay/20"
          aria-hidden="true"
        />

        <div className={`${SHELL} tw-relative tw-pb-14 tw-pt-8 sm:tw-pt-10 lg:tw-pb-20 lg:tw-pt-12`}>
          <nav aria-label="Breadcrumb" className="tw-flex tw-items-center tw-gap-2 tw-text-xs tw-font-medium tw-text-muted">
            <Link to="/" className="tw-transition-colors hover:tw-text-forest">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="tw-text-charcoal">
              Destinations
            </span>
          </nav>

          <div className="tw-mt-8 tw-grid tw-items-center tw-gap-10 lg:tw-mt-10 lg:tw-grid-cols-[1.05fr_0.95fr] lg:tw-gap-12">
            <div className="tw-relative tw-z-20">
              <p className="tw-inline-flex tw-items-center tw-gap-2.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-forest">
                <Compass size={14} className="tw-text-clay" aria-hidden="true" />
                The Elsewhere destination guide
              </p>
              <h1 className="tw-mt-5 tw-max-w-[720px] tw-font-sans tw-text-[2.75rem] tw-font-semibold tw-leading-[0.97] tw-tracking-[-0.055em] tw-text-charcoal sm:tw-text-6xl lg:tw-text-[4.35rem]">
                Explore India,{' '}
                <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
                  One Destination
                </span>{' '}
                at a Time.
              </h1>
              <p className="tw-mt-5 tw-max-w-[590px] tw-text-base tw-leading-relaxed tw-text-muted sm:tw-text-lg">
                Discover remarkable stays, beautiful landscapes, and unforgettable places across India.
              </p>

              <div className="tw-mt-8 tw-max-w-[620px]">
                <DestinationSearch />
              </div>

              <div className="tw-mt-7 tw-flex tw-flex-wrap tw-items-stretch tw-gap-x-8 tw-gap-y-4">
                <div>
                  <p className="tw-font-serif tw-text-3xl tw-font-normal tw-leading-none tw-text-forest">
                    {states.length}
                  </p>
                  <p className="tw-mt-1.5 tw-text-[11px] tw-font-semibold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
                    States
                  </p>
                </div>
                <span className="tw-hidden tw-w-px tw-bg-line sm:tw-block" aria-hidden="true" />
                <div>
                  <p className="tw-font-serif tw-text-3xl tw-font-normal tw-leading-none tw-text-forest">
                    {properties.length}
                  </p>
                  <p className="tw-mt-1.5 tw-text-[11px] tw-font-semibold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
                    Curated stays
                  </p>
                </div>
                <span className="tw-hidden tw-w-px tw-bg-line sm:tw-block" aria-hidden="true" />
                <div>
                  <p className="tw-font-serif tw-text-3xl tw-font-normal tw-leading-none tw-text-forest">
                    {totalCities}
                  </p>
                  <p className="tw-mt-1.5 tw-text-[11px] tw-font-semibold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
                    Cities to explore
                  </p>
                </div>
              </div>
            </div>

            <div className="tw-relative tw-mx-auto tw-h-[360px] tw-w-full tw-max-w-[580px] sm:tw-h-[460px] lg:tw-h-[520px]">
              <figure className="tw-absolute tw-right-0 tw-top-0 tw-h-[74%] tw-w-[72%] tw-overflow-hidden tw-rounded-[30px] tw-shadow-float">
                <img
                  src="images/destinations/jaipur.jpg"
                  alt="Jaipur's pink palace architecture in Rajasthan"
                  className="tw-h-full tw-w-full tw-object-cover"
                  loading="eager"
                  decoding="async"
                />
              </figure>
              <figure className="tw-absolute tw-bottom-8 tw-left-0 tw-h-[46%] tw-w-[48%] tw-overflow-hidden tw-rounded-[26px] tw-shadow-float">
                <img
                  src="images/destinations/alleppey.jpg"
                  alt="A houseboat drifting through the Kerala backwaters"
                  className="tw-h-full tw-w-full tw-object-cover"
                  loading="eager"
                  decoding="async"
                />
              </figure>
              <figure className="tw-absolute tw-bottom-0 tw-right-8 tw-h-[34%] tw-w-[42%] tw-overflow-hidden tw-rounded-[22px] tw-border-4 tw-border-shell tw-shadow-soft">
                <img
                  src="images/destinations/bengaluru.jpg"
                  alt="A leafy garden street in Bengaluru"
                  className="tw-h-full tw-w-full tw-object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </figure>

              <div className="tw-absolute tw-left-2 tw.top-8 tw-flex tw-h-24 tw-w-24 tw-flex-col tw-items-center tw-justify-center tw-rounded-full tw-border tw-border-forest/15 tw-bg-cream/95 tw-text-center tw-shadow-soft tw-backdrop-blur-sm sm:tw-left-6">
                <Sparkles size={15} className="tw-text-clay" aria-hidden="true" />
                <span className="tw-mt-1 tw-font-serif tw-text-2xl tw-italic tw-leading-none tw-text-forest">
                  India
                </span>
                <span className="tw-mt-1 tw-text-[9px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-muted">
                  one country
                </span>
              </div>

              <div className="tw-absolute tw-right-4 tw-top-[70%] tw-flex tw-items-center tw-gap-2.5 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-px-4 tw-py-3 tw-shadow-float sm:tw-right-6">
                <MapPin size={16} className="tw-shrink-0 tw-text-clay-deep" aria-hidden="true" />
                <span>
                  <strong className="tw-block tw-text-xs tw-font-bold tw-text-charcoal">
                    Coast, hills, desert, city
                  </strong>
                  <span className="tw-mt-0.5 tw-block tw-text-[11px] tw-text-muted">
                    Find your kind of place
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="explore-states" className="tw-py-16 lg:tw-py-24">
        <div className={SHELL}>
          <div className="tw-flex tw-flex-col tw-gap-5 tw-border-b tw-border-line tw-pb-8 sm:tw-flex-row sm:tw-items-end sm:tw-justify-between sm:tw-gap-8">
            <div className="tw-max-w-[680px]">
              <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
                Start with the landscape
              </p>
              <h2 className="tw-mt-3 tw-font-sans tw-text-4xl tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.045em] tw-text-charcoal sm:tw-text-5xl">
                Explore by{' '}
                <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">State</span>
              </h2>
              <p className="tw-mt-4 tw-max-w-[570px] tw-text-base tw-leading-relaxed tw-text-muted">
                Twelve states, each with its own weather, kitchen, architecture and pace. Open a
                guide to see the cities, stays and experiences that make it worth the journey.
              </p>
            </div>
            <Link
              to="/explore"
              className="tw-inline-flex tw-w-fit tw-items-center tw-gap-2 tw-text-sm tw-font-bold tw-text-forest tw-transition-colors hover:tw-text-clay-deep"
            >
              Browse all stays
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="tw-mt-8 tw-grid tw-grid-cols-1 tw-gap-4 sm:tw-grid-cols-2 lg:tw-mt-10 lg:tw-grid-cols-12 lg:tw-auto-rows-[215px]">
            {states.map((state, index) => (
              <StateCard key={state.slug} state={state} featured={index === 0} index={index} />
            ))}

            <div className="tw-flex tw-min-h-[240px] tw-flex-col tw-justify-between tw-rounded-[28px] tw-border tw-border-forest-line tw-bg-forest-soft tw-p-6 sm:tw-col-span-2 lg:tw-col-span-3 lg:tw-min-h-0">
              <span className="tw-grid tw-h-11 tw-w-11 tw-place-items-center tw-rounded-full tw-border tw-border-forest/15 tw-bg-white/60 tw-text-forest">
                <Sparkles size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 className="tw-font-serif tw-text-2xl tw-italic tw-leading-tight tw-text-forest">
                  Or let the stays lead.
                </h3>
                <p className="tw-mt-2 tw-text-sm tw-leading-relaxed tw-text-muted">
                  See every handpicked home and filter by the trip you have in mind.
                </p>
                <Link
                  to="/explore"
                  className="tw-mt-4 tw-inline-flex tw-items-center tw-gap-2 tw-text-xs tw-font-bold tw-text-forest tw-transition-colors hover:tw-text-clay-deep"
                >
                  Explore all {properties.length} stays
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="tw-relative tw-overflow-hidden tw-bg-forest-deep tw-py-16 lg:tw-py-24">
        <div
          className="tw-pointer-events-none tw-absolute -twright-24 tw-top-0 tw-h-[460px] tw-w-[460px] tw-rounded-full tw-border tw-border-white/10"
          aria-hidden="true"
        />
        <div
          className="tw-pointer-events-none tw-absolute -tw-left-20 tw-bottom-0 tw-h-72 tw-w-72 tw-rounded-full tw-border tw-border-white/10"
          aria-hidden="true"
        />
        <div className={`${SHELL} tw-relative`}>
          <div className="tw-max-w-[720px]">
            <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-white/55">
              A geographical selector
            </p>
            <h2 className="tw-mt-3 tw-font-sans tw-text-4xl tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.045em] tw-text-white sm:tw-text-5xl">
              Explore India's{' '}
              <span className="tw-font-serif tw-font-normal tw-italic tw-text-white/80">
                Regions
              </span>
            </h2>
            <p className="tw-mt-4 tw-max-w-[590px] tw-text-base tw-leading-relaxed tw-text-white/65">
              Move from the Himalaya to the western coast, or start with the south. Pick a region,
              then a state, to see exactly how many homes are waiting there.
            </p>
          </div>

          <div className="tw-mt-10">
            <RegionExplorer states={states} />
          </div>
        </div>
      </section>

      <section className="tw-py-14 lg:tw-py-20">
        <div className={SHELL}>
          <div className="tw-relative tw-overflow-hidden tw-rounded-[30px]">
            <img
              src="images/destinations/alleppey.jpg"
              alt="A quiet backwater canal in Kerala"
              loading="lazy"
              decoding="async"
              className="tw-h-[320px] tw-w-full tw-object-cover sm:tw-h-[360px]"
            />
            <div
              className="tw-absolute tw-inset-0 tw-bg-gradient-to-r tw-from-[#071b14]/90 tw-via-[#071b14]/55 tw-to-[#071b14]/10"
              aria-hidden="true"
            />
            <div className="tw-absolute tw-inset-0 tw-flex tw-flex-col tw-items-start tw-justify-center tw-p-7 sm:tw-p-10 lg:tw-p-14">
              <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-white/60">
                Somewhere in India
              </p>
              <h2 className="tw-mt-3 tw-max-w-[540px] tw-font-sans tw-text-3xl tw-font-semibold tw-leading-[1.04] tw-tracking-[-0.04em] tw-text-white sm:tw-text-4xl">
                A slower morning is already waiting.
              </h2>
              <p className="tw-mt-3 tw-max-w-[470px] tw-text-sm tw-leading-relaxed tw-text-white/70">
                Start with the destination, or start with the home. Either way, every stay is
                visited, every host is known, and prices are in INR.
              </p>
              <Link
                to="/explore"
                className="tw-mt-6 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-cream tw-px-5 tw-py-3 tw-text-sm tw-font-bold tw-text-forest-deep tw-transition-all tw-duration-300 hover:tw-bg-white hover:tw-gap-3"
              >
                Explore every stay
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
