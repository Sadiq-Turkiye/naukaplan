import ContactHeader from '@/components/contact/ContactHeader';
import { ContactFooter } from '@/components/contact/ContactSections';
import { AboutHero, Capabilities, Approach, Industries } from '@/components/about/AboutSections';
import { SITE } from '@/lib/site';
import { DISCIPLINES } from '@/lib/disciplines';

const pageTitle = 'About Naukaplan | Engineering Consultancy in Istanbul';
const description = 'Naukaplan is an engineering and consultancy firm delivering expert-driven solutions across CFD, building physics, marine design, industrial plant, green data centres, and Power-to-X.';
export const metadata = { title: { absolute: pageTitle }, description, alternates: { canonical: '/about/' }, openGraph: { title: pageTitle, description, type: 'website', url: '/about/' } };

function AboutBackground() {
  return (
    <div className="about-background" aria-hidden="true">
      <svg viewBox="0 0 1600 3000" preserveAspectRatio="xMidYMin slice">
        <g className="sketch-lines">
          <path d="M-120 720C155 470 355 505 485 770" />
          <circle cx="1535" cy="1030" r="165" />
          <path d="M1390 1910C1160 1730 960 1825 865 2110" />
          <circle cx="55" cy="2470" r="115" />
        </g>
      </svg>
    </div>
  );
}

export default function AboutPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: pageTitle,
    description,
    mainEntity: {
      '@type': 'Organization',
      name: SITE.legalName,
      email: SITE.email,
      telephone: SITE.phoneText,
      description: SITE.description,
      knowsAbout: DISCIPLINES.map((discipline) => discipline.title),
    },
  };
  return (
    <div className="about-page">
      <AboutBackground />
      <ContactHeader active="About Us" />
      <AboutHero />
      <Capabilities />
      <Approach />
      <Industries />
      <ContactFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
