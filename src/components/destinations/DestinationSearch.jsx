import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Compass, MapPin, Search, X } from 'lucide-react';
import { states } from '../../data/destinations';
import {
  exploreCityLink,
  exploreStateLink,
  getCityPropertyCount,
  getStatePropertyCount,
} from '../../utils/destinationStats';

const POPULAR_KEYS = [
  'state:rajasthan',
  'state:goa',
  'state:kerala',
  'state:himachal-pradesh',
  'city:udaipur',
  'city:munnar',
  'city:manali',
  'city:srinagar',
];

/** Search across every state and city in one shared destination index. */
export default function DestinationSearch({ id = 'destination-search' }) {
  const navigate = useNavigate();
  const listId = useId();
  const rootRef = useRef(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const entries = useMemo(
    () =>
      states.flatMap((state) => {
        const stateCount = getStatePropertyCount(state.name);
        const stateEntry = {
          key: `state:${state.slug}`,
          kind: 'state',
          label: state.name,
          context: state.region,
          meta: `${stateCount} ${stateCount === 1 ? 'stay' : 'stays'}`,
          to: `/destinations/${state.slug}`,
          search: `${state.name} ${state.region} ${state.shortDescription} ${state.cities
            .map((city) => city.name)
            .join(' ')}`.toLowerCase(),
        };

        const cityEntries = state.cities.map((city) => {
          const count = getCityPropertyCount(state.name, city.name);
          return {
            key: `city:${state.slug}:${city.name}`,
            kind: 'city',
            label: city.name,
            context: state.name,
            meta: count ? `${count} ${count === 1 ? 'stay' : 'stays'}` : 'Explore state',
            to: count ? exploreCityLink(state.name, city.name) : exploreStateLink(state.name),
            search: `${city.name} ${state.name} ${city.tagline}`.toLowerCase(),
          };
        });

        return [stateEntry, ...cityEntries];
      }),
    []
  );

  const needle = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!needle) {
      const popular = entries.filter((entry) => POPULAR_KEYS.includes(entry.key));
      return popular.length ? popular : entries.slice(0, 8);
    }

    const words = needle.split(/\s+/).filter(Boolean);
    return entries
      .filter((entry) => words.every((word) => entry.search.includes(word)))
      .sort((a, b) => {
        const aStarts = a.label.toLowerCase().startsWith(needle) ? 0 : 1;
        const bStarts = b.label.toLowerCase().startsWith(needle) ? 0 : 1;
        const aState = a.kind === 'state' ? 0 : 1;
        const bState = b.kind === 'state' ? 0 : 1;
        return aStarts - bStarts || aState - bState || a.label.localeCompare(b.label);
      })
      .slice(0, 9);
  }, [entries, needle]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const handleOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const choose = (entry) => {
    if (!entry) return;
    setOpen(false);
    setQuery('');
    navigate(entry.to);
  };

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
      if (!results.length) return;
      setActiveIndex((index) => {
        if (event.key === 'ArrowDown') return (index + 1) % results.length;
        return (index - 1 + results.length) % results.length;
      });
      return;
    }
    if (event.key === 'Enter' && open && results[activeIndex]) {
      event.preventDefault();
      choose(results[activeIndex]);
    }
  };

  return (
    <div ref={rootRef} className="tw-relative tw-z-30 tw-w-full">
      <div className="tw-relative tw-flex tw-items-center tw-gap-2 tw-rounded-[22px] tw-border tw-border-white tw-bg-white tw-py-2 tw-pl-4 tw-pr-2 tw-shadow-float sm:tw-rounded-[26px] sm:tw-py-2.5 sm:tw-pl-5">
        <Search size={19} className="tw-shrink-0 tw-text-forest" aria-hidden="true" />
        <label htmlFor={id} className="tw-sr-only">
          Search a state, city or destination
        </label>
        <input
          id={id}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={
            open && results[activeIndex] ? `${listId}-${results[activeIndex].key}` : undefined
          }
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search a state, city or destination"
          autoComplete="off"
          className="tw-w-full tw-min-w-0 tw-bg-transparent tw-py-2 tw-text-[0.95rem] tw-font-medium tw-text-charcoal tw-outline-none placeholder:tw-font-normal placeholder:tw-text-muted-light"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(true);
            }}
            aria-label="Clear destination search"
            className="tw-grid tw-h-8 tw-w-8 tw-shrink-0 tw-place-items-center tw-rounded-full tw-text-muted tw-transition-colors hover:tw-bg-sand hover:tw-text-charcoal"
          >
            <X size={15} aria-hidden="true" />
          </button>
        ) : null}
        <span className="tw-hidden tw-shrink-0 tw-rounded-xl tw-bg-forest tw-px-3.5 tw-py-2.5 tw-text-xs tw-font-bold tw-text-white sm:tw-inline-flex sm:tw-items-center sm:tw-gap-1.5">
          <Compass size={14} aria-hidden="true" /> Explore
        </span>
      </div>

      {open && (
        <div className="tw-absolute tw-left-0 tw-right-0 tw-top-full tw-z-40 tw-mt-3 tw-overflow-hidden tw-rounded-[22px] tw-border tw-border-line tw-bg-white tw-shadow-float">
          <div className="tw-flex tw-items-center tw-justify-between tw-gap-3 tw-border-b tw-border-line tw-px-4 tw-py-3 sm:tw-px-5">
            <span className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-muted">
              {needle ? 'Matching places' : 'Popular right now'}
            </span>
            <span className="tw-text-[11px] tw-font-medium tw-text-muted">
              {needle ? `${results.length} shown` : 'States & cities'}
            </span>
          </div>

          <div id={listId} role="listbox" aria-label="Destination suggestions" className="tw-max-h-[340px] tw-overflow-y-auto tw-p-2">
            {results.length ? (
              results.map((entry, index) => (
                <button
                  key={entry.key}
                  id={`${listId}-${entry.key}`}
                  type="button"
                  role="option"
                  aria-selected={index === activeIndex}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => choose(entry)}
                  className={`tw-flex tw-w-full tw-items-center tw-gap-3 tw-rounded-2xl tw-px-3 tw-py-3 tw-text-left tw-transition-colors ${
                    index === activeIndex ? 'tw-bg-forest-soft' : 'hover:tw-bg-cream'
                  }`}
                >
                  <span
                    className={`tw-grid tw-h-9 tw-w-9 tw-shrink-0 tw-place-items-center tw-rounded-full ${
                      entry.kind === 'state'
                        ? 'tw-bg-forest tw-text-white'
                        : 'tw-bg-cream tw-text-clay-deep'
                    }`}
                    aria-hidden="true"
                  >
                    <MapPin size={15} />
                  </span>
                  <span className="tw-min-w-0 tw-flex-1">
                    <span className="tw-block tw-text-sm tw-font-bold tw-text-charcoal">
                      {entry.label}
                    </span>
                    <span className="tw-mt-0.5 tw-block tw-text-xs tw-text-muted">
                      {entry.kind === 'state' ? 'State' : 'City'} · {entry.context}
                    </span>
                  </span>
                  <span className="tw-flex tw-shrink-0 tw-items-center tw-gap-2">
                    <span className="tw-text-[11px] tw-font-semibold tw-text-muted">{entry.meta}</span>
                    <ArrowUpRight size={15} className="tw-text-forest" aria-hidden="true" />
                  </span>
                </button>
              ))
            ) : (
              <div className="tw-px-4 tw-py-7 tw-text-center">
                <p className="tw-text-sm tw-font-semibold tw-text-charcoal">
                  No state or city matches “{query}”.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate('/explore');
                  }}
                  className="tw-mt-3 tw-text-xs tw-font-bold tw-text-forest tw-underline tw-underline-offset-2"
                >
                  Browse every stay instead
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
