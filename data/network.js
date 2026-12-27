/* The Hausarztpraxen of Praxen Jerumed: name, address and website only.
   Source: https://praxen-jerumed.ch/de/clinics, 27 December 2026. These clinics are NOT in
   the locked facts, so add no doctors, opening hours or other claims here.
   "pages" are each clinic's own pages about the topic; every address answered with 200. */
import { SITE } from './siteData';

export const CLINICS = [
  {
    city: 'Zürich-Altstetten',
    name: SITE.name,
    address: SITE.address,
    home: true,
    pages: {
      eisen: '/leistungen/eiseninfusion-labor',
      verkehr: '/verkehrsmedizin',
      checkup: '/leistungen/vorsorge-checkup',
    },
  },
  {
    city: 'Zürich-Seefeld',
    name: 'Hausarztpraxis Seefeld',
    address: 'Seefeldstrasse 187, 8008 Zürich',
    url: 'https://www.praxis-seefeld.ch',
    pages: {
      eisen: '/leistungen/eisenmangel',
      verkehr: '/verkehrsmedizin',
      checkup: '/leistungen/vorsorge-checkup',
    },
  },
  {
    city: 'Dübendorf',
    name: 'Hausarztpraxis Dübendorf',
    address: 'Leepüntstrasse 5, 8600 Dübendorf',
    url: 'https://hausarztpraxis-duebendorf.ch',
    pages: {
      eisen: '/leistungen/mineralmangel',
      verkehr: '/verkehrsmedizin',
      checkup: '/leistungen/check-ups',
    },
  },
  {
    city: 'Winterthur',
    name: 'Hausarztpraxis Winterthur',
    address: 'Eichgutstrasse 1, 8400 Winterthur',
    url: 'https://hausarztpraxis-winterthur.ch',
    pages: {
      eisen: '/leistungen/mineralmangel',
      verkehr: '/verkehrsmedizin',
      checkup: '/leistungen/vorsorge-checkup',
    },
  },
  {
    city: 'Wald ZH',
    name: 'Praxis Felsenau',
    address: 'Rosenthalstrasse 7a, 8636 Wald',
    url: 'https://praxis-felsenau.ch',
    pages: {
      eisen: '/leistungen/eiseninfusion-labor',
      verkehr: '/verkehrsmedizin',
      checkup: '/leistungen/vorsorge-checkup',
    },
  },
];

export const TOPICS = {
  eisen: 'Eisenmangel',
  verkehr: 'Verkehrsmedizin',
  checkup: 'Check-up',
};
