import Arrow from '@/components/Arrow';
import Reveal from '@/components/Reveal';
import TrackedLink from '@/components/contact/TrackedLink';
import { DISCIPLINES } from '@/lib/disciplines';
import { SERVICE_PAGES } from '@/lib/service-pages';
import { BRAND_MARK_PATH, BRAND_MARK_TIGHT } from '@/lib/brand';

/* Icon set shared by every service page. Keys are referenced from
   lib/service-pages.js, so adding a page needs no change here unless it wants
   a shape that does not exist yet. */
export function DetailIcon({ type }) {
  const paths = {
    wind: <><path d="M3 8h11a3 3 0 1 0-3-3" /><path d="M3 13h15a3 3 0 1 1-3 3" /><path d="M3 18h9" /></>,
    air: <><path d="M4 9c3-3 6 3 9 0s5-2 7 0" /><path d="M4 15c3-3 6 3 9 0s5-2 7 0" /></>,
    sun: <><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" /></>,
    fire: <><path d="M12 3s5 4.5 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2-5 .5 2 1.5 2.5 2 2 .5-2-1-4 1-6Z" /></>,
    eye: <><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6Z" /><circle cx="12" cy="12" r="2.8" /></>,
    target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3.5" /><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.8 2.8L16.5 9" /></>,
    chart: <><path d="M4 20V11M10 20V5M16 20v-6M22 20H2" /></>,
    cube: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></>,
    city: <><path d="M3 21V8l6-3v16" /><path d="M9 12h7v9" /><path d="M16 21V6l5-2v17" /><path d="M6 11h.01M6 15h.01M12 16h.01" /></>,
    room: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 15h18M9 19v-4" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>,
    frame: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M8 9h8M8 13h5" /></>,
    flow: <><path d="M3 7c4-3 8 3 12 0s5-1 6 0" /><path d="M3 13c4-3 8 3 12 0s5-1 6 0" /><path d="M3 19c4-3 8 3 12 0s5-1 6 0" /></>,
    car: <><path d="M4 15h16l-1.5-4.5a2 2 0 0 0-2-1.5h-9a2 2 0 0 0-2 1.5L4 15Z" /><path d="M4 15v3M20 15v3" /><circle cx="8" cy="15.5" r="1.6" /><circle cx="16" cy="15.5" r="1.6" /></>,
    ship: <><path d="M3 18c1.6 1.3 3.2 2 4.8 2s3.2-.7 4.8-2c1.6 1.3 3.2 2 4.8 2s3.2-.7 4.6-2" /><path d="M5 15V9h14l-2 6" /><path d="M9 9V5h5" /></>,
    plant: <><path d="M3 21V11l5-3v13" /><path d="M8 13h6v8" /><path d="M14 21V7l4-3v17" /><path d="M18 10h3v11" /></>,
    thermo: <><path d="M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0Z" /><path d="M12 9v6" /></>,
    wave: <><path d="M2 9c3-3 5 3 8 0s5-3 8 0M2 15c3-3 5 3 8 0s5-3 8 0" /></>,
    anchor: <><circle cx="12" cy="5" r="2.5" /><path d="M12 7.5V21" /><path d="M7 11h10" /><path d="M4 16a8 8 0 0 0 16 0" /></>,
    compare: <><path d="M8 6H3v12h5M16 6h5v12h-5" /><path d="M12 3v18" /></>,
    doc: <><path d="M6 3h8l4 4v14H6Z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
    server: <><rect x="3" y="4" width="18" height="6" rx="1" /><rect x="3" y="14" width="18" height="6" rx="1" /><path d="M7 7h.01M7 17h.01M11 7h7M11 17h7" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[type] || paths.cube}</svg>;
}

/* Hero diagram: the brand cube labelled with the discipline, ringed by the four
   stages every engagement runs through. */
