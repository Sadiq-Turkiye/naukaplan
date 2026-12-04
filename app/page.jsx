import ContactHeader from '@/components/contact/ContactHeader';
import { ContactFooter } from '@/components/contact/ContactSections';
import { HomeHero, HomeDisciplines, HomeSystem, HomeSectors } from '@/components/home/HomeSections';
import { SITE } from '@/lib/site';
import { DISCIPLINES } from '@/lib/disciplines';

const pageTitle = 'Naukaplan | Engineering Simulation & Consultancy';
const description = 'Science-led engineering, simulation and consultancy for complex systems—from Power-to-X and CFD to buildings, marine, industrial plants and green data centres.';

export const metadata = {
  title: { absolute: pageTitle },
  description,
  alternates: { canonical: '/' },
  openGraph: { title: pageTitle, description, type: 'website', url: '/' },
};

export default function HomePage() {
  // WebSite.name tells Google which site name to show above the result ("Naukaplan").
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: 'Naukaplan', url: 'https://www.naukaplan.com/' },
      {
        '@type': 'Organization',
        name: SITE.legalName,
        alternateName: 'Naukaplan',
        url: 'https://www.naukaplan.com/',
        email: SITE.email,
        telephone: SITE.phoneText,
        description,
        knowsAbout: DISCIPLINES.map((discipline) => discipline.title),
      },
    ],
  };

  return (
    <div className="home-page">
      <ContactHeader active="Home" />
      <HomeHero />
      <HomeSystem />
      <HomeDisciplines />
      <HomeSectors />
      <ContactFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
