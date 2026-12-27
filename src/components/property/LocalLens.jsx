import { MapPin, Utensils, ShoppingBag, HeartPulse, Train, Filter } from 'lucide-react';
import { useState } from 'react';

const CATEGORIES = ['All', 'Attractions', 'Restaurants', 'Shopping', 'Grocery', 'Healthcare', 'Transport'];

export default function LocalLens({ property }) {
  const [category, setCategory] = useState('All');
  const places = property.nearby || [];

  const filtered =
    category === 'All'
      ? places
      : places.filter((place) => {
          const name = place.name.toLowerCase();
          if (category === 'Restaurants') return name.includes('cafe') || name.includes('restaurant');
          if (category === 'Shopping') return name.includes('market') || name.includes('bazaar');
          if (category === 'Healthcare') return name.includes('hospital');
          if (category === 'Transport') return name.includes('metro') || name.includes('airport') || name.includes('jetty');
          return true;
        });

  return (
    <section className="tw-border-t tw-border-line tw-py-9 lg:tw-py-12" aria-label="LocalLens neighborhood">
      <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
        LocalLens
      </p>
      <h2 className="tw-mt-3 tw-font-sans tw-text-[1.9rem] tw-font-semibold tw-leading-[1.06] tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl">
        Discover What's Around Your Stay.
      </h2>

      <div className="tw-mt-6 tw-grid tw-gap-5 lg:tw-grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="tw-relative tw-min-h-[260px] tw-overflow-hidden tw-rounded-[24px] tw-border tw-border-line tw-bg-gradient-to-br tw-from-sea-mist tw-to-pale-aqua tw-shadow-soft">
          <div className="tw-absolute tw-inset-0 tw-flex tw-items-center tw-justify-center tw-text-center tw-text-forest/70">
            <div>
              <MapPin size={28} className="tw-mx-auto" aria-hidden="true" />
              <p className="tw-mt-2 tw-text-xs tw-font-semibold">
                Interactive map placeholder
              </p>
              <p className="tw-mt-1 tw-text-[11px] tw-text-muted">
                Connect a real map provider later.
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2">
            <Filter size={14} className="tw-text-muted" aria-hidden="true" />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`tw-rounded-full tw-border tw-px-3 tw-py-1.5 tw-text-[11px] tw-font-bold tw-transition-colors ${
                  category === cat
                    ? 'tw-border-forest tw-bg-forest tw-text-white'
                    : 'tw-border-line tw-bg-white tw-text-muted hover:tw-border-forest'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <ul className="tw-mt-4 tw-space-y-2.5">
            {filtered.length === 0 && (
              <li className="tw-text-xs tw-text-muted">No nearby places in this category.</li>
            )}
            {filtered.map((place) => (
              <li
                key={place.name}
                className="tw-flex tw-items-center tw-justify-between tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-px-4 tw-py-3"
              >
                <span className="tw-flex tw-items-center tw-gap-2.5 tw-text-sm tw-font-semibold tw-text-charcoal">
                  <MapPin size={14} className="tw-text-forest" aria-hidden="true" />
                  {place.name}
                </span>
                <span className="tw-text-xs tw-text-muted">{place.distance}</span>
              </li>
            ))}
          </ul>
          <p className="tw-mt-3 tw-text-[11px] tw-leading-relaxed tw-text-muted">
            Distances are approximate host-provided estimates. Exact travel times require
            a map provider.
          </p>
        </div>
      </div>
    </section>
  );
}