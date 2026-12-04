import Arrow from '@/components/Arrow';
import Reveal from '@/components/Reveal';
import TrackedLink from '@/components/contact/TrackedLink';
import { DetailIcon } from '@/components/services/ServiceDetail';

function PtxIcon({ type }) {
  const paths = {
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 4.5 6 4.5 9S15 18 12 21M12 3c-3 3-4.5 6-4.5 9S9 18 12 21" /></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    shield: <><path d="m12 3 8 3v6c0 5-3.3 8-8 9-4.7-1-8-4-8-9V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
    team: <><circle cx="12" cy="8" r="3" /><path d="M6 20v-2c0-3 2.7-5 6-5s6 2 6 5v2M5 9a2.4 2.4 0 1 0-1 4.6M19 9a2.4 2.4 0 1 1 1 4.6" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.7 2.7L16.5 9" /></>,
    target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="m14 10 6-6M16 4h4v4" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>,
    pencil: <><path d="m5 19 4-1 10-10-3-3L6 15Z" /><path d="m13 8 3 3" /></>,
    deliver: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.8 2.8L16.5 9M12 3V1M21 12h2" /></>,
    optimise: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    molecule: <><circle cx="6" cy="12" r="2.5" /><circle cx="17" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="m8 11 6.5-4M8 13l7.5 4" /></>,
    fuel: <><path d="M6 21V4h10v17M4 21h14M8 8h6M16 8h2l2 3v7c0 1.4-2 1.4-2 0v-4" /></>,
    flask: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3M8 15h8" /></>,
    plane: <path d="m3 11 18-8-7 18-3-7Z" />,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>;
}

const BENEFITS = [
  ['globe', 'Sustainable impact', 'Enable low-carbon fuels and chemicals for a net-zero future.'],
  ['chart', 'Technical expertise', 'Deep engineering knowledge across the full P2X value chain.'],
  ['shield', 'Bankable solutions', 'Robust, investable concepts backed by rigorous analysis.'],
  ['team', 'End-to-end support', 'From concept and feasibility through delivery and operational readiness.'],
];

const CAPABILITIES = [
  ['Strategy & feasibility', 'Market assessment, technology screening, and feasibility studies that identify the right P2X pathway.'],
  ['Concept and front-end engineering', 'Process design, mass and energy balances, technology integration, and concept definition.'],
  ['Detailed engineering', 'Process modelling, equipment sizing, P&IDs, interfaces, and balance-of-plant engineering.'],
  ['Project support', 'Owner’s engineering, procurement support, HSE coordination, construction advice, and technical assurance.'],
  ['Operational advisory', 'Commissioning support, performance optimisation, and long-term technical advisory.'],
];

const SOLUTIONS = [
  ['H₂', 'Green hydrogen'],
  ['molecule', 'Ammonia'],
  ['fuel', 'E-fuels'],
  ['flask', 'Methanol'],
  ['plane', 'Synthetic fuels'],
  ['flask', 'Green chemicals'],
];

const STEPS = [
  ['target', 'Understand', 'We align on goals, constraints, feedstocks, and success criteria.'],
  ['search', 'Analyse', 'We assess technologies, markets, risks, and integration opportunities.'],
  ['pencil', 'Design', 'We develop an efficient, buildable solution around the selected pathway.'],
  ['deliver', 'Deliver', 'We support execution with precise deliverables and technical accountability.'],
  ['optimise', 'Optimise', 'We improve performance, reliability, and long-term project value.'],
];

const SERVICE_TITLES = {
  cfd: ['CFD', 'Simulations'],
  'building-physics': ['Building', 'Physics'],
  marine: ['Marine', 'Engineering'],
  'plant-engineering': ['Plant', 'Engineering'],
  'green-data-centres': ['Green Data Center', 'Advisory'],
};

const SERVICE_BREADCRUMBS = {
  marine: 'Marine Engineering',
};

const CASE_TITLES = {
  cfd: 'CFD-led performance optimisation.',
  'building-physics': 'Whole-building performance assessment.',
  marine: 'Vessel performance and propulsion study.',
  'plant-engineering': 'Integrated plant design and delivery support.',
  'green-data-centres': 'Data-centre efficiency and resilience roadmap.',
};

const SERVICE_IMAGES = {
  cfd: {
    hero: '/services/cfd.webp',
    panel: '/services/detail/cfd-capabilities.webp',
    case: '/services/detail/cfd-case.webp',
  },
  'building-physics': {
    hero: '/services/detail/building-hero.webp',
    panel: '/services/detail/building-capabilities.webp',
    case: '/services/detail/building-case.webp',
  },
  marine: {
    hero: '/services/detail/marine-hero.webp',
    panel: '/services/detail/marine-capabilities.webp',
    case: '/services/detail/marine-case.webp',
  },
  'plant-engineering': {
    hero: '/services/detail/plant-hero.webp',
    panel: '/services/detail/plant-capabilities.webp',
    case: '/services/detail/plant-case.webp',
  },
  'green-data-centres': {
    hero: '/services/detail/green-hero.webp',
    panel: '/services/detail/green-capabilities.webp',
    case: '/services/detail/green-case.webp',
  },
};

function TemplateIcon({ type, generic }) {
  return generic ? <DetailIcon type={type} /> : <PtxIcon type={type} />;
}

function buildTemplate(page, discipline) {
  if (!page || !discipline) return {
    generic: false,
    slug: 'power-to-x',
    breadcrumb: 'Power to X (P2X)',
    title: ['Power to X', '(P2X)'],
    description: 'We help organisations accelerate the transition to a sustainable energy future through technical advisory, feasibility studies, and engineering services for Power-to-X projects.',
    heroImage: '/services/ptx-hero.webp',
    benefits: BENEFITS,
    sectionTitle: ['Comprehensive services across the ', 'P2X value chain'],
    sectionIntro: 'We support every stage of your Power-to-X project, from early strategic assessment to detailed engineering and implementation.',
    capabilities: CAPABILITIES,
    panelImage: '/services/ptx-overview.webp',
    panelAlt: 'Aerial view of an integrated Power-to-X production campus',
    panelTitle: 'Power-to-X solutions we support',
    panelText: 'Our expertise spans a wide range of P2X pathways and derivatives.',
    solutions: SOLUTIONS,
    panelNote: 'Solutions tailored to your objectives, feedstock, location, and market.',
    steps: STEPS,
    caseTitle: 'Green ammonia feasibility and concept development.',
    caseText: 'A representative engagement combining technology screening, renewable-power integration, process modelling, and investment-ready technical definition.',
    metrics: [['4', 'Delivery phases'], ['6', 'Pathways screened'], ['100%', 'Renewable basis'], ['1', 'Integrated roadmap']],
    caseImage: '/services/detail/ptx-case.webp',
    caseAlt: 'Industrial process plant supporting a Power-to-X development study',
  };

  const images = SERVICE_IMAGES[discipline.slug];
  const solutions = page.deliverables.map(([icon, title]) => [icon, title]);
  if (solutions.length < 6) solutions.push([page.overview.items[0][0], page.overview.items[0][1]]);
  return {
    generic: true,
    slug: discipline.slug,
    breadcrumb: SERVICE_BREADCRUMBS[discipline.slug] || discipline.listTitle,
    title: SERVICE_TITLES[discipline.slug] || [discipline.nav.replace(/\s+Services$/i, ''), ''],
    description: page.lede,
    heroImage: images.hero,
    benefits: page.overview.items,
    sectionTitle: ['Comprehensive services across ', `${discipline.nav} delivery`],
    sectionIntro: page.whatWeDo,
    capabilities: page.capabilities.slice(0, 5).map(([, title, text]) => [title, text]),
    panelImage: images.panel,
    panelAlt: `${discipline.nav} capabilities in practice`,
    panelTitle: `${discipline.nav} capabilities`,
    panelText: page.overview.statement,
    solutions: solutions.slice(0, 6),
    panelNote: page.tags,
    steps: page.approach,
    caseTitle: CASE_TITLES[discipline.slug] || `${discipline.nav} engineering engagement.`,
    caseText: page.lede,
    metrics: page.value.map(([metric, title]) => [metric, title]),
    caseImage: images.case,
    caseAlt: `${discipline.nav} example engagement`,
  };
}

export default function PowerToXPage({ page, discipline }) {
  const content = buildTemplate(page, discipline);
  return (
    <>
      <section className="ptx-hero">
        <div className="wrap">
          <nav className="ptx-crumbs" aria-label="Breadcrumb">
            <a href="/services/">Services</a><span aria-hidden="true">›</span><strong>{content.breadcrumb}</strong>
          </nav>
          <div className="ptx-hero-grid">
            <div className="ptx-hero-copy">
              <div className="sec-label"><span className="sq" /> Our service</div>
              <h1>{content.title[0]}{content.title[1] && <><br />{content.title[1]}</>}</h1>
              <p>{content.description}</p>
              <div className="ptx-actions">
                <TrackedLink className="btn btn-primary" href={`/contact/?service=${content.slug}`} eventName="service_hero_cta">Discuss your project <span aria-hidden="true"><Arrow /></span></TrackedLink>
                <a className="btn btn-outline-red" href="#service-capabilities">Explore capabilities <span aria-hidden="true"><Arrow /></span></a>
              </div>
            </div>
            <div className="ptx-hero-visual" aria-hidden="true">
              <img src={content.heroImage} alt="" width="1400" height="1050" />
              <span className="ptx-hero-axis" />
            </div>
          </div>
        </div>
      </section>

      <section className="ptx-benefits" aria-label={`${content.breadcrumb} benefits`}>
        <div className="wrap ptx-benefit-grid">
          {content.benefits.map(([icon, title, text]) => (
            <article className="ptx-benefit" key={title}>
              <span className="ptx-icon"><TemplateIcon type={icon} generic={content.generic} /></span>
              <div><h2>{title}</h2><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="ptx-value" id="service-capabilities">
        <div className="wrap ptx-value-grid">
          <Reveal className="ptx-capabilities">
            <div className="sec-label"><span className="sq" /> What we do</div>
            <h2>{content.sectionTitle[0]}<em>{content.sectionTitle[1]}</em></h2>
            <p className="ptx-intro">{content.sectionIntro}</p>
            <div className="ptx-capability-list">
              {content.capabilities.map(([title, text]) => (
                <article key={title}><span className="ptx-check"><PtxIcon type="check" /></span><div><h3>{title}</h3><p>{text}</p></div></article>
              ))}
            </div>
          </Reveal>

          <Reveal className="ptx-solution-card">
            <img src={content.panelImage} alt={content.panelAlt} width="1400" height="788" loading="lazy" />
            <div className="ptx-solution-body">
              <h2>{content.panelTitle}</h2>
              <p>{content.panelText}</p>
              <div className="ptx-solution-grid">
                {content.solutions.map(([icon, title]) => (
                  <div key={title}>
                    <span className="ptx-solution-icon">{icon === 'H₂' ? icon : <TemplateIcon type={icon} generic={content.generic} />}</span>
                    <strong>{title}</strong>
                  </div>
                ))}
              </div>
              <p className="ptx-solution-note">{content.panelNote}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ptx-process">
        <div className="wrap">
          <Reveal className="ptx-process-head">
            <div className="sec-label"><span className="sq" /> Our approach</div>
            <h2>A proven approach.<br />Reliable outcomes<span className="dot">.</span></h2>
          </Reveal>
          <Reveal className="ptx-process-grid">
            {content.steps.map(([icon, title, text], index) => (
              <article className="ptx-step" key={title}>
                <span className="ptx-step-no">{String(index + 1).padStart(2, '0')}</span>
                <span className="ptx-step-icon"><TemplateIcon type={icon} generic={content.generic} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="ptx-case">
        <div className="wrap ptx-case-grid">
          <Reveal className="ptx-case-copy">
            <div className="sec-label"><span className="sq" /> Example engagement</div>
            <h2>{content.caseTitle}</h2>
            <p>{content.caseText}</p>
          </Reveal>
          <Reveal className="ptx-case-panel">
            <div className="ptx-metrics">
              {content.metrics.map(([metric, label]) => <div key={label}><strong>{metric}</strong><span>{label}</span></div>)}
            </div>
            <img src={content.caseImage} alt={content.caseAlt} width="1200" height="560" loading="lazy" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
