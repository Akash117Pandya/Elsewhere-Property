import { getAuditLog } from '../../services/adminService';

export default function AdminSettingsPage() {
  const log = getAuditLog();

  return (
    <div>
      <div className="tw-mb-6">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">Settings</p>
        <h1 className="tw-mt-2 tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal">Admin settings</h1>
      </div>

      <div className="tw-mb-6 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft">
        <h2 className="tw-font-sans tw-text-lg tw-font-semibold tw-text-charcoal">Session</h2>
        <p className="tw-mt-2 tw-text-sm tw-text-muted">
          Admin sessions expire after 30 minutes of inactivity. Logout clears the session.
        </p>
      </div>

      <div className="tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft">
        <h2 className="tw-font-sans tw-text-lg tw-font-semibold tw-text-charcoal">Audit log</h2>
        <ul className="tw-mt-4 tw-space-y-2 tw-text-xs">
          {log.length === 0 && <li className="tw-text-muted">No actions recorded.</li>}
          {log.map((e) => (
            <li key={e.id} className="tw-flex tw-justify-between tw-gap-2 tw-border-b tw-border-line tw-pb-2">
              <span className="tw-font-semibold tw-text-charcoal">{e.action}</span>
              <span className="tw-text-muted">{new Date(e.timestamp).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}