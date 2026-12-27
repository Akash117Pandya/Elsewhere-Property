// Date helpers. All dates are treated as local calendar days (YYYY-MM-DD strings).

export const toISODate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const parseISODate = (iso) => {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const date = new Date(`${iso}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const todayISO = () => toISODate(new Date());

export const addDays = (iso, days) => {
  const date = parseISODate(iso);
  if (!date) return '';
  date.setDate(date.getDate() + days);
  return toISODate(date);
};

export const nightsBetween = (checkIn, checkOut) => {
  const start = parseISODate(checkIn);
  const end = parseISODate(checkOut);
  if (!start || !end) return 0;
  return Math.round((end - start) / 86_400_000);
};

export const isValidStayRange = (checkIn, checkOut) =>
  Boolean(parseISODate(checkIn) && parseISODate(checkOut) && nightsBetween(checkIn, checkOut) > 0);

const shortFormatter = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' });
const fullFormatter = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export const formatShortDate = (iso) => {
  const date = parseISODate(iso);
  return date ? shortFormatter.format(date) : '';
};

export const formatFullDate = (iso) => {
  const date = parseISODate(iso);
  return date ? fullFormatter.format(date) : '';
};

/** "24 – 28 Dec 2026" or "28 Dec 2026 – 2 Jan 2027". */
export const formatDateRange = (checkIn, checkOut) => {
  const start = parseISODate(checkIn);
  const end = parseISODate(checkOut);
  if (!start || !end) return '';
  const sameYear = start.getFullYear() === end.getFullYear();
  const sameMonth = sameYear && start.getMonth() === end.getMonth();
  if (sameMonth) {
    const monthYear = new Intl.DateTimeFormat('en-IN', { month: 'short', year: 'numeric' }).format(start);
    return `${start.getDate()} – ${end.getDate()} ${monthYear}`;
  }
  return `${fullFormatter.format(start)} – ${fullFormatter.format(end)}`;
};

export const formatTimestamp = (iso) => {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(date);
};

export const isPastDate = (iso) => {
  const date = parseISODate(iso);
  if (!date) return false;
  const today = parseISODate(todayISO());
  return date < today;
};
