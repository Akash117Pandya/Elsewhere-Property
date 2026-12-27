export default function GlassSurface({
  children,
  variant = 'light',
  className = '',
  as: Tag = 'div',
  ...rest
}) {
  const variantClass =
    variant === 'dark'
      ? 'glass-dark'
      : variant === 'strong'
      ? 'glass-strong'
      : 'glass';
  return (
    <Tag className={`${variantClass} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}