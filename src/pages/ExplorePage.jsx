import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpDown,
  CalendarDays,
  ChevronDown,
  Search,
  SearchX,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { usePropertyCatalog } from '../context/PropertyCatalogContext';
import ExploreSearchBar from '../components/explore/ExploreSearchBar';
import ExploreFilterPanel from '../components/explore/ExploreFilterPanel';
import ExplorePropertyCard from '../components/explore/ExplorePropertyCard';
import ExploreGridSkeleton from '../components/explore/ExploreGridSkeleton';
import FilterDrawer from '../components/explore/FilterDrawer';
import {
  PAGE_SIZE,
  SORT_OPTIONS,
  countActiveFilters,
  filterProperties,
  filtersToSearchParams,
  getActiveFilterChips,
  getLocationFacets,
  readExploreFilters,
  sortProperties,
} from '../utils/propertyFilters';
import { formatDateRange, isValidStayRange } from '../utils/dates';
import { pluralize } from '../utils/format';

const SHELL = 'tw-mx-auto tw-w-full tw-max-w-[1320px] tw-px-5 sm:tw-px-8 lg:tw-px-10';

export default function ExplorePage() {
  usePageTitle('Find Your Perfect Stay');

  const [searchParams, setSearchParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);
  const { properties } = usePropertyCatalog();

  const filters = useMemo(() => readExploreFilters(searchParams), [searchParams]);
  const filtersKey = searchParams.toString();
  const facets = useMemo(() => getLocationFacets(properties), []);
  const results = useMemo(
    () => sortProperties(filterProperties(properties, filters), filters.sort),
    [filters]
  );
  const chips = useMemo(() => getActiveFilterChips(filters), [filters]);
  const activeFilterCount = useMemo(() => countActiveFilters(filters), [filters]);
  const applied = results.slice(0, visibleCount);

  const hasTrip = isValidStayRange(filters.checkIn, filters.checkOut);
  const trip = hasTrip
    ? { checkIn: filters.checkIn, checkOut: filters.checkOut, guests: filters.guests || 2 }
    : filters.guests
      ? { guests: filters.guests }
      : undefined;

  useEffect(() => {
    setSearchText(filters.q);
  }, [filters.q]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filtersKey]);

  useEffect(() => {
    setLoading(true);
    const timeout = window.setTimeout(() => setLoading(false), 360);
    return () => window.clearTimeout(timeout);
  }, [filtersKey]);

  const applyFilters = (nextFilters) => {
    setSearchParams(filtersToSearchParams(nextFilters), { replace: true });
    setDrawerOpen(false);
  };

  const applyPatch = (patch) => applyFilters({ ...filters, ...patch });

  const clearAll = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
    setDrawerOpen(false);
  };

  const handleHeaderSearch = (value) => {
    const keepLocation = !value.locationChanged;
    applyFilters({
      ...filters,
      destination: keepLocation ? filters.destination : value.destination,
      state: keepLocation ? filters.state : '',
      city: keepLocation ? filters.city : '',
      checkIn: value.checkIn,
      checkOut: value.checkOut,
      guests: value.guests,
    });
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    applyFilters({ ...filters, q: searchText.trim() });
  };

  const locationLabel =
    filters.destination ||
    (filters.city && filters.state
      ? `${filters.city}, ${filters.state}`
      : filters.city || filters.state || '');

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      <header className="tw-relative tw-overflow-hidden tw-border-b tw-border-line tw-bg-shell">
        <div
          className="tw-pointer-events-none tw-absolute -tw-right-24 -tw-top-28 tw-h-80 tw-w-80 tw-rounded-full tw-border tw-border-forest-line/60"
          aria-hidden="true"
        />
        <div
          className="tw-pointer-events-none tw-absolute -tw-bottom-40 tw-right-40 tw-h-72 tw-w-72 tw-rounded-full tw-border tw-border-clay/20"
          aria-hidden="true"
        />

        <div className={`${SHELL} tw-relative tw-pb-8 tw-pt-8 sm:tw-pt-10 lg:tw-pb-10 lg:tw-pt-12`}>
          <nav aria-label="Breadcrumb" className="tw-flex tw-items-center tw-gap-2 tw-text-xs tw-font-medium tw-text-muted">
            <Link to="/" className="tw-transition-colors hover:tw-text-forest">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="tw-text-charcoal">
              Explore stays
            </span>
          </nav>

          <div className="tw-mt-7 tw-grid tw-gap-8 lg:tw-grid-cols-[minmax(0,1fr)_290px] lg:tw-items-end">
            <div className="tw-max-w-[720px]">
              <p className="tw-inline-flex tw-items-center tw-gap-2.5 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-forest">
                <Sparkles size={14} className="tw-text-clay" aria-hidden="true" />
                The Elsewhere collection
              </p>
              <h1 className="tw-mt-4 tw-font-sans tw-text-[2.6rem] tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.05em] tw-text-charcoal sm:tw-text-6xl lg:tw-text-[4.25rem]">
                Find Your{' '}
                <span className="tw-font-serif tw-font-normal tw-italic tw-text-forest">
                  Perfect Stay
                </span>
              </h1>
              <p className="tw-mt-4 tw-max-w-[600px] tw-text-base tw-leading-relaxed tw-text-muted sm:tw-text-lg">
                Explore extraordinary properties across India's most beautiful destinations.
              </p>
            </div>

            <div className="glass-strong tw-flex tw-items-center tw-gap-4 tw-rounded-[24px] tw-p-4 sm:tw-p-5 lg:tw-flex-col lg:tw-items-start lg:tw-gap-2">
              <p className="tw-font-serif tw-text-[2.8rem] tw-font-normal tw-leading-none tw-tracking-[-0.03em] tw-text-forest">
                {properties.length}
              </p>
              <div>
                <p className="tw-text-sm tw-font-semibold tw-text-charcoal">properties available</p>
                <p className="tw-mt-1 tw-text-xs tw-leading-relaxed tw-text-muted">
                  Across {facets.states.length} states and {facets.destinations.length} destinations
                </p>
              </div>
            </div>
          </div>

          <div className="tw-mt-8">
            <ExploreSearchBar
              filters={filters}
              destinations={facets.destinationOptions}
              onSearch={handleHeaderSearch}
            />
          </div>
        </div>
      </header>

      <div className={`${SHELL} tw-py-8 lg:tw-py-12`}>
        <div className="tw-grid tw-grid-cols-1 tw-gap-8 lg:tw-grid-cols-[284px_minmax(0,1fr)] lg:tw-gap-10 xl:tw-grid-cols-[300px_minmax(0,1fr)]">
          <aside aria-label="Filter properties" className="tw-hidden lg:tw-block">
            <div className="tw-sticky tw-top-24 tw-max-h-[calc(100vh-7rem)] tw-overflow-y-auto tw-rounded-[26px] tw-border tw-border-line tw-bg-white tw-p-6 tw-shadow-soft">
              <div className="tw-flex tw-items-center tw-justify-between tw-gap-3 tw-border-b tw-border-line tw-pb-5">
                <div>
                  <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
                    Refine your search
                  </p>
                  <h2 className="tw-mt-1 tw-font-sans tw-text-xl tw-font-semibold tw-tracking-[-0.03em] tw-text-charcoal">
                    Filters
                  </h2>
                </div>
                {activeFilterCount > 0 && (
                  <span className="tw-grid tw-h-7 tw-min-w-7 tw-place-items-center tw-rounded-full tw-bg-forest tw-px-2 tw-text-[11px] tw-font-bold tw-text-white">
                    {activeFilterCount}
                  </span>
                )}
              </div>

              <div className="tw-pt-6">
                <ExploreFilterPanel
                  filters={filters}
                  appliedKey={filtersKey}
                  facets={facets}
                  onApply={applyFilters}
                  onClear={clearAll}
                  idPrefix="sidebar-filter"
                />
              </div>
            </div>
          </aside>

          <main>
            <div className="tw-flex tw-flex-col tw-gap-4 tw-border-b tw-border-line tw-pb-5">
              <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-4">
                <div>
                  <p className="tw-text-sm tw-text-muted" aria-live="polite">
                    <strong className="tw-font-sans tw-text-lg tw-font-bold tw-text-charcoal">
                      {results.length}
                    </strong>{' '}
                    {results.length === 1 ? 'stay' : 'stays'}
                    {locationLabel ? ` in ${locationLabel}` : ' across India'}
                  </p>
                  <p className="tw-mt-1 tw-text-xs tw-text-muted">
                    Showing {Math.min(applied.length, results.length)} of {results.length} matching
                    homes
                  </p>
                </div>

                <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-4 tw-py-2.5 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest lg:tw-hidden"
                  >
                    <SlidersHorizontal size={15} aria-hidden="true" />
                    Filters
                    {activeFilterCount > 0 && (
                      <span className="tw-grid tw-h-5 tw-min-w-5 tw-place-items-center tw-rounded-full tw-bg-forest tw-px-1.5 tw-text-[10px] tw-font-bold tw-text-white">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>

                  <div className="tw-relative">
                    <label htmlFor="explore-sort" className="tw-sr-only">
                      Sort properties
                    </label>
                    <ArrowUpDown
                      size={15}
                      className="tw-pointer-events-none tw-absolute tw-left-3.5 tw-top-1/2 -tw-translate-y-1/2 tw-text-forest"
                      aria-hidden="true"
                    />
                    <select
                      id="explore-sort"
                      value={filters.sort}
                      onChange={(event) => applyPatch({ sort: event.target.value })}
                      className="tw-appearance-none tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-py-2.5 tw-pl-9 tw-pr-9 tw-text-sm tw-font-semibold tw-text-charcoal tw-outline-none tw-transition-colors focus:tw-border-forest"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={15}
                      className="tw-pointer-events-none tw-absolute tw-right-3.5 tw-top-1/2 -tw-translate-y-1/2 tw-text-muted"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <form onSubmit={handleSearchSubmit} className="tw-relative">
                <label htmlFor="explore-search" className="tw-sr-only">
                  Search by property name, city, state or destination
                </label>
                <Search
                  size={18}
                  className="tw-pointer-events-none tw-absolute tw-left-4 tw-top-1/2 -tw-translate-y-1/2 tw-text-muted"
                  aria-hidden="true"
                />
                <input
                  id="explore-search"
                  type="search"
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                  placeholder="Search by name, city, state or destination"
                  className="tw-w-full tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-py-3 tw-pl-11 tw-pr-28 tw-text-sm tw-text-charcoal tw-outline-none tw-transition-colors placeholder:tw-text-muted-light focus:tw-border-forest"
                />
                {searchText && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchText('');
                      applyPatch({ q: '' });
                    }}
                    aria-label="Clear search"
                    className="tw-absolute tw-right-20 tw-top-1/2 tw-grid tw-h-7 tw-w-7 -tw-translate-y-1/2 tw-place-items-center tw-rounded-full tw-text-muted tw-transition-colors hover:tw-bg-sand hover:tw-text-charcoal"
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                )}
                <button
                  type="submit"
                  className="tw-absolute tw-right-1.5 tw-top-1/2 -tw-translate-y-1/2 tw-rounded-full tw-bg-forest tw-px-4 tw-py-2 tw-text-xs tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
                >
                  Search
                </button>
              </form>

              {hasTrip && (
                <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3 tw-rounded-2xl tw-border tw-border-forest-line tw-bg-forest-soft tw-px-4 tw-py-3">
                  <p className="tw-flex tw-items-center tw-gap-2.5 tw-text-sm tw-text-forest-deep">
                    <CalendarDays size={16} aria-hidden="true" />
                    <strong className="tw-font-semibold">
                      {formatDateRange(filters.checkIn, filters.checkOut)}
                    </strong>
                    <span className="tw-text-forest/70">
                      · {pluralize(filters.guests || 2, 'guest')}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => applyPatch({ checkIn: '', checkOut: '' })}
                    className="tw-inline-flex tw-items-center tw-gap-1.5 tw-text-xs tw-font-bold tw-text-forest tw-transition-colors hover:tw-text-clay-deep"
                  >
                    Clear dates <X size={13} aria-hidden="true" />
                  </button>
                </div>
              )}

              {chips.length > 0 && (
                <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2" aria-label="Active filters">
                  <span className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-muted">
                    Active filters
                  </span>
                  {chips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={() => applyPatch(chip.patch)}
                      aria-label={`Remove filter: ${chip.label}`}
                      className="tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-border tw-border-forest-line tw-bg-forest-soft tw-px-3 tw-py-1.5 tw-text-xs tw-font-semibold tw-text-forest tw-transition-colors hover:tw-border-forest hover:tw-bg-white"
                    >
                      {chip.label}
                      <X size={12} aria-hidden="true" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={clearAll}
                    className="tw-ml-1 tw-text-xs tw-font-bold tw-text-muted tw-underline tw-underline-offset-2 tw-transition-colors hover:tw-text-forest"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>

            <div className="tw-mt-6">
              {loading ? (
                <ExploreGridSkeleton count={6} />
              ) : results.length > 0 ? (
                <>
                  <div className="tw-grid tw-grid-cols-1 tw-gap-5 sm:tw-grid-cols-2 lg:tw-gap-6 xl:tw-grid-cols-3">
                    {applied.map((property) => (
                      <ExplorePropertyCard
                        key={property.id}
                        property={property}
                        trip={trip}
                      />
                    ))}
                  </div>

                  {applied.length < results.length ? (
                    <div className="tw-mt-10 tw-flex tw-flex-col tw-items-center tw-gap-3">
                      <p className="tw-text-xs tw-text-muted">
                        You have viewed {applied.length} of {results.length} stays
                      </p>
                      <button
                        type="button"
                        onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                        className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-forest tw-bg-white tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-forest tw-transition-all tw-duration-300 hover:tw-bg-forest hover:tw-text-white"
                      >
                        Load more stays <ArrowDown size={16} aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <p className="tw-mt-9 tw-text-center tw-text-xs tw-leading-relaxed tw-text-muted">
                      All {pluralize(results.length, 'stay')} shown. Every home is visited by our
                      team before it joins Elsewhere.
                    </p>
                  )}
                </>
              ) : (
                <div className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-px-6 tw-py-16 tw-text-center tw-shadow-soft sm:tw-px-10 sm:tw-py-20">
                  <span className="tw-mx-auto tw-grid tw-h-16 tw-w-16 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest">
                    <SearchX size={26} aria-hidden="true" />
                  </span>
                  <h2 className="tw-mt-5 tw-font-sans tw-text-2xl tw-font-semibold tw-tracking-[-0.03em] tw-text-charcoal">
                    No stays match these filters.
                  </h2>
                  <p className="tw-mx-auto tw-mt-3 tw-max-w-[430px] tw-text-sm tw-leading-relaxed tw-text-muted">
                    Try a wider price range, another destination or one less amenity. There are
                    plenty more homes to discover.
                  </p>
                  <div className="tw-mt-7 tw-flex tw-flex-wrap tw-items-center tw-justify-center tw-gap-2.5">
                    <button
                      type="button"
                      onClick={clearAll}
                      className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
                    >
                      Clear all filters
                    </button>
                    <Link
                      to="/destinations"
                      className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line-strong tw-bg-white tw-px-6 tw-py-3 tw-text-sm tw-font-bold tw-text-charcoal tw-transition-colors hover:tw-border-forest"
                    >
                      Browse destinations <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      <FilterDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <ExploreFilterPanel
          filters={filters}
          appliedKey={filtersKey}
          facets={facets}
          onApply={applyFilters}
          onClear={clearAll}
          idPrefix="drawer-filter"
        />
      </FilterDrawer>
    </div>
  );
}
