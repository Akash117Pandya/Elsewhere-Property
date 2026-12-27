import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { getAdminProperties } from '../../utils/adminData';
import { logAudit, savePropertyOverrides } from '../../services/adminService';
import { getPropertyOverrides } from '../../services/adminService';

export default function AdminPropertiesPage() {
  const [query, setQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');
  const [refresh, setRefresh] = useState(0);

  const properties = getAdminProperties();
  const states = [...new Set(properties.map((p) => p.state).filter(Boolean))];
  const cities = [...new Set(properties.filter((p) => stateFilter === 'all' || p.state === stateFilter).map((p) => p.city).filter(Boolean))];

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (stateFilter !== 'all' && p.state !== stateFilter) return false;
      if (cityFilter !== 'all' && p.city !== cityFilter) return false;
      if (query && !`${p.title} ${p.city} ${p.state} ${p.id}`.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [properties, query, stateFilter, cityFilter, refresh]);

  const updateStatus = (id, status, reason) => {
    const overrides = getPropertyOverrides();
    overrides[id] = { ...(overrides[id] || {}), status, reason, updatedAt: new Date().toISOString() };
    savePropertyOverrides(overrides);
    logAudit(`property.${status.toLowerCase().replace(/\s+/g, '_')}`, id, { status, reason });
    setRefresh((r) => r + 1);
  };

  return (
    <div>
      <div className="tw-mb-6">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">Properties</p>
        <h1 className="tw-mt-2 tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal">Property management</h1>
        <p className="tw-mt-1 tw-text-sm tw-text-muted">Review, approve, reject, or suspend listings.</p>
      </div>

      <div className="tw-mb-4 tw-flex tw-flex-wrap tw-gap-3">
        <div className="tw-relative tw-flex-1 tw-min-w-[200px]">
          <Search size={15} className="tw-absolute tw-left-3 tw-top-1/2 tw--translate-y-1/2 tw-text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search properties…"
            className="tw-w-full tw-rounded-xl tw-border tw-border-line tw-bg-white tw-py-2.5 tw-pl-9 tw-pr-3 tw-text-sm"
          />
        </div>
        <select value={stateFilter} onChange={(e) => { setStateFilter(e.target.value); setCityFilter('all'); }} className="tw-rounded-xl tw-border tw-border-line tw-bg-white tw-px-3 tw-py-2.5 tw-text-sm">
          <option value="all">All states</option>
          {states.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} className="tw-rounded-xl tw-border tw-border-line tw-bg-white tw-px-3 tw-py-2.5 tw-text-sm">
          <option value="all">All cities</option>
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="tw-overflow-x-auto tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-shadow-soft">
        <table className="tw-w-full tw-text-sm">
          <thead className="tw-bg-shell tw-text-left tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
            <tr>
              <th className="tw-px-4 tw-py-3">Property</th>
              <th className="tw-px-4 tw-py-3">Location</th>
              <th className="tw-px-4 tw-py-3">Price</th>
              <th className="tw-px-4 tw-py-3">Status</th>
              <th className="tw-px-4 tw-py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="tw-border-t tw-border-line">
                <td className="tw-px-4 tw-py-3">
                  <p className="tw-font-semibold tw-text-charcoal">{p.title}</p>
                  <p className="tw-text-[11px] tw-text-muted">{p.id} · {p.propertyType || p.type}</p>
                </td>
                <td className="tw-px-4 tw-py-3 tw-text-muted">{p.city}, {p.state}</td>
                <td className="tw-px-4 tw-py-3 tw-font-semibold">₹{Number(p.pricePerNight || p.price).toLocaleString('en-IN')}</td>
                <td className="tw-px-4 tw-py-3">
                  <span className="tw-rounded-full tw-bg-shell tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-text-charcoal">{p.status}</span>
                </td>
                <td className="tw-px-4 tw-py-3">
                  <div className="tw-flex tw-flex-wrap tw-gap-1.5">
                    <button onClick={() => updateStatus(p.id, 'Published', 'Approved by admin')} className="tw-rounded-lg tw-bg-forest tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-bold tw-text-white">Approve</button>
                    <button onClick={() => updateStatus(p.id, 'Rejected', 'Rejected by admin')} className="tw-rounded-lg tw-bg-danger tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-bold tw-text-white">Reject</button>
                    <button onClick={() => updateStatus(p.id, 'Suspended', 'Suspended by admin')} className="tw-rounded-lg tw-border tw-border-line tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-bold tw-text-muted">Suspend</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="tw-p-6 tw-text-center tw-text-sm tw-text-muted">No properties match.</p>
        )}
      </div>
    </div>
  );
}