import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import properties from '../../data/properties';
import { formatINR } from '../../utils/format';

const PURPOSES = [
  { id: 'family', label: 'Family getaway' },
  { id: 'romantic', label: 'Romantic escape' },
  { id: 'workation', label: 'Workation' },
  { id: 'group', label: 'Group vacation' },
  { id: 'solo', label: 'Solo retreat' },
];

const ATMOSPHERES = [
  { id: 'peaceful', label: 'Peaceful' },
  { id: 'lively', label: 'Lively' },
  { id: 'nature', label: 'Nature surrounded' },
  { id: 'luxury', label: 'Luxury and privacy' },
  { id: 'beachside', label: 'Beachside' },
  { id: 'mountain', label: 'Mountain retreat' },
];

const REQUIREMENTS = [
  { id: 'pool', label: 'Private pool', amenity: 'Private pool' },
  { id: 'kitchen', label: 'Kitchen', amenity: 'Full kitchen' },
  { id: 'wifi', label: 'High-speed Wi-Fi', amenity: 'Wi-Fi' },
  { id: 'mountainView', label: 'Mountain view', amenity: 'Mountain view' },
  { id: 'seaView', label: 'Sea view', amenity: 'Sea view' },
  { id: 'pet', label: 'Pet friendly', amenity: 'Pet friendly' },
  { id: 'workspace', label: 'Dedicated workspace', amenity: 'Wi-Fi' },
  { id: 'parking', label: 'Parking', amenity: 'Free parking' },
];

function scoreProperty(property, state) {
  let score = 0;
  const reasons = [];
  const amenities = property.amenities || [];

  // Guest capacity
  if (property.guests >= state.guests) {
    score += 2;
    reasons.push(`Fits ${state.guests} guests`);
  } else {
    return { score: -1, reasons: ['Too small for your group'] };
  }

  // Budget
  if (state.budget && property.pricePerNight <= state.budget) {
    score += 2;
    reasons.push('Within your budget');
  } else if (state.budget) {
    score -= 1;
  }

  // Purpose
  if (state.purpose === 'family' && property.guests >= 4) score += 2;
  if (state.purpose === 'romantic' && property.guests <= 2) score += 2;
  if (state.purpose === 'workation' && amenities.includes('Wi-Fi')) score += 2;
  if (state.purpose === 'group' && property.guests >= 4) score += 2;
  if (state.purpose === 'solo' && property.guests <= 2) score += 2;

  // Atmosphere
  if (state.atmosphere === 'peaceful' && (property.collection === 'Hills' || property.collection === 'Heritage')) score += 2;
  if (state.atmosphere === 'lively' && property.collection === 'City') score += 2;
  if (state.atmosphere === 'nature' && property.collection === 'Hills') score += 2;
  if (state.atmosphere === 'luxury' && property.pricePerNight >= 12000) score += 2;
  if (state.atmosphere === 'beachside' && property.collection === 'Beach') score += 2;
  if (state.atmosphere === 'mountain' && property.type?.toLowerCase().includes('cabin')) score += 2;

  // Requirements
  let unmet = [];
  state.requirements.forEach((req) => {
    const def = REQUIREMENTS.find((r) => r.id === req);
    if (def && amenities.includes(def.amenity)) {
      score += 2;
      reasons.push(`Has ${def.label.toLowerCase()}`);
    } else if (def) {
      unmet.push(def.label);
    }
  });

  return { score, reasons, unmet };
}

