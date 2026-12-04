import Arrow from '@/components/Arrow';
import TrackedLink from '@/components/contact/TrackedLink';

/* Red band that sits directly above the footer on every page except Contact,
   which is where it sends people. */
export default function CtaBanner({
  eyebrow = 'Let\u2019s create a better tomorrow',
  title = 'Ready to start your next project?',
  buttonLabel = 'Get in touch',
}) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <div className="cta-band-inner">
          <span className="cta-band-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="m3 11 18-8-7 18-3-7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <div className="cta-band-copy">
            <small className="cta-band-custom-eyebrow">{eyebrow}</small>
            <h2>{title}</h2>
          </div>
          <TrackedLink className="cta-band-btn" href="/contact/" eventName="cta_band_click">{buttonLabel} <span aria-hidden="true"><Arrow /></span></TrackedLink>
          <span className="cta-band-dots" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
