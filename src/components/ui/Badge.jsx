export default function Badge({ children, variant = 'sand', className = '', ...rest }) {
  return (
    <span className={`badge badge--${variant} ${className}`} {...rest}>
      {children}
    </span>
  );
}
