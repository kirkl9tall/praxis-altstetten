// Server Component
import { SITE } from '@/data/siteData';
import { HOME_FAQ } from '@/data/homeFaq';
import { CalendarIcon, PhoneIcon } from '@/components/Icons';
import FaqList from '@/components/FaqList';

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://praxis-altstetten.ch/#faq',
  mainEntityOfPage: 'https://praxis-altstetten.ch',
  mainEntity: HOME_FAQ.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

export default function FaqSection() {
  return (
    <section id="faq" className="faqSection">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <div className="faqInner">
        <div className="sectionTitle">
          <p className="sectionSub">Häufige Fragen</p>
          <h2 className="sectionH2">Häufig gestellte Fragen (FAQ) – Hausarztpraxis Zürich-Altstetten</h2>
          <div className="sectionLine" />
        </div>
        <FaqList items={HOME_FAQ} />
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <p style={{ color: 'var(--text-light)', marginBottom: 16, fontSize: 15 }}>
            Haben Sie weitere Fragen oder benötigen Sie einen Arzttermin?
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ padding: '12px 28px', fontSize: 14 }}>
              <CalendarIcon /> Termin buchen
            </a>
            <a href={`tel:${SITE.phoneTel}`} className="btn btnOutline" style={{ padding: '12px 28px', fontSize: 14 }}>
              <PhoneIcon /> <span>Anrufen: <span style={{ whiteSpace: 'nowrap' }}>{SITE.phone}</span></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
