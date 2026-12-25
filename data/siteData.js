/* ══════════════════════════════════════════════
   Hausarztpraxis Zürich Altstetten – Site Data
   ══════════════════════════════════════════════ */

export const SITE = {
  name: "Hausarztpraxis Zürich Altstetten",
  shortName: "Praxis Altstetten",
  bookingUrl: "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking",
  phone: "044 - 244 09 99",
  phoneTel: "0442440999",
  email: "praxis-altstetten@hin.ch",
  address: "Badenerstrasse 621, CH-8048 Zürich",
  addressStreet: "Badenerstrasse 621",
  addressCity: "CH-8048 Zürich",
  hours: "Mo – Fr: 08:30–13:00 & 14:00–18:00 | Sa: nach Vereinbarung | So: geschlossen",
  facebook: "https://www.facebook.com/profile.php?id=61561645107988",
  instagram: "https://www.instagram.com/praxenjerumed/",
  googleReview: "https://g.page/r/CfUEGEV0luM_EBM/review",
  mapEmbed: "https://maps.google.com/maps?q=Badenerstrasse%20621,%208048%20Z%C3%BCrich&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapsLink: "https://maps.google.com/?q=Badenerstrasse+621+8048+Zürich",
  logoUrl: "/images/logo.webp",
  praxisPhotos: [
    { src: "/images/praxis/1x.webp", alt: "Empfang der Praxis" },
    { src: "/images/praxis/3x.webp", alt: "Behandlungsraum" },
    { src: "/images/praxis/4x.webp", alt: "Praxislabor" },
    { src: "/images/praxis/5x.webp", alt: "Raum für Kleinchirurgie" },
    { src: "/images/praxis/6x.webp", alt: "Eingriffsraum" },
  ],
};

