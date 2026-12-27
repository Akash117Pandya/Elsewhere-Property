const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

/** Format a number as Indian rupees, e.g. 18500 -> "₹18,500". */
export const formatINR = (value) => `₹${inr.format(Math.round(Number(value) || 0))}`;

/** Initials for an avatar, e.g. "Rohan & Kavya" -> "RK". */
export const initialsOf = (name = '') =>
  name
    .split(/\s+/)
    .filter((part) => /^[A-Za-z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'S';

export const pluralize = (count, singular, plural = `${singular}s`) =>
  `${count} ${count === 1 ? singular : plural}`;

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
