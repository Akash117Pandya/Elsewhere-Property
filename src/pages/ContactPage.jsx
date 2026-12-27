import { useState } from 'react';
import {
  ArrowDown,
  CheckCircle2,
  Clock,
  Headphones,
  Send,
  ShieldCheck,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import Accordion from '../components/ui/Accordion';
import AppIcon from '../components/ui/AppIcon';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import SectionHeading from '../components/ui/SectionHeading';
import { useToast } from '../context/ToastContext';
import { CONTACT_DETAILS, CONTACT_TOPICS, FAQS } from '../data/content';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY_FORM = {
  name: '',
  email: '',
  topic: '',
  reference: '',
  message: '',
};

export default function ContactPage() {
  usePageTitle('Contact us');
  const { showToast } = useToast();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field) => (event) => {
    const { value } = event.target;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || errors.form) {
      setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (form.name.trim().length < 2) nextErrors.name = 'Please tell us your name.';
    if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = 'Enter a valid email address.';
    if (!form.topic) nextErrors.topic = 'Choose a topic so we can route your message.';
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Tell us a little more — at least 10 characters, please.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(`contact-${firstField}`)?.focus();
      return;
    }

    setSubmitted(true);
    showToast('Message sent. A real person will reply soon.', 'success');
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="page contact-page">
      {/* ── Header ───────────────────────────────────────────── */}
      <header className="page-head page-head--contact">
        <div className="container page-head__inner page-head__inner--center">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            Contact us
          </p>
          <h1 className="page-head__title">
            We’re here, <span className="serif-accent">wherever you are.</span>
          </h1>
          <p className="page-head__lead">
            Planning a trip, dreaming about one or already on it — write to us. A real person from
            our team will get back to you, usually within a couple of hours.
          </p>
        </div>
      </header>

      {/* ── Contact channels ─────────────────────────────────── */}
      <section className="contact-channels" aria-label="Ways to reach us">
        <div className="container contact-channels__grid">
          {CONTACT_DETAILS.map((detail) => {
            const content = (
              <>
                <span className="contact-channel__icon" aria-hidden="true">
                  <AppIcon name={detail.icon} size={20} />
                </span>
                <div>
                  <span className="contact-channel__label">{detail.label}</span>
                  <strong>{detail.value}</strong>
                  <p>{detail.note}</p>
                </div>
              </>
            );
            return detail.href ? (
              <a className="contact-channel reveal-item" href={detail.href} key={detail.label}>
                {content}
              </a>
            ) : (
              <div className="contact-channel" key={detail.label}>
                {content}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Form + support aside ─────────────────────────────── */}
      <section className="section contact-main">
        <div className="container contact-layout">
          <div className="contact-form-card">
            {submitted ? (
              <div className="form-success" role="status">
                <span className="form-success__icon" aria-hidden="true">
                  <CheckCircle2 size={30} />
                </span>
                <p className="eyebrow">Message sent</p>
                <h2>Thank you, {form.name.trim().split(' ')[0]}.</h2>
                <p>
                  We have received your note about “{form.topic.toLowerCase()}” and will reply to{' '}
                  <strong>{form.email}</strong> shortly. Our usual reply time is under two hours
                  during support hours.
                </p>
                <Button variant="secondary" onClick={resetForm}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit} noValidate>
                <div className="form-grid__head">
                  <p className="eyebrow">Send us a note</p>
                  <h2>What can we help with?</h2>
                </div>

                {errors.form && (
                  <p className="form-alert" role="alert">
                    {errors.form}
                  </p>
                )}

                <div className="form-row">
                  <Input
                    id="contact-name"
                    label="Your name"
                    placeholder="e.g. Ananya Sharma"
                    autoComplete="name"
                    value={form.name}
                    onChange={updateField('name')}
                    error={errors.name}
                  />
                  <Input
                    id="contact-email"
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
                  <Select
                    id="contact-topic"
                    label="What is this about?"
                    placeholder="Choose a topic"
                    options={CONTACT_TOPICS}
                    value={form.topic}
                    onChange={updateField('topic')}
                    error={errors.topic}
                  />
                  <Input
                    id="contact-reference"
                    label="Booking reference (optional)"
                    placeholder="e.g. SS-8K2M4Q"
                    value={form.reference}
                    onChange={updateField('reference')}
                  />
                </div>

                <Textarea
                  id="contact-message"
                  label="Your message"
                  rows={6}
                  placeholder="Tell us a little about what you need. Dates, destination, group size and anything else that helps…"
                  value={form.message}
                  onChange={updateField('message')}
                  error={errors.message}
                />

                <div className="contact-form__foot">
                  <Button type="submit" size="lg">
                    Send message <Send size={16} aria-hidden="true" />
                  </Button>
                  <p className="form-fineprint">
                    We use your details only to reply to this message.
                  </p>
                </div>
              </form>
            )}
          </div>

          <aside className="contact-aside">
            <div className="contact-help">
              <span className="contact-help__icon" aria-hidden="true">
                <Headphones size={22} />
              </span>
              <h3>Need an answer right now?</h3>
              <p>
                Our guest team is on chat and phone every day, from 8 am to 10 pm IST. Average
                reply time is under two hours.
              </p>
              <ul className="contact-help__list">
                <li>
                  <Clock size={16} aria-hidden="true" />
                  <span>
                    <strong>8 am – 10 pm IST</strong>, every day of the year
                  </span>
                </li>
                <li>
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>
                    <strong>Urgent booking help?</strong> Call +91 80 4712 8800
                  </span>
                </li>
              </ul>
              <a href="#faqs" className="btn btn--secondary btn--md btn--full">
                Jump to FAQs <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>

            <figure className="contact-quote">
              <img
                src="images/site/auth-pool.jpg"
                alt="A tranquil pool deck overlooking the sea at dusk"
                loading="lazy"
              />
              <div className="contact-quote__overlay">
                <div className="contact-quote__avatars" aria-hidden="true">
                  <Avatar name="Devika Menon" size="sm" tone="clay" />
                  <Avatar name="Farhan Qureshi" size="sm" tone="forest" />
                  <Avatar name="Tara Joshi" size="sm" tone="sand" />
                </div>
                <blockquote>
                  “The best travel problem is choosing which stay. For everything else, we’re
                  here.”
                </blockquote>
                <figcaption>The Elsewhere guest team</figcaption>
              </div>
            </figure>
          </aside>
        </div>
      </section>

      {/* ── FAQs ─────────────────────────────────────────────── */}
      <section className="section section--sand" id="faqs">
        <div className="container faqs">
          <SectionHeading
            eyebrow="FAQs"
            title="Good questions, straight answers."
            description="The things guests ask us most, before they book and after. If yours is not here, write to us."
            align="center"
          />
          <Accordion items={FAQS} defaultOpen={0} />
          <p className="faqs__foot">
            Still unsure about something?{' '}
            <a href="mailto:hello@elsewhere.in" className="text-link">
              Email hello@elsewhere.in
            </a>{' '}
            and we will answer personally.
          </p>
        </div>
      </section>
    </div>
  );
}
