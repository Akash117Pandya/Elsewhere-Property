import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CalendarDays, CheckCircle2, ShieldCheck, Ticket, Users, Wallet } from 'lucide-react';
import { usePropertyCatalog } from '../../context/PropertyCatalogContext';
import { readUsers } from '../../services/authService';
import { getBookingsFromStorage } from '../../utils/adminData';
import { getStayCareTickets } from '../../services/adminService';
import { getPropertyOverrides } from '../../services/adminService';

const SHELL = '';

function StatCard({ icon: Icon, label, value, hint, tone = 'forest' }) {
  const tones = {
    forest: 'tw-bg-forest-soft tw-text-forest',
    clay: 'tw-bg-clay-soft tw-text-clay-deep',
    aqua: 'tw-bg-aqua/15 tw-text-aqua-deep',
  };
  return (
    <div className="tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft">
      <span className={`tw-grid tw-h-9 tw-w-9 tw-place-items-center tw-rounded-full ${tones[tone]}`}>
        <Icon size={17} />
      </span>
      <p className="tw-mt-4 tw-font-sans tw-text-3xl tw-font-bold tw-leading-none tw-tracking-[-0.04em] tw-text-charcoal">
        {value}
      </p>
      <p className="tw-mt-1.5 tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.1em] tw-text-muted">
        {label}
      </p>
      <p className="tw-mt-1 tw-text-[11px] tw-text-muted-light">{hint}</p>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { properties: catalogProperties } = usePropertyCatalog();
  const users = readUsers();
  const hosts = users.filter((u) => u.role === 'host');
  const bookings = getBookingsFromStorage();
  const tickets = getStayCareTickets();
  const overrides = getPropertyOverrides();

  const allProperties = catalogProperties || [];
  const published = allProperties.filter((p) => {
    const status = overrides[p.id]?.status || p.status;
    return status === 'Published';
  }).length;
  const pending = allProperties.filter((p) => {
    const status = overrides[p.id]?.status || p.status;
    return status === 'Pending Review' || status === 'Pending';
  }).length;
  const revenue = bookings.reduce((sum, b) => sum + (Number(b.totalAmount) || 0), 0);
  const pendingTickets = tickets.filter((t) => t.status !== 'Resolved').length;
  const pendingVerifications = allProperties.filter((p) => {
    const v = overrides[p.id]?.verification || p.verificationStatus;
    return v !== 'Verified';
  }).length;

  const cards = [
    { icon: Users, label: 'Registered users', value: users.length, hint: 'All accounts (demo)', tone: 'forest' },
    { icon: ShieldCheck, label: 'Hosts', value: hosts.length, hint: 'Host accounts', tone: 'clay' },
    { icon: Building2, label: 'Total properties', value: allProperties.length, hint: 'Catalog + host listings', tone: 'aqua' },
    { icon: CheckCircle2, label: 'Published', value: published, hint: 'Live listings', tone: 'forest' },
    { icon: Building2, label: 'Pending approvals', value: pending, hint: 'Awaiting review', tone: 'clay' },
    { icon: CalendarDays, label: 'Total bookings', value: bookings.length, hint: 'All bookings (demo)', tone: 'aqua' },
    { icon: Wallet, label: 'Total revenue', value: `₹${Math.round(revenue).toLocaleString('en-IN')}`, hint: 'Sum of booking amounts', tone: 'forest' },
    { icon: ShieldCheck, label: 'Pending verifications', value: pendingVerifications, hint: 'StayProof queue', tone: 'clay' },
    { icon: Ticket, label: 'Open support tickets', value: pendingTickets, hint: 'StayCare unresolved', tone: 'aqua' },
  ];

  return (
    <div>
      <div className="tw-mb-6">
        <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
          Overview
        </p>
        <h1 className="tw-mt-2 tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal">
          Admin dashboard
        </h1>
        <p className="tw-mt-1 tw-text-sm tw-text-muted">
          Live data from the Elsewhere frontend demo. Demo metrics are labeled.
        </p>
      </div>

      <div className="tw-grid tw-grid-cols-1 tw-gap-4 sm:tw-grid-cols-2 lg:tw-grid-cols-3">
        {cards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      <div className="tw-mt-8 tw-grid tw-gap-5 lg:tw-grid-cols-2">
        <div className="tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft">
          <div className="tw-flex tw-items-center tw-justify-between">
            <h2 className="tw-font-sans tw-text-lg tw-font-semibold tw-text-charcoal">Quick actions</h2>
          </div>
          <div className="tw-mt-4 tw-grid tw-gap-2">
            {[
              { to: '/admin/properties', label: 'Review property submissions' },
              { to: '/admin/users', label: 'Manage users' },
              { to: '/admin/stayproof', label: 'StayProof verification queue' },
              { to: '/admin/staycare', label: 'Support tickets' },
              { to: '/admin/analytics', label: 'View analytics' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="tw-flex tw-items-center tw-justify-between tw-rounded-xl tw-border tw-border-line tw-bg-shell tw-px-4 tw-py-3 tw-text-sm tw-font-semibold tw-text-charcoal tw-transition-colors hover:tw-border-forest hover:tw-text-forest"
              >
                {item.label}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>

        <div className="tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft">
          <h2 className="tw-font-sans tw-text-lg tw-font-semibold tw-text-charcoal">Recent audit activity</h2>
          <ul className="tw-mt-4 tw-space-y-2 tw-text-xs">
            {(() => {
              try {
                const log = JSON.parse(window.localStorage.getItem('stayscape:admin-audit-log') || '[]');
                if (!log.length) return <li className="tw-text-muted">No admin actions yet.</li>;
                return log.slice(0, 6).map((e) => (
                  <li key={e.id} className="tw-flex tw-justify-between tw-gap-2 tw-border-b tw-border-line tw-pb-2">
                    <span className="tw-font-semibold tw-text-charcoal">{e.action}</span>
                    <span className="tw-text-muted">{new Date(e.timestamp).toLocaleString()}</span>
                  </li>
                ));
              } catch {
                return <li className="tw-text-muted">No audit data.</li>;
              }
            })()}
          </ul>
        </div>
      </div>
    </div>
  );
}