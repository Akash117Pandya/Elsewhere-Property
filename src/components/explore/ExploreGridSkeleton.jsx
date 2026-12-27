/** Loading placeholders that mirror the Explore property card layout. */
export default function ExploreGridSkeleton({ count = 6 }) {
  return (
    <div
      className="tw-grid tw-grid-cols-1 tw-gap-5 sm:tw-grid-cols-2 lg:tw-gap-6 xl:tw-grid-cols-3"
      role="status"
      aria-label="Loading properties"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="tw-overflow-hidden tw-rounded-[26px] tw-border tw-border-line tw-bg-white tw-shadow-soft"
        >
          <div className="tw-aspect-[4/3] tw-animate-pulse tw-bg-sand" />
          <div className="tw-space-y-3 tw-p-6">
            <div className="tw-flex tw-items-center tw-justify-between tw-gap-4">
              <div className="tw-h-3 tw-w-1/2 tw-animate-pulse tw-rounded-full tw-bg-sand" />
              <div className="tw-h-3 tw-w-12 tw-animate-pulse tw-rounded-full tw-bg-sand" />
            </div>
            <div className="tw-h-5 tw-w-3/4 tw-animate-pulse tw-rounded-full tw-bg-sand" />
            <div className="tw-h-5 tw-w-24 tw-animate-pulse tw-rounded-full tw-bg-sand" />
            <div className="tw-h-3 tw-w-2/3 tw-animate-pulse tw-rounded-full tw-bg-sand" />
            <div className="tw-flex tw-items-center tw-justify-between tw-gap-4 tw-border-t tw-border-line tw-pt-5">
              <div className="tw-h-6 tw-w-24 tw-animate-pulse tw-rounded-full tw-bg-sand" />
              <div className="tw-h-8 tw-w-28 tw-animate-pulse tw-rounded-full tw-bg-sand" />
            </div>
          </div>
        </div>
      ))}
      <span className="tw-sr-only">Loading properties…</span>
    </div>
  );
}
