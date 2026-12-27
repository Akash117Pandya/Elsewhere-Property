import { useMemo, useState } from 'react';
import { getAdminUsers } from '../../utils/adminData';
import { getAllProperties } from '../../utils/adminProperties';

export default function AdminHostsPage() {
  const [query, setQuery] = useState('');
  const hosts = getAdminUsers().filter((u) => u.role === 'host');
  const properties = getAllProperties();

  const filtered = useMemo(() => {
    return hosts.filter((h) => {
      if (!query) return true;
      return `${h.name} ${h.email}`.toLowerCase().includes(query.toLowerCase());
    });
  }, [hosts, query]);

  return (
    <div>
      <div className="tw-mb-6">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">Hosts</p>
        <h1 className="tw-mt-2 tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal">Host management</h1>
      </div>

      <div className="tw-overflow-x-auto tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-shadow-soft">
        <table className="tw-w-full tw-text-sm">
          <thead className="tw-bg-shell tw-text-left tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
            <tr>
              <th className="tw-px-4 tw-py-3">Host</th>
              <th className="tw-px-4 tw-py-3">Email</th>
              <th className="tw-px-4 tw-py-3">Properties</th>
              <th className="tw-px-4 tw-py-3">Joined</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((h) => {
              const count = properties.filter((p) => p.ownerEmail === h.email || p.ownerUserId === h.email || p.host?.name === h.name).length;
              return (
                <tr key={h.email} className="tw-border-t tw-border-line">
                  <td className="tw-px-4 tw-py-3 tw-font-semibold tw-text-charcoal">{h.name}</td>
                  <td className="tw-px-4 tw-py-3 tw-text-muted">{h.email}</td>
                  <td className="tw-px-4 tw-py-3">{count}</td>
                  <td className="tw-px-4 tw-py-3 tw-text-muted">{h.joinedAt ? new Date(h.joinedAt).toLocaleDateString() : '—'}</td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={4} className="tw-px-4 tw-py-6 tw-text-center tw-text-muted">No hosts found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}