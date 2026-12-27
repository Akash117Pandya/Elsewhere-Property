import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  CheckCircle2,
  ImagePlus,
  MapPin,
  Trash2,
  Upload,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { usePropertyCatalog } from '../context/PropertyCatalogContext';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';

const PROPERTY_TYPES = [
  'Villa', 'Apartment', 'Cottage', 'Farmhouse', 'Resort', 'Heritage Home',
  'Beach House', 'Mountain Cabin', 'Houseboat', 'Bungalow', 'Loft', 'Lodge',
];

const AMENITIES = [
  'Wi-Fi', 'Swimming Pool', 'Air Conditioning', 'Kitchen', 'Parking',
  'Balcony', 'Mountain View', 'Sea View', 'Pet Friendly', 'Television',
];

const STEPS = [
  'Basic information',
  'Location',
  'Property details',
  'Amenities',
  'Photographs',
  'Pricing',
  'Review & submit',
];

const emptyForm = {
  name: '',
  description: '',
  category: 'Villa',
  country: 'India',
  state: '',
  city: '',
  address: '',
  postalCode: '',
  maxGuests: 2,
  bedrooms: 1,
  beds: 1,
  bathrooms: 1,
  pricePerNight: 5000,
  cleaningFee: 1000,
  additionalGuestFee: 0,
};

