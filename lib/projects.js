/** Case studies shown in the "Real impact" band on the Services page.
 *
 *  !! PLACEHOLDER CONTENT — these three came from the design mock. They are
 *  not real Naukaplan projects. Replace the titles and summaries with actual
 *  work, or empty the array and the section removes itself from the page.
 *
 *  `href`  link to the full case study. While it is empty the card renders
 *          its label as plain text rather than a link that goes nowhere.
 *  `image` optional explicit path. Normally leave it empty: the page looks
 *          for /public/services/<slug>.(webp|avif|jpg|png) automatically and
 *          falls back to the branded placeholder when there is no file.
 */

export const PROJECTS = [
  {
    slug: 'industrial-plant-optimisation',
    title: 'Industrial Plant Optimisation',
    summary: 'Process design, analysis and performance improvements.',
    href: '',
    image: '/services/plant-engineering.webp',
  },
  {
    slug: 'sustainable-data-centres',
    title: 'Sustainable Data Centres',
    summary: 'Cooling strategy, energy modelling and sustainable design solutions.',
    href: '',
    image: '/services/green-data-centres.webp',
  },
  {
    slug: 'offshore-energy-support',
    title: 'Offshore Energy Support',
    summary: 'Technical advisory and engineering support for offshore projects.',
    href: '',
    image: '/services/power-to-x.webp',
  },
];
