import { useState } from 'react';
import { ArrowRight, Check, CheckCircle2, ShieldCheck } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import AppIcon from '../components/ui/AppIcon';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import SectionHeading from '../components/ui/SectionHeading';
import { useToast } from '../context/ToastContext';
import destinations from '../data/destinations';
import { PROPERTY_TYPES } from '../data/properties';
import { HOST_BENEFITS, PROCESS_STEPS, VALUES } from '../data/content';

const ABOUT_STATS = [
  { value: '120+', label: 'Homes visited & listed' },
  { value: '12', label: 'Destinations across India' },
  { value: '4.9/5', label: 'Average guest rating' },
  { value: '18', label: 'People who make it happen' },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY_HOST_FORM = {
  name: '',
  email: '',
  phone: '',
  city: '',
  propertyType: '',
  message: '',
};

export default function AboutPage() {
  usePageTitle('About us');
  const { showToast } = useToast();
  const [form, setForm] = useState(EMPTY_HOST_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field) => (event) => {
    const { value } = event.target;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || errors.form) {
      setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
    }
  };

  const handleHostSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (form.name.trim().length < 2) nextErrors.name = 'Please tell us your full name.';
    if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = 'Enter a valid email address.';
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Enter a valid phone number with at least 10 digits.';
    }
    if (!form.city) nextErrors.city = 'Choose the city or region your home is in.';
    if (!form.propertyType) nextErrors.propertyType = 'Choose the type of property.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(`host-${firstField}`)?.focus();
      return;
    }

    setSubmitted(true);
    showToast('Thank you. Our host team will be in touch within two working days.', 'success');
  };

  const resetHostForm = () => {
    setForm(EMPTY_HOST_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="page about-page">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <header className="about-hero">
        <div className="container about-hero__grid">
          <div className="about-hero__copy">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Our story · Since 2021
            </p>
            <h1 className="about-hero__title">
              We’re building the most <span className="serif-accent">trusted</span> way to stay in
              India.
            </h1>
            <p className="about-hero__lead">
              Elsewhere began with one simple belief: the best trips are not about ticking off
              sights. They are about waking up somewhere that feels right — and being looked after
              by people who genuinely care.
            </p>
            <div className="about-hero__actions">
              <a href="#become-a-host" className="btn btn--primary btn--md">
                Become a Host <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#our-story" className="text-link text-link--dark">
                Read our story <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="about-hero__visual" aria-hidden="true">
            <figure className="about-hero__figure about-hero__figure--main">
              <img src="images/site/story-home.jpg" alt="" />
            </figure>
            <figure className="about-hero__figure about-hero__figure--small">
              <img src="images/site/editorial-courtyard.jpg" alt="" loading="lazy" />
            </figure>
            <div className="about-hero__badge">
              <ShieldCheck size={20} />
              <span>
                <strong>120+ homes. One standard.</strong>
                Visited, photographed and priced by us.
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Stats ────────────────────────────────────────────── */}
      <section className="about-stats" aria-label="Elsewhere in numbers">
        <div className="container about-stats__grid">
          {ABOUT_STATS.map((stat) => (
            <div className="about-stats__item" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Story ────────────────────────────────────────────── */}
      <section className="section" id="our-story">
        <div className="container about-story">
          <div className="about-story__copy">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Why we exist
            </p>
            <h2 className="about-story__title">
              It started with a leaky roof and a <span className="serif-accent">very kind host.</span>
            </h2>
            <p>
              In 2021, two friends booked a “beachfront villa” in Goa that turned out to be neither.
              The photos were old, the host was unreachable, and the weekend felt like a gamble.
              The next morning, a neighbour called her cousin — who owned a spare room two lanes
              from the sea — and saved the trip.
            </p>
            <p>
              That stay was simple, spotless and full of warmth. It reminded us that India is full
              of remarkable homes and generous hosts. They were just hard to find, and harder to
              trust. So we started Elsewhere to find them, visit them and tell their stories
              honestly.
            </p>
            <p>
              Today we work with over a hundred hosts across twelve destinations. The idea is still
              the same: fewer listings, more care. Every home is one we would send our own family
              to.
            </p>
          </div>

          <aside className="about-quote">
            <figure className="about-quote__figure">
              <img
                src="images/site/editorial-terrace.jpg"
                alt="A relaxed living room with cane lamps, plants and warm wood"
                loading="lazy"
              />
            </figure>
            <blockquote>
              “A great stay is not about marble floors or a fancy lobby. It is about feeling
              expected. That is the feeling we want every guest to have.”
            </blockquote>
            <p className="about-quote__byline">
              <strong>Naina Kapoor &amp; Kabir Sethi</strong>
              Co-founders, Elsewhere
            </p>
          </aside>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────── */}
      <section className="section section--sand" id="values">
        <div className="container">
          <SectionHeading
            eyebrow="What we stand for"
            title="Four things we refuse to compromise on."
            description="They shape which homes we choose, how we price them and how we show up when something goes wrong."
            align="center"
          />
          <div className="values-grid">
            {VALUES.map((value, index) => (
              <article className="value-card reveal-item" key={value.title} style={{ '--i': index }}>
                <div className="value-card__top">
                  <span className="value-card__icon" aria-hidden="true">
                    <AppIcon name={value.icon} size={24} />
                  </span>
                  <span className="value-card__number">0{index + 1}</span>
                </div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="How a home joins Elsewhere"
            title="Four steps. Zero shortcuts."
            description="We add only a handful of new homes each month, because every one goes through the same careful process."
          />
          <ol className="process-grid">
            {PROCESS_STEPS.map((step, index) => (
              <li className="process-step reveal-item" key={step.number} style={{ '--i': index }}>
                <span className="process-step__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Host with us ─────────────────────────────────────── */}
      <section className="section section--sand" id="become-a-host">
        <div className="container host-section">
          <div className="host-section__copy">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Become a Host
            </p>
            <h2 className="host-section__title">
              Turn your spare keys into something <span className="serif-accent">special.</span>
            </h2>
            <p className="host-section__lead">
              Whether it is a family home that sits empty most of the year, a villa you built
              yourself or a cottage with a view — we would love to see it. You host. We handle the
              rest.
            </p>

            <ul className="host-benefits">
              {HOST_BENEFITS.map((benefit) => (
                <li key={benefit}>
                  <span aria-hidden="true">
                    <Check size={15} />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="host-quickfacts">
              <div>
                <strong>₹0</strong>
                <span>Listing fee</span>
              </div>
              <div>
                <strong>48 hrs</strong>
                <span>Payout after check-in</span>
              </div>
              <div>
                <strong>2 days</strong>
                <span>Reply time, max</span>
              </div>
            </div>

            <p className="host-section__contact">
              Prefer to talk first? Call <a href="tel:+918047128800">+91 80 4712 8800</a> or write to{' '}
              <a href="mailto:hosts@elsewhere.in">hosts@elsewhere.in</a>.
            </p>
          </div>

          <div className="host-form-card">
            {submitted ? (
              <div className="form-success" role="status">
                <span className="form-success__icon" aria-hidden="true">
                  <CheckCircle2 size={30} />
                </span>
                <p className="eyebrow">Form received</p>
                <h3>Thank you, {form.name.trim().split(' ')[0]}!</h3>
                <p>
                  Our host team will write to <strong>{form.email}</strong> within two working days
                  to learn more about your home in {form.city} and plan a visit at a time that
                  suits you.
                </p>
                <Button variant="secondary" onClick={resetHostForm}>
                  Submit another home
                </Button>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleHostSubmit} noValidate>
                <div className="form-grid__head">
                  <h3>Tell us about your home</h3>
                  <p>It takes about two minutes. No documents needed yet.</p>
                </div>

                {errors.form && (
                  <p className="form-alert" role="alert">
                    {errors.form}
                  </p>
                )}

                <div className="form-row">
                  <Input
                    id="host-name"
                    label="Full name"
                    placeholder="e.g. Meera Nair"
                    autoComplete="name"
                    value={form.name}
                    onChange={updateField('name')}
                    error={errors.name}
                  />
                  <Input
                    id="host-email"
                    label="Email address"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={form.email}
                    onChange={updateField('email')}
                    error={errors.email}
                  />
                </div>

                <div className="form-row">
                  <Input
                    id="host-phone"
                    label="Phone number"
                    type="tel"
                    placeholder="+91 98450 12345"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={updateField('phone')}
                    error={errors.phone}
                  />
                  <Select
                    id="host-city"
                    label="Where is your home?"
                    placeholder="Choose a city or region"
                    options={[
                      ...destinations.map((destination) => ({
                        value: destination.name,
                        label: `${destination.name}, ${destination.state}`,
                      })),
                      { value: 'Elsewhere in India', label: 'Elsewhere in India' },
                    ]}
                    value={form.city}
                    onChange={updateField('city')}
                    error={errors.city}
                  />
                </div>

                <Select
                  id="host-propertyType"
                  label="Type of property"
                  placeholder="Choose a property type"
                  options={PROPERTY_TYPES}
                  value={form.propertyType}
                  onChange={updateField('propertyType')}
                  error={errors.propertyType}
                />

                <Textarea
                  id="host-message"
                  label="Tell us a little about the home (optional)"
                  rows={4}
                  placeholder="The setting, the rooms, what makes it special, and how you would like to host…"
                  value={form.message}
                  onChange={updateField('message')}
                />

                <Button type="submit" size="lg" fullWidth>
                  Send my home for review <ArrowRight size={17} aria-hidden="true" />
                </Button>
                <p className="form-fineprint">
                  By sending this form you agree to be contacted by our host team. No listing fee,
                  no exclusivity and no pressure.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── Closing CTA ──────────────────────────────────────── */}
      <section className="section section--tight">
        <div className="container">
          <div className="simple-cta">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Come say hello
              </p>
              <h2>Questions, ideas or a home we should see?</h2>
              <p>We read every message ourselves. A real person will write back.</p>
            </div>
            <div className="simple-cta__actions">
              <Button to="/contact" size="lg">
                Contact us <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button to="/explore" variant="secondary" size="lg">
                Explore stays
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