export default function HostPropertyEditorPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  usePageTitle(isEdit ? 'Edit property' : 'Add property');
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { getPropertiesForOwner, addProperty, updateProperty } = usePropertyCatalog();
  const fileInputRef = useRef(null);

  const ownerId = user?.id || user?.email || '';
  const existing = isEdit
    ? getPropertiesForOwner(ownerId).find((property) => property.id === id)
    : null;

  const [step, setStep] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [images, setImages] = useState([]);
  const [primaryIndex, setPrimaryIndex] = useState(0);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!existing) return;
    setForm({
      name: existing.title || '',
      description: (existing.description || []).join('\n') || '',
      category: existing.propertyType || 'Villa',
      country: existing.country || 'India',
      state: existing.state || '',
      city: existing.city || '',
      address: existing.address || existing.locality || '',
      postalCode: existing.postalCode || '',
      maxGuests: existing.maxGuests || 2,
      bedrooms: existing.bedrooms || 1,
      beds: existing.beds || 1,
      bathrooms: existing.bathrooms || 1,
      pricePerNight: existing.pricePerNight || 0,
      cleaningFee: existing.cleaningFee || 0,
      additionalGuestFee: existing.additionalGuestFee || 0,
    });
    setSelectedAmenities(
      AMENITIES.filter((amenity) => {
        const baseName =
          amenity === 'Wi-Fi' ? 'Wi-Fi' :
          amenity === 'Swimming Pool' ? 'Private pool' :
          amenity === 'Air Conditioning' ? 'Air conditioning' :
          amenity === 'Kitchen' ? 'Full kitchen' :
          amenity === 'Parking' ? 'Parking' :
          amenity === 'Balcony' ? 'Private balcony' :
          amenity === 'Mountain View' ? 'Mountain view' :
          amenity === 'Sea View' ? 'Sea view' :
          amenity === 'Pet Friendly' ? 'Pet friendly' :
          amenity === 'Television' ? 'Smart TV' : amenity;
        return (existing.amenities || []).includes(baseName);
      })
    );
    const orderedImages = existing.images?.length
      ? [...existing.images]
      : [];
    setImages(orderedImages);
    setPrimaryIndex(0);
  }, [existing?.id]);

  if (isEdit && !existing) {
    return (
      <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-px-5 tw-py-20 tw-text-center">
        <p className="tw-text-muted">Property not found or you do not own it.</p>
        <Button to="/host/properties" className="tw-mt-4">Back to properties</Button>
      </div>
    );
  }

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const toggleAmenity = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((item) => item !== amenity) : [...prev, amenity]
    );
  };

  const handleFiles = (event) => {
    const files = Array.from(event.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setImages((prev) => [...prev, String(reader.result)]);
      };
      reader.readAsDataURL(file);
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, itemIndex) => itemIndex !== index));
    setPrimaryIndex((prev) => (prev === index ? 0 : prev > index ? prev - 1 : prev));
  };

  const makePrimary = (index) => setPrimaryIndex(index);

  const validateStep = () => {
    const next = {};
    if (step === 0) {
      if (form.name.trim().length < 2) next.name = 'Enter a property name.';
      if (form.description.trim().length < 10) next.description = 'Add a short description.';
      if (!form.category) next.category = 'Choose a category.';
    } else if (step === 1) {
      if (!form.country) next.country = 'Select a country.';
      if (form.state.trim().length < 2) next.state = 'Enter a state.';
      if (form.city.trim().length < 2) next.city = 'Enter a city.';
      if (form.address.trim().length < 5) next.address = 'Enter a full address.';
      if (form.postalCode.trim().length < 4) next.postalCode = 'Enter a postal code.';
    } else if (step === 2) {
      if (Number(form.maxGuests) < 1) next.maxGuests = 'Enter guest capacity.';
      if (Number(form.bedrooms) < 1) next.bedrooms = 'Enter bedrooms.';
      if (Number(form.beds) < 1) next.beds = 'Enter beds.';
      if (Number(form.bathrooms) < 1) next.bathrooms = 'Enter bathrooms.';
    } else if (step === 4) {
      if (!images.length) next.images = 'Upload at least one photograph.';
    } else if (step === 5) {
      if (Number(form.pricePerNight) <= 0) next.pricePerNight = 'Enter a price per night.';
      if (Number(form.cleaningFee) < 0) next.cleaningFee = 'Cleaning fee cannot be negative.';
      if (Number(form.additionalGuestFee) < 0) next.additionalGuestFee = 'Fee cannot be negative.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setStep((prev) => Math.min(STEPS.length - 1, prev + 1));
  };

  const prevStep = () => {
    setErrors({});
    setStep((prev) => Math.max(0, prev - 1));
  };

  const orderedImages = images.length
    ? [images[primaryIndex], ...images.filter((_, index) => index !== primaryIndex)]
    : [];

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateStep()) return;
    setSubmitting(true);
    const input = {
      title: form.name.trim(),
      name: form.name.trim(),
      description: [form.description.trim()],
      tagline: form.name.trim(),
      propertyType: form.category,
      type: form.category,
      country: form.country,
      state: form.state.trim(),
      city: form.city.trim(),
      locality: form.address.trim(),
      address: form.address.trim(),
      postalCode: form.postalCode.trim(),
      destination: form.city.trim(),
      collection: 'City',
      maxGuests: Number(form.maxGuests),
      guests: Number(form.maxGuests),
      bedrooms: Number(form.bedrooms),
      beds: Number(form.beds),
      bathrooms: Number(form.bathrooms),
      baths: Number(form.bathrooms),
      amenities: selectedAmenities,
      images: orderedImages,
      pricePerNight: Number(form.pricePerNight),
      price: Number(form.pricePerNight),
      cleaningFee: Number(form.cleaningFee),
      additionalGuestFee: Number(form.additionalGuestFee),
      status: existing?.status || 'Pending Review',
    };

    let result = null;
    if (isEdit) {
      result = updateProperty(id, ownerId, input);
    } else {
      result = addProperty(user, input);
    }
    setSubmitting(false);
    if (!result) {
      showToast('Could not save property.', 'error');
      return;
    }
    showToast(isEdit ? 'Property updated.' : 'Property submitted for review.', 'success');
    navigate('/host/properties');
  };

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-px-5 tw-py-8 sm:tw-px-8 lg:tw-px-10">
      <div className="tw-mb-6 tw-flex tw-items-center tw-justify-between tw-gap-4">
        <Link to="/host/properties" className="tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-font-semibold tw-text-muted hover:tw-text-forest">
          <ArrowLeft size={16} /> Back to properties
        </Link>
        <p className="tw-text-xs tw-font-semibold tw-text-muted">
          Step {step + 1} of {STEPS.length}: {STEPS[step]}
        </p>
      </div>

      <div className="tw-mb-6 tw-flex tw-gap-2">
        {STEPS.map((label, index) => (
          <span
            key={label}
            className={`tw-h-2 tw-flex-1 tw-rounded-full ${index <= step ? 'tw-bg-forest' : 'tw-bg-line'}`}
            aria-label={label}
          />
        ))}
      </div>

      <form onSubmit={handleSubmit} className="tw-rounded-[32px] tw-border tw-border-line tw-bg-white tw-p-6 tw-shadow-soft sm:tw-p-8">
        {step === 0 && (
          <div className="tw-space-y-4">
            <h2 className="tw-font-sans tw-text-2xl tw-font-semibold tw-text-charcoal">Basic information</h2>
            <Input label="Property name" value={form.name} onChange={(e) => update('name', e.target.value)} error={errors.name} />
            <Textarea label="Property description" rows={5} value={form.description} onChange={(e) => update('description', e.target.value)} error={errors.description} />
            <Select label="Property category" value={form.category} onChange={(e) => update('category', e.target.value)} options={PROPERTY_TYPES} error={errors.category} />
          </div>
        )}

        {step === 1 && (
          <div className="tw-space-y-4">
            <h2 className="tw-font-sans tw-text-2xl tw-font-semibold tw-text-charcoal">Location</h2>
            <Select label="Country" value={form.country} onChange={(e) => update('country', e.target.value)} options={['India']} error={errors.country} />
            <div className="tw-grid tw-gap-4 sm:tw-grid-cols-2">
              <Input label="State" value={form.state} onChange={(e) => update('state', e.target.value)} error={errors.state} />
              <Input label="City" value={form.city} onChange={(e) => update('city', e.target.value)} error={errors.city} />
            </div>
            <Input label="Full address" value={form.address} onChange={(e) => update('address', e.target.value)} error={errors.address} />
            <Input label="Postal code" value={form.postalCode} onChange={(e) => update('postalCode', e.target.value)} error={errors.postalCode} />
          </div>
        )}

        {step === 2 && (
          <div className="tw-space-y-4">
            <h2 className="tw-font-sans tw-text-2xl tw-font-semibold tw-text-charcoal">Property details</h2>
            <div className="tw-grid tw-gap-4 sm:tw-grid-cols-2">
              <Input label="Maximum guests" type="number" min="1" value={form.maxGuests} onChange={(e) => update('maxGuests', e.target.value)} error={errors.maxGuests} />
              <Input label="Bedrooms" type="number" min="1" value={form.bedrooms} onChange={(e) => update('bedrooms', e.target.value)} error={errors.bedrooms} />
              <Input label="Beds" type="number" min="1" value={form.beds} onChange={(e) => update('beds', e.target.value)} error={errors.beds} />
              <Input label="Bathrooms" type="number" min="1" value={form.bathrooms} onChange={(e) => update('bathrooms', e.target.value)} error={errors.bathrooms} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="tw-space-y-4">
            <h2 className="tw-font-sans tw-text-2xl tw-font-semibold tw-text-charcoal">Amenities</h2>
            <div className="tw-grid tw-gap-3 sm:tw-grid-cols-2">
              {AMENITIES.map((amenity) => (
                <label key={amenity} className="tw-flex tw-items-center tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-px-4 tw-py-3">
                  <input
                    type="checkbox"
                    checked={selectedAmenities.includes(amenity)}
                    onChange={() => toggleAmenity(amenity)}
                    className="tw-h-4 tw-w-4"
                  />
                  <span className="tw-text-sm tw-font-semibold tw-text-charcoal">{amenity}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="tw-space-y-4">
            <h2 className="tw-font-sans tw-text-2xl tw-font-semibold tw-text-charcoal">Photographs</h2>
            <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFiles}
                className="tw-hidden"
              />
              <Button type="button" variant="secondary" onClick={() => fileInputRef.current?.click()}>
                <Upload size={16} className="tw-mr-2" /> Upload images
              </Button>
              <p className="tw-text-xs tw-text-muted">Choose a primary photo after uploading.</p>
            </div>
            {errors.images && <p className="tw-text-xs tw-font-semibold tw-text-danger">{errors.images}</p>}

            {images.length > 0 && (
              <div className="tw-grid tw-gap-3 sm:tw-grid-cols-2 lg:tw-grid-cols-3">
                {images.map((image, index) => (
                  <div key={`${image.slice(0, 24)}-${index}`} className="tw-overflow-hidden tw-rounded-2xl tw-border tw-border-line tw-bg-sand">
                    <img src={image} alt={`Property photo ${index + 1}`} className="tw-aspect-[4/3] tw-w-full tw-object-cover" />
                    <div className="tw-flex tw-items-center tw-justify-between tw-gap-2 tw-p-3">
                      <button
                        type="button"
                        onClick={() => makePrimary(index)}
                        className={`tw-text-xs tw-font-bold ${primaryIndex === index ? 'tw-text-forest' : 'tw-text-muted hover:tw-text-forest'}`}
                      >
                        {primaryIndex === index ? 'Primary photo' : 'Make primary'}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="tw-text-xs tw-font-bold tw-text-danger"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {step === 5 && (
          <div className="tw-space-y-4">
            <h2 className="tw-font-sans tw-text-2xl tw-font-semibold tw-text-charcoal">Pricing</h2>
            <Input label="Price per night (INR)" type="number" min="0" value={form.pricePerNight} onChange={(e) => update('pricePerNight', e.target.value)} error={errors.pricePerNight} />
            <Input label="Cleaning fee (INR)" type="number" min="0" value={form.cleaningFee} onChange={(e) => update('cleaningFee', e.target.value)} error={errors.cleaningFee} />
            <Input label="Additional guest fee (INR)" type="number" min="0" value={form.additionalGuestFee} onChange={(e) => update('additionalGuestFee', e.target.value)} error={errors.additionalGuestFee} />
          </div>
        )}

        {step === 6 && (
          <div className="tw-space-y-4">
            <h2 className="tw-font-sans tw-text-2xl tw-font-semibold tw-text-charcoal">Review & submit</h2>
            <div className="tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-p-4 tw-text-sm">
              <p><strong>Name:</strong> {form.name}</p>
              <p><strong>Category:</strong> {form.category}</p>
              <p><strong>Location:</strong> {form.city}, {form.state}, {form.country}</p>
              <p><strong>Guests:</strong> {form.maxGuests} · Bedrooms: {form.bedrooms} · Beds: {form.beds} · Bathrooms: {form.bathrooms}</p>
              <p><strong>Amenities:</strong> {selectedAmenities.join(', ') || 'None'}</p>
              <p><strong>Price:</strong> ₹{Number(form.pricePerNight).toLocaleString('en-IN')} / night</p>
              <p><strong>Images:</strong> {images.length}</p>
            </div>
            <p className="tw-text-xs tw-text-muted">
              New listings are submitted as pending review. Publish them from My Properties when ready.
            </p>
          </div>
        )}

        <div className="tw-mt-8 tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3">
          <Button type="button" variant="secondary" onClick={prevStep} disabled={step === 0}>
            <ArrowLeft size={16} className="tw-mr-2" /> Previous
          </Button>
          <div className="tw-flex tw-gap-2">
            {step < STEPS.length - 1 ? (
              <Button type="button" onClick={nextStep}>
                Next <ArrowRight size={16} className="tw-ml-2" />
              </Button>
            ) : (
              <Button type="submit" disabled={submitting}>
                <CheckCircle2 size={16} className="tw-mr-2" />
                {submitting ? 'Saving...' : isEdit ? 'Save changes' : 'Submit property'}
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}