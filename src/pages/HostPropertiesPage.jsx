import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BedDouble,
  CheckCircle2,
  Edit3,
  Eye,
  MapPin,
  Trash2,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { usePropertyCatalog } from '../context/PropertyCatalogContext';
import { formatINR } from '../utils/format';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';

const STATUS_COLORS = {
  Draft: 'tw-bg-shell tw-text-muted',
  'Pending Review': 'tw-bg-clay-soft tw-text-clay-deep',
  Published: 'tw-bg-forest-soft tw-text-forest',
  Rejected: 'tw-bg-red-50 tw-text-danger',
};

export default function HostPropertiesPage() {
  usePageTitle('My Properties');
  const { user } = useAuth();
  const { showToast } = useToast();
  const { getPropertiesForOwner, deleteProperty, setStatus } = usePropertyCatalog();
  const [deleteId, setDeleteId] = useState(null);

  if (!user) return null;
  const ownerId = user.id || user.email;
  const properties = getPropertiesForOwner(ownerId);

  const handleDelete = () => {
    if (!deleteId) return;
    const changed = deleteProperty(deleteId, ownerId);
    setDeleteId(null);
    showToast(changed ? 'Property deleted.' : 'Could not delete property.', changed ? 'success' : 'error');
  };

  const handlePublish = (id) => {
    const updated = setStatus(id, ownerId, 'Published');
    showToast(updated ? 'Property published.' : 'Could not publish property.', updated ? 'success' : 'error');
  };

  if (!properties.length) {
    return (
      <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-px-5 tw-py-8 sm:tw-px-8 lg:tw-px-10">
        <EmptyState
          icon={BedDouble}
          title="No properties yet"
          text="Add your first property to start hosting."
          action={<Button to="/host/add-property">Add property</Button>}
        />
      </div>
    );
  }

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-px-5 tw-py-8 sm:tw-px-8 lg:tw-px-10">
      <div className="tw-flex tw-flex-col tw-gap-4 sm:tw-flex-row sm:tw-items-end sm:tw-justify-between">
        <div>
          <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">My properties</p>
          <h1 className="tw-mt-2 tw-font-sans tw-text-4xl tw-font-semibold tw-tracking-[-0.05em] tw-text-charcoal">
            Your listings
          </h1>
        </div>
        <Button to="/host/add-property">
          <PlusIcon /> Add property
        </Button>
      </div>

      <div className="tw-mt-7 tw-grid tw-gap-5 md:tw-grid-cols-2 xl:tw-grid-cols-3">
        {properties.map((property) => (
          <article key={property.id} className="tw-overflow-hidden tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-shadow-soft">
            <div className="tw-aspect-[4/3] tw-overflow-hidden tw-bg-sand">
              <img src={property.images[0]} alt={property.title} className="tw-h-full tw-w-full tw-object-cover" />
            </div>
            <div className="tw-p-5">
              <div className="tw-flex tw-items-start tw-justify-between tw-gap-3">
                <div className="tw-min-w-0">
                  <h2 className="tw-truncate tw-font-sans tw-text-lg tw-font-semibold tw-text-charcoal">{property.title}</h2>
                  <p className="tw-mt-1 tw-flex tw-items-center tw-gap-1.5 tw-truncate tw-text-xs tw-text-muted">
                    <MapPin size={12} className="tw-text-clay" /> {property.city}, {property.state}
                  </p>
                </div>
                <span className={`tw-rounded-full tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold ${STATUS_COLORS[property.status] || 'tw-bg-shell tw-text-muted'}`}>
                  {property.status}
                </span>
              </div>

              <div className="tw-mt-4 tw-grid tw-grid-cols-2 tw-gap-2 tw-text-xs">
                <div className="tw-rounded-xl tw-bg-shell tw-p-3">
                  <p className="tw-text-muted">Type</p>
                  <p className="tw-font-semibold tw-text-charcoal">{property.propertyType}</p>
                </div>
                <div className="tw-rounded-xl tw-bg-shell tw-p-3">
                  <p className="tw-text-muted">Price / night</p>
                  <p className="tw-font-semibold tw-text-charcoal">{formatINR(property.pricePerNight)}</p>
                </div>
                <div className="tw-rounded-xl tw-bg-shell tw-p-3">
                  <p className="tw-text-muted">Added</p>
                  <p className="tw-font-semibold tw-text-charcoal">{property.dateAdded}</p>
                </div>
                <div className="tw-rounded-xl tw-bg-shell tw-p-3">
                  <p className="tw-text-muted">Guests</p>
                  <p className="tw-font-semibold tw-text-charcoal">{property.maxGuests}</p>
                </div>
              </div>

              <div className="tw-mt-5 tw-flex tw-flex-wrap tw-gap-2">
                <Button to={`/property/${property.slug}`} variant="secondary" size="sm">
                  <Eye size={14} className="tw-mr-1.5" /> View listing
                </Button>
                <Button to={`/host/edit-property/${property.id}`} variant="secondary" size="sm">
                  <Edit3 size={14} className="tw-mr-1.5" /> Edit
                </Button>
                {property.status !== 'Published' && (
                  <Button variant="primary" size="sm" onClick={() => handlePublish(property.id)}>
                    <CheckCircle2 size={14} className="tw-mr-1.5" /> Publish
                  </Button>
                )}
                <Button variant="ghost" size="sm" className="tw-text-danger" onClick={() => setDeleteId(property.id)}>
                  <Trash2 size={14} className="tw-mr-1.5" /> Delete
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal open={Boolean(deleteId)} onClose={() => setDeleteId(null)} title="Delete property?">
        <div className="tw-p-6">
          <p className="tw-text-sm tw-text-muted">
            This removes the listing from your host workspace and the public marketplace.
          </p>
          <div className="tw-mt-5 tw-flex tw-justify-end tw-gap-2">
            <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button variant="danger" onClick={handleDelete}>Delete</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function PlusIcon() {
  return <span className="tw-mr-1.5">+</span>;
}