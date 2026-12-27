import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from 'lucide-react';
import Logo from '../ui/Logo';
import { useToast } from '../../context/ToastContext';

const EXPLORE_LINKS = [
  { label: 'All stays', to: '/explore' },
  { label: 'Luxury villas', to: '/explore?type=Villa' },
  { label: 'Mountain cabins', to: '/explore?collection=Hills&type=Cottage' },
  { label: 'Beach houses', to: '/explore?collection=Beach' },
  { label: 'Heritage homes', to: '/explore?type=Heritage%20Home' },
  { label: 'Farmhouses', to: '/explore?type=Farmhouse' },
];

const DESTINATION_LINKS = [
  { label: 'Udaipur', to: '/explore?destination=Udaipur' },
  { label: 'Jaipur', to: '/explore?destination=Jaipur' },
  { label: 'North Goa', to: '/explore?destination=North+Goa' },
  { label: 'Manali', to: '/explore?destination=Manali' },
  { label: 'Munnar', to: '/explore?destination=Munnar' },
  { label: 'Rishikesh', to: '/explore?destination=Rishikesh' },
  { label: 'All destinations', to: '/destinations' },
];

const COMPANY_LINKS = [
  { label: 'About Elsewhere', to: '/about' },
  { label: 'Become a Host', to: '/about#become-a-host' },
  { label: 'Contact', to: '/contact' },
  { label: 'Wishlist', to: '/wishlist' },
  { label: 'Sign in', to: '/login' },
];

