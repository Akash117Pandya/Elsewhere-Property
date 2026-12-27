import { useState } from 'react';
import { getAdminProperties } from '../../utils/adminData';
import { saveAdminPropertyVerification } from '../../utils/adminData';
import { logAudit } from '../../services/adminService';

export default function AdminStayProofPage() {
  const [refresh, setRefresh] = useState(0);
  const properties = getAdminProperties();

  const update = (id, verification, reason) => {
    saveAdminPropertyVerification(id, verification, reason);
    logAudit(`stayproof.${verification.toLowerCase()}`, id, { reason });
    setRefresh((r) => r + 1);
  };

  return (
    <div>
      <div className="tw-mb-6">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">StayProof</p>
        <h1 className="tw-mt-2 tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal">Verification center</h1>
        <p className="tw-mt-1 tw-text-sm tw-text-muted">Review evidence, approve, reject, or expire verifications. Never auto-verify without evidence.</p>
      </div>

      <div className="tw-overflow-x-auto tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-shadow-soft">
        <table className="tw-w-full tw-text-sm">
          <thead className="tw-bg-shell tw-text-left tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
            <tr>
              <th className="tw-px-4 tw-py-3">Property</th>
              <th className="tw-px-4 tw-py-3">Location</th>
              <th className="tw-px-4 tw-py-3">Verification</th>
              <th className="tw-px-4 tw-py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => (
              <tr key={p.id} className="tw-border-t tw-border-line">
                <td className="tw-px-4 tw-py-3">
                  <p className="tw-font-semibold tw-text-charcoal">{p.title}</p>
                  <p className="tw-text-[11px] tw-text-muted">{p.id}</p>
                </td>
                <td className="tw-px-4 tw-py-3 tw-text-muted">{p.city}, {p.state}</td>
                <td className="tw-px-4 tw-py-3">
                  <span className="tw-rounded-full tw-bg-shell tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-text-charcoal">{p.verificationStatus}</span>
                </td>
                <td className="tw-px-4 tw-py-3">
                  <div className="tw-flex tw-flex-wrap tw-gap-1.5">
                    <button onClick={() => update(p.id, 'Verified', 'Evidence approved')} className="tw-rounded-lg tw-bg-forest tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-bold tw-text-white">Approve</button>
                    <button onClick={() => update(p.id, 'Rejected', 'Evidence insufficient')} className="tw-rounded-lg tw-bg-danger tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-bold tw-text-white">Reject</button>
                    <button onClick={() => update(p.id, 'Expired', 'Verification expired')} className="tw-rounded-lg tw-border tw-border-line tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-bold tw-text-muted">Expire</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}