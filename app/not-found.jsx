import Arrow from '@/components/Arrow';
import ContactHeader from '@/components/contact/ContactHeader';
import { ContactFooter } from '@/components/contact/ContactSections';
import { DISCIPLINES } from '@/lib/disciplines';
import { SERVICE_PAGES } from '@/lib/service-pages';

export const metadata = {
  title: { absolute: 'Page Not Found | Naukaplan' },
  description: 'That page does not exist. Browse Naukaplan’s engineering disciplines or get in touch.',
  // A missing page should never be indexed, but the links on it should still be followed.
  robots: { index: false, follow: true },
};

/* Same URL rule the services list uses: disciplines with long-form content get
   their own page, the rest anchor into the services index. */
function disciplineHref(slug) {
  return slug === 'power-to-x' || SERVICE_PAGES[slug] ? `/services/${slug}/` : `/services/#${slug}`;
}

export default function NotFound() {
  return (
    <div className="contact-page not-found-page">
      <ContactHeader active="" showCta />
      <section className="nf-hero">
        <div className="wrap">
          <span className="eyebrow"><span className="sq" /> Error 404</span>
          <h1>This page doesn’t exist<span className="dot">.</span></h1>
          <p className="lede">The link may be out of date, or the address mistyped. Everything we do is one
            step away &mdash; pick a discipline below, or tell us what you were looking for.</p>
          <div className="nf-actions">
            <a className="btn btn-primary" href="/">Back to home <span aria-hidden="true"><Arrow /></span></a>
            <a className="btn btn-outline-red" href="/contact/">Get in touch <span aria-hidden="true"><Arrow /></span></a>
          </div>
        </div>
      </section>

      <section className="nf-services">
        <div className="wrap">
          <div className="sec-label"><span className="sq" /> Our disciplines</div>
          <div className="nf-grid">
            {DISCIPLINES.map((discipline) => (
              <a className="nf-card" href={disciplineHref(discipline.slug)} key={discipline.slug}>
                <span className="nf-card-title">{discipline.listTitle}</span>
                <span className="nf-card-go" aria-hidden="true"><Arrow /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <ContactFooter />
    </div>
  );
}
