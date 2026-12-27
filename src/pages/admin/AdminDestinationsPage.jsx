import { useMemo } from 'react';
import destinations from '../../data/destinations';
import { usePropertyCatalog } from '../../context/PropertyCatalogContext';

export default function AdminDestinationsPage() {
  const { properties } = usePropertyCatalog();
  const rows = useMemo(() => {
    return destinations.map((d) => ({
      ...d,
      count: properties.filter((p) => p.destination === d.name).length,
    }));
  }, [properties]);

  return (
    <div className="tw-space-y-6">
      <div>
        <h1 className="tw-text-2xl tw-font-bold tw-text-charcoal">Destinations</h1>
        <p className="tw-mt-1 tw-text-sm tw-text-muted">
          {destinations.length} destinations in the catalogue.
        </p>
      </div>
      <div className="tw-overflow-x-auto tw-rounded-2xl tw-border tw-border-line tw-bg-white">
        <table className="tw-min-w-full tw-text-sm">
          <thead className="tw-bg-shell tw-text-left tw-text-xs tw-uppercase tw-tracking-wider tw-text-muted">
            <tr>
              <th className="tw-px-4 tw-py-3">Destination</th>
              <th className="tw-px-4 tw-py-3">State</th>
              <th className="tw-px-4 tw-py-3">Region</th>
              <th className="tw-px-4 tw-py-3">Properties</th>
              <th className="tw-px-4 tw-py-3">Coordinates</th>
            </tr>
          </thead>
          <tbody className="tw-divide-y tw-divide-line">
            {rows.map((d) => (
              <tr key={d.id}>
                <td className="tw-px-4 tw-py-3 tw-font-semibold tw-text-charcoal">{d.name}</td>
                <td className="tw-px-4 tw-py-3 tw-text-muted">{d.state}</td>
                <td className="tw-px-4 tw-py-3 tw-text-muted">{d.region}</td>
                <td className="tw-px-4 tw-py-3 tw-text-muted">{d.count}</td>
                <td className="tw-px-4 tw-py-3 tw-text-muted">
                  {d.lat}, {d.lon}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}