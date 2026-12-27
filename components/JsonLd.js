/* ══════════════════════════════════════════════════════════════
   JSON-LD Structured Data – Hausarztpraxis Zürich-Altstetten
   All URLs use the canonical domain (ohne www).
   ══════════════════════════════════════════════════════════════ */

import { getService } from '@/data/services';
import { TEAM } from '@/data/siteData';
import { SHOW_KARDIOLOGIE } from '@/data/switches';
import { CANONICAL, CLINIC, doctorId } from '@/data/clinicSchema';

/* ── MedicalClinic Schema ── */
const clinicSchema = {
  "@context": "https://schema.org",
  ...CLINIC,
  "mainEntityOfPage": CANONICAL,
  "logo": `${CANONICAL}/images/logo.webp`,
  "image": `${CANONICAL}/og-image.jpg`,
  "description": "Ihre moderne Hausarztpraxis in Zürich-Altstetten an der Badenerstrasse 621. Persönliche hausärztliche Grundversorgung, Praxislabor und EKG. Online rund um die Uhr buchen.",
  "email": "praxis-altstetten@hin.ch",
  "employee": TEAM.map((doctor) => ({
    "@type": "Person",
    "@id": doctorId(doctor.slug),
    "name": doctor.name,
    "jobTitle": doctor.role,
    "url": `${CANONICAL}/aerzte/${doctor.slug}`,
  })),
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 47.3857252,
    "longitude": 8.492334
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:30",
      "closes": "13:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "14:00",
      "closes": "18:00"
    }
  ],
  "knowsLanguage": [
    { "@type": "Language", "name": "Deutsch", "alternateName": "de" },
    { "@type": "Language", "name": "Englisch", "alternateName": "en" },
    { "@type": "Language", "name": "Arabisch", "alternateName": "ar" },
    { "@type": "Language", "name": "Französisch", "alternateName": "fr" },
    { "@type": "Language", "name": "Spanisch", "alternateName": "es" },
    { "@type": "Language", "name": "Rumänisch", "alternateName": "ro" },
    { "@type": "Language", "name": "Russisch", "alternateName": "ru" },
    { "@type": "Language", "name": "Griechisch", "alternateName": "el" }
  ],
  "medicalSpecialty": [
    "https://schema.org/PrimaryCare",
    ...(SHOW_KARDIOLOGIE ? ["https://schema.org/Cardiovascular"] : []),
    "https://schema.org/Urologic"
  ],
  "areaServed": [
    { "@type": "City", "name": "Zürich", "sameAs": "https://www.wikidata.org/wiki/Q72" },
    { "@type": "AdministrativeArea", "name": "Altstetten" }
  ],
  "knowsAbout": [
    getService('herzuntersuchung').title,
    getService('labor').title,
    getService('eiseninfusion-labor').title,
    getService('vorsorge-checkup').title,
    getService('lungenuntersuchungen').title,
    getService('verkehrsmedizin').title
  ],
  "hasMap": "https://maps.google.com/?q=Badenerstrasse+621+8048+Zürich",
  "parentOrganization": {
    "@type": "MedicalOrganization",
    "@id": "https://praxen-jerumed.ch/#organization",
    "name": "Praxen Jerumed"
  }
};

/* ── WebSite Schema (für Sitelinks-Suchfeld) ── */
const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${CANONICAL}/#website`,
  name: 'Hausarztpraxis Zürich-Altstetten',
  url: CANONICAL,
  inLanguage: 'de-CH',
  publisher: { '@id': `${CANONICAL}/#clinic` },
};

/* ══════════ Exportierte Komponente ══════════ */
export default function JsonLd() {
  return (
    <>
      {/* Praxis */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(clinicSchema),
        }}
      />
      {/* WebSite */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webSiteSchema),
        }}
      />
    </>
  );
}
