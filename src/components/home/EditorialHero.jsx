import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const COLLECTIONS = [
  {
    letter: 'S',
    name: 'Signature Stays',
    title: 'Signature Stays',
    copy: 'Thoughtfully selected stays.\nDistinctive places.\nExperiences worth remembering.',
    image: 'images/properties/p01-1.jpg',
    details: [
      ['COLLECTION', 'INDIA'],
      ['PROPERTIES', 'CURATED'],
      ['CATEGORY', 'SIGNATURE'],
    ],
    to: '/explore?collection=Signature',
  },
  {
    letter: 'T',
    name: 'Tropical Escapes',
    title: 'Tropical Escapes',
    copy: 'Sun-warmed courtyards.\nSalt air mornings.\nSlow, luminous days.',
    image: 'images/properties/p20-1.jpg',
    details: [
      ['COLLECTION', 'INDIA'],
      ['PROPERTIES', 'CURATED'],
      ['CATEGORY', 'TROPICAL'],
    ],
    to: '/explore?collection=Beach',
  },
  {
    letter: 'A',
    name: 'Architectural Retreats',
    title: 'Architectural Retreats',
    copy: 'Spaces shaped by light.\nForm, material and calm.\nHomes worth studying.',
    image: 'images/properties/p04-1.jpg',
    details: [
      ['COLLECTION', 'INDIA'],
      ['PROPERTIES', 'CURATED'],
      ['CATEGORY', 'ARCHITECTURAL'],
    ],
    to: '/explore?type=Heritage%20Home',
  },
  {
    letter: 'Y',
    name: 'Your Private Villas',
    title: 'Your Private Villas',
    copy: 'Secluded pools.\nPrivate terraces.\nRoom to gather or retreat.',
    image: 'images/properties/p12-1.jpg',
    details: [
      ['COLLECTION', 'INDIA'],
      ['PROPERTIES', 'CURATED'],
      ['CATEGORY', 'VILLAS'],
    ],
    to: '/explore?type=Villa',
  },
  {
    letter: 'S',
    name: 'Scenic Hideaways',
    title: 'Scenic Hideaways',
    copy: 'Quiet ridges.\nMist and pine.\nFar from the crowds.',
    image: 'images/properties/p07-1.jpg',
    details: [
      ['COLLECTION', 'INDIA'],
      ['PROPERTIES', 'CURATED'],
      ['CATEGORY', 'SCENIC'],
    ],
    to: '/explore?type=Cottage',
  },
];

