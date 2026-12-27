import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { getAdminUsers } from '../../utils/adminData';
import { setAdminUserSuspended } from '../../utils/adminData';
import { logAudit } from '../../services/adminService';

export default function AdminUsersPage() {
  const [query, setQuery] = useState('');
  const [refresh, setRefresh] = useState(0);
  const users = getAdminUsers();

  const filtered = useMemo(() => {
    return users.filter((u) => {
      if (!query) return true;
      return `${u.name} ${u.email} ${u.role} ${u.id}`.toLowerCase().includes(query.toLowerCase());
    });
  }, [users, query, refresh]);

  const toggleSuspend = (email, suspended) => {
    setAdminUserSuspended(email, suspended);
    logAudit(suspended ? 'user.suspended' : 'user.restored', email, {});
    setRefresh((r) => r + 1);
  };

  return (
    <div>
      <div className="tw-mb-6">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">Users</p>
        <h1 className="tw-mt-2 tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal">User management</h1>
      </div>

      <div className="tw-mb-4 tw-relative tw-max-w-md">
        <Search size={15} className="tw-absolute tw-left-3 tw-top-1/2 tw--translate-y-1/2 tw-text-muted" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search users…"
          className="tw-w-full tw-rounded-xl tw-border tw-border-line tw-bg-white tw-py-2.5 tw-pl-9 tw-pr-3 tw-text-sm"
        />
      </div>

      <div className="tw-overflow-x-auto tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-shadow-soft">
        <table className="tw-w-full tw-text-sm">
          <thead className="tw-bg-shell tw-text-left tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
            <tr>
              <th className="tw-px-4 tw-py-3">User</th>
              <th className="tw-px-4 tw-py-3">Role</th>
              <th className="tw-px-4 tw-py-3">Joined</th>
              <th className="tw-px-4 tw-py-3">Status</th>
              <th className="tw-px-4 tw-py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.email} className="tw-border-t tw-border-line">
                <td className="tw-px-4 tw-py-3">
                  <p className="tw-font-semibold tw-text-charcoal">{u.name}</p>
                  <p className="tw-text-[11px] tw-text-muted">{u.email}</p>
                </td>
                <td className="tw-px-4 tw-py-3 tw-capitalize">{u.role}</td>
                <td className="tw-px-4 tw-py-3 tw-text-muted">{u.joinedAt ? new Date(u.joinedAt).toLocaleDateString() : '—'}</td>
                <td className="tw-px-4 tw-py-3">
                  <span className={`tw-rounded-full tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold ${u.suspended ? 'tw-bg-danger/10 tw-text-danger' : 'tw-bg-forest-soft tw-text-forest'}`}>
                    {u.suspended ? 'Suspended' : 'Active'}
                  </span>
                </td>
                <td className="tw-px-4 tw-py-3">
                  <button
                    onClick={() => toggleSuspend(u.email, !u.suspended)}
                    className="tw-rounded-lg tw-border tw-border-line tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-bold tw-text-muted hover:tw-border-forest"
                  >
                    {u.suspended ? 'Restore' : 'Suspend'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}