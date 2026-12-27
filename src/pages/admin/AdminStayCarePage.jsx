import { useMemo, useState } from 'react';
import { getStayCareTickets } from '../../services/adminService';
import { saveStayCareTickets } from '../../services/adminService';
import { logAudit } from '../../services/adminService';

export default function AdminStayCarePage() {
  const [refresh, setRefresh] = useState(0);
  const [statusFilter, setStatusFilter] = useState('all');
  const tickets = getStayCareTickets();

  const filtered = useMemo(() => {
    return tickets.filter((t) => statusFilter === 'all' || t.status === statusFilter);
  }, [tickets, statusFilter, refresh]);

  const updateStatus = (id, status) => {
    const next = tickets.map((t) => (t.id === id ? { ...t, status } : t));
    saveStayCareTickets(next);
    logAudit(`staycare.${status.toLowerCase()}`, id, {});
    setRefresh((r) => r + 1);
  };

  return (
    <div>
      <div className="tw-mb-6">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">StayCare</p>
        <h1 className="tw-mt-2 tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal">Support tickets</h1>
      </div>

      <div className="tw-mb-4">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="tw-rounded-xl tw-border tw-border-line tw-bg-white tw-px-3 tw-py-2.5 tw-text-sm">
          <option value="all">All statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      <div className="tw-overflow-x-auto tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-shadow-soft">
        <table className="tw-w-full tw-text-sm">
          <thead className="tw-bg-shell tw-text-left tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
            <tr>
              <th className="tw-px-4 tw-py-3">ID</th>
              <th className="tw-px-4 tw-py-3">Guest</th>
              <th className="tw-px-4 tw-py-3">Subject</th>
              <th className="tw-px-4 tw-py-3">Status</th>
              <th className="tw-px-4 tw-py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id} className="tw-border-t tw-border-line">
                <td className="tw-px-4 tw-py-3 tw-font-semibold tw-text-charcoal">{t.id}</td>
                <td className="tw-px-4 tw-py-3 tw-text-muted">{t.guestName || t.guestEmail || '—'}</td>
                <td className="tw-px-4 tw-py-3">{t.subject || t.message || '—'}</td>
                <td className="tw-px-4 tw-py-3">
                  <span className="tw-rounded-full tw-bg-shell tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-text-charcoal">{t.status || 'Open'}</span>
                </td>
                <td className="tw-px-4 tw-py-3">
                  <div className="tw-flex tw-flex-wrap tw-gap-1.5">
                    <button onClick={() => updateStatus(t.id, 'In Progress')} className="tw-rounded-lg tw-border tw-border-line tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-bold tw-text-muted">In progress</button>
                    <button onClick={() => updateStatus(t.id, 'Resolved')} className="tw-rounded-lg tw-bg-forest tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-bold tw-text-white">Resolve</button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={5} className="tw-px-4 tw-py-6 tw-text-center tw-text-muted">No tickets found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}