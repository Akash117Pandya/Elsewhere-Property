import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  Eye,
  Home,
  PlusCircle,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { usePropertyCatalog } from '../context/PropertyCatalogContext';
import { formatINR } from '../utils/format';

const SHELL = 'tw-px-5 tw-py-8 sm:tw-px-8 lg:tw-px-10 lg:tw-py-10';

export default function HostDashboardPage() {
  usePageTitle('Host Dashboard');
  const { user } = useAuth();
  const { bookings: allBookings } = useBookings();
  const { getPropertiesForOwner } = usePropertyCatalog();

  if (!user) return null;

  const properties = getPropertiesForOwner(user.id || user.email);
  const hostPropertyIds = new Set(properties.map((property) => property.id));
  const bookings = (allBookings || []).filter((booking) =>
    hostPropertyIds.has(booking.propertyId)
  );

  const totalProperties = properties.length;
  const activeListings = properties.filter((property) => property.status === 'Published').length;
  const pendingListings = properties.filter((property) => property.status === 'Pending Review').length;
  const totalViews = properties.reduce((sum, property) => sum + (property.views || 120), 0) + properties.length * 47;
  const estimatedEarnings = bookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);

  const statusMix = [
    { label: 'Published', count: activeListings, bar: 'tw-bg-forest' },
    { label: 'Pending', count: pendingListings, bar: 'tw-bg-clay' },
    { label: 'Draft', count: properties.filter((p) => p.status === 'Draft').length, bar: 'tw-bg-muted-light' },
    { label: 'Rejected', count: properties.filter((p) => p.status === 'Rejected').length, bar: 'tw-bg-danger' },
  ];

  const stats = [
    { label: 'Total properties', value: totalProperties, icon: Home, hint: 'All listings' },
    { label: 'Active listings', value: activeListings, icon: BedDouble, hint: 'Published and visible' },
    { label: 'Pending listings', value: pendingListings, icon: CalendarDays, hint: 'Awaiting review' },
    { label: 'Total views', value: totalViews, icon: Eye, hint: 'Estimated sample data' },
    { label: 'Estimated earnings', value: formatINR(estimatedEarnings), icon: Wallet, hint: 'From demo bookings' },
  ];

  const recentActivity = [
    ...properties
      .slice(0, 4)
      .map((property) => ({
        title: `${property.title} ${property.status === 'Published' ? 'is live' : 'was updated'}`,
        time: property.dateAdded,
      })),
    ...bookings
      .slice(0, 3)
      .map((booking) => ({
        title: `New booking for ${booking.title}`,
        time: booking.createdAt?.slice(0, 10) || '',
      })),
  ].slice(0, 6);

  return (
    <div className={`tw-scope tw-bg-cream tw-font-sans tw-text-charcoal ${SHELL}`}>
      <header className="tw-flex tw-flex-col tw-gap-4 sm:tw-flex-row sm:tw-items-end sm:tw-justify-between">
        <div>
          <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
            Host workspace
          </p>
          <h1 className="tw-mt-3 tw-font-sans tw-text-4xl tw-font-semibold tw-tracking-[-0.05em] tw-text-charcoal">
            Welcome back, {user.name.split(' ')[0]}.
          </h1>
          <p className="tw-mt-2 tw-text-sm tw-text-muted">
            Here is a quick view of your listings, bookings and activity.
          </p>
        </div>
        <Link
          to="/host/add-property"
          className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-white hover:tw-bg-forest-deep"
        >
          <PlusCircle size={16} /> Add property
        </Link>
      </header>

      <div className="tw-mt-7 tw-grid tw-grid-cols-2 tw-gap-3 lg:tw-grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-4 tw-shadow-soft sm:tw-p-5">
              <span className="tw-grid tw-h-9 tw-w-9 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest">
                <Icon size={17} />
              </span>
              <p className="tw-mt-4 tw-font-sans tw-text-2xl tw-font-bold tw-leading-none tw-text-charcoal">
                {stat.value}
              </p>
              <p className="tw-mt-1.5 tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
                {stat.label}
              </p>
              <p className="tw-mt-1 tw-text-[11px] tw-text-muted-light">{stat.hint}</p>
            </div>
          );
        })}
      </div>

      <div className="tw-mt-5 tw-grid tw-gap-5 lg:tw-grid-cols-[1fr_360px]">
        <section className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6">
          <div className="tw-flex tw-items-center tw-justify-between">
            <h2 className="tw-font-sans tw-text-xl tw-font-semibold tw-text-charcoal">Listing status</h2>
            <span className="tw-text-xs tw-text-muted">{totalProperties} total</span>
          </div>
          <div className="tw-mt-5 tw-space-y-3">
            {statusMix.map((item) => {
              const percent = totalProperties ? Math.round((item.count / totalProperties) * 100) : 0;
              return (
                <div key={item.label}>
                  <div className="tw-flex tw-items-center tw-justify-between tw-text-xs">
                    <span className="tw-font-semibold tw-text-muted">{item.label}</span>
                    <strong className="tw-text-charcoal">{item.count}</strong>
                  </div>
                  <div className="tw-mt-1.5 tw-h-2 tw-overflow-hidden tw-rounded-full tw-bg-shell">
                    <span className={`tw-block tw-h-full tw-rounded-full ${item.bar}`} style={{ width: `${percent}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6">
          <h2 className="tw-font-sans tw-text-xl tw-font-semibold tw-text-charcoal">Recent activity</h2>
          <ul className="tw-mt-4 tw-space-y-3">
            {recentActivity.length ? (
              recentActivity.map((item, index) => (
                <li key={`${item.title}-${index}`} className="tw-flex tw-items-start tw-gap-3 tw-border-b tw-border-line tw-pb-3 last:tw-border-0 last:tw-pb-0">
                  <span className="tw-mt-1 tw-h-2 tw-w-2 tw-rounded-full tw-bg-forest" />
                  <div>
                    <p className="tw-text-sm tw-font-semibold tw-text-charcoal">{item.title}</p>
                    <p className="tw-text-xs tw-text-muted">{item.time || 'Recently'}</p>
                  </div>
                </li>
              ))
            ) : (
              <li className="tw-text-sm tw-text-muted">No activity yet. Add your first property.</li>
            )}
          </ul>
        </section>
      </div>

      <section className="tw-mt-7 tw-grid tw-gap-3 sm:tw-grid-cols-4">
        <Link to="/host/properties" className="tw-flex tw-items-center tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4 hover:tw-border-forest">
          <ShieldCheck size={17} className="tw-text-forest" />
          <span className="tw-text-sm tw-font-bold tw-text-charcoal">StayProof center</span>
        </Link>
        <Link to="/host/properties" className="tw-flex tw-items-center tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4 hover:tw-border-forest">
          <BedDouble size={17} className="tw-text-forest" />
          <span className="tw-text-sm tw-font-bold tw-text-charcoal">My properties</span>
        </Link>
        <Link to="/host/bookings" className="tw-flex tw-items-center tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4 hover:tw-border-forest">
          <CalendarDays size={17} className="tw-text-forest" />
          <span className="tw-text-sm tw-font-bold tw-text-charcoal">Host bookings</span>
        </Link>
        <Link to="/host/availability" className="tw-flex tw-items-center tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4 hover:tw-border-forest">
          <CalendarDays size={17} className="tw-text-forest" />
          <span className="tw-text-sm tw-font-bold tw-text-charcoal">Availability</span>
        </Link>
      </section>
    </div>
  );
}