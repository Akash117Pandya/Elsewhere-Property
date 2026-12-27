import { useEffect, useState } from 'react';
import { Headphones, MessageSquare, Wrench, Map, Star, Send } from 'lucide-react';

const STORAGE_KEY = 'stayscape_staycare_requests';

const STATUS_STYLES = {
  Submitted: 'tw-border-clay/40 tw-bg-clay-soft tw-text-clay-deep',
  'Under Review': 'tw-border-aqua/40 tw-bg-pale-aqua tw-text-forest',
  'In Progress': 'tw-border-forest/40 tw-bg-forest-soft tw-text-forest',
  Resolved: 'tw-border-forest/40 tw-bg-forest-soft tw-text-forest',
};

function loadRequests() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveRequests(requests) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
}

export default function StayCare({ booking }) {
  const [requests, setRequests] = useState(() =>
    loadRequests().filter((request) => request.bookingId === booking.bookingId)
  );
  const [note, setNote] = useState('');
  const [type, setType] = useState('General assistance');

  useEffect(() => {
    setRequests(loadRequests().filter((request) => request.bookingId === booking.bookingId));
  }, [booking.bookingId]);

  const submit = (kind) => {
    const request = {
      id: `SC-${Date.now()}`,
      bookingId: booking.bookingId,
      propertyId: booking.propertyId,
      type: kind,
      note: note.trim(),
      status: 'Submitted',
      createdAt: new Date().toISOString(),
    };
    const all = loadRequests();
    all.push(request);
    saveRequests(all);
    setRequests(all.filter((item) => item.bookingId === booking.bookingId));
    setNote('');
  };

  return (
    <section className="tw-rounded-[26px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft sm:tw-p-6" aria-label="StayCare support">
      <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-clay-deep">
        StayCare
      </p>
      <h2 className="tw-mt-2 tw-font-sans tw-text-xl tw-font-semibold tw-tracking-[-0.02em] tw-text-charcoal">
        Guest assistance
      </h2>

      <div className="tw-mt-4 tw-grid tw-gap-2 sm:tw-grid-cols-2">
        <button
          type="button"
          onClick={() => submit('Before arrival: check-in instructions')}
          className="tw-flex tw-items-center tw-gap-2 tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-px-4 tw-py-3 tw-text-xs tw-font-bold tw-text-charcoal hover:tw-border-forest"
        >
          <Map size={14} className="tw-text-forest" /> Check-in instructions
        </button>
        <button
          type="button"
          onClick={() => submit('During stay: contact host')}
          className="tw-flex tw-items-center tw-gap-2 tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-px-4 tw-py-3 tw-text-xs tw-font-bold tw-text-charcoal hover:tw-border-forest"
        >
          <MessageSquare size={14} className="tw-text-forest" /> Contact host
        </button>
        <button
          type="button"
          onClick={() => submit('During stay: report a problem')}
          className="tw-flex tw-items-center tw-gap-2 tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-px-4 tw-py-3 tw-text-xs tw-font-bold tw-text-charcoal hover:tw-border-forest"
        >
          <Wrench size={14} className="tw-text-forest" /> Report a problem
        </button>
        <button
          type="button"
          onClick={() => submit('During stay: request assistance')}
          className="tw-flex tw-items-center tw-gap-2 tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-px-4 tw-py-3 tw-text-xs tw-font-bold tw-text-charcoal hover:tw-border-forest"
        >
          <Headphones size={14} className="tw-text-forest" /> Request assistance
        </button>
        <button
          type="button"
          onClick={() => submit('After stay: submit feedback')}
          className="tw-flex tw-items-center tw-gap-2 tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-px-4 tw-py-3 tw-text-xs tw-font-bold tw-text-charcoal hover:tw-border-forest"
        >
          <Star size={14} className="tw-text-forest" /> Submit feedback
        </button>
      </div>

      <div className="tw-mt-4 tw-flex tw-gap-2">
        <input
          type="text"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Add details (optional)"
          className="tw-flex-1 tw-rounded-xl tw-border tw-border-line-strong tw-bg-white tw-px-3 tw-py-2.5 tw-text-sm tw-outline-none focus:tw-border-forest"
        />
        <button
          type="button"
          onClick={() => note.trim() && submit(`Custom: ${type}`)}
          className="tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-xl tw-bg-forest tw-px-4 tw-py-2.5 tw-text-xs tw-font-bold tw-text-white hover:tw-bg-forest-deep"
        >
          <Send size={13} /> Send
        </button>
      </div>

      {requests.length > 0 && (
        <div className="tw-mt-5 tw-space-y-2">
          <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.14em] tw-text-muted">
            Your requests
          </p>
          {requests.map((request) => (
            <div
              key={request.id}
              className="tw-flex tw-items-center tw-justify-between tw-gap-3 tw-rounded-2xl tw-border tw-border-line tw-bg-shell tw-px-4 tw-py-3"
            >
              <div className="tw-min-w-0">
                <p className="tw-truncate tw-text-xs tw-font-semibold tw-text-charcoal">
                  {request.type}
                </p>
                <p className="tw-text-[10px] tw-text-muted">
                  {new Date(request.createdAt).toLocaleString()}
                </p>
              </div>
              <span
                className={`tw-shrink-0 tw-rounded-full tw-border tw-px-2.5 tw-py-1 tw-text-[10px] tw-font-bold ${STATUS_STYLES[request.status]}`}
              >
                {request.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}