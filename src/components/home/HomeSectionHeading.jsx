/** Shared editorial section heading for the Tailwind homepage sections. */
export default function HomeSectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  light = false,
}) {
  const centered = align === 'center';

  return (
    <div
      className={`tw-flex tw-flex-col tw-gap-6 ${
        centered ? 'tw-items-center tw-text-center' : 'md:tw-flex-row md:tw-items-end md:tw-justify-between'
      }`}
    >
      <div className={`tw-max-w-[700px] ${centered ? 'tw-mx-auto' : ''}`}>
        <p
          className={`tw-inline-flex tw-items-center tw-gap-2.5 tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.18em] ${
            light ? 'tw-text-[#BDEBE5]' : 'tw-text-forest'
          }`}
        >
          <span
            className={`tw-h-1.5 tw-w-1.5 tw-rounded-full ${light ? 'tw-bg-aqua' : 'tw-bg-aqua'}`}
            aria-hidden="true"
          />
          {eyebrow}
        </p>
        <h2
          className={`tw-mt-4 tw-font-sans tw-text-[2.15rem] tw-font-semibold tw-leading-[1.05] tw-tracking-[-0.045em] sm:tw-text-[2.75rem] lg:tw-text-[3.15rem] ${
            light ? 'tw-text-cream' : 'tw-text-charcoal'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`tw-mt-4 tw-max-w-[580px] tw-text-[0.98rem] tw-leading-relaxed ${
              centered ? 'tw-mx-auto' : ''
            } ${light ? 'tw-text-cream/70' : 'tw-text-muted'}`}
          >
            {description}
          </p>
        )}
      </div>

      {action && <div className="tw-shrink-0">{action}</div>}
    </div>
  );
}
