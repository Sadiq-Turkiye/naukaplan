import ContactHeader from '@/components/contact/ContactHeader';
import { ContactFooter } from '@/components/contact/ContactSections';
import PowerToXPage from '@/components/services/PowerToXPage';
import { SITE } from '@/lib/site';

const title = 'Power-to-X Engineering Services';
const pageTitle = 'Power-to-X Engineering | Naukaplan';
const description = 'Power-to-X feasibility, process design, engineering, project support, and operational advisory from Naukaplan.';

export const metadata = {
  title: { absolute: pageTitle },
  description,
  alternates: { canonical: '/services/power-to-x/' },
  openGraph: { title: pageTitle, description, type: 'website', url: '/services/power-to-x/' },
};

export default function PowerToXServicePage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description,
    serviceType: 'Power-to-X engineering and consultancy',
    provider: { '@type': 'Organization', name: SITE.legalName, url: 'https://www.naukaplan.com' },
    areaServed: 'International',
  };

  return (
    <div className="ptx-page">
      <ContactHeader active="Services" />
      <PowerToXPage />
      <ContactFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\u003c') }} />
    </div>
  );
}