function DiagramSubject({ variant }) {
  if (variant === 'building-physics') return <>
    <path className="sd-art sd-art-ink" d="M88 204v-92h54v92M103 129h12m-12 21h12m-12 21h12" />
    <path className="sd-art sd-art-red sd-flow-line" d="M42 132h38m-30 25h30m-20 25h20m-8-56 9 6-9 6m0 13 9 6-9 6m0 13 9 6-9 6" />
    <path className="sd-art sd-art-ink" d="M332 199v-74h47v74h-47Zm0-39h47" />
    <circle className="sd-art sd-art-red" cx="356" cy="91" r="19" />
    <path className="sd-art sd-art-red" d="M356 58v14m0 38v14m-33-33h14m38 0h14" />
  </>;

  if (variant === 'marine') return <>
    <path className="sd-art sd-art-ink" d="M54 196h108l-18 33H73l-19-33Zm28 0v-42h38v42m-25-42v-25h18v25" />
    <path className="sd-art sd-art-ink sd-wave-line" d="M40 241c28-18 56 18 84 0s56 18 84 0 56 18 84 0 56 18 84 0" />
    <circle className="sd-art sd-art-red" cx="360" cy="171" r="12" />
    <path className="sd-art sd-art-red" d="M360 159c-17-27-4-45 5-24 4 9 2 17-5 24Zm11 18c32 2 39 21 16 18-10-1-16-7-16-18Zm-20 2c-14 29-36 27-23 8 6-8 14-11 23-8Z" />
  </>;

  if (variant === 'cfd') return <>
    <path className="sd-art sd-flow-line sd-flow-a" d="M39 121c71-75 112-41 159 1s105 53 218-15" />
    <path className="sd-art sd-flow-line sd-flow-b" d="M30 158c74-60 124-50 174-10s105 40 222-19" />
    <path className="sd-art sd-flow-line sd-flow-c" d="M46 204c72-43 122-26 168 5s101 35 202-6" />
    <path className="sd-art sd-art-ink sd-airfoil" d="M113 164c32-26 61-35 94-23l28 24-30 22c-34 9-63 1-92-23Z" />
  </>;

  if (variant === 'green-data-centres') return <>
    <path className="sd-art sd-art-ink" d="M66 118h65v132H66V118Zm13 25h39m-39 26h39m-39 26h39m-39 26h39" />
    <path className="sd-art sd-art-ink" d="M330 118h65v132h-65V118Zm13 25h39m-39 26h39m-39 26h39m-39 26h39" />
    <path className="sd-art sd-art-red sd-flow-line" d="M141 160c30-28 52-38 83-38m95 38c-30-28-52-38-83-38M141 208c30 28 52 38 83 38m95-38c-30 28-52 38-83 38" />
  </>;

  return <>
    <path className="sd-art sd-art-ink" d="M62 226V137l38-22v111m0-62h45v62m187 0v-99l34-20v119m-34-68h-37v68" />
    <path className="sd-art sd-art-red" d="M76 151h9m-9 24h9m260-33h8m-8 25h8M123 179h11m-11 22h11" />
    <path className="sd-art sd-art-ink" d="M55 226h330M82 115V82h18v33m249-8V72h15v35" />
  </>;
}

function HeroDiagram({ label, variant }) {
  const nodes = [['01', 'Analyse', 50, 76], ['02', 'Design', 362, 88], ['03', 'Integrate', 42, 250], ['04', 'Deliver', 373, 258]];
  return (
    <div className="sd-diagram" data-variant={variant} aria-hidden="true">
      <svg viewBox="0 0 460 320" fill="none">
        <defs><pattern id={`sd-dots-${variant}`} width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="var(--red)" opacity=".16" /></pattern></defs>
        <rect x="38" y="24" width="386" height="274" fill={`url(#sd-dots-${variant})`} />
        <circle cx="230" cy="160" r="128" stroke="var(--line)" />
        <circle cx="230" cy="160" r="96" stroke="var(--red-tint)" />
        <path d="M30 160h400M230 20v280" stroke="var(--line)" strokeDasharray="4 8" />
        <DiagramSubject variant={variant} />
        <rect x="168" y="112" width="124" height="96" fill="var(--red)" />
        <path d="M292 112l22-16v96l-22 16Z" fill="var(--red-dark)" />
        <path d="M168 112l22-16h124l-22 16Z" fill="#d0353a" />
        <svg className="sd-cube-mark" x="217" y="131" width="26" height="30" viewBox={BRAND_MARK_TIGHT}><path d={BRAND_MARK_PATH} /></svg>
        <text x="230" y="186" textAnchor="middle" className="sd-cube-label">{label.toUpperCase()}</text>
        {nodes.map(([no, name, x, y]) => <g key={no}>
          <circle cx={x} cy={y} r="3" fill="var(--red)" />
          <text x={x + 10} y={y - 4} className="sd-node-no">{no}</text>
          <text x={x + 10} y={y + 8} className="sd-node-name">{name.toUpperCase()}</text>
        </g>)}
      </svg>
    </div>
  );
}

