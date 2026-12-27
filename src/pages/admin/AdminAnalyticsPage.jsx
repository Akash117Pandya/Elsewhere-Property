import { useMemo } from 'react';
import { getAdminProperties } from '../../utils/adminData';
import { getBookingsFromStorage } from '../../utils/adminData';
import { readUsers } from '../../services/authService';

function BarChart({ data, label }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft">
      <p className="tw-mb-3 tw-text-xs tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">{label}</p>
      <div className="tw-flex tw-items-end tw-gap-2 tw-h-40">
        {data.map((d) => (
          <div key={d.label} className="tw-flex tw-flex-1 tw-flex-col tw-items-center tw-gap-1">
            <div
              className="tw-w-full tw-rounded-t-md tw-bg-forest"
              style={{ height: `${(d.value / max) * 100}%`, minHeight: d.value ? '4px' : '0' }}
            />
            <span className="tw-text-[9px] tw-text-muted tw-truncate tw-w-full tw-text-center">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminAnalyticsPage() {
  const properties = getAdminProperties();
  const bookings = getBookingsFromStorage();
  const users = readUsers();

  const byState = useMemo(() => {
    const map = {};
    properties.forEach((p) => { map[p.state] = (map[p.state] || 0) + 1; });
    return Object.entries(map).map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value).slice(0, 8);
  }, [properties]);

  const monthlyBookings = useMemo(() => {
    const map = {};
    bookings.forEach((b) => {
      const key = (b.createdAt || b.checkIn || '').slice(0, 7) || 'unknown';
      map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map).map(([label, value]) => ({ label: label.slice(5) || label, value })).slice(-8);
  }, [bookings]);

  const monthlyRevenue = useMemo(() => {
    const map = {};
    bookings.forEach((b) => {
      const key = (b.createdAt || b.checkIn || '').slice(0, 7) || 'unknown';
      map[key] = (map[key] || 0) + (Number(b.totalAmount) || 0);
    });
    return Object.entries(map).map(([label, value]) => ({ label: label.slice(5) || label, value: Math.round(value / 1000) })).slice(-8);
  }, [bookings]);

  const registrations = useMemo(() => {
    const map = {};
    users.forEach((u) => {
      const key = (u.joinedAt || '').slice(0, 7) || 'unknown';
      map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map).map(([label, value]) => ({ label: label.slice(5) || label, value })).slice(-8);
  }, [users]);

  return (
    <div>
      <div className="tw-mb-6">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">Analytics</p>
        <h1 className="tw-mt-2 tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal">Analytics</h1>
        <p className="tw-mt-1 tw-text-sm tw-text-muted">Based on available demo records. No invented production metrics.</p>
      </div>

      <div className="tw-grid tw-gap-4 md:tw-grid-cols-2">
        <BarChart data={monthlyBookings.length ? monthlyBookings : [{ label: 'n/a', value: 0 }]} label="Monthly bookings" />
        <BarChart data={monthlyRevenue.length ? monthlyRevenue : [{ label: 'n/a', value: 0 }]} label="Revenue (thousands)" />
        <BarChart data={byState.length ? byState : [{ label: 'n/a', value: 0 }]} label="Properties by state" />
        <BarChart data={registrations.length ? registrations : [{ label: 'n/a', value: 0 }]} label="New user registrations" />
      </div>
    </div>
  );
}