import { ogCard, ogBlurb, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card';
import { SERVICE_PAGES, SERVICE_PAGE_SLUGS } from '@/lib/service-pages';
import { DISCIPLINES } from '@/lib/disciplines';

export const alt = 'Naukaplan engineering services';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = 'force-static';

/* The static export needs the params spelled out here as well as on the page —
   without this the image route is skipped and these pages ship no card. */
export function generateStaticParams() {
  return SERVICE_PAGE_SLUGS.map((slug) => ({ slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const page = SERVICE_PAGES[slug];
  const discipline = DISCIPLINES.find((item) => item.slug === slug);
  return ogCard({
    eyebrow: `Naukaplan · ${page?.eyebrow ?? 'Services'}`,
    title: `${discipline?.title ?? 'Engineering services'}.`,
    description: ogBlurb(page?.lede ?? ''),
  });
}