export const SERVICES = [
  {
    slug: "herzuntersuchung",
    title: "Herzuntersuchung",
    img: "/images/services/Herzuntersuchung.webp",
    short: "Umfassende kardiologische Diagnostik mit EKG.",
    metaDesc: "Kardiologische Diagnostik in Zürich Altstetten: Ruhe- & Langzeit-EKG, Herz-Kreislauf-Check & Notfall-Biomarker an der Badenerstrasse 621. Jetzt Termin buchen!",
    full: "Umfassende kardiologische Diagnostik mit modernsten EKG-Geräten für Ihre Herzgesundheit. Wir führen Ruhe-EKGs und Langzeit-EKGs durch, um Herzrhythmusstörungen und andere kardiale Auffälligkeiten frühzeitig zu erkennen. Bei Bedarf überweisen wir Sie an spezialisierte Kardiologen in der Region.",
  },
  {
    slug: "lungenuntersuchungen",
    title: "Lungenuntersuchungen",
    img: "/images/services/Lungenuntersuchungen.webp",
    short: "Spirometrie und Lungenfunktionstests.",
    metaDesc: "Lungenfunktionstest & Spirometrie in Zürich Altstetten. Präzise Diagnostik bei Asthma, Husten & Atemnot an der Badenerstrasse 621. Jetzt Termin vereinbaren!",
    full: "Spirometrie und Lungenfunktionstests für eine präzise Diagnose Ihrer Atemwege. Ob Asthma, COPD oder andere Lungenerkrankungen – wir klären Ihre Beschwerden sorgfältig ab. Unsere modernen Spirometriesysteme ermöglichen schnelle und zuverlässige Messungen direkt in unserer Praxis.",
  },
  {
    slug: "roentgenuntersuchung",
    title: "Röntgenabklärung & Bildgebung",
    img: "/images/services/Röntgenuntersuchung.webp",
    short: "Hausärztliche Abklärung & Zuweisung zur Radiologie.",
    metaDesc: "Röntgenabklärung & Bildgebung in Zürich Altstetten: Sorgfältige Indikationsstellung und koordinierte Zuweisung an Partnerspitäler und Radiologiezentren.",
    full: "Hausärztliche Erstabklärung bei Verdacht auf Frakturen, Gelenk- oder Lungenerkrankungen. Wir koordinieren die rasche und unkomplizierte Bildgebung bei spezialisierten radiologischen Partnerinstituten in unmittelbarer Praxisnähe.",
  },
  {
    slug: "verkehrsmedizin",
    title: "Verkehrsmedizin (Stufen 1–3)",
    img: "/images/services/Fahreignungsabklärung.webp",
    short: "Behördlich anerkannte Fahreignungsabklärung Stufen 1 bis 3.",
    metaDesc: "Verkehrsmedizinische Kontrolluntersuchungen Stufen 1, 2 & 3 in Zürich Altstetten (StVA). Dr. Abuawad & Dr. Rodriguez. Jetzt online buchen!",
    full: "Behördlich anerkannte verkehrsmedizinische Kontrolluntersuchungen der Stufen 1, 2 und 3 nach den Richtlinien des Strassenverkehrsamtes (StVA). Schnell, gründlich und unkompliziert für Senioren, Berufschauffeure und bei behördlichen Auflagen.",
  },
  {
    slug: "ohrenspuelung",
    title: "Ohrenspülung",
    img: "/images/services/Ohrenspülung.webp",
    short: "Professionelle Ohrenreinigung und -spülung.",
    metaDesc: "Professionelle Ohrenspülung in Zürich Altstetten: Sanfte Cerumen-Entfernung bei verstopftem Ohr & Hörminderung. Sofortige Hilfe an der Badenerstrasse 621.",
    full: "Professionelle Ohrenreinigung und -spülung für besseres Hören und Wohlbefinden. Verstopfte Gehörgänge durch Cerumen (Ohrenschmalz) können zu Hörminderung und Beschwerden führen. Wir entfernen Cerumen schonend und effektiv, sodass Sie sofort wieder besser hören können.",
  },
  {
    slug: "vorsorge-checkup",
    title: "Vorsorge & Check-up",
    img: "/images/services/Weitere Untersuchungen.webp",
    short: "Gesundheitschecks und Vorsorgeuntersuchungen.",
    metaDesc: "Vorsorge-Checkup in Zürich Altstetten: Ganzheitliche Gesundheitsuntersuchung, Herz-Kreislauf-Screening & Krebsfrüherkennung. Sichern Sie jetzt Ihre Vorsorge!",
    full: "Umfassende Vorsorgeuntersuchungen und Gesundheitschecks für Ihre langfristige Gesundheit. Wir bieten individuelle Check-ups, reisemedizinische Beratung, Ernährungsberatung und gezielte Früherkennung von Risikofaktoren.",
  },
  {
    slug: "eiseninfusion-labor",
    title: "Eisenzentrum & Eiseninfusion",
    img: "/images/services/Eiseninfusion.webp",
    short: "Umfassende Labordiagnostik und Eiseninfusionen bei Mangelerscheinungen.",
    metaDesc: "Eisenzentrum & Eiseninfusion in Zürich Altstetten: Gezielte Diagnostik & intravenöse Ferritin-Therapie bei Erschöpfung. KVG-anerkannt an der Badenerstr. 621.",
    full: "Eisenzentrum & Eiseninfusion in Zürich Altstetten. Ein Eisenmangel führt oft zu chronischer Müdigkeit, Konzentrationsschwäche und Leistungsabfall. In unserem praxiseigenen Labor bestimmen wir sofort Ihre Ferritin- und Blutwerte und führen anschliessend massgeschneiderte Eiseninfusionen durch, um Ihre Speicher sicher und nachhaltig aufzufüllen.",
  },
  {
    slug: "labor",
    title: "Labor",
    img: "/images/services/Labor.webp",
    short: "Modernste Laborgeräte für schnelle Analysen.",
    metaDesc: "Praxiseigenes Sofortlabor in Zürich Altstetten: Blutbild, CRP, Troponin & Stoffwechselwerte in wenigen Minuten ausgewertet. KVG-anerkannt. Jetzt Termin buchen!",
    full: "Modernste Laborgeräte für schnelle Ergebnisse und umfassende Analysen. Unser Praxislabor deckt ein breites Spektrum an Laboruntersuchungen ab: von Blutbild und Entzündungswerten bis zu Stoffwechsel- und Schilddrüsenparametern. Viele Ergebnisse liegen innerhalb weniger Minuten vor.",
  },
  {
    slug: "therapien",
    title: "Therapien",
    img: "/images/services/Therapien-Behandlung.webp",
    short: "Infusionstherapien, Impfungen und individuelle Behandlungen.",
    metaDesc: "Ganzheitliche Therapien in Zürich Altstetten: Infusionen, Wundversorgung, Impfberatung und Schmerztherapie an der Badenerstrasse 621. Jetzt beraten lassen!",
    full: "Unser therapeutisches Angebot umfasst Infusionstherapien (Eisen, Vitamine), Impfberatungen, Reisemedizin, Wundversorgung und kleinchirurgische Eingriffe. Wir erstellen für Sie einen individuellen Therapieplan, der auf Ihre Bedürfnisse abgestimmt ist.",
  },
  {
    slug: "hauseigene-apotheke",
    title: "Hauseigene Apotheke",
    img: "/images/services/Hauseigene Apotheke.webp",
    short: "Direkte Medikamentenabgabe vor Ort für maximale Bequemlichkeit.",
    metaDesc: "Praxisapotheke in Zürich Altstetten: Ärztlich verordnete Medikamente direkt mitnehmen oder bequem per Telefon & E-Mail vorbestellen.",
    full: "Dank der im Kanton Zürich zugelassenen ärztlichen Selbstdispensation verfügt unsere Praxis an der Badenerstrasse 621 über eine vollwertige praxiseigene Apotheke. Sie erhalten Ihre verordneten Medikamente direkt nach der Konsultation vor Ort. Wiederholungsrezepte und Dauermedikation können Sie bequem telefonisch oder per E-Mail vorbestellen.",
  },
  {
    slug: "akutsprechstunde",
    title: "Akutsprechstunde (nach Termin)",
    img: "/images/services/Notfall-Akutversorgung.webp",
    short: "Dringliche Konsultationen nach Voranmeldung in Zürich Altstetten.",
    metaDesc: "Akutsprechstunde in Zürich Altstetten an der Badenerstrasse 621 (Tram 2 Kappeli). Dringliche Termine nach Voranmeldung. Keine offene Walk-in-Notfallstation.",
    full: "Termin-Akutsprechstunde in Zürich Altstetten: Bei plötzlich auftretenden Beschwerden, Infekten oder Schnittverletzungen bieten wir Ihnen zeitnahe Termine nach telefonischer Vorankündigung oder Online-Buchung. Bitte beachten Sie: Wir sind eine Hausarztpraxis mit Terminvereinbarung und keine offene Walk-in-Notfallstation.",
  },
];

