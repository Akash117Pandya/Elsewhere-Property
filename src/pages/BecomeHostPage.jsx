import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Camera,
  CheckCircle2,
  Compass,
  Globe2,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import Button from '../components/ui/Button';
import Accordion from '../components/ui/Accordion';

const SHELL = 'tw-mx-auto tw-w-full tw-max-w-[1240px] tw-px-5 sm:tw-px-8 lg:tw-px-10';

const benefits = [
  {
    icon: Globe2,
    title: 'Reach travelers across India',
    text: 'Show your home to guests searching Goa, Kerala, Rajasthan, the hills and beyond.',
  },
  {
    icon: LayoutDashboardIcon,
    title: 'Manage your property from one dashboard',
    text: 'Track listings, bookings, availability and earnings in one calm workspace.',
  },
  {
    icon: Camera,
    title: 'Showcase your property with professional listings',
    text: 'Add photographs, amenities, pricing and details that help guests choose with confidence.',
  },
];

function LayoutDashboardIcon(props) {
  return <Building2 {...props} />;
}

const steps = [
  { title: 'Create your host account', text: 'Register once and set up your host profile.' },
  { title: 'Add your property', text: 'Share details, photographs, amenities and pricing.' },
  { title: 'Review and publish', text: 'Submit for review, then publish when approved.' },
  { title: 'Welcome guests', text: 'Receive bookings and manage stays from your dashboard.' },
];

const stories = [
  {
    name: 'Meera Nair',
    place: 'Goa',
    quote: 'Hosting with Elsewhere let us share our family villa without losing the personal touch.',
  },
  {
    name: 'Raghav Singh',
    place: 'Udaipur',
    quote: 'The listing tools made it easy to present our haveli the way it deserves.',
  },
  {
    name: 'Anitha Mathew',
    place: 'Munnar',
    quote: 'We now welcome guests from all over India while keeping our own schedule.',
  },
];

const faqs = [
  {
    question: 'How do I become a host?',
    answer: 'Create a host account, add your property details and photographs, then submit your listing for review.',
  },
  {
    question: 'When does my property appear publicly?',
    answer: 'Only published listings appear in Explore Stays, destination pages and search results.',
  },
  {
    question: 'Is payment processing live?',
    answer: 'This version uses simulated bookings. Real payments will be added with the backend later.',
  },
  {
    question: 'Can I edit my listing later?',
    answer: 'Yes. You can update details, pricing, amenities and photographs from your host dashboard.',
  },
];

