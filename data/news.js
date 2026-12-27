/* "Aktuelles aus der Praxis" on /ratgeber, newest first.
   To add news: put a new entry at the top with title, text, href, linkText and
   date: 'YYYY-MM-DD'. Without a confirmed date leave the date out, then none is shown.
   Only confirmed facts: the texts below come from the locked wording, not retyped. */
import { SERVICES } from './services';
import { SERVICE_TEXTS } from './serviceTexts';
import { HOME_FAQ } from './homeFaq';
import { SITE } from './siteData';

/* First sentence of the locked text, up to the sentence that starts with "next" */
const consultation = (slug, next) => {
  // Undefined while the service is switched off (data/switches.js)
  const service = SERVICES.find((s) => s.slug === slug);
  const [first, rest] = SERVICE_TEXTS[slug].sections[0].text.split(` ${next}`);
  if (!rest) throw new Error(`The locked text of ${slug} has changed`);
  return service && {
    title: `${service.title} in Zürich-Altstetten`,
    text: first,
    href: service.href,
    linkText: `Mehr zur ${service.title}`,
  };
};

const newPatients = HOME_FAQ.find((f) => f.q === 'Nehmen Sie neue Patientinnen und Patienten auf?');

export const NEWS = [
  consultation('kardiologie', 'Typische Gründe'),
  consultation('urologie', 'Dazu gehören'),
  {
    title: 'Neue Patientinnen und Patienten',
    // Without the "Ja." that answers the question; the phone number stays on one line
    text: newPatients.a.replace(/^Ja\. /, '').replace(SITE.phone, SITE.phone.replace(/ /g, '\u00a0')),
    href: '/#contact',
    linkText: 'Kontakt und Termin',
  },
].filter(Boolean);
