import Arrow from '@/components/Arrow';
import Reveal from '@/components/Reveal';
import TrackedLink from '@/components/contact/TrackedLink';
import { DISCIPLINES } from '@/lib/disciplines';
import { PROJECTS } from '@/lib/projects';
import { findImage } from '@/lib/assets';
import { SERVICE_PAGES } from '@/lib/service-pages';
import { BRAND_MARK_PATH, BRAND_MARK_BOX } from '@/lib/brand';

/* Icon set. `h2` is set as a glyph rather than a path so the subscript reads
   correctly at small sizes. */
function ServiceIcon({ type }) {
  if (type === 'h2') {
    return <span className="service-icon-text" aria-hidden="true">H<sub>2</sub></span>;
  }
  const paths = {
    flow: <><path d="M3 8c3-3 6 3 9 0s6-3 9 0" /><path d="M3 13c3-3 6 3 9 0s6-3 9 0" /><path d="M3 18c3-3 6 3 9 0s6-3 9 0" /></>,
    building: <><path d="M4 21V6l7-3v18" /><path d="M11 10h9v11" /><path d="M7 9h.01M7 13h.01M7 17h.01M15 14h.01M15 18h.01" /></>,
    ship: <><path d="M3 18c1.6 1.3 3.2 2 4.8 2s3.2-.7 4.8-2c1.6 1.3 3.2 2 4.8 2s3.2-.7 4.6-2" /><path d="M5 15V9h14l-2 6" /><path d="M9 9V5h5" /></>,
    plant: <><path d="M3 21V11l5-3v13" /><path d="M8 13h6v8" /><path d="M14 21V7l4-3v17" /><path d="M18 10h3v11" /></>,
    server: <><rect x="3" y="4" width="18" height="6" rx="1" /><rect x="3" y="14" width="18" height="6" rx="1" /><path d="M7 7h.01M7 17h.01" /></>,
    chat: <><path d="M4 5h16v11H9l-5 4V5Z" /><path d="M8 10h.01M12 10h.01M16 10h.01" /></>,
    search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
    pencil: <><path d="m5 19 4-1 10-10-3-3L6 15Z" /><path d="m13 8 3 3" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.8 2.8L16.5 9" /></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    plane: <path d="m3 11 18-8-7 18-3-7Z" />,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>;
}

/* Stands in for a photograph until one is dropped into /public/services. */
function ImageSlot({ src, alt, className = '' }) {
  if (src) return <img className={className} src={src} alt={alt} loading="lazy" />;
  return (
    <span className={`image-slot ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
        <rect width="160" height="100" fill="var(--placeholder-bg)" />
        <rect x="18" y="20" width="42" height="42" fill="var(--red)" opacity=".22" />
        <rect x="70" y="34" width="28" height="28" fill="none" stroke="var(--red)" strokeWidth="1.5" opacity=".5" />
        <rect x="108" y="20" width="34" height="34" fill="var(--ink)" opacity=".14" />
        <rect x="70" y="72" width="52" height="12" fill="var(--ink)" opacity=".08" />
      </svg>
    </span>
  );
}

export function ServicesHero() {
  const heroOne = findImage('services', 'building-physics');
  const heroTwo = findImage('services', 'plant-engineering');
  return (
    <section className="svc-hero">
      <div className="wrap svc-hero-inner">
        <div className="svc-hero-copy">
          <span className="eyebrow"><span className="sq" /> Our services</span>
          <h1>Engineering solutions for<br /><em>lasting progress</em></h1>
          <p className="lede">From initial concept to final delivery, we provide specialist engineering and consultancy services that help organisations solve complex challenges and create sustainable value across industries.</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#what-we-offer">Explore our work <span aria-hidden="true"><Arrow /></span></a>
            <TrackedLink className="btn btn-outline-red" href="/contact/" eventName="services_hero_cta">Discuss your project <span aria-hidden="true"><Arrow /></span></TrackedLink>
          </div>
        </div>

        {/* Collage. The two photo slots fill in from
            /public/services/hero-1.* and hero-2.*; without them the brand
            geometry stands on its own. */}
        <div className="svc-collage" aria-hidden="true">
          {heroOne && <img className="collage-photo collage-photo-a" src={heroOne} alt="" />}
          {heroTwo && <img className="collage-photo collage-photo-b" src={heroTwo} alt="" />}
          <span className="collage-dots" />
          <span className="collage-outline collage-outline-a" />
          <span className="collage-outline collage-outline-b" />
          <span className="collage-outline collage-outline-c" />
          <span className="collage-tint" />
          <span className="collage-ink" />
          <span className="collage-cube">
            <svg viewBox={BRAND_MARK_BOX}><path d={BRAND_MARK_PATH} /></svg>
          </span>
          <span className="collage-axis collage-axis-a" />
          <span className="collage-axis collage-axis-b" />
        </div>
      </div>
    </section>
  );
}

export function ServiceList() {
  return (
    <section className="svc-offer" id="what-we-offer">
      <div className="wrap svc-offer-grid">
        <Reveal className="svc-offer-intro">
          <div className="sec-label"><span className="sq" /> What we offer</div>
          <h2><span>Specialist services</span><span>Measurable results</span></h2>
        </Reveal>

        <div className="svc-rows">
          {DISCIPLINES.map((discipline) => (
            <Reveal as="a" className="svc-row" id={discipline.slug} key={discipline.slug} href={discipline.slug === 'power-to-x' || SERVICE_PAGES[discipline.slug] ? `/services/${discipline.slug}/` : `/contact/?service=${discipline.slug}`}>
              <span className="svc-row-icon"><ServiceIcon type={discipline.icon} /></span>
              <span className="svc-row-copy">
                <span className="svc-row-title">{discipline.listTitle}</span>
                <span className="svc-row-blurb">{discipline.blurb}</span>
              </span>
              <ImageSlot className="svc-row-image" src={discipline.image || findImage('services', discipline.slug)} alt="" />
              <span className="svc-row-go" aria-hidden="true"><Arrow /></span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  ['chat', 'Understand', 'We learn your goals, challenges and constraints.'],
  ['search', 'Analyse', 'We assess the options using proven methods.'],
  ['pencil', 'Design', 'We create practical, buildable solutions for your needs.'],
  ['check', 'Deliver', 'We support delivery with clear outputs and expert guidance.'],
  ['chart', 'Optimise', 'We refine performance for long‑term value.'],
];

export function Approach() {
  return (
    <section className="svc-approach">
      <div className="wrap svc-approach-grid">
        <Reveal className="svc-approach-intro">
          <div className="sec-label"><span className="sq" /> Our approach</div>
          <h2><span>A proven process</span><span>Consistent outcomes</span></h2>
        </Reveal>
        <Reveal className="svc-steps">
          {STEPS.map(([icon, title, text], index) => (
            <article className="svc-step" key={title} style={{ '--i': index }}>
              <span className="svc-step-icon"><ServiceIcon type={icon} /></span>
              <span className="svc-step-no">{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function RealImpact() {
  if (!PROJECTS.length) return null;
  return (
    <section className="svc-impact">
      <div className="wrap svc-impact-grid">
        <Reveal className="svc-impact-intro">
          <div className="sec-label"><span className="sq" /> Real impact</div>
          <h2>Solving complex challenges</h2>
          <p>Our solutions are trusted by organisations worldwide to deliver safer, smarter and more sustainable outcomes.</p>
        </Reveal>
        <Reveal className="svc-impact-cards">
          {PROJECTS.map((project) => (
            <article className="svc-case" key={project.title}>
              <ImageSlot className="svc-case-image" src={project.image || findImage('services', project.slug)} alt="" />
              <div className="svc-case-body">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                {/* Same label either way; without a href it stays plain text
                    rather than becoming a link that leads nowhere. */}
                {project.href
                  ? <a className="svc-case-link" href={project.href}>View case study <span aria-hidden="true"><Arrow /></span></a>
                  : <span className="svc-case-link">Engineering solution</span>}
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