export default function ServiceDetail({ page, discipline }) {
  const related = page.related
    .map((slug) => DISCIPLINES.find((item) => item.slug === slug))
    .filter(Boolean);

  return (
    <div className="service-detail">
      <nav className="sd-breadcrumb" aria-label="Breadcrumb">
        <div className="wrap">
          <a href="/services/">Services</a><span aria-hidden="true">/</span>
          <span aria-current="page">{discipline.nav}</span>
        </div>
      </nav>

      <section className="sd-hero">
        <div className="wrap sd-hero-inner">
          <div className="sd-hero-copy">
            <span className="eyebrow"><span className="sq" /> {page.eyebrow}</span>
            <h1>{page.title[0]}<em>{page.title[1]}</em></h1>
            <p className="lede">{page.lede}</p>
            <div className="hero-cta">
              <TrackedLink className="btn btn-primary" href="/contact/" eventName="service_hero_cta">Discuss your project <span aria-hidden="true"><Arrow /></span></TrackedLink>
              <a className="btn btn-outline-red" href="#capabilities">Explore capabilities <span aria-hidden="true"><Arrow /></span></a>
            </div>
            <p className="sd-tags"><span aria-hidden="true">✓</span> {page.tags}</p>
          </div>
          <HeroDiagram label={page.cubeLabel} variant={discipline.slug} />
        </div>
      </section>

      <section className="sd-overview">
        <Reveal className="wrap sd-overview-grid">
          <div className="sd-overview-lead">
            <div className="sec-label"><span className="sq" /> Overview</div>
            <p>{page.overview.statement}</p>
          </div>
          {page.overview.items.map(([icon, title, text]) => (
            <article className="sd-overview-item" key={title}>
              <span className="sd-chip"><DetailIcon type={icon} /></span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </Reveal>
      </section>

      <section className="sd-capabilities" id="capabilities">
        <div className="wrap sd-capabilities-grid">
          <Reveal className="sd-capabilities-intro">
            <div className="sec-label"><span className="sq" /> What we do</div>
            <h2>Specialist expertise.<br /><em>Practical outcomes.</em></h2>
            <p>{page.whatWeDo}</p>
            <TrackedLink className="sd-inline-link" href="/contact/" eventName="service_experts_link">Talk to our experts <span aria-hidden="true"><Arrow /></span></TrackedLink>
          </Reveal>
          <Reveal className="sd-capability-cards">
            {page.capabilities.map(([icon, title, text, bullets], index) => (
              <article className="sd-card" key={title}>
                <div className="sd-card-top">
                  <span className="sd-chip"><DetailIcon type={icon} /></span>
                  <span className="sd-card-no">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sd-approach">
        <div className="wrap sd-approach-grid">
          <Reveal className="sd-approach-intro">
            <div className="sec-label"><span className="sq" /> Our approach</div>
            <h2>A disciplined path from question to outcome.</h2>
            <p>Each engagement is shaped around the technical decision that matters, with evidence and engineering judgement carried through every stage.</p>
          </Reveal>
          <Reveal className="sd-steps">
            {page.approach.map(([icon, title, text], index) => (
              <article className="sd-step" key={title}>
                <span className="sd-step-no">{String(index + 1).padStart(2, '0')}</span>
                <span className="sd-step-icon"><DetailIcon type={icon} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sd-value">
        <div className="wrap">
          <Reveal className="sd-value-head">
            <div className="sec-label"><span className="sq" /> Where we create value</div>
            <h2>Complex environments. <em>Clear engineering insight.</em></h2>
            <p>Our teams adapt the same rigorous method to different operating contexts, assets and performance priorities.</p>
          </Reveal>
          <Reveal className="sd-value-cards">
            {page.value.map(([chip, title, text]) => (
              <article className="sd-value-card" key={title}>
                <div className="sd-value-visual"><span className="sd-value-chip">{chip}</span><span className="sd-value-tag">{title}</span></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sd-deliverables">
        <div className="wrap">
          <Reveal className="sd-deliverables-head">
            <div className="sec-label"><span className="sq" /> Typical deliverables</div>
            <h2>Outputs designed to <em>move decisions forward.</em></h2>
            <p>Every package is tailored to the project phase, stakeholder needs and level of definition required.</p>
          </Reveal>
          <Reveal className="sd-deliverable-cards">
            {page.deliverables.map(([icon, title, text]) => (
              <article className="sd-deliverable" key={title}>
                <span className="sd-chip"><DetailIcon type={icon} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sd-related">
        <div className="wrap">
          <Reveal className="sd-related-head">
            <div className="sec-label"><span className="sq" /> Related expertise</div>
            <h2>One challenge often crosses <em>several disciplines.</em></h2>
            <p>Connect this service with complementary Naukaplan capabilities for a more integrated project response.</p>
          </Reveal>
          <Reveal className="sd-related-links">
            {related.map((item) => (
              <a className="sd-related-link" href={item.slug === 'power-to-x' || SERVICE_PAGES[item.slug] ? `/services/${item.slug}/` : `/services/#${item.slug}`} key={item.slug}>
                {item.nav} <span aria-hidden="true"><Arrow /></span>
              </a>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
