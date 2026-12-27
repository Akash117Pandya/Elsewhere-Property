import { Check } from 'lucide-react';

const STEPS = [
  { id: 1, label: 'Reservation' },
  { id: 2, label: 'Guest details' },
  { id: 3, label: 'Payment' },
  { id: 4, label: 'Confirmation' },
];

/** Progress indicator shared by the booking flow and the confirmation page. */
export default function BookingSteps({ currentStep = 1, className = '' }) {
  return (
    <nav aria-label="Booking progress" className={className}>
      <ol className="tw-grid tw-grid-cols-4 tw-gap-2 sm:tw-gap-3">
        {STEPS.map((step) => {
          const done = step.id < currentStep;
          const active = step.id === currentStep;
          return (
            <li
              key={step.id}
              className="tw-min-w-0"
              aria-current={active ? 'step' : undefined}
            >
              <div className="tw-flex tw-items-center tw-gap-2">
                <span
                  className={`tw-grid tw-h-8 tw-w-8 tw-shrink-0 tw-place-items-center tw-rounded-full tw-border tw-text-xs tw-font-bold tw-transition-colors ${
                    done
                      ? 'tw-border-forest tw-bg-forest tw-text-white'
                      : active
                        ? 'tw-border-forest tw-bg-white tw-text-forest tw-shadow-sm'
                        : 'tw-border-line-strong tw-bg-white tw-text-muted-light'
                  }`}
                >
                  {done ? <Check size={14} aria-hidden="true" /> : step.id}
                </span>
                {step.id < STEPS.length && (
                  <span
                    className={`tw-h-px tw-min-w-2 tw-flex-1 ${
                      done ? 'tw-bg-forest' : 'tw-bg-line'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </div>
              <p
                className={`tw-mt-2 tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.1em] sm:tw-text-[11px] sm:tw-tracking-[0.12em] ${
                  active
                    ? 'tw-text-forest'
                    : done
                      ? 'tw-text-charcoal'
                      : 'tw-text-muted-light'
                }`}
              >
                {step.label}
                <span className="tw-sr-only">
                  {done ? ' (done)' : active ? ' (current step)' : ''}
                </span>
              </p>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
