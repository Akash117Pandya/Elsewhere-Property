import { useMemo } from 'react';
import { getAdminProperties } from '../../utils/adminData';

export default function AdminTruePricePage() {
  const properties = getAdminProperties();

  const flagged = useMemo(() => {
    return properties.filter((p) => {
      const price = Number(p.pricePerNight || p.price) || 0;
      const cleaning = Number(p.cleaningFee) || 0;
      // Flag inconsistent pricing: missing price or cleaning fee, or extreme ratio.
      if (price <= 0) return true;
      if (cleaning > price) return true;
      return false;
    });
  }, [properties]);

  return (
    <div>
      <div className="tw-mb-6">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">TruePrice</p>
        <h1 className="tw-mt-2 tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal">Pricing review</h1>
        <p className="tw-mt-1 tw-text-sm tw-text-muted">Inspect fees, taxes, and inconsistent pricing. No refunds or payments are simulated.</p>
      </div>

      <div className="tw-mb-4 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4 tw-shadow-soft">
        <p className="tw-text-sm tw-font-semibold tw-text-charcoal">Flagged properties: {flagged.length}</p>
      </div>

      <div className="tw-overflow-x-auto tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-shadow-soft">
        <table className="tw-w-full tw-text-sm">
          <thead className="tw-bg-shell tw-text-left tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.12em] tw-text-muted">
            <tr>
              <th className="tw-px-4 tw-py-3">Property</th>
              <th className="tw-px-4 tw-py-3">Nightly</th>
              <th className="tw-px-4 tw-py-3">Cleaning fee</th>
              <th className="tw-px-4 tw-py-3">Guests</th>
              <th className="tw-px-4 tw-py-3">Flag</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => {
              const price = Number(p.pricePerNight || p.price) || 0;
              const cleaning = Number(p.cleaningFee) || 0;
              const flaggedRow = price <= 0 || cleaning > price;
              return (
                <tr key={p.id} className="tw-border-t tw-border-line">
                  <td className="tw-px-4 tw-py-3 tw-font-semibold tw-text-charcoal">{p.title}</td>
                  <td className="tw-px-4 tw-py-3">₹{price.toLocaleString('en-IN')}</td>
                  <td className="tw-px-4 tw-py-3">₹{cleaning.toLocaleString('en-IN')}</td>
                  <td className="tw-px-4 tw-py-3">{p.maxGuests || p.guests}</td>
                  <td className="tw-px-4 tw-py-3">
                    {flaggedRow ? (
                      <span className="tw-rounded-full tw-bg-danger/10 tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-text-danger">Review</span>
                    ) : (
                      <span className="tw-rounded-full tw-bg-forest-soft tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold tw-text-forest">OK</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}