import { getService } from './services';

/* ══════════════════════════════════════════════
   Hausarztpraxis Zürich-Altstetten – Site Data
   ══════════════════════════════════════════════ */

export const SITE = {
  name: "Hausarztpraxis Zürich-Altstetten",
  bookingUrl: "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking",
  phone: "044 244 09 99",
  phoneTel: "0442440999",
  email: "praxis-altstetten@hin.ch",
  address: "Badenerstrasse 621, 8048 Zürich",
  addressStreet: "Badenerstrasse 621",
  addressCity: "8048 Zürich",
  // Kept from the previous website
  directions: ["Tram 2 (Kappeli)", "Barrierefreie Praxis"],
  hours: "Mo–Fr 08:30–13:00 und 14:00–18:00 · Sa nach Vereinbarung · Sprechstunde nur mit Termin",
  facebook: "https://www.facebook.com/profile.php?id=61561645107988",
  instagram: "https://www.instagram.com/praxenjerumed/",
  googleReview: "https://g.page/r/CfUEGEV0luM_EBM/review",
  mapEmbed: "https://maps.google.com/maps?q=Badenerstrasse%20621,%208048%20Z%C3%BCrich&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapsLink: "https://maps.google.com/?q=Badenerstrasse+621+8048+Zürich",
  logoUrl: "/images/logo.webp",
};

export const TEAM = [
  {
    slug: "dr-saskia-rodriguez",
    name: "Dr. med. (RO) Saskia Rodriguez",
    role: "Praktische Ärztin",
    roleDetail: "Leitung Jerumed",
    initials: "SR",
    photo: "/images/team/Dr. Saskia.webp",
    bio: "Dr. med. (RO) Saskia Rodriguez ist Praktische Ärztin mit eidgenössischem Weiterbildungstitel und leitet gemeinsam mit Awad Abuawad die Praxen Jerumed. Ihr Staatsexamen hat sie 2015 in Rumänien abgelegt; es ist seit 2017 in der Schweiz anerkannt. Sie besitzt zudem den Fähigkeitsausweis Praxislabor (KHM). Sie betreut Patientinnen und Patienten jeden Alters – bei akuten Beschwerden, chronischen Krankheiten und in der Vorsorge. Sprachen: Deutsch, Spanisch, Englisch, Französisch, Rumänisch.",
    languages: "Deutsch, Spanisch, Englisch, Französisch, Rumänisch",
  },
  {
    slug: "dipl-arzt-awad-abuawad",
    name: "Dipl. Arzt Awad Abuawad",
    role: "Praktischer Arzt",
    roleDetail: "Leitung Jerumed",
    initials: "AA",
    photo: "/images/team/Dr. Awad.webp",
    bio: "Awad Abuawad ist Praktischer Arzt mit eidgenössischem Weiterbildungstitel und leitet gemeinsam mit Dr. med. (RO) Saskia Rodriguez die Praxen Jerumed. Sein Staatsexamen hat er 2014 in Deutschland abgelegt; es ist seit 2016 in der Schweiz anerkannt. Er besitzt zudem den Fähigkeitsausweis Praxislabor (KHM). Als Hausarzt ist er erste Anlaufstelle bei akuten und chronischen Beschwerden, in der Vorsorge und bei der Koordination mit Fachärztinnen und Fachärzten. Sprachen: Deutsch, Arabisch.",
    languages: "Deutsch, Arabisch",
  },
  {
    slug: "dr-amin-zahran",
    name: "Dr. med. Amin Zahran",
    role: "Facharzt für Allgemeine Innere Medizin",
    initials: "AZ",
    photo: "/images/team/Dr.-Amin-Zahran.webp",
    bio: "Dr. med. Amin Zahran ist Facharzt für Allgemeine Innere Medizin mit eidgenössischem Facharzttitel seit 2004 und besitzt den Fähigkeitsausweis Praxislabor (KHM). In der Sprechstunde betreut er Erwachsene umfassend – von akuten Beschwerden über chronische Krankheiten bis zur Vorsorge. Sprachen: Deutsch, Arabisch.",
    languages: "Deutsch, Arabisch",
  },
  {
    slug: "pd-dr-mohammad-kassar",
    name: "PD Dr. med. Mohammad Kassar",
    role: "Facharzt für Kardiologie, Privatdozent",
    initials: "MK",
    photo: "/images/team/dr-mohammad-kassar.webp",
    bio: "PD Dr. med. Mohammad Kassar ist Facharzt für Kardiologie (eidgenössischer Facharzttitel 2023) und Privatdozent. Sein Staatsexamen hat er 2015 in Deutschland abgelegt; es ist seit 2017 in der Schweiz anerkannt. In seiner Sprechstunde klärt er Herzbeschwerden ab – zum Beispiel Brustschmerzen, Herzrhythmusstörungen, Atemnot oder Bluthochdruck – und berät zur Vorbeugung von Herz-Kreislauf-Krankheiten. Sprachen: Deutsch, Arabisch, Englisch.",
    languages: "Deutsch, Arabisch, Englisch",
  },
  {
    slug: "dr-jamil-alsaaydeh",
    name: "Dr. med. Jamil Alsaaydeh",
    role: "Facharzt für Urologie",
    roleDetail: "Urologische Fachsprechstunde (nach Vereinbarung)",
    initials: "JA",
    photo: "/images/team/Dr.-med.-Jamil-Alsaaydeh.webp",
    bio: "Dr. med. Jamil Alsaaydeh ist Facharzt für Urologie FMH. Er studierte Medizin in Charkiw (Ukraine), wo er 2006 promovierte, und war als Oberarzt und Belegarzt tätig. Seine Schwerpunkte sind Andrologie, Kinderurologie sowie die Urologie der Frau und die funktionelle Urologie; zudem hat er Erfahrung in der medikamentösen Tumortherapie. Er hat sich unter anderem in Urodynamik, Uro-Sonographie und Sexualmedizin weitergebildet. Sprachen: Deutsch, Englisch, Russisch, Arabisch.",
    languages: "Deutsch, Englisch, Russisch, Arabisch",
  },
  {
    slug: "dr-christos-bachtsetzis",
    name: "Dr. med. (CY) Christos Sergios Bachtsetzis",
    role: "Arzt – Prävention & Longevity-Medizin",
    initials: "CB",
    photo: "/images/team/dr-christos-bachtsetzis.webp",
    bio: "Dr. med. (CY) Christos Sergios Bachtsetzis ist Arzt mit Schwerpunkt Prävention und Longevity-Medizin. Sein ärztliches Diplom hat er 2021 in Zypern erworben; es ist seit Dezember 2021 in der Schweiz anerkannt. Er begleitet Patientinnen und Patienten bei Vorsorge, Lebensstil und gesundem Älterwerden und betreut die Longevity-Sprechstunde. Sprachen: Deutsch, Englisch, Griechisch.",
    languages: "Deutsch, Englisch, Griechisch",
  },
];

