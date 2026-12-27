import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { usePropertyCatalog } from '../../context/PropertyCatalogContext';

const LETTERS = ['V', 'I', 'L', 'L', 'A'];

function formatPrice(value) {
  const amount = Number(value) || 0;
  return `₹${amount.toLocaleString('en-IN')}`;
}

function shortDescription(property) {
  if (!property) return '';
  if (property.tagline) return property.tagline;
  if (Array.isArray(property.description) && property.description.length) {
    return property.description[0];
  }
  return '';
}

export default function ArchitecturalShowcase() {
  const { properties } = usePropertyCatalog();

  const featured = (properties || [])
    .filter((property) => property.featuredRank)
    .sort((a, b) => (a.featuredRank || 99) - (b.featuredRank || 99))
    .slice(0, 5);

  const items = featured.length >= 5
    ? featured
    : (properties || []).slice(0, 5);

  const [activeIndex, setActiveIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const select = (index) => {
    if (index === activeIndex || isTransitioning) return;
    setLeavingIndex(activeIndex);
    setActiveIndex(index);
    setIsTransitioning(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setLeavingIndex(null);
      setIsTransitioning(false);
    }, 900);
  };

  const handleKeyDown = (event, index) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      select(Math.min(items.length - 1, index + 1));
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      select(Math.max(0, index - 1));
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      select(index);
    }
  };

  if (!items.length) return null;

  const active = items[activeIndex];
  const activeImage = active?.images?.[0] || 'images/properties/p01-1.jpg';

  return (
    <section
      className="tw-scope tw-relative tw-min-h-[100svh] tw-overflow-hidden tw-bg-forest-deep"
      aria-label="Architectural property showcase"
    >
      {/* Background image layers */}
      <div className="tw-absolute tw-inset-0" aria-hidden="true">
        <img
          src={activeImage}
          alt=""
          className="tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover tw-transition-transform tw-duration-[1200ms] tw-ease-out"
          style={{ transform: isTransitioning ? 'scale(1.06)' : 'scale(1.02)' }}
        />
        {leavingIndex !== null && (
          <img
            src={items[leavingIndex]?.images?.[0] || activeImage}
            alt=""
            className="tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover tw-transition-opacity tw-duration-[900ms] tw-ease-out"
            style={{ opacity: isTransitioning ? 0 : 1, transform: 'scale(1.06)' }}
          />
        )}
        {/* Dark edge gradients / vignette */}
        <div
          className="tw-absolute tw-inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(8,22,17,0.15) 0%, rgba(8,22,17,0.55) 75%, rgba(8,22,17,0.85) 100%)',
          }}
        />
        <div
          className="tw-absolute tw-inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(8,22,17,0.78) 0%, rgba(8,22,17,0.4) 35%, rgba(8,22,17,0.18) 60%, rgba(8,22,17,0.55) 100%)',
          }}
        />
        <div className="tw-absolute tw-inset-x-0 tw-bottom-0 tw-h-40 tw-bg-gradient-to-t tw-from-forest-deep tw-to-transparent" />
      </div>

      {/* Content */}
      <div className="tw-relative tw-z-10 tw-flex tw-min-h-[100svh] tw-flex-col tw-justify-between tw-px-5 tw-py-28 sm:tw-px-10 lg:tw-px-16">
        {/* Right-side information panel */}
        <div className="tw-flex tw-flex-1 tw-items-center tw-justify-end">
          <aside
            className="glass-dark tw-w-full tw-max-w-[360px] tw-rounded-[22px] tw-p-6 sm:tw-p-7"
            aria-live="polite"
          >
            <p className="tw-font-mono tw-text-[10px] tw-font-medium tw-uppercase tw-tracking-[0.22em] tw-text-muted-sand/90">
              {active?.type || 'Property'}
            </p>
            <h2 className="tw-mt-3 tw-font-sans tw-text-[2rem] tw-font-semibold tw-leading-[1.05] tw-tracking-[-0.04em] tw-text-cream sm:tw-text-[2.4rem]">
              {active?.title}
            </h2>
            <p className="tw-mt-2 tw-font-mono tw-text-[11px] tw-uppercase tw-tracking-[0.18em] tw-text-cream/60">
              {active?.city}, {active?.state}
            </p>
            <p className="tw-mt-4 tw-text-sm tw-leading-relaxed tw-text-cream/75">
              {shortDescription(active)}
            </p>
            <div className="tw-mt-6 tw-flex tw-items-end tw-justify-between tw-gap-4">
              <div>
                <p className="tw-font-mono tw-text-[10px] tw-uppercase tw-tracking-[0.18em] tw-text-cream/50">
                  From
                </p>
                <p className="tw-font-sans tw-text-2xl tw-font-semibold tw-tracking-[-0.03em] tw-text-cream tabular">
                  {formatPrice(active?.pricePerNight ?? active?.price)}
                  <span className="tw-ml-1 tw-text-sm tw-font-medium tw-text-cream/60">/ night</span>
                </p>
              </div>
              <Link
                to={`/property/${active?.slug}`}
                className="tw-inline-flex tw-items-center tw-gap-1.5 tw-text-sm tw-font-bold tw-text-aqua tw-transition-all tw-duration-300 hover:tw-gap-2.5"
              >
                Discover this stay <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>

        {/* Bottom letter-block selector */}
        <div className="tw-mt-8">
          <div
            role="tablist"
            aria-label="Featured property selector"
            className="tw-flex tw-gap-2 tw-overflow-x-auto tw-pb-2 sm:tw-gap-3 lg:tw-gap-4"
            style={{ scrollbarWidth: 'none' }}
          >
            {items.map((property, index) => {
              const isActive = index === activeIndex;
              const letter = LETTERS[index] || property?.title?.charAt(0)?.toUpperCase() || 'A';
              return (
                <button
                  key={property.id || index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${property.title}`}
                  tabIndex={0}
                  onClick={() => select(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={`tw-group tw-relative tw-flex tw-min-w-[110px] tw-flex-1 tw-basis-0 tw-aspect-[3/4] tw-items-center tw-justify-center tw-overflow-hidden tw-rounded-[18px] tw-border tw-transition-all tw-duration-500 focus:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-aqua ${
                    isActive
                      ? 'tw-border-aqua/60 tw-shadow-deep tw-scale-[1.02]'
                      : 'tw-border-white/10 hover:tw-border-white/30'
                  }`}
                  style={{ maxWidth: '220px' }}
                >
                  <img
                    src={property?.images?.[0] || activeImage}
                    alt=""
                    className={`tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover tw-transition-all tw-duration-500 ${
                      isActive ? 'tw-scale-105 tw-opacity-100' : 'tw-scale-100 tw-opacity-40 group-hover:tw-opacity-60'
                    }`}
                  />
                  <div
                    className={`tw-absolute tw-inset-0 tw-transition-opacity tw-duration-500 ${
                      isActive ? 'tw-bg-forest-deep/35' : 'tw-bg-forest-deep/70 group-hover:tw-bg-forest-deep/60'
                    }`}
                  />
                  <span
                    className={`tw-relative tw-font-sans tw-font-black tw-leading-none tw-tracking-[-0.08em] tw-transition-all tw-duration-500 ${
                      isActive
                        ? 'tw-text-cream tw-text-[5rem] sm:tw-text-[6rem] lg:tw-text-[7rem]'
                        : 'tw-text-transparent tw-text-[4.5rem] sm:tw-text-[5.5rem] lg:tw-text-[6.5rem]'
                    }`}
                    style={
                      isActive
                        ? { textShadow: '0 8px 30px rgba(0,0,0,0.45)' }
                        : { WebkitTextStroke: '1.5px rgba(255,255,255,0.35)' }
                    }
                  >
                    {letter}
                  </span>
                  {isActive && (
                    <span className="tw-absolute tw-bottom-3 tw-left-1/2 tw-h-1 tw-w-10 tw--translate-x-1/2 tw-rounded-full tw-bg-aqua" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
