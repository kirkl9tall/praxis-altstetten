import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterClient from '@/components/FooterClient';
import ServiceGroups, { SERVICES_CATALOG } from '@/components/ServiceGroups';
import { SERVICES_INTRO } from '@/data/services';
import { OVERVIEW_TEXTS } from '@/data/serviceTexts';
import { SHARE_IMAGE } from '@/data/shareImage';

const URL = 'https://praxis-altstetten.ch/leistungen';
const TITLE = 'Leistungen | Hausarztpraxis Zürich-Altstetten';
const DESCRIPTION =
  'Leistungen der Hausarztpraxis Zürich-Altstetten: Untersuchungen, Therapien, Vorsorge, Impfungen und Überweisung. Sprechstunde nur mit Termin.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [SHARE_IMAGE],
    type: 'website',
    locale: 'de_CH',
  },
};

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${URL}#page`,
  url: URL,
  name: 'Leistungen',
  description: SERVICES_INTRO,
  inLanguage: 'de-CH',
  about: { '@id': 'https://praxis-altstetten.ch/#clinic' },
  mainEntity: SERVICES_CATALOG,
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${URL}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://praxis-altstetten.ch' },
    { '@type': 'ListItem', position: 2, name: 'Leistungen', item: URL },
  ],
};

/* Full locked text: the facts check wants these services in full here, also with their own page */
function ServiceDetails(service) {
  if (!OVERVIEW_TEXTS[service.slug]) return null;
  return (
    <article key={service.slug} id={service.slug} className="serviceDetails" aria-labelledby={`${service.slug}-title`}>
      <h3 id={`${service.slug}-title`} className="serviceDetailsTitle">{service.title}</h3>
      <div className="serviceDetailsGrid">
        {OVERVIEW_TEXTS[service.slug].map((section) => (
          <div key={section.heading}>
            <h4>{section.heading}</h4>
            <p>{section.text}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

export default function LeistungenPage() {
  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main id="main" tabIndex={-1} className="servicesSection servicesPage">
        <div className="servicesInner">
          <div className="servicesHeader">
            <nav aria-label="Breadcrumb" className="servicesBreadcrumb">
              <Link href="/">← Startseite</Link>
            </nav>
            <h1 className="servicesTitle">Leistungen</h1>
            <p className="servicesIntro">{SERVICES_INTRO}</p>
          </div>

          <ServiceGroups level={2} renderDetails={ServiceDetails} />

          <p className="servicesLongevity">
            <Link href="/#naturmedizin">Regenerative Medizin &amp; Longevity →</Link>
          </p>
        </div>
      </main>

      <FooterClient />
    </>
  );
}
