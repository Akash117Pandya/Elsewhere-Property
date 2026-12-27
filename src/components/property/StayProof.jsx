import { ShieldCheck, Camera, Video, Wifi, UserCheck, Calendar } from 'lucide-react';

const STATUS_STYLES = {
  'Not Verified': 'tw-border-muted-light/40 tw-bg-shell tw-text-muted',
  'Verification Pending': 'tw-border-clay/40 tw-bg-clay-soft tw-text-clay-deep',
  'Partially Verified': 'tw-border-aqua/40 tw-bg-pale-aqua tw-text-forest',
  'Verified': 'tw-border-forest/40 tw-bg-forest-soft tw-text-forest',
};

export default function StayProof({ property }) {
  const status = property.verificationStatus || 'Not Verified';
  const hostVerified = Boolean(property.hostVerified);

  return (
    <section className="tw-border-t tw-border-line tw-py-9 lg:tw-py-12" aria-label="StayProof verification">
      <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
        StayProof
      </p>
      <h2 className="tw-mt-3 tw-font-sans tw-text-[1.9rem] tw-font-semibold tw-leading-[1.06] tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl">
        Know Exactly What You're Booking.
      </h2>
      <p className="tw-mt-3 tw-max-w-[620px] tw-text-sm tw-leading-relaxed tw-text-muted">
        Verification status reflects evidence reviewed by Elsewhere. Host-submitted details
        are shown separately and are not treated as verified.
      </p>

      <div className="tw-mt-6 tw-flex tw-flex-wrap tw-items-center tw-gap-3">
        <span
          className={`tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-px-3.5 tw-py-1.5 tw-text-xs tw-font-bold ${STATUS_STYLES[status]}`}
        >
          <ShieldCheck size={14} aria-hidden="true" />
          {status}
        </span>
        <span className="tw-text-xs tw-text-muted">
          Last verification date:{' '}
          <strong className="tw-text-charcoal">
            {property.lastVerificationDate || 'Not available'}
          </strong>
        </span>
      </div>

      <div className="tw-mt-6 tw-grid tw-gap-4 sm:tw-grid-cols-2 lg:tw-grid-cols-3">
        <div className="tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4">
          <span className="tw-flex tw-items-center tw-gap-2 tw-text-xs tw-font-bold tw-text-forest">
            <Camera size={14} /> Verified photographs
          </span>
          <p className="tw-mt-2 tw-text-xs tw-leading-relaxed tw-text-muted">
            {property.verifiedPhotos?.length
              ? `${property.verifiedPhotos.length} verified photos on file.`
              : 'No verified photos on file yet.'}
          </p>
        </div>
        <div className="tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4">
          <span className="tw-flex tw-items-center tw-gap-2 tw-text-xs tw-font-bold tw-text-forest">
            <Video size={14} /> Video walkthrough
          </span>
          <p className="tw-mt-2 tw-text-xs tw-leading-relaxed tw-text-muted">
            {property.videoWalkthroughUrl ? 'Video walkthrough available.' : 'No video walkthrough submitted.'}
          </p>
        </div>
        <div className="tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4">
          <span className="tw-flex tw-items-center tw-gap-2 tw-text-xs tw-font-bold tw-text-forest">
            <Wifi size={14} /> Internet speed evidence
          </span>
          <p className="tw-mt-2 tw-text-xs tw-leading-relaxed tw-text-muted">
            {property.internetSpeedMbps
              ? `${property.internetSpeedMbps} Mbps (host-reported).`
              : 'No speed test evidence on file.'}
          </p>
        </div>
        <div className="tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4">
          <span className="tw-flex tw-items-center tw-gap-2 tw-text-xs tw-font-bold tw-text-forest">
            <UserCheck size={14} /> Host identity
          </span>
          <p className="tw-mt-2 tw-text-xs tw-leading-relaxed tw-text-muted">
            {hostVerified ? 'Host identity verified.' : 'Host identity not verified.'}
          </p>
        </div>
        <div className="tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4">
          <span className="tw-flex tw-items-center tw-gap-2 tw-text-xs tw-font-bold tw-text-forest">
            <Calendar size={14} /> Amenity verification
          </span>
          <p className="tw-mt-2 tw-text-xs tw-leading-relaxed tw-text-muted">
            Host-submitted amenities shown below. Verified amenities pending review.
          </p>
        </div>
      </div>

      <div className="tw-mt-6 tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-p-4">
        <p className="tw-text-xs tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-muted">
          Host-submitted (not verified)
        </p>
        <p className="tw-mt-2 tw-text-xs tw-leading-relaxed tw-text-muted">
          {property.amenities?.join(', ') || 'No amenities listed.'}
        </p>
      </div>
    </section>
  );
}