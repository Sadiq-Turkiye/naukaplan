import Arrow from '@/components/Arrow';
import Reveal from '@/components/Reveal';
function AboutIcon({ type }) {
  const icons = {
    flag: <><path d="M5 21V4M5 5h11l3 3-3 3H5" /><path d="M8 15h10" /></>,
    case: <><rect x="3" y="7" width="18" height="13" rx="1" /><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" /></>,
    people: <><circle cx="9" cy="9" r="3" /><circle cx="17" cy="10" r="2.5" /><path d="M3 21c.5-4 2.5-6 6-6s5.5 2 6 6M14 16c3.7.1 5.7 1.8 6 5" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.3 3 14.7 0 18M12 3c-3 3.3-3 14.7 0 18" /></>,
    strategy: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="m14.8 9.2 5.5-5.5M17 4h3v3" /></>,
    design: <><path d="M4 20h16M7 20V8l5-4 5 4v12M9 11h6M9 15h6" /></>,
    consultancy: <><circle cx="8" cy="9" r="3" /><circle cx="16" cy="9" r="3" /><path d="M2 21c.4-4 2.4-6 6-6s5.6 2 6 6M13 16h7v5" /><path d="M18 4v4M16 6h4" /></>,
    delivery: <><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    science: <><circle cx="12" cy="12" r="2" /><ellipse cx="12" cy="12" rx="9" ry="3.7" /><ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(120 12 12)" /></>,
    method: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="m8.5 11 7-4M8.5 13l7 4" /></>,
    durable: <><path d="M12 3 20 7v6c0 4.3-3 7-8 9-5-2-8-4.7-8-9V7l8-4Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
    energy: <><path d="m13 2-7 11h6l-1 9 7-12h-6l1-8Z" /></>,
    plant: <><path d="M4 21V9h6v12M10 21V4h5v17M15 21v-8h5v8M2 21h20" /></>,
    marine: <><path d="M4 15h16l-2 5H6l-2-5ZM8 15V7h8v8M12 7V3M8 10h8" /></>,
    building: <><path d="M4 21V5h7v16M11 21V9h9v12M7 9h1M7 13h1M7 17h1M14 13h3M14 17h3" /></>,
    data: <><rect x="4" y="4" width="16" height="5" rx="1" /><rect x="4" y="10" width="16" height="5" rx="1" /><rect x="4" y="16" width="16" height="5" rx="1" /><path d="M7 6.5h.01M7 12.5h.01M7 18.5h.01" /></>,
    sustainable: <><path d="M12 21c-5-2-8-6-8-11 5 0 8 2 9 6M12 21c4-4 6-9 6-16-5 1-8 4-8 9" /></>,
    transport: <><path d="M5 17V7c0-2 1-3 3-3h8c2 0 3 1 3 3v10M4 14h16M7 18h.01M17 18h.01M3 21h3l1-3h10l1 3h3" /></>,
    research: <><path d="m5 4 14 16M19 4 5 20M7 3l4 4M17 3l-4 4M7 21l4-4M17 21l-4-4" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m4 7 8 6 8-6" /></>,
    linkedin: <><path d="M6 9v10M6 5.5v.01M11 19v-5.5a2.5 2.5 0 0 1 5 0V19" /><rect x="3" y="3" width="18" height="18" rx="1" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{icons[type]}</svg>;
}

export function AboutHero() {
  return (
    <section className="about-hero">
      <div className="wrap about-hero-grid">
        <div className="about-hero-copy">
          <span className="eyebrow"><span className="sq" /> About us</span>
          <h1>Engineering with <em>purpose</em></h1>
          <p>We are an engineering and consultancy firm delivering expert driven solutions to complex technical challenges across a wide range of industries</p>
          <div className="about-hero-actions">
            <a className="btn btn-primary" href="#our-story">Our story <span aria-hidden="true"><Arrow /></span></a>
            <a className="btn btn-outline-red" href="/contact/">Get in touch <span aria-hidden="true"><Arrow /></span></a>
          </div>
        </div>
        <div className="about-visual" aria-hidden="true"><img src="/about-engineering-object-n-v4.png" alt="" width="1563" height="1006" /></div>
      </div>
    </section>
  );
}

const capabilities = [
  ['strategy', 'Engineering strategy', 'Defining the right path with data driven insights and clear objectives'],
  ['design', 'Technical design', 'Smart, efficient, and sustainable design solutions'],
  ['consultancy', 'Project consultancy', 'Expert guidance at every stage of your project'],
  ['delivery', 'Delivery support', 'Ensuring smooth execution and measurable outcomes'],
];

export function Capabilities() {
  return (
    <section className="about-capabilities" id="what-we-do">
      <div className="wrap about-capabilities-grid">
        <Reveal className="about-capabilities-intro">
          <div className="sec-label"><span className="sq" /> What we do</div>
          <h2>Engineered to <em>deliver</em></h2>
          <p>We combine deep technical knowledge with practical thinking to deliver solutions that are efficient, sustainable, and built to last</p>
        </Reveal>
        <Reveal className="about-capability-list">{capabilities.map(([icon, title, text], index) => <article className="about-capability" key={title} style={{ '--i': index }}><span><AboutIcon type={icon} /></span><h3>{title}</h3><p>{text}</p></article>)}</Reveal>
      </div>
    </section>
  );
}

const principles = [
  ['Science first', 'We begin with physics, mathematics, analysis, and simulation so every recommendation stands up to scrutiny'],
  ['One method, end to end', 'From concept and basic design through detailed design and completion, one disciplined method connects every stage'],
  ['Built to last', 'Efficiency, resilience, and sustainability are engineered into every solution not added after the fact'],
];

export function Approach() {
  return (
    <section className="approach" id="our-story">
      <span className="approach-dots" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="approach-heading"><div className="sec-label"><span className="sq" /> How we work</div><h2>The principles behind<br />every engagement</h2></Reveal>
        <Reveal className="ap-grid">{principles.map(([title, text], index) => <article className="ap" key={title}><strong>0{index + 1}</strong><div><h3>{title}</h3><p>{text}</p></div></article>)}</Reveal>
      </div>
    </section>
  );
}

const industries = [
  ['energy', 'Energy & Power'], ['plant', 'Industrial Plants'], ['marine', 'Marine & Offshore'], ['building', 'Buildings & Infrastructure'],
  ['data', 'Data Centres'], ['sustainable', 'Sustainable Solutions'], ['transport', 'Transportation'], ['research', 'Research & Innovation'],
];

export function Industries() {
  return (
    <section className="industries">
      <div className="wrap industries-grid">
        <Reveal className="industries-intro"><div className="sec-label"><span className="sq" /> Industries we serve</div><h2>Across industries<br /><em>Built for impact</em></h2><p>Our multidisciplinary expertise allows us to solve complex problems in a wide range of industries and environments</p></Reveal>
        <Reveal className="industry-list">{industries.map(([icon, title], index) => <article key={title} style={{ '--i': index }}><span><AboutIcon type={icon} /></span><h3>{title}</h3></article>)}</Reveal>
      </div>
    </section>
  );
}
