/* The clinic for JSON-LD. Every page points to this one @id. */
import { SITE } from './siteData';

export const CANONICAL = 'https://praxis-altstetten.ch';

export const CLINIC = {
  '@type': 'MedicalClinic',
  '@id': `${CANONICAL}/#clinic`,
  name: SITE.name,
  url: CANONICAL,
  telephone: '+41 44 244 09 99',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Badenerstrasse 621',
    addressLocality: 'Zürich',
    postalCode: '8048',
    addressCountry: 'CH',
  },
};

/* One @id per doctor, used on the profile page and in the clinic's list */
export const doctorId = (slug) => `${CANONICAL}/aerzte/${slug}#person`;
