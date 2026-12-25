/* ══════════════════════════════════════════════════════════════
   JSON-LD Structured Data – Hausarztpraxis Zürich Altstetten
   All URLs use the canonical domain (ohne www).
   ══════════════════════════════════════════════════════════════ */

const CANONICAL = 'https://praxis-altstetten.ch';

/* ── MedicalClinic Schema ── */
const medicalBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "MedicalBusiness", "Physician"],
  "@id": `${CANONICAL}/#clinic`,
  "name": "Hausarztpraxis Zürich Altstetten",
  "alternateName": [
    "Jerumed Praxis Altstetten", "Arztpraxis Altstetten", "Gesundheitszentrum Altstetten",
    "Medizinische Praxis Altstetten", "Ärztezentrum Altstetten", "Gemeinschaftspraxis Altstetten",
    "Ärztehaus Altstetten", "Praxis Altstetten",
    "Hausarzt Zürich Altstetten", "Ärztezentrum-Altstetten Zürich",
    "Altstetten Arztpraxis"
  ],
  "url": CANONICAL,
  "mainEntityOfPage": CANONICAL,
  "logo": `${CANONICAL}/images/logo.webp`,
  "image": `${CANONICAL}/images/og-image.webp`,
  "description": "Ihre moderne Hausarztpraxis & Ärztezentrum in Zürich-Altstetten an der Badenerstrasse 621. Zeitnahe Termine, persönliche hausärztliche Grundversorgung, Praxislabor und EKG.",
  "telephone": "+41 44 244 09 99",
  "email": "praxis-altstetten@hin.ch",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Badenerstrasse 621",
    "addressLocality": "Zürich",
    "postalCode": "8048",
    "addressCountry": "CH"
  },
  "employee": [
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/#physician-awad-abuawad`,
      "name": "Dipl. Arzt Awad Abuawad",
      "jobTitle": "Praktischer Arzt für Allgemeinmedizin (Leitung Jerumed)",
      "url": `${CANONICAL}/aerzte/dipl-arzt-awad-abuawad`,
      "worksFor": { "@id": `${CANONICAL}/#clinic` }
    },
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/#physician-saskia-rodriguez`,
      "name": "Dr. med. Saskia Rodriguez",
      "jobTitle": "Praktische Ärztin für Allgemeinmedizin",
      "url": `${CANONICAL}/aerzte/dr-saskia-rodriguez`,
      "worksFor": { "@id": `${CANONICAL}/#clinic` }
    },
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/#physician-amin-zahran`,
      "name": "Dr. med. Amin Zahran",
      "jobTitle": "Facharzt für Allgemeine Innere Medizin (FMH Lehrarzt)",
      "url": `${CANONICAL}/aerzte/dr-amin-zahran`,
      "worksFor": { "@id": `${CANONICAL}/#clinic` }
    },
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/#physician-mohammad-kassar`,
      "name": "Dr. med. Mohammad Kassar",
      "jobTitle": "Facharzt für Kardiologie & Allgemeine Innere Medizin FMH",
      "url": `${CANONICAL}/aerzte/pd-dr-mohammad-kassar`,
      "worksFor": { "@id": `${CANONICAL}/#clinic` }
    },
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/#physician-jamil-alsaaydeh`,
      "name": "Dr. med. Jamil Alsaaydeh",
      "jobTitle": "Facharzt für Urologie",
      "url": `${CANONICAL}/aerzte/dr-jamil-alsaaydeh`,
      "worksFor": { "@id": `${CANONICAL}/#clinic` }
    },
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/#physician-christos-bachtsetzis`,
      "name": "Dr. med. (CY) Christos Sergios Bachtsetzis",
      "jobTitle": "Allgemeinmedizin & Longevity-Medizin",
      "url": `${CANONICAL}/aerzte/dr-christos-bachtsetzis`,
      "worksFor": { "@id": `${CANONICAL}/#clinic` }
    }
  ],
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 47.3914,
    "longitude": 8.4917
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
  "availableLanguage": [
    { "@type": "Language", "name": "German", "alternateName": "de" },
    { "@type": "Language", "name": "Arabic", "alternateName": "ar" },
    { "@type": "Language", "name": "English", "alternateName": "en" },
    { "@type": "Language", "name": "Spanish", "alternateName": "es" },
    { "@type": "Language", "name": "French", "alternateName": "fr" },
    { "@type": "Language", "name": "Romanian", "alternateName": "ro" },
    { "@type": "Language", "name": "Russian", "alternateName": "ru" },
    { "@type": "Language", "name": "Greek", "alternateName": "el" }
  ],
  "medicalSpecialty": [
    "General Practice",
    "Preventive Medicine",
    "Cardiology",
    "Urology"
  ],
  "areaServed": [
    { "@type": "City", "name": "Zürich", "sameAs": "https://www.wikidata.org/wiki/Q72" },
    { "@type": "AdministrativeArea", "name": "Altstetten" },
    { "@type": "AdministrativeArea", "name": "Albisrieden" },
    { "@type": "AdministrativeArea", "name": "Schlieren" },
    { "@type": "AdministrativeArea", "name": "Grünau" },
    { "@type": "AdministrativeArea", "name": "8048 Zürich" },
    { "@type": "AdministrativeArea", "name": "Kanton Zürich" }
  ],
  "knowsAbout": [
    "Arzt", "Doktor", "Hausarzt", "Hausarztpraxis", "Praxis Altstetten",
    "Gesundheitszentrum", "Medizinische Praxis", "Arzt in der Nähe",
    "Ärztezentrum Altstetten", "Gemeinschaftspraxis Altstetten",
    "EKG Zürich Altstetten", "Labor Zürich",
    "Eiseninfusion Zürich", "Eisenmangel",
    "Vorsorgeuntersuchung Zürich", "Lungenuntersuchungen", "Fahreignungsabklärung Zürich",
    "Neue Patienten Altstetten", "English speaking doctor", "Arabischer Arzt Zürich",
    "Hausarzt Spanisch", "Zweisprachige Ärzte Zürich",
    "Badenerstrasse 621", "8048 Zürich"
  ],
  "hasMap": "https://maps.google.com/?q=Hausarztpraxis+Zürich+Altstetten+Badenerstrasse",
  "priceRange": "$$",
  "currenciesAccepted": "CHF",
  "paymentAccepted": "Krankenkasse, Barzahlung, Kreditkarte",
  "sameAs": [
    "https://praxen-jerumed.ch",
    "https://hausarztpraxis-duebendorf.ch/",
    "https://hausarztpraxis-winterthur.ch/",
    "https://praxis-seefeld.ch/",
    "https://spitex-jerumed.ch/",
    "https://www.med-esthec.ch"
  ],
  "parentOrganization": {
    "@type": "MedicalOrganization",
    "@id": "https://praxen-jerumed.ch/#organization",
    "name": "Praxen Jerumed"
  },
  "medicalService": [
    { "@type": "MedicalProcedure", "@id": `${CANONICAL}/#service-ekg`, "name": "EKG Zürich Altstetten" },
    { "@type": "MedicalProcedure", "@id": `${CANONICAL}/#service-labor`, "name": "Labordiagnostik Zürich" },
    { "@type": "MedicalProcedure", "@id": `${CANONICAL}/#service-spirometrie`, "name": "Spirometrie / Lungentest" },
    { "@type": "MedicalProcedure", "@id": `${CANONICAL}/#service-fahreignung`, "name": "Fahreignungsabklärung Zürich" },
    { "@type": "MedicalTherapy", "@id": `${CANONICAL}/#service-nad`, "name": "NAD+ Infusion Zürich" },
    { "@type": "MedicalTherapy", "@id": `${CANONICAL}/#service-vitamin`, "name": "Vitamin Infusion Zürich" },
    { "@type": "MedicalTherapy", "@id": `${CANONICAL}/#service-eisen`, "name": "Eiseninfusion Zürich" },
    { "@type": "MedicalTherapy", "@id": `${CANONICAL}/#service-prp`, "name": "PRP Therapie Zürich" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Verkehrsmedizinische Untersuchungen & Fahreignung (Stufen 1–3)",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Verkehrsmedizinische Untersuchung Stufe 1",
        "description": "Gesetzlich vorgeschriebene verkehrsmedizinische Kontrolluntersuchung alle 2 Jahre für Senioren ab 75 Jahren (Kat. A, A1, B, B1, F, G, M) gemäss SVG.",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Verkehrsmedizinische Untersuchung Stufe 2",
        "description": "Periodische verkehrsmedizinische Eignungsprüfung der 2. medizinischen Gruppe für Berufschauffeure (LKW Kat. C/C1, Bus Kat. D/D1, Taxi BPT, Ambulanz) gemäss SVG.",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Verkehrsmedizinische Untersuchung Stufe 3",
        "description": "Spezialisierte verkehrsmedizinische Abklärung bei Vorerkrankungen (Herz, Diabetes, Schlaganfall, Epilepsie) und behördliche Auflagen nach Führerausweisentzug.",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Fahreignungsuntersuchung",
        "description": "Amtlich anerkannte Beurteilung der Fahreignung nach den Richtlinien des Strassenverkehrsamtes (StVA) und der Schweizerischen Gesellschaft für Rechtsmedizin (SGRM).",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Strassenverkehrsuntersuchung",
        "description": "Behördliche Kontrolluntersuchung für das Strassenverkehrsamt (StVA Zürich & Schweiz) mit Sehtest, Hörtest, kognitiver Prüfung und Attestausstellung.",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Ärztliche Untersuchung für den Führerausweis",
        "description": "Offizielle ärztliche Eignungsuntersuchung zur Erteilung, Verlängerung oder Wiedererteilung des Führerausweises bei anerkannten Vertrauensärzten (Dr. Abuawad & Dr. Rodriguez).",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      }
    ]
  }
};