export const FOOTER_PARTNERS = [
  { label: "Jerumed Shop", link: "https://jerumed.com" },
  { label: "Praxen Jerumed", link: "https://praxen-jerumed.ch/en" },
  { label: "Ästhetische Medizin", link: "https://www.med-esthec.ch" },
  { label: "Hausarztpraxis am Seefeld", link: "https://praxis-seefeld.ch/" },
  { label: "Hausarztpraxis Winterthur", link: "https://hausarztpraxis-winterthur.ch/" },
  { label: "Hausarztpraxis Duebendorf", link: "https://hausarztpraxis-duebendorf.ch/" },
  { label: "Spitex Jerumed", link: "https://spitex-jerumed.ch" },
  { label: "Jerumed Nexus", link: "https://jerumed-nexus.ch" },
  { label: "Praxis Felsenau", link: "https://praxis-felsenau.ch/" },
  { label: "Labor Team", link: "https://www.laborteam.ch" },
];

export const NAV_LINKS = [
  { label: "Startseite", id: "hero" },
  { label: "Leistungen", id: "services" },
  { label: "Über uns", id: "about" },
  { label: "Team", id: "team" },
  { label: "Ratgeber", id: "ratgeber" },
  { label: "Kontakt", id: "contact" },
];

/* Address of a menu item. On the homepage it leads to the section, elsewhere
   "Leistungen" opens its own page and the others open the homepage section. */
export function navHref(id, pathname) {
  if (id === 'hero') return '/';
  if (id === 'ratgeber') return '/ratgeber';
  if (id === 'services' && pathname !== '/') return '/leistungen';
  return `/#${id}`;
}