export const TEAM = [
  {
    slug: "dr-saskia-rodriguez",
    name: "Dr. med. (RO) Saskia Rodriguez",
    role: "Praktische Ärztin",
    roleDetail: "Allgemeinmedizin Leitung Jerumed",
    initials: "SR",
    photo: "/images/team/Dr. Saskia.webp",
    bio: "Dr. med. Saskia Rodriguez ist diplomierte Ärztin für Allgemeinmedizin mit MEBEKO-Anerkennung. Sie legt besonderen Wert auf eine ganzheitliche, einfühlsame Grundversorgung, Frauengesundheit und Prävention. Sie betreut Patientinnen und Patienten mehrsprachig auf Deutsch, Spanisch, Englisch, Französisch und Rumänisch.",
    qualifications: [
      "Staatsexamen und ärztliche Approbation in Rumänien",
      "Anerkennung des Arztdiploms in der Schweiz (MEBEKO)",
      "Umfassende klinische Erfahrung in der Allgemeinmedizin",
      "Besonderes Interesse an Frauengesundheit und Prävention"
    ],
    languages: "Deutsch, Spanisch, Englisch, Französisch, Rumänisch",
  },
  {
    slug: "dipl-arzt-awad-abuawad",
    name: "Dipl. Arzt Awad Abuawad",
    role: "Praktischer Arzt",
    roleDetail: "Allgemeinmedizin FMH Leitung Jerumed",
    initials: "AA",
    photo: "/images/team/Dr. Awad.webp",
    bio: "Dipl. Arzt Awad Abuawad ist Arzt für Allgemeinmedizin und leitet die Hausarztpraxis Zürich Altstetten seit über 20 Jahren. Er betreut Patientinnen und Patienten aller Altersgruppen mit Schwerpunkt auf ganzheitlicher Grundversorgung und persönlicher Arzt-Patienten-Beziehung.",
    qualifications: [
      "Staatsexamen und Approbation als Arzt",
      "Über 20 Jahre klinische Erfahrung in der Grundversorgung",
      "Gründer und ärztlicher Leiter Jerumed Praxis Altstetten",
      "Schwerpunkte: Innere Medizin, Notfallmedizin, Präventivmedizin"
    ],
    languages: "Deutsch, Arabisch",
  },
  {
    slug: "dr-amin-zahran",
    name: "Dr.med. Amin Zahran",
    role: "Facharzt für Allgemeine Innere Medizin",
    roleDetail: "Allgemeine Innere Medizin FMH Lehrarzt",
    initials: "AZ",
    photo: "/images/team/Dr.-Amin-Zahran.webp",
    bio: "Dr.med. Amin Zahran ist Facharzt für Allgemeine Innere Medizin und anerkannter FMH-Lehrarzt mit langjähriger Spital- und Praxiserfahrung in der Schweiz. Er steht für eine fundierte internistische Diagnostik, leitliniengerechte Betreuung chronischer Erkrankungen und einfühlsame Betreuung auf Deutsch und Arabisch.",
    qualifications: [
      "Facharzt für Allgemeine Innere Medizin FMH",
      "Akkreditierter FMH-Lehrarzt für Allgemeine Innere Medizin",
      "Langjährige Erfahrung an Schweizer Akutspitälern",
      "Schwerpunkte: Innere Medizin, Akutdiagnostik, Prävention"
    ],
    languages: "Deutsch, Arabisch",
  },
  {
    slug: "pd-dr-mohammad-kassar",
    name: "Dr. med. Mohammad Kassar",
    role: "Facharzt Kardiologie",
    roleDetail: "FMH Facharzt Allgemein Innere Medizin & Kardiologie",
    initials: "MK",
    photo: "/images/team/Dr Mohamed Kassar.webp",
    bio: "Dr. med. Mohammad Kassar ist Facharzt für Kardiologie sowie Facharzt für Allgemeine Innere Medizin FMH. Er verbindet moderne Kardiologie und internistische Spitzenmedizin bei Herz-Kreislauf-Erkrankungen, Bluthochdruck und Rhythmusstörungen mit engagierter hausärztlicher Patientenbetreuung auf Deutsch, Arabisch und Englisch.",
    qualifications: [
      "Facharzt für Kardiologie FMH",
      "Facharzt für Allgemeine Innere Medizin FMH",
      "Langjährige universitäre und klinische Kardiologie-Expertise",
      "Schwerpunkte: Herz-Kreislauf-Check, EKG, Kardiologie"
    ],
    languages: "Deutsch, Arabisch, Englisch",
  },
  {
    slug: "dr-jamil-alsaaydeh",
    name: "Dr. med. Jamil Alsaaydeh",
    role: "Facharzt für Urologie",
    roleDetail: "Urologische Fachsprechstunde (nach Vereinbarung)",
    initials: "JA",
    photo: "/images/team/Dr.-med.-Jamil-Alsaaydeh.webp",
    bio: "Dr. med. Jamil Alsaaydeh ist Facharzt für Urologie mit langjähriger klinischer Praxiserfahrung. An der Badenerstrasse 621 bietet er urologische Fachdiagnostik, Vorsorgeuntersuchungen (Prostata, Blase) und Männergesundheit in diskreter und moderner Atmosphäre auf Deutsch, Arabisch, Englisch und Russisch an.",
    qualifications: [
      "Facharzt für Urologie",
      "Langjährige operative und ambulante Klinikerfahrung",
      "Schwerpunkte: Männergesundheit, Vorsorge, Blasenleiden"
    ],
    languages: "Deutsch, Arabisch, Englisch, Russisch",
  },
  {
    slug: "dr-christos-bachtsetzis",
    name: "Dr. med. (CY) Christos Sergios Bachtsetzis",
    role: "Allgemeinmedizin & Longevity-Medizin",
    roleDetail: "Spezialisierung in Longevity- & Präventionsmedizin",
    initials: "CB",
    photo: "/images/team/Dr. Chris.webp",
    bio: "Dr. med. (CY) Christos Sergios Bachtsetzis ist ein international ausgebildeter Mediziner mit Schwerpunkt auf Allgemeinmedizin, Prävention und Longevity-Konzepte. Mit fundierter Berufserfahrung verbindet er evidenzbasierte Grundversorgung mit innovativen Ansätzen aus Biohacking, IV-Infusionen und zellulärer Vitalitätsoptimierung.",
    qualifications: [
      "Allgemeinmedizin & klinische Grundversorgung",
      "Weiterbildung in Langlebigkeits- und Präventionsmedizin",
      "Schwerpunkte: IV-Infusionen, Longevity, Stressregulation"
    ],
    languages: "Deutsch, Englisch, Griechisch",
  },
];

