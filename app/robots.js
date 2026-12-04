/* Emitted as /robots.txt by the static export. Everything is public, so this
   exists mainly to point crawlers at the sitemap. */
/* Static export: the route must be pinned or the build refuses to emit it. */
export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://www.naukaplan.com/sitemap.xml',
    host: 'https://www.naukaplan.com',
  };
}