const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms and Conditions', to: '/terms' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: Instagram },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: Facebook },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: Youtube },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: Linkedin },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="tw-font-sans tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-cream">
        {title}
      </h3>
      <ul className="tw-mt-5 tw-space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              className="tw-text-sm tw-text-cream/65 tw-transition-colors tw-duration-200 hover:tw-text-cream"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = (event) => {
    event.preventDefault();
    const clean = email.trim();
    if (!EMAIL_PATTERN.test(clean)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    showToast('You’re on the list. Look out for our next letter.', 'success');
  };

  return (
    <footer className="tw-scope tw-bg-forest-deep tw-font-sans tw-text-cream/70">
      <div className="tw-mx-auto tw-w-full tw-max-w-[1240px] tw-px-5 sm:tw-px-8 lg:tw-px-10">
        {/* Newsletter */}
        <div className="tw-grid tw-gap-8 tw-border-b tw-border-white/10 tw-py-14 sm:tw-py-16 lg:tw-grid-cols-[1fr_460px] lg:tw-items-center lg:tw-gap-16 lg:tw-py-20">
          <div>
            <p className="tw-inline-flex tw-items-center tw-gap-2.5 tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-[#F3D4BD]">
              <span className="tw-h-1.5 tw-w-1.5 tw-rounded-full tw-bg-[#E09A6E]" aria-hidden="true" />
              The Elsewhere Edit
            </p>
            <h2 className="tw-mt-4 tw-font-sans tw-text-[2rem] tw-font-semibold tw-leading-[1.06] tw-tracking-[-0.04em] tw-text-cream sm:tw-text-[2.6rem]">
              A slower inbox.{' '}
              <span className="tw-font-serif tw-font-normal tw-italic tw-text-[#F3D4BD]">
                Once a month.
              </span>
            </h2>
            <p className="tw-mt-4 tw-max-w-[460px] tw-text-sm tw-leading-relaxed tw-text-cream/60">
              New homes, quiet corners and small travel notes from across India. No noise, ever.
            </p>
          </div>

          <div>
            {subscribed ? (
              <div
                role="status"
                className="tw-flex tw-items-start tw-gap-3 tw-rounded-2xl tw-border tw-border-white/15 tw-bg-white/5 tw-p-5"
              >
                <CheckCircle2 size={22} className="tw-mt-0.5 tw-shrink-0 tw-text-[#9BD8B9]" aria-hidden="true" />
                <div>
                  <strong className="tw-block tw-text-sm tw-font-semibold tw-text-cream">
                    You’re on the list.
                  </strong>
                  <p className="tw-mt-1 tw-text-sm tw-leading-relaxed tw-text-cream/60">
                    Our next letter will find you at {email.trim()}.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate aria-label="Subscribe to the Elsewhere Edit">
                <label className="tw-sr-only" htmlFor="newsletter-email">
                  Email address
                </label>
                <div className="tw-flex tw-flex-col tw-gap-2 sm:tw-flex-row sm:tw-items-center sm:tw-rounded-full sm:tw-border sm:tw-border-white/15 sm:tw-bg-white/5 sm:tw-p-1.5">
                  <input
                    id="newsletter-email"
                    type="email"
                    className="tw-w-full tw-rounded-full tw-border tw-border-white/15 tw-bg-white/5 tw-px-5 tw-py-3.5 tw-text-sm tw-text-cream tw-outline-none tw-transition-colors placeholder:tw-text-cream/40 focus:tw-border-white/40 sm:tw-min-w-0 sm:tw-flex-1 sm:tw-border-0 sm:tw-bg-transparent"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (error) setError('');
                    }}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={error ? 'newsletter-error' : undefined}
                  />
                  <button
                    type="submit"
                    className="tw-inline-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-bg-cream tw-px-6 tw-py-3.5 tw-text-sm tw-font-bold tw-text-forest-deep tw-transition-colors tw-duration-300 hover:tw-bg-[#EFD9C8] sm:tw-shrink-0"
                  >
                    Subscribe <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
                {error && (
                  <p id="newsletter-error" className="tw-mt-2 tw-pl-4 tw-text-xs tw-text-[#F3A89D]">
                    {error}
                  </p>
                )}
                <p className="tw-mt-2 tw-pl-4 tw-text-xs tw-text-cream/45">
                  One email a month. Unsubscribe whenever you like.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Link columns */}
        <div className="tw-grid tw-grid-cols-1 tw-gap-x-8 tw-gap-y-10 tw-border-b tw-border-white/10 tw-py-14 md:tw-grid-cols-2 lg:tw-grid-cols-[1.55fr_1fr_1fr_0.9fr_0.95fr] lg:tw-gap-8">
          <div className="md:tw-col-span-2 lg:tw-col-span-1">
            <Logo variant="light" />
            <h3 className="tw-mt-6 tw-font-sans tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-cream">
              About Elsewhere
            </h3>
            <p className="tw-mt-4 tw-max-w-[320px] tw-text-sm tw-leading-relaxed tw-text-cream/60">
              Elsewhere curates thoughtful stays across India. Every home is visited by our team,
              so travellers can book with confidence and hosts can share their place with the
              world.
            </p>
            <div className="tw-mt-5 tw-flex tw-flex-col tw-gap-1.5 tw-text-sm">
              <a
                href="mailto:hello@elsewhere.in"
                className="tw-w-fit tw-text-cream/80 tw-transition-colors hover:tw-text-cream"
              >
                hello@elsewhere.in
              </a>
              <a
                href="tel:+918047128800"
                className="tw-w-fit tw-text-cream/80 tw-transition-colors hover:tw-text-cream"
              >
                +91 80 4712 8800
              </a>
            </div>

            <div className="tw-mt-6 tw-flex tw-items-center tw-gap-2.5">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Elsewhere on ${social.label}`}
                    className="tw-grid tw-h-10 tw-w-10 tw-place-items-center tw-rounded-full tw-border tw-border-white/15 tw-bg-white/5 tw-text-cream/80 tw-transition-all tw-duration-300 hover:tw-border-white/40 hover:tw-bg-cream hover:tw-text-forest-deep"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <FooterColumn title="Explore Stays" links={EXPLORE_LINKS} />
          <FooterColumn title="Destinations" links={DESTINATION_LINKS} />
          <FooterColumn title="Company" links={COMPANY_LINKS} />
          <FooterColumn title="Legal" links={LEGAL_LINKS} />
        </div>

        {/* Bottom bar */}
        <div className="tw-flex tw-flex-col tw-gap-2 tw-py-7 tw-text-xs tw-text-cream/45 sm:tw-flex-row sm:tw-items-center sm:tw-justify-between">
          <p>© {new Date().getFullYear()} Elsewhere Hospitality Pvt. Ltd. All rights reserved.</p>
          <p>
            Website made by Akash Pandya ·{' '}
            <a href="mailto:akash117pandya@gmail.com" className="tw-underline hover:tw-text-cream">
              akash117pandya@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
