/* Articles of /ratgeber. The answers are taken from the locked service texts, never
   retyped, so they always match data/altstetten-facts.json. Only headings and intros are
   written here, and they make no medical claim. New medical text needs a doctor's approval.
   Newest first: the first article is the big one on /ratgeber. Add date: 'YYYY-MM-DD' to an
   article when it goes online; without it no date is shown.
   Import this file in server components only. */
import { SERVICE_TEXTS } from './serviceTexts';

const text = (slug, heading) => {
  const section = SERVICE_TEXTS[slug].sections.find((s) => s.heading === heading);
  if (!section?.text) throw new Error(`No locked text "${heading}" in ${slug}`);
  return section.text;
};

const trafficItem = (level) => {
  const items = SERVICE_TEXTS.verkehrsmedizin.sections.find((s) => s.items).items;
  const item = items.find((i) => i.startsWith(level));
  if (!item) throw new Error(`No locked text for ${level}`);
  return item;
};

export const ARTICLES = [
  {
    slug: 'eiseninfusion-ablauf-kosten',
    serviceSlug: 'eiseninfusion-labor',
    topic: 'eisen',
    title: 'Eiseninfusion: Ablauf, Dauer und Kosten',
    metaTitle: 'Eiseninfusion: Ablauf, Dauer und Kosten | Ratgeber',
    metaDesc:
      'Wie läuft eine Eiseninfusion ab, wie lange dauert sie und wer bezahlt sie? Antworten der Hausarztpraxis Zürich-Altstetten. Sprechstunde nur mit Termin.',
    intro: 'Von der Blutuntersuchung bis zur Kontrolle: So gehen wir bei einem Verdacht auf Eisenmangel vor.',
    sections: [
      { heading: 'Woran merkt man einen Eisenmangel?', text: text('eiseninfusion-labor', 'Was ist das?') },
      { heading: 'Wie läuft eine Eiseninfusion ab?', text: text('eiseninfusion-labor', 'Ablauf') },
      { heading: 'Wie läuft die Blutuntersuchung ab?', text: text('labor', 'Ablauf') },
      { heading: 'Muss ich nüchtern kommen?', text: text('labor', 'Vorbereitung') },
      { heading: 'Wer bezahlt die Eiseninfusion?', text: text('eiseninfusion-labor', 'Kosten') },
    ],
  },
  {
    slug: 'verkehrsmedizinische-untersuchung-ab-75',
    serviceSlug: 'verkehrsmedizin',
    topic: 'verkehr',
    title: 'Verkehrsmedizinische Untersuchung ab 75: Ablauf und Vorbereitung',
    metaTitle: 'Verkehrsmedizinische Untersuchung ab 75 | Ratgeber',
    metaDesc:
      'Kontrolle ab 75 Jahren: Was wird geprüft, wie lange dauert es und was bringen Sie mit? Antworten der Hausarztpraxis Zürich-Altstetten. Nur mit Termin.',
    intro: 'Sie haben ein Schreiben vom Strassenverkehrsamt erhalten? Hier lesen Sie, wie es weitergeht.',
    sections: [
      { heading: 'Wer muss zur Kontrolle?', text: trafficItem('Stufe 1') },
      { heading: 'Wer darf die Untersuchung durchführen?', text: text('verkehrsmedizin', 'Was ist das?') },
      { heading: 'Was wird geprüft und wie lange dauert es?', text: text('verkehrsmedizin', 'Ablauf') },
      { heading: 'Was bringe ich mit?', lead: 'Bitte bringen Sie mit:', text: text('verkehrsmedizin', 'Mitbringen') },
      { heading: 'Was gilt für Berufschauffeure?', text: trafficItem('Stufe 2') },
      { heading: 'Bezahlt die Krankenkasse?', text: text('verkehrsmedizin', 'Kosten') },
    ],
  },
  {
    slug: 'gesundheitscheck-ablauf-kosten',
    serviceSlug: 'vorsorge-checkup',
    topic: 'checkup',
    title: 'Gesundheitscheck: Was wird untersucht und wer bezahlt?',
    metaTitle: 'Gesundheitscheck: Ablauf und Kosten | Ratgeber',
    metaDesc:
      'Was gehört zu einem Gesundheitscheck, muss man nüchtern sein und wer bezahlt? Antworten der Hausarztpraxis Zürich-Altstetten. Sprechstunde nur mit Termin.',
    intro: 'Vom ersten Gespräch bis zum Schlussgespräch: So läuft ein Check-up bei uns ab.',
    sections: [
      { heading: 'Warum ein Gesundheitscheck?', text: text('vorsorge-checkup', 'Was ist das?') },
      { heading: 'Was wird untersucht?', text: text('vorsorge-checkup', 'Ablauf') },
      { heading: 'Muss ich nüchtern kommen?', text: text('labor', 'Vorbereitung') },
      { heading: 'Was passiert nach der Untersuchung?', text: text('vorsorge-checkup', 'Danach') },
      { heading: 'Wer bezahlt den Gesundheitscheck?', text: text('vorsorge-checkup', 'Kosten') },
    ],
  },
];

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug);
export const articlesFor = (serviceSlug) => ARTICLES.filter((a) => a.serviceSlug === serviceSlug);
