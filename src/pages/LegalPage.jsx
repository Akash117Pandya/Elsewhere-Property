import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Scale, ShieldCheck } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { LEGAL_DOCS } from '../data/legal';

/** Tailwind-styled legal document page used for Privacy Policy and Terms. */
export default function LegalPage({ docKey = 'privacy' }) {
  const doc = LEGAL_DOCS[docKey] || LEGAL_DOCS.privacy;
  usePageTitle(doc.documentTitle);

  return (
    <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal">
      <header className="tw-border-b tw-border-line tw-bg-shell">
        <div className="tw-mx-auto tw-w-full tw-max-w-[1240px] tw-px-5 tw-pb-14 tw-pt-14 sm:tw-px-8 sm:tw-pb-16 sm:tw-pt-16 lg:tw-px-10">
          <nav aria-label="Breadcrumb" className="tw-flex tw-flex-wrap tw-items-center tw-gap-2 tw-text-xs tw-font-medium tw-text-muted">
            <Link to="/" className="tw-transition-colors hover:tw-text-forest">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="tw-text-charcoal">
              {doc.documentTitle}
            </span>
          </nav>

          <div className="tw-mt-8 tw-flex tw-flex-col tw-gap-5 sm:tw-flex-row sm:tw-items-end sm:tw-justify-between">
            <div className="tw-max-w-[720px]">
              <p className="tw-inline-flex tw-items-center tw-gap-2.5 tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-forest">
                <span className="tw-h-1.5 tw-w-1.5 tw-rounded-full tw-bg-clay" aria-hidden="true" />
                Legal
              </p>
              <h1 className="tw-mt-4 tw-font-sans tw-text-[2.4rem] tw-font-semibold tw-leading-[1.05] tw-tracking-[-0.045em] tw-text-charcoal sm:tw-text-5xl">
                {doc.documentTitle}
              </h1>
              <p className="tw-mt-4 tw-text-base tw-leading-relaxed tw-text-muted">{doc.intro}</p>
            </div>

            <span className="tw-inline-flex tw-w-fit tw-flex-shrink-0 tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-line tw-bg-white tw-px-4 tw-py-2 tw-text-xs tw-font-semibold tw-text-muted tw-shadow-sm">
              {docKey === 'privacy' ? (
                <ShieldCheck size={15} className="tw-text-forest" aria-hidden="true" />
              ) : (
                <Scale size={15} className="tw-text-forest" aria-hidden="true" />
              )}
              {doc.updated}
            </span>
          </div>
        </div>
      </header>

      <div className="tw-mx-auto tw-w-full tw-max-w-[1240px] tw-px-5 tw-pb-20 tw-pt-10 sm:tw-px-8 sm:tw-pb-24 sm:tw-pt-14 lg:tw-px-10">
        <div className="tw-grid tw-grid-cols-1 tw-gap-10 lg:tw-grid-cols-[250px_minmax(0,1fr)] lg:tw-gap-14">
          <aside className="lg:tw-sticky lg:tw-top-28 lg:tw-self-start">
            <p className="tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-[0.18em] tw-text-muted">
              On this page
            </p>
            <nav aria-label="Document sections" className="tw-mt-4">
              <ul className="tw-flex tw-flex-wrap tw-gap-2 tw-rounded-2xl tw-border tw-border-line tw-bg-white tw-p-4 lg:tw-flex-col lg:tw-gap-1 lg:tw-border-0 lg:tw-bg-transparent lg:tw-p-0">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="tw-block tw-rounded-lg tw-border tw-border-line tw-bg-cream tw-px-3 tw-py-1.5 tw-text-xs tw-font-medium tw-leading-snug tw-text-muted tw-transition-colors hover:tw-border-forest-line hover:tw-text-forest lg:tw-border-0 lg:tw-bg-transparent lg:tw-px-0 lg:tw-py-1.5 lg:tw-text-sm"
                    >
                      {section.heading.replace(/^\d+\.\s*/, '')}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-px-6 tw-py-8 tw-shadow-soft sm:tw-px-10 sm:tw-py-10">
            {doc.sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className={`tw-scroll-mt-28 ${
                  index > 0 ? 'tw-mt-9 tw-border-t tw-border-line tw-pt-9' : ''
                }`}
              >
                <h2 className="tw-font-sans tw-text-[1.45rem] tw-font-semibold tw-leading-snug tw-tracking-[-0.03em] tw-text-charcoal">
                  {section.heading}
                </h2>
                <div className="tw-mt-4 tw-space-y-3.5">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="tw-text-[0.95rem] tw-leading-[1.75] tw-text-ink">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <div className="tw-mt-10 tw-flex tw-flex-col tw-gap-4 tw-rounded-2xl tw-border tw-border-forest-line tw-bg-forest-soft tw-p-5 sm:tw-flex-row sm:tw-items-center sm:tw-justify-between">
              <p className="tw-text-sm tw-leading-relaxed tw-text-forest-deep">
                Questions about this {doc.documentTitle.toLowerCase()}? Our team is happy to help.
              </p>
              <Link
                to="/contact"
                className="tw-inline-flex tw-flex-shrink-0 tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
              >
                Contact us <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>

        <div className="tw-mt-10 tw-flex tw-flex-wrap tw-items-center tw-gap-x-6 tw-gap-y-3 tw-text-sm">
          <Link
            to="/"
            className="tw-inline-flex tw-items-center tw-gap-2 tw-font-semibold tw-text-forest tw-transition-colors hover:tw-text-clay-deep"
          >
            <ArrowLeft size={15} aria-hidden="true" /> Back to home
          </Link>
          <Link
            to={docKey === 'privacy' ? '/terms' : '/privacy'}
            className="tw-inline-flex tw-items-center tw-gap-2 tw-font-semibold tw-text-muted tw-transition-colors hover:tw-text-forest"
          >
            {docKey === 'privacy' ? 'Read Terms and Conditions' : 'Read Privacy Policy'}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