export const FEATURES = [
  { label: "Präzise Diagnostik", sub: "Modernste Technik", iconKey: "diagnostik", desc: "Mittels modernem internem Labor, EKG und Spirometrie sichern wir eine schnelle und fundierte Befunderhebung direkt vor Ort." },
  { label: getService("labor").title, sub: "Schnelle Befunde", iconKey: "labor", desc: "Umfassende Blut- und Urinwerte werten wir direkt in der Praxis aus – viele Resultate liegen noch während der Konsultation vor." },
  { label: getService("hauseigene-apotheke").title, sub: "Direkt vor Ort", iconKey: "apotheke", desc: "Verordnete Medikamente erhalten Sie in der Regel direkt aus unserer Praxisapotheke, ohne Umweg über eine Apotheke." },
  { label: "Ganzheitliche Prävention", sub: "Vorsorge & Beratung", iconKey: "praevention", desc: "Mit massgeschneiderten Vorsorgeuntersuchungen und persönlicher Beratung schützen wir proaktiv Ihre Gesundheit und Ihr Wohlbefinden." },
];
export const NATURMEDIZIN = [
  { title: "Vitamin-C-Hochdosis IV", desc: "Stärkt das Immunsystem, wirkt antioxidativ und unterstützt bei Infektanfälligkeit und chronischer Erschöpfung.", price: "ab CHF 250" },
  { title: "NAD+ Infusion", desc: "Das «Anti-Aging-Molekül» fördert die zelluläre Energieproduktion und ist hocheffektiv bei chronischer Müdigkeit.", price: "ab CHF 450" },
  { title: "Glutathion-Infusion", desc: "Das stärkste körpereigene Antioxidans zur Entgiftung und zum Schutz vor oxidativem Stress.", price: "ab CHF 280" },
  { title: "Eisen-Infusion", desc: "Schnelle Behandlung von Eisenmangel — eine der häufigsten Ursachen für ständige Müdigkeit und Erschöpfung.", price: "ab CHF 200" },
  { title: "Aminosäuren-Infusion", desc: "Bausteine für Muskelaufbau, Neurotransmitter-Balance und mentale Klarheit bei Erschöpfungszuständen.", price: "ab CHF 300" },
  { title: "Vitamin-Shots (B12, D3)", desc: "Schnelle intramuskuläre Versorgung mit Vitamin B12, D3 oder B-Komplex gegen Müdigkeit und Antriebslosigkeit.", price: "ab CHF 50" },
  { title: "Ozon-Eigenbluttherapie", desc: "Verbessert die Sauerstoffversorgung der Zellen, wirkt durchblutungsfördernd und aktiviert das Immunsystem.", price: "ab CHF 180" },
  { title: "PRP-Eigenbluttherapie", desc: "Plättchenreiches Plasma zur natürlichen Geweberegeneration bei Gelenk- und Hautproblemen.", price: "ab CHF 350" },
  { title: "Peptidtherapie", desc: "Spezifische Aminosäureketten zur Unterstützung von Heilungsprozessen und Anti-Aging.", price: "ab CHF 300" },
  { title: "Rotlichttherapie", desc: "Fördert die Durchblutung und unterstützt die zelluläre Energieproduktion in den Mitochondrien.", price: "ab CHF 80" },
  { title: "PEMF-Therapie", desc: "Pulsierende Magnetfeldtherapie zur Verbesserung der Mikrozirkulation und Zellregeneration.", price: "ab CHF 100" },
  { title: "Mikronährstofftherapie", desc: "Gezielte, laborbasierte Supplementierung zum Ausgleich von Defiziten und Stoffwechseloptimierung.", price: "ab CHF 150" },
  { title: "Stressmedizin & Burnout", desc: "Ganzheitliche Konzepte zur Cortisol-Regulation, Resilienz-Stärkung und Behandlung von Erschöpfung.", price: "ab CHF 200" },
  { title: "Long-Covid-Therapie", desc: "Spezialprogramm bei Post-Covid-Fatigue, Atembeschwerden und anhaltender Erschöpfung.", price: "ab CHF 300" },
  { title: "Hormonoptimierung", desc: "Diagnostik und Ausgleich hormoneller Dysbalancen mit bioidentischen Hormonen.", price: "ab CHF 350" },
];