export default function BecomeHostPage() {
  usePageTitle('Become a Host');

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      <section className="tw-relative tw-overflow-hidden tw-bg-forest-deep tw-py-20 lg:tw-py-28">
        <img
          src="images/site/host-home.jpg"
          alt="A welcoming Elsewhere home"
          className="tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover tw-opacity-40"
        />
        <div className="tw-absolute tw-inset-0 tw-bg-gradient-to-r tw-from-[#071b14]/90 tw-to-[#071b14]/45" />
        <div className={`${SHELL} tw-relative tw-max-w-[760px]`}>
          <p className="tw-text-[10px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-white/65">
            Host with Elsewhere
          </p>
          <h1 className="tw-mt-4 tw-font-sans tw-text-4xl tw-font-semibold tw-leading-[1.02] tw-tracking-[-0.05em] tw-text-white sm:tw-text-6xl">
            Turn Your Property Into Someone's Next Favorite Destination.
          </h1>
          <p className="tw-mt-5 tw-text-base tw-leading-relaxed tw-text-white/75 sm:tw-text-lg">
            Share your space with travelers looking for extraordinary places to stay.
          </p>
          <div className="tw-mt-8 tw-flex tw-flex-wrap tw-gap-3">
            <Button to="/host/register" variant="primary" size="lg">
              Become a Host <ArrowRight size={16} className="tw-ml-2" />
            </Button>
            <Button to="/explore" variant="ghost" size="lg" className="tw-border tw-border-white/30 tw-text-white">
              Explore stays
            </Button>
          </div>
        </div>
      </section>

      <section className={`${SHELL} tw-py-16 lg:tw-py-20`}>
        <div className="tw-grid tw-gap-5 md:tw-grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div key={benefit.title} className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-6 tw-shadow-soft">
                <span className="tw-grid tw-h-12 tw-w-12 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-text-forest">
                  <Icon size={22} />
                </span>
                <h2 className="tw-mt-5 tw-font-sans tw-text-xl tw-font-semibold tw-text-charcoal">{benefit.title}</h2>
                <p className="tw-mt-2 tw-text-sm tw-leading-relaxed tw-text-muted">{benefit.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="tw-border-y tw-border-line tw-bg-shell tw-py-16 lg:tw-py-20">
        <div className={`${SHELL}`}>
          <h2 className="tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl">
            How Elsewhere works
          </h2>
          <div className="tw-mt-8 tw-grid tw-gap-4 md:tw-grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.title} className="tw-rounded-[24px] tw-border tw-border-line tw-bg-white tw-p-5 tw-shadow-soft">
                <span className="tw-grid tw-h-9 tw-w-9 tw-place-items-center tw-rounded-full tw-bg-forest tw-text-sm tw-font-bold tw-text-white">
                  {index + 1}
                </span>
                <h3 className="tw-mt-4 tw-font-sans tw-text-base tw-font-semibold tw-text-charcoal">{step.title}</h3>
                <p className="tw-mt-2 tw-text-sm tw-leading-relaxed tw-text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${SHELL} tw-py-16 lg:tw-py-20`}>
        <h2 className="tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl">
          Host success stories
        </h2>
        <div className="tw-mt-8 tw-grid tw-gap-5 md:tw-grid-cols-3">
          {stories.map((story) => (
            <blockquote key={story.name} className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-6 tw-shadow-soft">
              <div className="tw-flex tw-items-center gap-3">
                <span className="tw-grid tw-h-10 tw-w-10 tw-place-items-center tw-rounded-full tw-bg-forest-soft tw-font-bold tw-text-forest">
                  {story.name.slice(0, 1)}
                </span>
                <div>
                  <p className="tw-text-sm tw-font-bold tw-text-charcoal">{story.name}</p>
                  <p className="tw-text-xs tw-text-muted">{story.place}</p>
                </div>
              </div>
              <p className="tw-mt-4 tw-text-sm tw-leading-relaxed tw-text-muted">“{story.quote}”</p>
              <div className="tw-mt-4 tw-flex tw-gap-1 tw-text-gold">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={14} fill="currentColor" />
                ))}
              </div>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="tw-border-y tw-border-line tw-bg-shell tw-py-16 lg:tw-py-20">
        <div className={`${SHELL} tw-max-w-[820px]`}>
          <h2 className="tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em] tw-text-charcoal sm:tw-text-4xl">
            Frequently asked questions
          </h2>
          <div className="tw-mt-8">
            <Accordion
              items={faqs.map((faq) => ({ question: faq.question, answer: faq.answer }))}
            />
          </div>
        </div>
      </section>

      <section className={`${SHELL} tw-py-16 lg:tw-py-20`}>
        <div className="tw-rounded-[32px] tw-bg-forest-deep tw-p-8 tw-text-white sm:tw-p-12">
          <div className="tw-flex tw-flex-col tw-items-start tw-justify-between tw-gap-6 sm:tw-flex-row sm:tw-items-center">
            <div>
              <h2 className="tw-font-sans tw-text-3xl tw-font-semibold tw-tracking-[-0.04em]">
                Ready to host?
              </h2>
              <p className="tw-mt-2 tw-text-white/70">Start with a simple registration and add your first property.</p>
            </div>
            <Button to="/host/register" variant="primary" size="lg" className="tw-bg-white tw-text-forest-deep hover:tw-bg-cream">
              Become a Host <ArrowRight size={16} className="tw-ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}