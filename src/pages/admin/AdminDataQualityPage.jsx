import { useMemo } from 'react';
import destinations from '../../data/destinations';
import { usePropertyCatalog } from '../../context/PropertyCatalogContext';

export default function AdminDataQualityPage() {
  const { properties } = usePropertyCatalog();
  const checks = useMemo(() => {
    const destIds = new Set(destinations.map((d) => d.id));
    const propIds = new Set();
    const dupProp = [];
    const missingDest = [];
    const wrongState = [];
    const noInr = [];
    const noImage = [];
    properties.forEach((p) => {
      if (propIds.has(p.id)) dupProp.push(p.id);
      propIds.add(p.id);
      const dest = destinations.find((d) => d.name === p.destination);
      if (!dest) missingDest.push(p.id);
      if (dest && dest.state !== p.state) wrongState.push(p.id);
      if (typeof p.price !== 'number' || p.price <= 0) noInr.push(p.id);
      if (!p.images || p.images.length === 0) noImage.push(p.id);
    });
    const dupDest = destinations.length !== new Set(destinations.map((d) => d.id)).size;
    return [
      { label: 'Total destinations', value: destinations.length, ok: destinations.length === 12 },
      { label: 'Total properties', value: properties.length, ok: properties.length >= 60 },
      { label: 'Duplicate destination IDs', value: dupDest ? 'Yes' : 'No', ok: !dupDest },
      { label: 'Duplicate property IDs', value: dupProp.length, ok: dupProp.length === 0 },
      { label: 'Properties with invalid destination', value: missingDest.length, ok: missingDest.length === 0 },
      { label: 'Properties with wrong state', value: wrongState.length, ok: wrongState.length === 0 },
      { label: 'Properties missing INR price', value: noInr.length, ok: noInr.length === 0 },
      { label: 'Properties missing images', value: noImage.length, ok: noImage.length === 0 },
      { label: 'Sample listings', value: properties.filter((p) => p.sampleListing).length, ok: true },
    ];
  }, [properties]);

  return (
    <div className="tw-space-y-6">
      <div>
        <h1 className="tw-text-2xl tw-font-bold tw-text-charcoal">Data Quality</h1>
        <p className="tw-mt-1 tw-text-sm tw-text-muted">Validation report for the property catalogue.</p>
      </div>
      <div className="tw-overflow-x-auto tw-rounded-2xl tw-border tw-border-line tw-bg-white">
        <table className="tw-min-w-full tw-text-sm">
          <thead className="tw-bg-shell tw-text-left tw-text-xs tw-uppercase tw-tracking-wider tw-text-muted">
            <tr>
              <th className="tw-px-4 tw-py-3">Check</th>
              <th className="tw-px-4 tw-py-3">Value</th>
              <th className="tw-px-4 tw-py-3">Status</th>
            </tr>
          </thead>
          <tbody className="tw-divide-y tw-divide-line">
            {checks.map((c) => (
              <tr key={c.label}>
                <td className="tw-px-4 tw-py-3 tw-font-semibold tw-text-charcoal">{c.label}</td>
                <td className="tw-px-4 tw-py-3 tw-text-muted">{c.value}</td>
                <td className="tw-px-4 tw-py-3">
                  <span className={c.ok ? 'tw-text-forest tw-font-bold' : 'tw-text-danger tw-font-bold'}>
                    {c.ok ? 'Pass' : 'Fail'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}