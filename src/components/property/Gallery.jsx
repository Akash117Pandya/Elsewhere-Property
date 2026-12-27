import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';

const CONTROL =
  'tw-grid tw-h-11 tw-w-11 tw-place-items-center tw-rounded-full tw-border tw-border-white/20 tw-bg-white/10 tw-text-white tw-backdrop-blur-md tw-transition-colors hover:tw-bg-white hover:tw-text-forest-deep focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-white sm:tw-h-12 sm:tw-w-12';

/**
 * Premium photo gallery: one large image, four supporting images and a
 * full-screen viewer with next, previous, close and a live image counter.
 */
export default function Gallery({ images = [], title = 'Stay' }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const closeRef = useRef(null);
  const total = images.length;
  useLockBodyScroll(open);

  const showPhoto = (photoIndex) => {
    setIndex(((photoIndex % total) + total) % total);
    setOpen(true);
  };

  const close = () => setOpen(false);
  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key === 'ArrowRight') setIndex((i) => (i + 1) % total);
      if (event.key === 'ArrowLeft') setIndex((i) => (i - 1 + total) % total);
    };
    document.addEventListener('keydown', onKeyDown);
    const timer = window.setTimeout(() => closeRef.current?.focus(), 40);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(timer);
    };
  }, [open, total]);

  if (!total) return null;

  const supporting = images.slice(1, 5);

  return (
    <>
      <div className="tw-relative">
        <div className="tw-grid tw-grid-cols-2 tw-gap-2.5 sm:tw-gap-3 lg:tw-h-[540px] lg:tw-grid-cols-4 lg:tw-grid-rows-2">
          <button
            type="button"
            onClick={() => showPhoto(0)}
            aria-label={`Open photo 1 of ${total}`}
            className="tw-group tw-relative tw-col-span-2 tw-row-span-2 tw-aspect-[4/3] tw-overflow-hidden tw-rounded-[22px] tw-bg-sand focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-forest sm:tw-rounded-[28px] lg:tw-aspect-auto lg:tw-h-full"
          >
            <img
              src={images[0]}
              alt={`${title} — main photo`}
              loading="eager"
              decoding="async"
              className="tw-h-full tw-w-full tw-object-cover tw-transition-transform tw-duration-700 tw-ease-out group-hover:tw-scale-[1.04]"
            />
            <span
              className="tw-pointer-events-none tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-[#071b14]/25 tw-to-transparent tw-opacity-0 tw-transition-opacity tw-duration-300 group-hover:tw-opacity-100"
              aria-hidden="true"
            />
          </button>

          {supporting.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => showPhoto(i + 1)}
              aria-label={`Open photo ${i + 2} of ${total}`}
              className="tw-group tw-relative tw-aspect-[4/3] tw-overflow-hidden tw-rounded-[16px] tw-bg-sand focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-forest sm:tw-rounded-[20px] lg:tw-aspect-auto lg:tw-h-full"
            >
              <img
                src={src}
                alt={`${title} — photo ${i + 2}`}
                loading="lazy"
                decoding="async"
                className="tw-h-full tw-w-full tw-object-cover tw-transition-transform tw-duration-700 tw-ease-out group-hover:tw-scale-[1.05]"
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => showPhoto(0)}
          className="tw-absolute tw-bottom-4 tw-right-4 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-white/60 tw-bg-cream/95 tw-px-4 tw-py-2.5 tw-text-xs tw-font-bold tw-text-charcoal tw-shadow-soft tw-backdrop-blur-md tw-transition-all tw-duration-300 hover:tw-bg-white sm:tw-bottom-5 sm:tw-right-5"
        >
          <Images size={15} aria-hidden="true" />
          View All Photos ({total})
        </button>
      </div>

      {open &&
        createPortal(
          <div
            className="tw-scope tw-fixed tw-inset-0 tw-z-[1200] tw-flex tw-flex-col tw-bg-[#07130f]/95 tw-font-sans tw-text-white"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} photo gallery`}
          >
            <div className="tw-flex tw-items-center tw-justify-between tw-gap-4 tw-px-4 tw-py-4 sm:tw-px-6">
              <div className="tw-min-w-0">
                <p className="tw-truncate tw-text-sm tw-font-semibold tw-text-white">{title}</p>
                <p className="tw-mt-0.5 tw-text-xs tw-text-white/55">Photo gallery</p>
              </div>
              <div className="tw-flex tw-items-center tw-gap-3">
                <span
                  className="tw-rounded-full tw-border tw-border-white/15 tw-bg-white/10 tw-px-3.5 tw-py-1.5 tw-text-xs tw-font-semibold tw-text-white/85"
                  aria-live="polite"
                >
                  {index + 1} / {total}
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close gallery"
                  className="tw-grid tw-h-10 tw-w-10 tw-place-items-center tw-rounded-full tw-border tw-border-white/20 tw-bg-white/10 tw-text-white tw-transition-colors hover:tw-bg-white hover:tw-text-forest-deep focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-white"
                >
                  <X size={19} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="tw-relative tw-flex tw-min-h-0 tw-flex-1 tw-items-center tw-justify-center tw-px-4 sm:tw-px-16">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photo"
                className={`${CONTROL} tw-absolute tw-left-3 tw-top-1/2 tw-z-10 -tw-translate-y-1/2 sm:tw-left-6`}
              >
                <ChevronLeft size={24} aria-hidden="true" />
              </button>
              <img
                key={images[index]}
                src={images[index]}
                alt={`${title} — photo ${index + 1}`}
                className="tw-max-h-full tw-max-w-full tw-rounded-[18px] tw-object-contain tw-shadow-deep"
              />
              <button
                type="button"
                onClick={next}
                aria-label="Next photo"
                className={`${CONTROL} tw-absolute tw-right-3 tw-top-1/2 tw-z-10 -tw-translate-y-1/2 sm:tw-right-6`}
              >
                <ChevronRight size={24} aria-hidden="true" />
              </button>
            </div>

            <div className="tw-flex tw-justify-center tw-gap-2 tw-overflow-x-auto tw-px-4 tw-py-4 sm:tw-py-5">
              {images.map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to photo ${i + 1}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={`tw-relative tw-h-14 tw-w-20 tw-shrink-0 tw-overflow-hidden tw-rounded-xl tw-border-2 tw-transition-all ${
                    i === index
                      ? 'tw-border-white tw-opacity-100'
                      : 'tw-border-transparent tw-opacity-50 hover:tw-opacity-80'
                  }`}
                >
                  <img src={src} alt="" className="tw-h-full tw-w-full tw-object-cover" />
                </button>
              ))}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
