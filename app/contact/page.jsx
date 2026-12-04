import ContactHeader from '@/components/contact/ContactHeader';
import ProjectBriefForm from '@/components/contact/ProjectBriefForm';
import { HeroSection, ProcessBand, DirectRail, ContactMapSection, ContactFooter } from '@/components/contact/ContactSections';
import { SITE } from '@/lib/site';

const pageTitle = 'Contact Naukaplan | Discuss Your Engineering Project';
const description = 'Contact Naukaplan to discuss a Power-to-X, CFD, building physics, marine, plant engineering, or green data centre project.';
export const metadata = { title: { absolute: pageTitle }, description, alternates: { canonical: '/contact/' }, openGraph: { title: pageTitle, description, type: 'website', url: '/contact/' } };

function BackgroundSketch() {
  return (
    <div className="contact-background" aria-hidden="true">
      <svg viewBox="0 0 1600 2200" preserveAspectRatio="xMidYMin slice">
        <g className="sketch-lines">
          <path d="M-100 420C80 150 250 150 400 390" />
          <circle cx="1550" cy="1120" r="170" />
        </g>
      </svg>
    </div>
  );
}

export default function ContactPage() {
  const structuredData = { '@context': 'https://schema.org', '@type': 'ContactPage', name: pageTitle, description, mainEntity: { '@type': 'Organization', name: SITE.legalName, email: SITE.email, telephone: SITE.phoneText } };
  return (
    <div className="contact-page">
      <BackgroundSketch />
      <ContactHeader />
      <HeroSection />
      <ProcessBand />
      <section className="contact" id="project-brief">
        <div className="wrap contact-grid">
          <ProjectBriefForm />
          <DirectRail />
        </div>
      </section>
      <ContactMapSection />
      <ContactFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
