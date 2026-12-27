/* Häufige Fragen der Startseite – einzige Quelle für die sichtbare Liste und das
   FAQPage-JSON-LD. Wortlaut aus den gesperrten Fakten (public.faq), nicht umformulieren. */
import { SHOW_KARDIOLOGIE } from './switches';

const ALL_QUESTIONS = [
  {
    q: "Nehmen Sie neue Patientinnen und Patienten auf?",
    a: "Ja. Die Hausarztpraxis Zürich-Altstetten nimmt neue Patientinnen und Patienten jeden Alters auf. Einen Termin buchen Sie online oder unter 044 244 09 99.",
  },
  {
    q: "Brauche ich für jeden Besuch einen Termin?",
    a: "Ja, wir arbeiten nur mit Termin – so bleiben die Wartezeiten kurz. Termine gibt es von Montag bis Freitag, am Samstag nach Vereinbarung. Online können Sie rund um die Uhr buchen.",
  },
  {
    q: "Ich bin plötzlich krank. Bekomme ich kurzfristig einen Termin?",
    a: "Rufen Sie uns an: Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich. Ausserhalb der Öffnungszeiten hilft das AERZTEFON des Kantons Zürich unter 0800 33 66 55 (gratis, rund um die Uhr). Bei Lebensgefahr wählen Sie 144.",
  },
  {
    q: "Welche Krankenkassen und Versicherungsmodelle akzeptieren Sie?",
    a: "Wir rechnen mit allen Schweizer Krankenkassen über die Grundversicherung ab. Haben Sie ein Hausarzt-, HMO- oder Telmed-Modell, prüfen Sie bitte vor dem ersten Termin, ob unsere Praxis auf der Liste Ihrer Krankenkasse steht.",
  },
  {
    q: "Was kostet eine Konsultation?",
    a: "Hausärztliche Leistungen werden nach dem Tarif TARDOC über die Grundversicherung abgerechnet; Sie bezahlen Franchise und Selbstbehalt. Einige Leistungen zahlt die Grundversicherung nicht, zum Beispiel bestimmte Check-ups, verkehrsmedizinische Untersuchungen oder Longevity-Behandlungen. Wir informieren Sie vorher über die Kosten.",
  },
  {
    q: "Was muss ich zum ersten Termin mitbringen?",
    a: "Ihre Versichertenkarte, eine Liste Ihrer Medikamente, Ihren Impfausweis und – falls vorhanden – Berichte oder Laborresultate früherer Ärztinnen und Ärzte.",
  },
  {
    q: "Welche Untersuchungen machen Sie direkt in der Praxis?",
    a: "Im Praxislabor untersuchen wir Blut und Urin; viele Resultate liegen noch während der Konsultation vor. Zudem machen wir EKG und Lungenfunktionstests (Spirometrie). Für Röntgenbilder melden wir Sie direkt bei einem Radiologie-Institut an.",
  },
  {
    q: "Kann ich meine Medikamente direkt in der Praxis beziehen?",
    a: "Ja. Verordnete Medikamente erhalten Sie in der Regel direkt aus unserer Praxisapotheke, ohne Umweg über eine Apotheke.",
  },
  {
    // Says that PD Dr. Kassar consults here, so it follows the switch
    needsKardiologie: true,
    q: "Brauche ich für die Kardiologie oder Urologie eine Überweisung?",
    a: "In unserer Praxis haben Kardiologe PD Dr. med. Mohammad Kassar und Urologe Dr. med. Jamil Alsaaydeh Sprechstunde nach Vereinbarung. Mit einem Hausarzt-, HMO- oder Telmed-Modell brauchen Sie meist eine Überweisung – diese stellen wir Ihnen in der Praxis direkt aus.",
  },
  {
    q: "Welche Sprachen sprechen Sie?",
    a: "Deutsch, Englisch, Arabisch, Französisch, Spanisch, Rumänisch, Russisch und Griechisch – je nach Ärztin oder Arzt. Die Sprachen jeder Person finden Sie bei unseren Ärztinnen und Ärzten.",
  },
  {
    q: "Wie komme ich zur Praxis?",
    a: "Sie finden uns an der Badenerstrasse 621 in 8048 Zürich-Altstetten.",
  },
];

export const HOME_FAQ = ALL_QUESTIONS.filter((faq) => SHOW_KARDIOLOGIE || !faq.needsKardiologie);
