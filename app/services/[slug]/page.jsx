import ContactHeader from '@/components/contact/ContactHeader';
import { ContactFooter } from '@/components/contact/ContactSections';
import PowerToXPage from '@/components/services/PowerToXPage';
import { SERVICE_PAGES, SERVICE_PAGE_SLUGS } from '@/lib/service-pages';
import { DISCIPLINES } from '@/lib/disciplines';
import { SITE } from '@/lib/site';

/* One page per discipline that has long-form content in lib/service-pages.js.
   Adding an entry there creates its page on the next build. */
export function generateStaticParams() {
  return SERVICE_PAGE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = SERVICE_PAGES[slug];
  const discipline = DISCIPLINES.find((item) => item.slug === slug);
  if (!page || !discipline) return {};
  const title = `${discipline.title} | Naukaplan`;
  return {
    title: { absolute: title },
    description: page.lede,
    alternates: { canonical: `/services/${slug}/` },
    openGraph: { title, description: page.lede, type: 'website', url: `/services/${slug}/` },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const page = SERVICE_PAGES[slug];
  const discipline = DISCIPLINES.find((item) => item.slug === slug);
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: discipline.title,
    description: page.lede,
    serviceType: page.eyebrow,
    provider: { '@type': 'Organization', name: SITE.legalName, email: SITE.email, telephone: SITE.phoneText },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${discipline.title} capabilities`,
      itemListElement: page.capabilities.map(([, title, text]) => ({
        '@type': 'Offer', itemOffered: { '@type': 'Service', name: title, description: text },
      })),
    },
  };
  return (
    <div className="ptx-page">
      <ContactHeader active="Services" />
      <PowerToXPage page={page} discipline={discipline} />
      <ContactFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\u003c') }} />
    </div>
  );
}
