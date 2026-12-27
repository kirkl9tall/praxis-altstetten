import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import FooterClient from '@/components/FooterClient';
import { SITE } from '@/data/siteData';
import { getService, getServices } from '@/data/services';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { CLINIC } from '@/data/clinicSchema';
import { SHARE_IMAGE } from '@/data/shareImage';
import { articlesFor } from '@/data/articles';
import BookingText from '@/components/BookingText';
import {
  CalendarIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  MailIcon,
} from '@/components/Icons';

const SERVICE = getService('verkehrsmedizin');
const { metaTitle, metaDesc, sections, faqs, relatedSlugs } = SERVICE_TEXTS.verkehrsmedizin;

/* Traffic medicine levels 1 to 3, read from the locked text ("Stufe … : description") */
const TRAFFIC_OFFERS = sections
  .find((s) => s.items)
  .items.map((item) => {
    const split = item.indexOf(': ');
    return {
      '@type': 'Offer',
      name: item.slice(0, split),
      description: item.slice(split + 2),
      category: SERVICE.title,
      url: 'https://praxis-altstetten.ch/verkehrsmedizin',
    };
  });

export const metadata = {
  title: metaTitle,
  description: metaDesc,
  alternates: {
    canonical: 'https://praxis-altstetten.ch/verkehrsmedizin',
  },
  openGraph: {
    title: metaTitle,
    description: metaDesc,
    url: 'https://praxis-altstetten.ch/verkehrsmedizin',
    images: [SHARE_IMAGE],
    type: 'article',
    locale: 'de_CH',
  },
};

