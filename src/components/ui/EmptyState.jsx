export default function EmptyState({ icon: Icon, eyebrow, title, text, action, className = '' }) {
  return (
    <div className={`empty-state ${className}`}>
      {Icon && (
        <span className="empty-state__icon" aria-hidden="true">
          <Icon size={26} strokeWidth={1.7} />
        </span>
      )}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="empty-state__title">{title}</h2>
      {text && <p className="empty-state__text">{text}</p>}
      {action && <div className="empty-state__action">{action}</div>}
    </div>
  );
}
