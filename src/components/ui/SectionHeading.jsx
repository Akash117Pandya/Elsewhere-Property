export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className = '',
  as: Heading = 'h2',
}) {
  return (
    <div className={`section-heading section-heading--${align} ${className}`}>
      <div className="section-heading__text">
        {eyebrow && (
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <Heading className="section-heading__title">{title}</Heading>
        {description && <p className="section-heading__desc">{description}</p>}
      </div>
      {action && <div className="section-heading__action">{action}</div>}
    </div>
  );
}
