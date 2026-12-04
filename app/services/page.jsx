import ContactHeader from '@/components/contact/ContactHeader';
import { ContactFooter } from '@/components/contact/ContactSections';
import { ServicesHero, ServiceList, Approach, RealImpact } from '@/components/services/ServicesSections';
import { SITE } from '@/lib/site';
import { DISCIPLINES } from '@/lib/disciplines';

const pageTitle = 'Engineering Services: CFD, Marine, Power-to-X | Naukaplan';
const description = 'Naukaplan’s six engineering disciplines: Power-to-X, CFD simulation, building physics, marine design, industrial plant engineering, and green data centre engineering.';
export const metadata = { title: { absolute: pageTitle }, description, alternates: { canonical: '/services/' }, openGraph: { title: pageTitle, description, type: 'website', url: '/services/' } };

export default function ServicesPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: pageTitle,
    description,
    itemListElement: DISCIPLINES.map((discipline, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: discipline.title,
        description: discipline.summary,
        url: `/services/#${discipline.slug}`,
        provider: { '@type': 'Organization', name: SITE.legalName },
      },
    })),
  };
  return (
    <div className="services-page">
      <ContactHeader active="Services" />
      <ServicesHero />
      <ServiceList />
      <Approach />
      <RealImpact />
      <ContactFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