/* ── WebSite Schema (für Sitelinks-Suchfeld) ── */
const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${CANONICAL}/#website`,
  name: 'Hausarztpraxis Zürich Altstetten',
  url: CANONICAL,
  inLanguage: 'de-CH',
  publisher: { '@id': `${CANONICAL}/#clinic` },
};

/* ── BreadcrumbList Schema ── */
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${CANONICAL}/#breadcrumb`,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Startseite',
      item: CANONICAL,
    },
  ],
};

/* ── FAQPage Schema ── */
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${CANONICAL}/#faq`,
  "mainEntityOfPage": CANONICAL,
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Nimmt die Hausarztpraxis Zürich Altstetten neue Patientinnen und Patienten auf?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ja, wir nehmen gerne neue Patientinnen und Patienten aller Altersgruppen auf – für alle Krankenkassenmodelle (HMO, Hausarzt, Telmed, Standard). Vereinbaren Sie Ihren Erstkonsultationstermin einfach online oder telefonisch unter 044 244 09 99."
      }
    },
    {
      "@type": "Question",
      "name": "Wie schnell erhalte ich einen Akuttermin bei dringlichen Beschwerden?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Für dringliche Konsultationen vergeben wir Akuttermine am selben Tag. Bitte buchen Sie Ihren Termin vorab online oder rufen Sie uns unter 044 244 09 99 an. Eine vorherige Voranmeldung ist zwingend erforderlich, damit wir Sie optimal einplanen können."
      }
    },
    {
      "@type": "Question",
      "name": "Welche Diagnostik (EKG, Labor, Spirometrie) steht direkt vor Ort zur Verfügung?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In unserer Praxis an der Badenerstrasse 621 bieten wir moderne In-House-Diagnostik: Praxiseigenes Sofortlabor für Blut- und Urinanalysen, Ruhe- und Langzeit-EKG, Spirometrie (Lungenfunktionstest) sowie Ultraschall. Ergebnisse des Praxislabors liegen meist innerhalb von 10 bis 15 Minuten vor."
      }
    },
    {
      "@type": "Question",
      "name": "Kann ich verordnete Medikamente direkt in der Praxis beziehen?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ja, unsere Praxis verfügt über eine hauseigene Apotheke. Sie können vom Arzt verordnete Medikamente unmittelbar nach der Behandlung direkt vor Ort mitnehmen oder Dauermedikamente bequem telefonisch und per E-Mail zur Abholung vorbestellen."
      }
    }
  ]
};


/* ══════════ Exportierte Komponente ══════════ */
export default function JsonLd() {
  return (
    <>
      {/* MedicalBusiness / Praxis */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(medicalBusinessSchema),
        }}
      />
      {/* WebSite */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webSiteSchema),
        }}
      />
      {/* Breadcrumbs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      {/* FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}