export default function VerkehrsmedizinPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://praxis-altstetten.ch/verkehrsmedizin#service',
    name: SERVICE.title,
    description: metaDesc,
    url: 'https://praxis-altstetten.ch/verkehrsmedizin',
    image: 'https://praxis-altstetten.ch/images/services/verkehrsmedizin-autofahrer.webp',
    provider: CLINIC,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: SERVICE.title,
      itemListElement: TRAFFIC_OFFERS,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': 'https://praxis-altstetten.ch/verkehrsmedizin#breadcrumb',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Startseite',
        item: 'https://praxis-altstetten.ch',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Leistungen',
        item: 'https://praxis-altstetten.ch/leistungen',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: SERVICE.title,
        item: 'https://praxis-altstetten.ch/verkehrsmedizin',
      },
    ],
  };

  return (
    <div className="verkehrsmedizinWrapper">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main id="main" tabIndex={-1} className="serviceDetailMain">
        {/* Hero Banner */}
        <section className="serviceHero">
          <div className="serviceHeroContent">
            <nav aria-label="Breadcrumb">
              <Link href="/" className="serviceBack">
                ← Startseite
              </Link>{' '}
              <span style={{ opacity: 0.6 }}>/</span>{' '}
              <Link href="/leistungen" className="serviceBack" style={{ marginLeft: 6 }}>
                Leistungen
              </Link>
            </nav>

            <div className="vmBadge">Stufen 1 bis 3</div>

            <h1>{SERVICE.title} in Zürich-Altstetten</h1>

            <p>{SERVICE.text}</p>

            <div className="heroCtaWrap">
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btnHeroPrimary"
              >
                <CalendarIcon size={18} /> Online-Termin buchen
              </a>
              <a href={`tel:${SITE.phoneTel}`} className="btnHeroSecondary">
                <PhoneIcon size={18} /> <span style={{ whiteSpace: 'nowrap' }}>{SITE.phone}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Content Body */}
        <div className="serviceDetailContainer">
          {/* Main Visual */}
          <div className="mainVisualCard">
            <Image
              src="/images/services/verkehrsmedizin-autofahrer.webp"
              alt={SERVICE.imgAlt}
              width={880}
              height={420}
              priority
              style={{ width: '100%', height: 'auto', maxHeight: 420, objectFit: 'cover', display: 'block' }}
            />
          </div>

          {/* Main text: locked sections */}
          {sections.map((s) => (
            <section key={s.heading} className="contentSection textSection">
              <h2 className="sectionHeading">{s.heading}</h2>
              {s.text && <p className="leadParagraph">{s.text}</p>}
              {s.items && (
                <ul className="bulletList">
                  {s.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}

          {/* FAQ */}
          <section className="contentSection">
            <h2 className="sectionHeading">Häufige Fragen</h2>
            <div className="faqGrid">
              {faqs.map((faq) => (
                <div key={faq.q} className="faqCard">
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Sentence kept from the previous website */}
          <section className="contentSection textSection">
            <h2 className="sectionHeading">Ihre untersuchenden Ärzte in Zürich-Altstetten</h2>
            <p className="leadParagraph">
              Die Untersuchungen erfolgen durch entsprechend anerkannte Ärzte, darunter{' '}
              <Link href="/aerzte/dipl-arzt-awad-abuawad" className="inlineLink">Dipl. Arzt Awad Abuawad</Link> und Frau{' '}
              <Link href="/aerzte/dr-saskia-rodriguez" className="inlineLink">Dr. med. (RO) Saskia Rodriguez</Link>.
            </p>
          </section>

          {/* Booking */}
          <section className="contentSection">
            <h2 className="sectionHeading">Termin buchen</h2>
            <div className="locationGrid">
              <div className="locationDetailsCard">
                <div className="infoRow">
                  <MapPinIcon size={22} className="infoIcon" />
                  <div>
                    <strong>Adresse:</strong>
                    <p>Hausarztpraxis Zürich-Altstetten</p>
                    <p>{SITE.addressStreet}, {SITE.addressCity}</p>
                    {SITE.directions.map((line) => <p key={line}>{line}</p>)}
                    <a
                      href={SITE.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inlineLink"
                    >
                      In Google Maps öffnen →
                    </a>
                  </div>
                </div>

                <div className="infoRow">
                  <PhoneIcon size={22} className="infoIcon" />
                  <div>
                    <strong>Telefon für Termine:</strong>
                    <p>
                      <a href={`tel:${SITE.phoneTel}`} className="phoneHighlight">
                        {SITE.phone}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="infoRow">
                  <ClockIcon size={22} className="infoIcon" />
                  <div>
                    <strong>Öffnungszeiten:</strong>
                    <p>{SITE.hours}</p>
                  </div>
                </div>

                <div className="infoRow">
                  <MailIcon size={22} className="infoIcon" />
                  <div>
                    <strong>E-Mail:</strong>
                    <p>
                      <a href={`mailto:${SITE.email}`} className="inlineLink">
                        {SITE.email}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Booking CTA Box */}
              <div className="bookingCtaCard">
                <div className="bookingCtaBadge">Online-Terminbuchung</div>
                <BookingText />
                <div className="bookingActionBtns">
                  <a
                    href={SITE.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btnBookLarge"
                  >
                    <CalendarIcon size={20} /> Direkt online buchen
                  </a>
                  <a href={`tel:${SITE.phoneTel}`} className="btnCallLarge">
                    <PhoneIcon size={20} /> Telefonische Anfrage
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Internal Links: Related Services */}
          <section className="contentSection otherServicesSection">
            <h2 className="sectionHeading">Weitere medizinische Leistungen in Altstetten</h2>
            <div className="otherServicesGrid">
              {getServices(relatedSlugs).map((s) => (
                <Link key={s.slug} href={s.href} className="otherServiceCard">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Link>
              ))}
              {articlesFor('verkehrsmedizin').map((a) => (
                <Link key={a.slug} href={`/ratgeber/${a.slug}`} className="otherServiceCard">
                  <h3>Ratgeber: {a.title}</h3>
                  <p>{a.intro}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <FooterClient />

      <style dangerouslySetInnerHTML={{ __html: `
        .verkehrsmedizinWrapper {
          font-family: var(--f-body, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
          color: var(--text, #2a3235);
          background: var(--warm-white, #fafcfc);
          min-height: 100vh;
        }
        .serviceDetailMain h1,
        .serviceDetailMain h2,
        .serviceDetailMain h3 {
          font-family: var(--f-head);
          line-height: 1.3;
        }
        .serviceHero {
          background: linear-gradient(135deg, #1b424a, #123035);
          padding: clamp(90px, 10vw, 130px) 24px clamp(50px, 7vw, 80px);
          text-align: center;
          color: white;
          position: relative;
        }
        .serviceHeroContent {
          max-width: 900px;
          margin: 0 auto;
        }
        .serviceBack {
          color: #47bfc4;
          font-size: 14.5px;
          font-weight: 600;
          text-decoration: none;
          display: inline-block;
          padding: 1px 0 2px;
          margin-bottom: 16px;
        }
        .vmBadge {
          display: inline-block;
          background: rgba(71, 191, 196, 0.18);
          border: 1px solid rgba(71, 191, 196, 0.4);
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 700;
          padding: 6px 16px;
          border-radius: 999px;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .serviceHero h1 {
          font-size: clamp(28px, 4.2vw, 46px);
          font-weight: 700;
          line-height: 1.25;
          margin-bottom: 18px;
          color: #ffffff;
        }
        .serviceHero p {
          font-size: clamp(16px, 2vw, 19px);
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.9);
          max-width: 760px;
          margin: 0 auto 30px;
        }
        .heroCtaWrap {
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .btnHeroPrimary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #47bfc4;
          color: #123035;
          font-weight: 700;
          padding: 14px 28px;
          border-radius: 8px;
          text-decoration: none;
          transition: transform 0.2s, background 0.2s;
        }
        .btnHeroPrimary:hover {
          background: #38aeb3;
          transform: translateY(-2px);
        }
        .btnHeroSecondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: white;
          font-weight: 600;
          padding: 14px 26px;
          border-radius: 8px;
          text-decoration: none;
        }
        .serviceDetailContainer {
          max-width: max(1040px, var(--page-width-text));
          margin: 0 auto;
          padding: clamp(32px, 5vw, 64px) 24px;
        }
        /* Wide screens: heading on the left, text in a line length that reads well */
        @media (min-width: 860px) {
          .textSection {
            display: grid;
            grid-template-columns: 280px minmax(0, 620px);
            column-gap: 40px;
          }
          .textSection > * {
            grid-column: 2;
          }
          .textSection > .sectionHeading {
            grid-column: 1;
            font-size: 24px;
          }
        }
        .mainVisualCard {
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 48px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          border: 1px solid #dce5e6;
        }
        .contentSection {
          margin-bottom: 56px;
        }
        .sectionHeading {
          font-size: clamp(24px, 3.2vw, 32px);
          font-weight: 700;
          color: #1b424a;
          margin-bottom: 20px;
          line-height: 1.3;
        }
        .leadParagraph {
          font-size: 1.15rem;
          line-height: 1.75;
          color: #374151;
        }
        .bulletList {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .bulletList li {
          font-size: 1.1rem;
          line-height: 1.7;
          color: #374151;
          margin-bottom: 14px;
          padding-left: 20px;
          position: relative;
        }
        .bulletList li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--teal-text);
          font-weight: 700;
        }
        .locationGrid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 28px;
        }
        @media (max-width: 820px) {
          .locationGrid {
            grid-template-columns: 1fr;
          }
        }
        .locationDetailsCard {
          background: #ffffff;
          border: 1px solid #dce5e6;
          border-radius: 14px;
          padding: 28px;
        }
        .infoRow {
          display: flex;
          gap: 16px;
          margin-bottom: 22px;
        }
        .infoRow > svg {
          flex-shrink: 0;
        }
        .infoRow:last-child {
          margin-bottom: 0;
        }
        .phoneHighlight {
          color: #1b424a;
          font-size: 1.25rem;
          font-weight: 800;
          text-decoration: none;
        }
        .inlineLink {
          display: inline-block;
          min-height: 24px;
          color: var(--teal-text);
          font-weight: 600;
          text-decoration: none;
        }
        .bookingCtaCard {
          background: linear-gradient(135deg, #f0fafb, #e6f7f8);
          border: 1px solid #cceef0;
          border-radius: 14px;
          padding: 32px 28px;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .bookingCtaBadge {
          align-self: center;
          background: #1A6E73;
          color: white;
          font-size: 12px;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: 20px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .bookingCtaCard h3 {
          font-size: 22px;
          color: #1b424a;
          margin-bottom: 12px;
        }
        .bookingCtaCard p {
          font-size: 14.5px;
          line-height: 1.6;
          color: #4a575c;
          margin-bottom: 24px;
        }
        .bookingActionBtns {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .btnBookLarge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: #1A6E73;
          color: white;
          font-weight: 700;
          padding: 14px;
          border-radius: 8px;
          text-decoration: none;
          font-size: 16px;
          transition: background 0.2s;
        }
        .btnBookLarge:hover {
          background: #155a5e;
        }
        .btnCallLarge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: white;
          border: 1px solid #dce5e6;
          color: #1b424a;
          font-weight: 700;
          padding: 12px;
          border-radius: 8px;
          text-decoration: none;
        }
        .faqGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }
        .faqCard {
          background: #ffffff;
          border: 1px solid #dce5e6;
          border-radius: 12px;
          padding: 22px;
        }
        .faqCard h3 {
          font-size: 16.5px;
          color: #1b424a;
          margin-bottom: 10px;
        }
        .faqCard p {
          font-size: 14px;
          line-height: 1.6;
          color: #4a575c;
        }
        .otherServicesGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }
        .otherServiceCard {
          background: #ffffff;
          border: 1px solid #dce5e6;
          border-radius: 10px;
          padding: 18px;
          text-decoration: none;
          color: inherit;
          transition: border-color 0.2s, transform 0.2s;
        }
        .otherServiceCard:hover {
          border-color: #2e9a9f;
          transform: translateY(-2px);
        }
        .otherServiceCard h3 {
          font-size: 16px;
          color: #1b424a;
          margin-bottom: 6px;
        }
        .otherServiceCard p {
          font-size: 13px;
          color: #64748b;
          line-height: 1.4;
        }
      ` }} />
    </div>
  );
}