export default function StayMatch() {
  const [purpose, setPurpose] = useState('');
  const [atmosphere, setAtmosphere] = useState('');
  const [requirements, setRequirements] = useState([]);
  const [guests, setGuests] = useState(2);
  const [budget, setBudget] = useState(15000);
  const [results, setResults] = useState(null);

  const toggleReq = (id) => {
    setRequirements((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const runMatch = () => {
    const state = { purpose, atmosphere, requirements, guests, budget };
    const ranked = properties
      .map((property) => {
        const { score, reasons, unmet } = scoreProperty(property, state);
        return { property, score, reasons, unmet };
      })
      .filter((item) => item.score >= 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
    setResults(ranked);
  };

  return (
    <section className="tw-bg-shell tw-py-20 sm:tw-py-24 lg:tw-py-28" aria-label="StayMatch">
      <div className="tw-mx-auto tw-w-full tw-max-w-[1240px] tw-px-5 sm:tw-px-8 lg:tw-px-10">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
          StayMatch
        </p>
        <h2 className="tw-mt-3 tw-font-sans tw-text-[2.15rem] tw-font-semibold tw-leading-[1.05] tw-tracking-[-0.045em] sm:tw-text-[2.75rem] lg:tw-text-[3.15rem] tw-text-charcoal">
          Find a Stay That Fits Your Journey.
        </h2>
        <p className="tw-mt-4 tw-max-w-[580px] tw-text-[0.98rem] tw-leading-relaxed tw-text-muted">
          Tell us about your trip. We match you to homes that fit your purpose, atmosphere,
          budget and must-haves.
        </p>

        <div className="tw-mt-8 tw-grid tw-gap-6 lg:tw-grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6">
            <div>
              <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-forest">Purpose</p>
              <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
                {PURPOSES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPurpose(p.id)}
                    className={`tw-rounded-full tw-border tw-px-3 tw-py-1.5 tw-text-xs tw-font-bold tw-transition-colors ${
                      purpose === p.id
                        ? 'tw-border-forest tw-bg-forest tw-text-white'
                        : 'tw-border-line tw-bg-shell tw-text-muted hover:tw-border-forest'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="tw-mt-5">
              <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-forest">Atmosphere</p>
              <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
                {ATMOSPHERES.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setAtmosphere(a.id)}
                    className={`tw-rounded-full tw-border tw-px-3 tw-py-1.5 tw-text-xs tw-font-bold tw-transition-colors ${
                      atmosphere === a.id
                        ? 'tw-border-forest tw-bg-forest tw-text-white'
                        : 'tw-border-line tw-bg-shell tw-text-muted hover:tw-border-forest'
                    }`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="tw-mt-5 tw-grid tw-gap-3 sm:tw-grid-cols-2">
              <div>
                <label className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-forest">
                  Guests
                </label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value) || 1)}
                  className="tw-mt-2 tw-w-full tw-rounded-xl tw-border tw-border-line-strong tw-bg-white tw-px-3 tw-py-2.5 tw-text-sm tw-font-semibold tw-outline-none focus:tw-border-forest"
                />
              </div>
              <div>
                <label className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-forest">
                  Max budget (per night)
                </label>
                <input
                  type="number"
                  min="1000"
                  step="500"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value) || 0)}
                  className="tw-mt-2 tw-w-full tw-rounded-xl tw-border tw-border-line-strong tw-bg-white tw-px-3 tw-py-2.5 tw-text-sm tw-font-semibold tw-outline-none focus:tw-border-forest"
                />
              </div>
            </div>

            <div className="tw-mt-5">
              <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-forest">
                Requirements
              </p>
              <div className="tw-mt-2 tw-grid tw-grid-cols-2 tw-gap-2">
                {REQUIREMENTS.map((req) => {
                  const active = requirements.includes(req.id);
                  return (
                    <button
                      key={req.id}
                      type="button"
                      onClick={() => toggleReq(req.id)}
                      className={`tw-flex tw-items-center tw-gap-2 tw-rounded-xl tw-border tw-px-3 tw-py-2 tw-text-xs tw-font-semibold tw-transition-colors ${
                        active
                          ? 'tw-border-forest tw-bg-forest-soft tw-text-forest'
                          : 'tw-border-line tw-bg-shell tw-text-muted hover:tw-border-forest'
                      }`}
                    >
                      <span
                        className={`tw-grid tw-h-4 tw-w-4 tw-place-items-center tw-rounded tw-border ${
                          active ? 'tw-border-forest tw-bg-forest tw-text-white' : 'tw-border-line tw-bg-white'
                        }`}
                      >
                        {active && <Check size={11} />}
                      </span>
                      {req.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={runMatch}
              className="tw-mt-6 tw-w-full tw-rounded-2xl tw-bg-forest tw-px-5 tw-py-3.5 tw-text-sm tw-font-bold tw-text-white tw-shadow-soft tw-transition-all tw-duration-300 hover:tw-bg-forest-deep hover:tw-shadow-card"
            >
              Find my match
            </button>
          </div>

          <div>
            {!results && (
              <div className="tw-flex tw-h-full tw-min-h-[240px] tw-items-center tw-justify-center tw-rounded-[28px] tw-border tw-border-dashed tw-border-line tw-bg-white tw-p-6 tw-text-center">
                <p className="tw-text-sm tw-text-muted">
                  Select your preferences and run a match to see results.
                </p>
              </div>
            )}
            {results && results.length === 0 && (
              <div className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-6 tw-text-center">
                <p className="tw-text-sm tw-text-muted">No properties match. Try a higher budget or fewer requirements.</p>
              </div>
            )}
            {results && results.length > 0 && (
              <div className="tw-space-y-3">
                {results.map((item, index) => (
                  <article
                    key={item.property.id}
                    className="tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-4 tw-shadow-soft"
                  >
                    <div className="tw-flex tw-gap-4">
                      <img
                        src={item.property.images?.[0]}
                        alt={item.property.title}
                        className="tw-h-24 tw-w-24 tw-flex-shrink-0 tw-rounded-2xl tw-object-cover"
                      />
                      <div className="tw-min-w-0 tw-flex-1">
                        <div className="tw-flex tw-items-start tw-justify-between tw-gap-2">
                          <h3 className="tw-font-sans tw-text-base tw-font-semibold tw-text-charcoal">
                            {index === 0 ? 'Best Match: ' : ''}
                            {item.property.title}
                          </h3>
                          <span className="tw-shrink-0 tw-text-xs tw-font-bold tw-text-forest">
                            {formatINR(item.property.pricePerNight)}/night
                          </span>
                        </div>
                        <p className="tw-mt-1 tw-text-xs tw-text-muted">
                          {item.property.locality}, {item.property.state}
                        </p>
                        <p className="tw-mt-2 tw-text-[11px] tw-leading-relaxed tw-text-ink">
                          Why this matches: {item.reasons.slice(0, 4).join(', ')}.
                        </p>
                        {item.unmet.length > 0 && (
                          <p className="tw-mt-1 tw-text-[11px] tw-text-muted">
                            Unmet preferences: {item.unmet.join(', ')}.
                          </p>
                        )}
                        <Link
                          to={`/property/${item.property.slug}`}
                          className="tw-mt-2 tw-inline-flex tw-items-center tw-gap-1.5 tw-text-xs tw-font-bold tw-text-forest hover:tw-text-clay-deep"
                        >
                          View stay <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}