import { useMemo, useState } from 'react';
import { getBookingsFromStorage } from '../../utils/adminData';

export default function AdminBookingsPage() {
  const [query, setQuery] = useState('');
  const bookings = getBookingsFromStorage();

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      if (!query) return true;
      return `${b.bookingId} ${b.title} ${b.guestDetails?.fullName} ${b.hostName}`.toLowerCase().includes(query.toLowerCase());
    });
  }, [bookings, query]);

  return (
    <div>
      <div className="tw-mb-6">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">Bookings</p>
        <h1 className="tw-mt-2 tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal">Booking management</h1>
      </div>

      <div className="tw-mb-4 tw-relative tw-max-w-md">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search bookings…"
          className="tw-w-full tw-rounded-xl tw-border tw-border-line tw-bg-white tw-py-2.5 tw-px-3 tw-text-sm"
        />
      </div>

      <div className="tw-overflow-x-auto tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-shadow-soft">
        <table className="tw-w-full tw-text-sm">
          <thead className="tw-bg-shell tw-text-left tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
            <tr>
              <th className="tw-px-4 tw-py-3">Reference</th>
              <th className="tw-px-4 tw-py-3">Guest</th>
              <th className="tw-px-4 tw-py-3">Property</th>
              <th className="tw-px-4 tw-py-3">Dates</th>
              <th className="tw-px-4 tw-py-3">Amount</th>
              <th className="tw-px-4 tw-py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b.bookingId} className="tw-border-t tw-border-line">
                <td className="tw-px-4 tw-py-3 tw-font-semibold tw-text-charcoal">{b.bookingId}</td>
                <td className="tw-px-4 tw-py-3 tw-text-muted">{b.guestDetails?.fullName || b.guestName || '—'}</td>
                <td className="tw-px-4 tw-py-3">{b.title}</td>
                <td className="tw-px-4 tw-py-3 tw-text-muted">{b.checkIn} → {b.checkOut}</td>
                <td className="tw-px-4 tw-py-3 tw-font-semibold">₹{Number(b.totalAmount || 0).toLocaleString('en-IN')}</td>
                <td className="tw-px-4 tw-py-3">
                  <span className="tw-rounded-full tw-bg-shell tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-text-charcoal">{b.status || 'Confirmed'}</span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="tw-px-4 tw-py-6 tw-text-center tw-text-muted">No bookings found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}