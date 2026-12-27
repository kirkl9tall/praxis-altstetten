/* Service names, card texts and intro: the one source for the whole site.
   Copied character by character from data/altstetten-facts.json (public.servicesIntro
   and public.serviceGroups). Do not edit the wording here. */

import { SHOW_KARDIOLOGIE } from './switches';

export const SERVICES_INTRO =
  "Als Hausarztpraxis sind wir Ihre erste Anlaufstelle für alle Gesundheitsfragen – für Patientinnen und Patienten jeden Alters. Wir untersuchen, behandeln und begleiten Sie langfristig. Wenn eine weitere Abklärung nötig ist, überweisen wir Sie an Fachärztinnen und Fachärzte oder ins Spital und koordinieren die Behandlung.";

const ALL_GROUPS = [
  {
    title: "Hausärztliche Sprechstunde",
    services: [
      {
        slug: "allgemeine-untersuchung",
        title: "Allgemeine Untersuchung",
        text: "Kontrolle von Herz, Lunge, Blutdruck, Gewicht, Vitalzeichen und Stoffwechselwerten.",
        href: "/leistungen/allgemeine-untersuchung",
        icon: "stethoscope",
        img: "/images/services/allgemeine-untersuchung-stethoskop.webp",
        imgAlt: "Abhören mit dem Stethoskop am Rücken",
      },
      {
        slug: "akutsprechstunde",
        title: "Akute Beschwerden & Infekte",
        text: "Fieber, Husten, Halsschmerzen, Harnwegsinfekt, Schmerzen oder kleine Verletzungen: Wir sehen Sie mit Termin möglichst rasch. Erstversorgung dringender Fälle in der Praxis.",
        href: "/leistungen/akutsprechstunde",
        icon: "thermometer",
        img: "/images/services/akute-beschwerden-fieberthermometer.webp",
        imgAlt: "Hände halten ein Fieberthermometer und ein Taschentuch",
      },
      {
        slug: "chronische-krankheiten",
        title: "Chronische Krankheiten",
        text: "Regelmässige Kontrolle und Behandlung bekannter Krankheiten wie Bluthochdruck, Diabetes, erhöhte Blutfette, Herz-, Lungen- oder Schilddrüsenerkrankungen.",
        href: "/leistungen/chronische-krankheiten",
        icon: "calendar",
        img: "/images/services/chronische-krankheiten-blutdruckmessung.webp",
        imgAlt: "Blutdruckmessung am Oberarm",
      },
      {
        slug: "therapien",
        title: "Therapien & Wundversorgung",
        text: "Infusionen nach ärztlicher Indikation, Injektionen, Wundversorgung und Verbandswechsel.",
        href: "/leistungen/therapien",
        icon: "bandage",
        img: "/images/services/wundversorgung-verband.webp",
        imgAlt: "Eine Hand wird mit einer Binde verbunden",
      },
      {
        slug: "ohrenspuelung",
        title: "Ohrenspülung",
        text: "Schonende Entfernung von Ohrenschmalz bei verstopftem Ohr.",
        href: "/leistungen/ohrenspuelung",
        icon: "ear",
        img: "/images/services/ohrenuntersuchung-otoskop.webp",
        imgAlt: "Untersuchung des Ohrs mit einem Otoskop",
      },
      {
        slug: "eiseninfusion-labor",
        title: "Eisenmangel & Eiseninfusion",
        // No card text in the facts yet (B4): sentence from the locked service text
        text: "Im Praxislabor in Zürich-Altstetten messen wir Ihr Ferritin, den Eisenspeicher, und das Blutbild.",
        href: "/leistungen/eiseninfusion-labor",
        icon: "droplets",
        img: "/images/services/eiseninfusion-tropf.webp",
        imgAlt: "Hand an einem Infusionsbeutel",
      },
    ],
  },
  {
    title: "Untersuchungen in der Praxis",
    services: [
      {
        slug: "labor",
        title: "Praxislabor",
        text: "Blut- und Urinuntersuchungen; viele Resultate liegen noch während der Konsultation vor.",
        href: "/leistungen/labor",
        icon: "microscope",
        img: "/images/services/labor-blutproben.webp",
        imgAlt: "Blutprobe in den Händen, dahinter weitere Probenröhrchen",
      },
      {
        slug: "herzuntersuchung",
        title: "EKG & Herzuntersuchung",
        text: "Ruhe-EKG und Abklärung von Herzbeschwerden.",
        href: "/leistungen/herzuntersuchung",
        icon: "heartPulse",
        img: "/images/services/ekg-elektroden.webp",
        imgAlt: "EKG-Kabel auf einem EKG-Ausdruck",
      },
      {
        slug: "lungenuntersuchungen",
        title: "Lungenfunktion (Spirometrie)",
        text: "Abklärung von Husten, Atemnot und Asthma.",
        href: "/leistungen/lungenuntersuchungen",
        icon: "wind",
        img: "/images/services/Lungenuntersuchungen.webp",
        imgAlt: "Lungenfunktion (Spirometrie) – Hausarztpraxis Zürich-Altstetten",
      },
      {
        slug: "roentgenuntersuchung",
        title: "Röntgen: Abklärung & Zuweisung",
        text: "Wir klären ab, ob ein Röntgenbild nötig ist, und melden Sie direkt bei einem Radiologie-Institut an.",
        href: "/leistungen/roentgenuntersuchung",
        icon: "scan",
        img: "/images/services/roentgenbild-besprechung.webp",
        imgAlt: "Röntgenbild des Brustkorbs wird im Gespräch angeschaut",
      },
    ],
  },
  {
    title: "Vorsorge, Impfungen & Bescheinigungen",
    services: [
      {
        slug: "vorsorge-checkup",
        title: "Vorsorge & Check-up",
        text: "Vorsorgeuntersuchung nach Alter und Risiko. Nicht jeder Check-up wird von der Grundversicherung bezahlt – wir informieren Sie vorher.",
        href: "/leistungen/vorsorge-checkup",
        icon: "clipboard",
        img: "/images/services/vorsorge-gespraech.webp",
        imgAlt: "Ärztliches Gespräch am Tisch mit Notizen auf einem Klemmbrett",
      },
      {
        slug: "impfungen-reisemedizin",
        title: "Impfungen",
        text: "Impfberatung, Kontrolle des Impfausweises, Grippe- und Auffrischimpfungen.",
        href: "/leistungen/impfungen-reisemedizin",
        icon: "syringe",
        img: "/images/services/impfung-oberarm.webp",
        imgAlt: "Impfung in den Oberarm",
      },
      {
        slug: "verkehrsmedizin",
        title: "Verkehrsmedizin",
        text: "Verkehrsmedizinische Untersuchungen der Stufen 1 bis 3, z. B. die Kontrolle ab 75 Jahren oder für Berufschauffeure.",
        href: "/verkehrsmedizin",
        icon: "car",
        img: "/images/services/verkehrsmedizin-autofahrer.webp",
        imgAlt: "Person am Steuer eines Autos, von hinten gesehen",
      },
      {
        slug: "rezepte-zeugnisse-berichte",
        title: "Rezepte, Zeugnisse & Berichte",
        text: "Rezepte, Arbeitsunfähigkeitszeugnisse, ärztliche Berichte und Verordnungen (z. B. Spitex, Physiotherapie).",
        href: "/leistungen/rezepte-zeugnisse-berichte",
        icon: "file",
        img: "/images/praxis/empfang.webp",
        imgAlt: "Empfang – Hausarztpraxis Zürich-Altstetten",
      },
      {
        slug: "hauseigene-apotheke",
        title: "Praxisapotheke",
        text: "Verordnete Medikamente direkt in der Praxis beziehen.",
        href: "/leistungen/hauseigene-apotheke",
        icon: "pill",
        img: "/images/services/praxisapotheke-medikamente.webp",
        imgAlt: "Fachperson vor einem Regal mit Medikamenten",
      },
    ],
  },
  {
    title: "Koordination & Spezialsprechstunden",
    services: [
      {
        slug: "ueberweisung-koordination",
        title: "Überweisung & Koordination",
        text: "Wir überweisen Sie an Fachärztinnen, Fachärzte oder Spitäler, senden die Unterlagen mit und besprechen die Resultate mit Ihnen.",
        href: "/leistungen/ueberweisung-koordination",
        icon: "route",
        img: "/images/praxis/wartebereich.webp",
        imgAlt: "Wartebereich – Hausarztpraxis Zürich-Altstetten",
      },
      {
        slug: "kardiologie",
        title: "Kardiologie-Sprechstunde",
        // No card text in the facts yet (B4): sentence from the locked service text
        text: "Die Sprechstunde findet nach Vereinbarung statt.",
        href: "/leistungen/kardiologie",
        icon: "heart",
        img: "/images/praxis/behandlungsraum-mit-liege.webp",
        imgAlt: "Behandlungsraum – Hausarztpraxis Zürich-Altstetten",
      },
      {
        slug: "urologie",
        title: "Urologie-Sprechstunde",
        // No card text in the facts yet (B4): sentence from the locked service text
        text: "Die Sprechstunde findet nach Vereinbarung statt.",
        href: "/leistungen/urologie",
        icon: "person",
        img: "/images/praxis/behandlungsraum-mit-schraenken.webp",
        imgAlt: "Behandlungsraum – Hausarztpraxis Zürich-Altstetten",
      },
    ],
  },
];

const isActive = (service) => SHOW_KARDIOLOGIE || service.slug !== 'kardiologie';

export const SERVICE_GROUPS = ALL_GROUPS.map((group) => ({
  ...group,
  services: group.services.filter(isActive),
}));

export const SERVICES = SERVICE_GROUPS.flatMap((group) => group.services);

/* A wrong slug stops the build instead of showing an old or empty name */
export function getService(slug) {
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}

/* Services for a list of slugs; leaves out a service that is switched off */
export function getServices(slugs) {
  return slugs
    .filter((slug) => isActive({ slug }))
    .map(getService);
}