export const FOOTER_SERVICES = [
  { label: "Herzuntersuchung", slug: "herzuntersuchung" },
  { label: "Lungenuntersuchungen", slug: "lungenuntersuchungen" },
  { label: "Röntgenabklärung", slug: "roentgenuntersuchung" },
  { label: "Verkehrsmedizin (Stufen 1–3)", slug: "verkehrsmedizin" },
  { label: "Ohrenspülung", slug: "ohrenspuelung" },
  { label: "Vorsorge & Check-up", slug: "vorsorge-checkup" },
  { label: "Eisenzentrum Zürich", slug: "eiseninfusion-labor" },
  { label: "Laboranalysen", slug: "labor" },
  { label: "Therapien", slug: "therapien" },
  { label: "Hauseigene Apotheke", slug: "hauseigene-apotheke" },
  { label: "Akutsprechstunde (nach Termin)", slug: "akutsprechstunde" },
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
  { label: "Kontakt", id: "contact" },
];

export const FEATURES = [
  { label: "Präzise Diagnostik", sub: "Modernste Technik", iconKey: "diagnostik", desc: "Mittels modernem internem Labor, EKG und Spirometrie sichern wir eine schnelle und fundierte Befunderhebung direkt vor Ort." },
  { label: "Internes Labor", sub: "Schnelle Befunde", iconKey: "labor", desc: "Umfassende Blut- und Urinwerte werten wir direkt in der Praxis aus – für verlässliche Ergebnisse in wenigen Minuten." },
  { label: "Hauseigene Apotheke", sub: "Direkt vor Ort", iconKey: "apotheke", desc: "Beziehen Sie Ihre verordneten Medikamente direkt bei uns oder bestellen Sie diese bequem via Telefon und E-Mail vor." },
  { label: "Ganzheitliche Prävention", sub: "Vorsorge & Beratung", iconKey: "praevention", desc: "Mit maßgeschneiderten Vorsorgeuntersuchungen und persönlicher Beratung schützen wir proaktiv Ihre Gesundheit und Ihr Wohlbefinden." },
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
