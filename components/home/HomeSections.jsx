import Arrow from '@/components/Arrow';
import Reveal from '@/components/Reveal';
import CfdHeroVisual from '@/components/home/CfdHeroVisual';
import SystemVideo from '@/components/home/SystemVideo';
import systemStyles from '@/components/home/SystemVideo.module.css';
import TrackedLink from '@/components/contact/TrackedLink';
import { DISCIPLINES } from '@/lib/disciplines';

/* The home page is the short version of the whole site: what we are (hero),
   what we do (disciplines), one signature system (Power-to-X), and where the
   work lands (sectors).
   Every section reuses the shared .sec-label, .eyebrow and .btn classes so the
   page reads as part of About/Services rather than a separate design. */

const SECTORS = [
  'Energy & Power', 'Industrial Plants', 'Marine & Offshore', 'Buildings & Infrastructure',
  'Data Centres', 'Sustainable Solutions', 'Transportation', 'Research & Innovation',
];

/* The opener is built from separate vector terrain and airflow objects, so the
   wind can move without relying on a photograph or video. */
function HeroFigure() {
  return (
    <figure className="hp-figure" aria-label="Computational fluid dynamics simulation showing wind moving across mountainous terrain">
      <span className="hp-cfd-object">
        <CfdHeroVisual />
      </span>
    </figure>
  );
}

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="wrap hp-hero-grid">
        <div className="hp-hero-copy">
          <span className="eyebrow"><span className="sq" /> Multidisciplinary engineering</span>
          <h1><span>Engineering</span><span>clarity for </span><em>complex world.</em></h1>
          <p className="hp-hero-lede">We combine deep technical expertise, advanced simulation and practical judgement to solve the problems that sit between disciplines — and carry them through to delivery.</p>
          <div className="hp-hero-actions">
            <a className="btn btn-primary" href="/services/">Explore our services <span aria-hidden="true"><Arrow /></span></a>
            <TrackedLink className="btn btn-outline-red" href="/contact/" eventName="home_hero_cta">Discuss your project <span aria-hidden="true"><Arrow /></span></TrackedLink>
          </div>
        </div>
        <HeroFigure />
      </div>
    </section>
  );
}

export function HomeDisciplines() {
  return (
    <section className="hp-disciplines" id="expertise">
      <div className="wrap">
        <Reveal className="hp-head">
          <div>
            <span className="sec-label"><span className="sq" /> Connected expertise</span>
            <h2>Six disciplines.<br /><em>One engineering mindset.</em></h2>
          </div>
          <div>
            <p>Complex projects rarely fit inside one box. Our disciplines work independently or together, shaped around the problem rather than around a fixed package.</p>
            <a className="hp-head-link" href="/services/">View all services <span aria-hidden="true"><Arrow /></span></a>
          </div>
        </Reveal>

        <Reveal className="hp-disc-grid">
          {DISCIPLINES.map((discipline, index) => (
            <a className="hp-disc" href={`/services/${discipline.slug}/`} key={discipline.slug} style={{ '--i': index }}>
              <span className="hp-disc-media">
                <img src={`/services/${discipline.slug}.webp`} alt="" loading={index < 3 ? 'eager' : 'lazy'} width="800" height="500" />
              </span>
              <span className="hp-disc-body">
                <em className="hp-disc-num">{String(index + 1).padStart(2, '0')}</em>
                <strong>{discipline.listTitle}</strong>
                <small>{discipline.blurb}</small>
                <span className="hp-disc-go">Explore <i aria-hidden="true"><Arrow /></i></span>
              </span>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function HomeSystem() {
  return (
    <section className={`hp-system ${systemStyles.surface}`}>
      <div className="wrap">
        <Reveal className="hp-head">
          <div>
            <span className="sec-label"><span className="sq" /> Our services</span>
            <h2>From renewable power<br /><em>to usable molecules.</em></h2>
          </div>
          <div>
            <p>Power-to-X shows how we work at system scale: electricity, water, captured carbon and nitrogen connected into one chain, engineered as a whole rather than as parts.</p>
            <a className="hp-head-link" href="/services/power-to-x/">Explore Power-to-X <span aria-hidden="true"><Arrow /></span></a>
          </div>
        </Reveal>
      </div>
      <div className={`wrap hp-system-stage ${systemStyles.frame}`} id="power-to-x-system">
        <SystemVideo />
      </div>
    </section>
  );
}

export function HomeSectors() {
  return (
    <section className="hp-sectors">
      <div className="wrap hp-sectors-grid">
        <Reveal className="hp-sectors-intro">
          <span className="sec-label"><span className="sq" /> Where our work lands</span>
          <h2>Built for the<br /><em>hard sectors.</em></h2>
          <p>Our multidisciplinary approach lets us solve complex problems across very different industries and operating environments.</p>
        </Reveal>
        <Reveal className="hp-sector-list">
          {SECTORS.map((sector, index) => (
            <span key={sector} style={{ '--i': index }}>
              <b>{String(index + 1).padStart(2, '0')}</b>
              {sector}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
