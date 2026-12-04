/** The six Naukaplan disciplines.
 *
 *  Single source of truth: this list drives the enquiry form's discipline
 *  selector, the footer's services column, and the About page's discipline
 *  grid. Add an entry here and it appears in all three.
 *
 *  `short`     one-line version, used by the enquiry form and footer.
 *  `summary`   longer paragraph for the discipline cards.
 *  `listTitle` heading used in the Services page list.
 *  `blurb`     two-line description for that list.
 *  `icon`      key into the icon set in components/services/ServicesSections.
 *  `image`     optional path to a photo in /public/services (e.g.
 *              '/services/cfd.jpg'). Without one the row shows a branded
 *              geometric placeholder instead.
 */

export const DISCIPLINES = [
  {
    nav: 'Power to X (P2X)',
    slug: 'power-to-x',
    listTitle: 'Power to X (P2X)',
    icon: 'h2',
    blurb: 'Supporting the transition to a sustainable energy future with technical advisory, feasibility studies and engineering services for Power-to-X projects.',
    title: 'Power-to-X Engineering',
    tag: 'PtX',
    short: 'Turning renewable electricity into gas, liquid fuels and chemicals.',
    summary: 'Converting renewable electricity into alternative energy carriers and fuels — hydrogen, synthetic methane, liquid fuels, and heat — through integrated PtX system design and optimisation. A key enabler of sector coupling and decarbonisation across power, transport, heating, and industry.',
  },
  {
    nav: 'CFD Simulations',
    slug: 'cfd',
    listTitle: 'CFD Simulations',
    icon: 'flow',
    blurb: 'High-fidelity computational fluid dynamics simulations to solve complex flow, heat transfer and multiphase challenges with accuracy and efficiency.',
    title: 'Computational Fluid Dynamics',
    tag: 'CFD',
    short: 'Numerical simulation of fluid dynamics for automotive, process and marine work.',
    summary: 'Applied mathematics, physics, and computational software to visualise how gases and liquids flow — and how they act on the objects in their path. Grounded in the Navier–Stokes equations.',
  },
  {
    nav: 'Building Physics',
    slug: 'building-physics',
    listTitle: 'Building Physics',
    icon: 'building',
    blurb: 'Optimising building performance through thermal, hygrothermal, daylight, airflow and energy modelling for better, greener buildings.',
    title: 'Building Physics',
    tag: 'BP',
    short: 'Wind, thermal comfort, air quality and fire modelling for the built environment.',
    summary: 'The study of how heat, moisture, and air move between indoor and outdoor environments — and through the fabric of the building itself.',
  },
  {
    nav: 'Marine',
    slug: 'marine',
    listTitle: 'Marine Engineering',
    icon: 'ship',
    blurb: 'Engineering solutions for naval architecture, hydrodynamics, structural analysis and marine systems to support safe and efficient operations.',
    title: 'Marine Design',
    tag: 'MAR',
    short: 'Hydrodynamic analysis, vessel optimization and operational safety.',
    summary: 'A complete range of design and engineering services for shipyards and shipowners: concept, basic, and detailed design for merchant and offshore vessels, including conversions, stability calculations, and strength analysis.',
  },
  {
    nav: 'Plant Engineering',
    slug: 'plant-engineering',
    listTitle: 'Plant Engineering',
    icon: 'plant',
    blurb: 'End-to-end engineering services for process plants, from concept and design to optimisation, safety and operational support.',
    title: 'Industrial Plant Engineering',
    tag: 'IPE',
    short: 'Basic and detailed engineering, electrical/MSR, project management, documentation.',
    summary: 'Planning and building industrial plants end to end — from initial conceptualisation and planning through to the completion of the project.',
  },
  {
    nav: 'Green Data Center Advisory',
    slug: 'green-data-centres',
    listTitle: 'Green Data Center Advisory',
    icon: 'server',
    blurb: 'Helping data centres become more efficient and sustainable through energy modelling, cooling optimisation and strategy advisory.',
    title: 'Green Data Center Engineering',
    tag: 'GDC',
    short: 'Energy, mechanical and structural engineering for efficient data centres.',
    summary: 'Sustainability principles and advanced technology applied to responsible data-centre infrastructure — renewable integration, high-efficiency cooling, waste-heat recovery, and smart energy management that cut energy, carbon, and resource use while maximising efficiency and resilience.',
  },
];
