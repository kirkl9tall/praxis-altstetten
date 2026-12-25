'use client';
import { useState } from 'react';
import { SITE } from '@/data/siteData';
import { CalendarIcon, PhoneIcon } from '@/components/Icons';
import FadeIn from '@/components/FadeIn';

const FAQS = [
  {
    q: "Nimmt die Hausarztpraxis Zürich Altstetten neue Patientinnen und Patienten auf?",
    a: "Ja, wir nehmen gerne neue Patientinnen und Patienten aller Altersgruppen auf – für alle Krankenkassenmodelle (HMO, Hausarzt, Telmed, Standard). Vereinbaren Sie Ihren Erstkonsultationstermin einfach online oder telefonisch unter 044 244 09 99."
  },
  {
    q: "Wie schnell erhalte ich einen Akuttermin bei dringlichen Beschwerden?",
    a: "Für dringliche Konsultationen vergeben wir Akuttermine am selben Tag. Bitte buchen Sie Ihren Termin vorab online oder rufen Sie uns unter 044 244 09 99 an. Eine vorherige Voranmeldung ist zwingend erforderlich, damit wir Sie optimal einplanen können."
  },
  {
    q: "Welche Diagnostik (EKG, Labor, Spirometrie) steht direkt vor Ort zur Verfügung?",
    a: "In unserer Praxis an der Badenerstrasse 621 bieten wir moderne In-House-Diagnostik: Praxiseigenes Sofortlabor für Blut- und Urinanalysen, Ruhe- und Langzeit-EKG, Spirometrie (Lungenfunktionstest) sowie Ultraschall. Ergebnisse des Praxislabors liegen meist innerhalb von 10 bis 15 Minuten vor."
  },
  {
    q: "Kann ich verordnete Medikamente direkt in der Praxis beziehen?",
    a: "Ja, unsere Praxis verfügt über eine hauseigene Apotheke. Sie können vom Arzt verordnete Medikamente unmittelbar nach der Behandlung direkt vor Ort mitnehmen oder Dauermedikamente bequem telefonisch und per E-Mail zur Abholung vorbestellen."
  },
];

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="faq" className="faqSection">
      <div className="faqInner">
        <div className="sectionTitle">
          <p className="sectionSub">Häufige Fragen</p>
          <h2 className="sectionH2">Häufig gestellte Fragen (FAQ) – Hausarzt &amp; Arztpraxis Altstetten</h2>
          <div className="sectionLine" />
        </div>
        <div className="faqList">
          {FAQS.map((faq, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className={`faqItem ${openFaq === i ? 'faqItemOpen' : ''}`}>
                <button
                  className="faqQuestionBtn"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span>{faq.q}</span>
                  <span className={`faqChevron ${openFaq === i ? 'faqChevronOpen' : ''}`}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>
                {openFaq === i && (
                  <div className="faqAnswer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <p style={{ color: 'var(--text-light)', marginBottom: 16, fontSize: 15 }}>
            Haben Sie weitere Fragen oder benötigen Sie sofort einen Arzttermin?
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ padding: '12px 28px', fontSize: 14 }}>
              <CalendarIcon /> Online Termin vereinbaren
            </a>
            <a href={`tel:${SITE.phoneTel}`} className="btn btnOutline" style={{ padding: '12px 28px', fontSize: 14 }}>
              <PhoneIcon /> Anrufen: {SITE.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
