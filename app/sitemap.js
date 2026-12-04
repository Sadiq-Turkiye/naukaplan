import { SERVICE_PAGE_SLUGS } from '@/lib/service-pages';

/* Emitted as /sitemap.xml by the static export. Routes are derived rather than
   listed, so adding a discipline to lib/service-pages.js puts it in the sitemap
   on the next build. Paths keep their trailing slash to match trailingSlash:true
   in next.config.mjs — a mismatch here makes crawlers follow a redirect. */
/* Static export: the route must be pinned or the build refuses to emit it. */
export const dynamic = 'force-static';

const BASE = 'https://www.naukaplan.com';

export default function sitemap() {
  const updated = new Date();

  const routes = [
    { path: '/', priority: 1.0, changeFrequency: 'monthly' },
    { path: '/services/', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/about/', priority: 0.7, changeFrequency: 'yearly' },
    { path: '/contact/', priority: 0.8, changeFrequency: 'yearly' },
    // Power-to-X has its own route rather than an entry in SERVICE_PAGES,
    // so it has to be listed here or it drops out of the sitemap.
    { path: '/services/power-to-x/', priority: 0.8, changeFrequency: 'monthly' },
    // Every other discipline that has a long-form page.
    ...SERVICE_PAGE_SLUGS.map((slug) => ({
      path: `/services/${slug}/`,
      priority: 0.8,
      changeFrequency: 'monthly',
    })),
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE}${path}`,
    lastModified: updated,
    changeFrequency,
    priority,
  }));
}