export default function EditorialHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const select = (index) => {
    if (index === activeIndex || isTransitioning) return;
    setLeavingIndex(activeIndex);
    setActiveIndex(index);
    setIsTransitioning(true);
    window.setTimeout(() => {
      setLeavingIndex(null);
      setIsTransitioning(false);
    }, 900);
  };

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'ArrowRight') select((activeIndex + 1) % COLLECTIONS.length);
      if (event.key === 'ArrowLeft')
        select((activeIndex - 1 + COLLECTIONS.length) % COLLECTIONS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, isTransitioning]);

  const active = COLLECTIONS[activeIndex];

  return (
    <section
      className="tw-relative tw-overflow-hidden tw-bg-deep-teal"
      style={{ marginTop: 'calc(-1 * (var(--nav-h, 76px) + 12px))', minHeight: 'calc(100svh + var(--nav-h, 76px) + 12px)' }}
      aria-label="Find a stay"
    >
      {/* Background image layers */}
      <div className="tw-absolute tw-inset-0" aria-hidden="true">
        {leavingIndex !== null && (
          <img
            src={COLLECTIONS[leavingIndex].image}
            alt=""
            className="tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover tw-opacity-100 tw-scale-105 tw-transition-all tw-duration-[900ms] tw-ease-out"
            style={{ opacity: 0 }}
          />
        )}
        <img
          src={active.image}
          alt=""
          fetchPriority="high"
          className="tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover tw-transition-transform tw-duration-[1200ms] tw-ease-out"
          style={{ transform: isTransitioning ? 'scale(1.06)' : 'scale(1.02)' }}
        />
      </div>

      {/* Cinematic overlays */}
      <div
        className="tw-absolute tw-inset-0"
        style={{
          background:
            'linear-gradient(110deg, rgba(35,59,59,0.92) 0%, rgba(35,59,59,0.70) 32%, rgba(8,126,131,0.22) 62%, rgba(8,126,131,0.08) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-deep-teal/80 tw-via-transparent tw-to-deep-teal/25"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="tw-relative tw-z-10 tw-flex tw-min-h-[100svh] tw-flex-col tw-px-5 tw-pt-28 sm:tw-px-10 lg:tw-px-16">
        <div className="tw-grid tw-flex-1 tw-grid-cols-1 tw-gap-10 lg:tw-grid-cols-[1.1fr_0.9fr] lg:tw-items-center">
          {/* Left headline */}
          <div className="tw-max-w-[720px] tw-self-center">
            <h1 className="tw-font-sans tw-text-[3rem] tw-font-semibold tw-leading-[0.95] tw-tracking-[-0.055em] tw-text-cream sm:tw-text-7xl lg:tw-text-[6.5rem] xl:tw-text-[7.5rem]">
              Find a place that feels like{' '}
              <span className="tw-font-serif tw-text-[1.06em] tw-font-normal tw-italic tw-tracking-[-0.02em] tw-text-[#F3D4BD]">
                yours.
              </span>
            </h1>
            <p className="tw-mt-4 tw-font-mono tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.22em] tw-text-cream/55">
              Find Your Place Elsewhere.
            </p>
            <p className="tw-mt-4 tw-max-w-[520px] tw-text-base tw-leading-relaxed tw-text-cream/75 sm:tw-text-lg">
              From Rajasthan’s heritage courtyards to Kerala’s quiet backwaters, discover stays worth travelling for.
            </p>
          </div>

          {/* Right property details */}
          <div className="tw-self-center lg:tw-justify-self-end lg:tw-max-w-[360px]">
            <p className="tw-text-base tw-leading-relaxed tw-text-cream/85 sm:tw-text-lg">
              {active.copy.split('\n').map((line, i) => (
                <span key={i} className="tw-block">
                  {line}
                </span>
              ))}
            </p>
            <dl className="tw-mt-8 tw-space-y-2">
              {active.details.map(([k, v]) => (
                <div key={k} className="tw-flex tw-items-baseline tw-gap-4">
                  <dt className="tw-min-w-[110px] tw-font-mono tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-cream/60">
                    {k}
                  </dt>
                  <dd className="tw-font-mono tw-text-[11px] tw-font-semibold tw-tracking-[0.12em] tw-text-cream">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              to={active.to}
              className="tw-mt-8 tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-font-bold tw-text-cream tw-transition-all tw-duration-300 hover:tw-gap-3"
            >
              Explore Collection
              <ArrowRight size={16} aria-hidden="true" className="tw-transition-transform tw-duration-300 group-hover:tw-translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Bottom STAYS selector */}
        <div className="tw-pb-6 sm:tw-pb-8">
          <div className="tw-flex tw-gap-2 tw-overflow-x-auto tw-pb-2 sm:tw-gap-3 lg:tw-gap-4">
            {COLLECTIONS.map((collection, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={`${collection.letter}-${index}`}
                  type="button"
                  onClick={() => select(index)}
                  aria-pressed={isActive}
                  aria-label={`Show ${collection.name}`}
                  className={`tw-group tw-relative tw-flex tw-min-w-[72px] tw-flex-1 tw-flex-col tw-items-center tw-justify-end tw-overflow-hidden tw-rounded-2xl tw-border tw-bg-deep-teal/40 tw-p-3 tw-backdrop-blur-md tw-transition-all tw-duration-300 hover:tw-bg-deep-teal/60 sm:tw-min-w-[90px] sm:tw-rounded-3xl sm:tw-p-4 ${
                    isActive
                      ? 'tw-border-aqua tw-shadow-[0_0_0_1px_#35BFC0]'
                      : 'tw-border-white/15'
                  }`}
                  style={{ minHeight: 'clamp(90px, 14vh, 150px)' }}
                >
                  <span
                    aria-hidden="true"
                    className="tw-pointer-events-none tw-absolute tw-inset-0 tw-bg-cover tw-bg-center tw-opacity-30 tw-transition-opacity tw-duration-500 group-hover:tw-opacity-40"
                    style={{ backgroundImage: `url(${collection.image})` }}
                  />
                  <span
                    className={`tw-relative tw-font-sans tw-text-[clamp(2.5rem,6vw,5rem)] tw-font-bold tw-leading-none tw-tracking-[-0.04em] tw-transition-colors tw-duration-300 ${
                      isActive ? 'tw-text-aqua' : 'tw-text-cream/70'
                    }`}
                    style={{ mixBlendMode: 'screen' }}
                  >
                    {collection.letter}
                  </span>
                  <span className="tw-relative tw-mt-2 tw-font-mono tw-text-[9px] tw-font-bold tw-uppercase tw-tracking-[0.16em] tw-text-cream/60 sm:tw-text-[10px]">
                    {collection.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}