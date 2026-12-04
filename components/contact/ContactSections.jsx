import Arrow from '@/components/Arrow';
import Reveal from '@/components/Reveal';
import { Brand } from './ContactHeader';
import TrackedLink from './TrackedLink';
import { SITE } from '@/lib/site';
import { DISCIPLINES } from '@/lib/disciplines';
import { SERVICE_PAGES } from '@/lib/service-pages';
import ContactHeroObject from './ContactHeroObject';

export function HeroSection() {
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="contact-hero-copy">
          <span className="eyebrow"><span className="sq" /> Contact</span>
          <h1>let’s talk</h1>
          <p className="lede">Tell us what you’re working on. We’ll route it to the right engineering discipline and get back to you fast.</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="/services/">Explore our work <span aria-hidden="true"><Arrow /></span></a>
            <a className="btn btn-outline-red" href="#project-brief">Contact Us <span aria-hidden="true"><Arrow /></span></a>
          </div>
        </div>
        <ContactHeroObject />
      </div>
    </section>
  );
}

const steps = [
  ['Tell us what you need', 'Share your project, question, or technical requirement in one message.'],
  ['We route it', 'Your enquiry goes to the discipline that fits from Power to X to green data centres.'],
  ['We follow up', 'We’ll review your enquiry and contact you with the next steps.'],
];

export function ProcessBand() {
  return (
    <section className="process">
      <Reveal className="wrap process-grid">
        {steps.map(([title, text], index) => (
          <article className="step" key={title} style={{ '--i': index }}>
            <div className="step-mark" aria-hidden="true">{index + 1}</div>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </Reveal>
    </section>
  );
}

function ContactIcon({ type }) {
  if (type === 'email') {
    return <span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></svg></span>;
  }

  if (type === 'linkedin') {
    return <span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="1.5" /><path d="M7.5 10.5V17M7.5 7.2v.01M11.5 17v-4a2.6 2.6 0 0 1 5.2 0v4" /></svg></span>;
  }

  return <span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7.2 3.5 4.8 5.9c-.5.5-.6 1.2-.3 1.8 2.5 5.5 6.3 9.3 11.8 11.8.6.3 1.3.2 1.8-.3l2.4-2.4-4-3-2 2c-2.7-1.4-4.9-3.6-6.3-6.3l2-2-3-4Z" /></svg></span>;
}

export function DirectRail() {
  return (
    <aside className="rail" id="direct">
      <span className="sec-label"><span className="sq" /> Direct</span>
      <h2>Prefer to reach out directly?</h2>
      <p className="sub">We’re happy to talk pick whatever suits you.</p>

      <TrackedLink className="rail-item" href={SITE.phoneHref} eventName="telephone_click"><ContactIcon type="phone" /><span><span className="k">Phone</span><span className="v">{SITE.phoneText}</span></span></TrackedLink>
      <TrackedLink className="rail-item" href={SITE.emailHref} eventName="email_click"><ContactIcon type="email" /><span><span className="k">Email</span><span className="v">{SITE.email}</span></span></TrackedLink>
      <TrackedLink className="rail-item" href={SITE.linkedinUrl} eventName="linkedin_click" target="_blank" rel="noopener noreferrer"><ContactIcon type="linkedin" /><span><span className="k">LinkedIn</span><span className="v">{SITE.linkedinLabel}</span></span></TrackedLink>

    </aside>
  );
}

export function ContactMapSection() {
  return (
    <section className="map-section">
      <div className="wrap">
        <div className="sec-label"><span className="sq" /> Location</div>
        <div className="map-panel">
          <iframe title="Map showing the Naukaplan office in Arnavutköy, İstanbul" src="https://www.google.com/maps?q=41.1853,28.7407&z=16&output=embed" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}

export function ContactFooter() {
  return (
    <footer className="page-footer">
      <span className="footer-wireframe footer-wireframe-left" aria-hidden="true" />
      <span className="footer-wireframe footer-wireframe-right" aria-hidden="true" />
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>Engineering expertise, built with purpose, combines advanced simulation and practical insight to deliver real-world solutions.</p>
        </div>

        <nav className="footer-col footer-nav" aria-labelledby="footer-company">
          <h2 id="footer-company"><span className="sq" /> Company</h2>
          <a href="/services/">Services <span className="footer-link-arrow" aria-hidden="true"><span><Arrow /></span></span></a>
          <a href="/about/">About Us <span className="footer-link-arrow" aria-hidden="true"><span><Arrow /></span></span></a>
          <a href="/contact/">Contact Us <span className="footer-link-arrow" aria-hidden="true"><span><Arrow /></span></span></a>
        </nav>

        <nav className="footer-col footer-nav" aria-labelledby="footer-services">
          <h2 id="footer-services"><span className="sq" /> Services</h2>
          {[...DISCIPLINES].sort((a, b) => a.listTitle.length - b.listTitle.length).map((discipline) => <a href={discipline.slug === 'power-to-x' || SERVICE_PAGES[discipline.slug] ? `/services/${discipline.slug}/` : `/services/#${discipline.slug}`} key={discipline.slug}>{discipline.listTitle} <span className="footer-link-arrow" aria-hidden="true"><span><Arrow /></span></span></a>)}
        </nav>

        <div className="footer-col footer-contact">
          <h2><span className="sq" /> Get in touch</h2>
          <TrackedLink className="footer-contact-link" href={SITE.phoneHref} eventName="telephone_click"><ContactIcon type="phone" /><span>{SITE.phoneText}</span></TrackedLink>
          <TrackedLink className="footer-contact-link" href={SITE.emailHref} eventName="email_click"><ContactIcon type="email" /><span>{SITE.email}</span></TrackedLink>
          <TrackedLink className="footer-contact-link" href={SITE.linkedinUrl} eventName="linkedin_click" target="_blank" rel="noopener noreferrer"><ContactIcon type="linkedin" /><span>{SITE.linkedinLabel}</span></TrackedLink>
        </div>
      </div>
    </footer>
  );
}
