import { SITE, TEAM } from '@/data/siteData';
import { SERVICES, getServices } from '@/data/services';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { CLINIC } from '@/data/clinicSchema';
import { SHARE_IMAGE } from '@/data/shareImage';
import { articlesFor } from '@/data/articles';
import BookingText from '@/components/BookingText';
import { DOCTORS_DETAILED } from '@/data/doctorsDetailedData';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterClient from '@/components/FooterClient';
import { CalendarIcon, PhoneIcon } from '@/components/Icons';

/* /verkehrsmedizin has its own page */
const PAGES = SERVICES.filter((s) => s.href.startsWith('/leistungen/'));

/* ── Static Params (pre-render all service pages at build time) ── */
export async function generateStaticParams() {
  return PAGES.map((s) => ({ slug: s.slug }));
}

/* ── Dynamic Metadata per Service ── */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = PAGES.find((s) => s.slug === slug);
  if (!service) return {};

  const { metaTitle: title, metaDesc: description } = SERVICE_TEXTS[slug];

  return {
    title,
    description,
    alternates: {
      canonical: `https://praxis-altstetten.ch/leistungen/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://praxis-altstetten.ch/leistungen/${slug}`,
      images: [SHARE_IMAGE],
      type: 'article',
      locale: 'de_CH',
    },
  };
}

/* ── Page Component (Server Component) ── */
export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = PAGES.find((s) => s.slug === slug);
  if (!service) notFound();

  const { title } = service;
  const { sections, general, faqs, relatedSlugs, metaDesc } = SERVICE_TEXTS[slug];
  /* Card text as lead, unless the main text already contains that sentence */
  const lead = sections.some((s) => s.text?.includes(service.text)) ? null : service.text;
  const doctors = TEAM.filter((m) => DOCTORS_DETAILED[m.slug]?.serviceSlugs?.includes(slug));

  /* JSON-LD Service Schema */
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://praxis-altstetten.ch/leistungen/${slug}#service`,
    name: title,
    description: metaDesc,
    url: `https://praxis-altstetten.ch/leistungen/${slug}`,
    image: `https://praxis-altstetten.ch${service.img}`,
    provider: CLINIC,
  };

  /* BreadcrumbList Schema */
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `https://praxis-altstetten.ch/leistungen/${slug}#breadcrumb`,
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
        name: title,
        item: `https://praxis-altstetten.ch/leistungen/${slug}`,
      },
    ],
  };

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="serviceDetailMain">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
        <style dangerouslySetInnerHTML={{ __html: `
          .serviceDetailMain {
            font-family: var(--f-body);
            color: var(--text);
            background: var(--warm-white);
            min-height: 100vh;
          }
          .serviceHero {
            background: linear-gradient(135deg, var(--navy), var(--navy-dark));
            padding: clamp(48px, 6vw, 72px) 24px clamp(60px, 8vw, 90px);
            text-align: center;
            color: white;
            position: relative;
            overflow: hidden;
          }
          .serviceHero::before {
            content: '';
            position: absolute;
            inset: 0;
            background-image: radial-gradient(rgba(255,255,255,.04) 1px, transparent 1px);
            background-size: 28px 28px;
            pointer-events: none;
          }
          .serviceBack {
            display: inline-flex;
            align-items: center;
            min-height: 24px;
            gap: 6px;
            color: var(--teal-light);
            font-size: 14.5px;
            font-weight: 600;
            text-decoration: none;
            margin-bottom: 20px;
            position: relative;
            z-index: 2;
            transition: opacity .2s;
          }
          .serviceBack:hover {
            opacity: .8;
          }
          .serviceHero h1 {
            font-family: var(--f-head);
            font-size: clamp(28px, 4.5vw, 44px);
            font-weight: 700;
            margin-bottom: 16px;
            position: relative;
            z-index: 2;
            line-height: 1.25;
            color: white;
          }
          .serviceHero p {
            color: rgba(255,255,255,.9);
            font-size: clamp(16px, 2.2vw, 18px);
            max-width: 780px;
            margin: 0 auto;
            position: relative;
            z-index: 2;
            line-height: 1.65;
          }

          .serviceContainer {
            max-width: var(--page-width-text);
            margin: -40px auto 80px;
            padding: clamp(28px, 5vw, 52px);
            background: white;
            border-radius: 16px;
            box-shadow: 0 12px 48px rgba(0,0,0,0.06);
            border: 1px solid var(--border);
            position: relative;
            z-index: 3;
          }

          .serviceImageWrap {
            border-radius: 14px;
            overflow: hidden;
            margin-bottom: 36px;
            box-shadow: 0 8px 30px rgba(0,0,0,0.08);
            border: 1px solid var(--border);
          }
          .serviceImageWrap img {
            width: 100%;
            height: clamp(220px, 45vw, 400px);
            object-fit: cover;
            display: block;
          }

          .serviceSection {
            margin-bottom: 44px;
          }
          .serviceSection h2 {
            font-family: var(--f-head);
            font-size: clamp(22px, 3.5vw, 27px);
            color: var(--navy);
            margin-bottom: 16px;
            font-weight: 700;
            line-height: 1.3;
          }
          .serviceSection p {
            font-size: 16px;
            line-height: 1.85;
            color: var(--text-light);
            margin-bottom: 16px;
          }
          .serviceSection ul {
            margin: 16px 0 24px;
            padding-left: 22px;
          }
          .serviceSection li {
            font-size: 15.5px;
            line-height: 1.8;
            color: var(--text-light);
            margin-bottom: 10px;
            list-style-type: disc;
          }

          /* Wide screens: heading on the left, text in a line length that reads well */
          @media (min-width: 860px) {
            .serviceSection {
              display: grid;
              grid-template-columns: 200px minmax(0, 1fr);
              column-gap: 32px;
            }
            .serviceSection > * {
              grid-column: 2;
            }
            .serviceSection > h2 {
              grid-column: 1;
              font-size: 23px;
            }
          }
          @media (min-width: 1500px) {
            .serviceSection {
              grid-template-columns: 260px minmax(0, 700px);
            }
            .serviceSection p {
              font-size: 17px;
            }
          }

          .serviceFaq {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            padding: clamp(24px, 4vw, 36px);
            margin: 44px 0;
          }
          .serviceFaq h2 {
            font-family: var(--f-head);
            font-size: clamp(22px, 3.5vw, 26px);
            color: var(--navy);
            margin-bottom: 24px;
            font-weight: 700;
          }
          .serviceFaqItem {
            margin-bottom: 20px;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 20px;
          }
          .serviceFaqItem:last-child {
            margin-bottom: 0;
            border-bottom: none;
            padding-bottom: 0;
          }
          .serviceFaqQuestion {
            font-family: var(--f-head);
            font-size: 17.5px;
            color: var(--navy);
            font-weight: 700;
            margin-bottom: 8px;
            line-height: 1.4;
          }
          .serviceFaqAnswer {
            font-size: 15px;
            line-height: 1.75;
            color: var(--text-light);
          }

          .serviceDoctors {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 16px;
          }
          .serviceDoctor {
            display: flex;
            align-items: center;
            gap: 14px;
          }
          .serviceDoctorImg {
            border-radius: 50%;
            object-fit: cover;
            flex-shrink: 0;
          }
          .serviceDoctorName {
            display: block;
            font-weight: 700;
            line-height: 1.35;
          }
          .serviceDoctorRole {
            display: block;
            font-size: 14px;
            line-height: 1.45;
            color: var(--text-light);
          }
          .servicePraxisImg {
            display: block;
            width: 100%;
            height: auto;
            max-height: 300px;
            object-fit: cover;
            margin: 32px 0;
            border-radius: 12px;
            border: 1px solid var(--border);
          }

          .finalContactBox {
            background: linear-gradient(135deg, var(--teal-mint), #ffffff);
            border: 2px solid var(--teal-light);
            border-radius: 16px;
            padding: clamp(28px, 5vw, 40px);
            margin: 48px 0 36px;
            text-align: center;
            box-shadow: 0 8px 30px rgba(71,191,196,0.12);
          }
          .finalContactBox h2 {
            font-family: var(--f-head);
            font-size: clamp(22px, 3.5vw, 26px);
            color: var(--navy);
            margin-bottom: 12px;
            font-weight: 700;
          }
          .finalContactBox p {
            font-size: 15.5px;
            color: var(--text-light);
            max-width: 620px;
            margin: 0 auto 24px;
            line-height: 1.65;
          }
          .finalMetaGrid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 16px;
            text-align: left;
            margin-bottom: 28px;
            background: white;
            border-radius: 12px;
            padding: 20px;
            border: 1px solid var(--border);
          }
          .finalMetaItem {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            font-size: 14px;
            color: var(--text);
            line-height: 1.5;
          }
          .finalMetaItem strong {
            color: var(--navy);
            display: block;
          }
          .finalCtaBtns {
            display: flex;
            gap: 14px;
            justify-content: center;
            flex-wrap: wrap;
          }

          .otherServicesSection {
            margin-top: 52px;
            padding-top: 36px;
            border-top: 1px solid var(--border);
          }
          .otherServicesSection h2 {
            font-family: var(--f-head);
            font-size: clamp(20px, 3vw, 23px);
            color: var(--navy);
            margin-bottom: 20px;
            font-weight: 700;
          }
          .otherServicesGrid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
          }
          .otherServiceCard {
            background: #f8fafc;
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 18px;
            text-decoration: none;
            color: var(--navy);
            transition: all .25s ease;
          }
          .otherServiceCard:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 24px rgba(0,0,0,0.08);
            border-color: var(--teal-light);
            background: white;
          }
          .otherServiceCard h3 {
            font-family: var(--f-head);
            font-size: 16px;
            font-weight: 700;
            margin-bottom: 6px;
            color: var(--navy);
          }
          .otherServiceCard p {
            font-size: 13px;
            color: var(--text-light);
            line-height: 1.55;
            margin: 0;
          }
        ` }} />

        {/* ── Hero ── */}
        <div className="serviceHero">
          <Link href="/leistungen" className="serviceBack">
            ← Zurück zu allen Leistungen
          </Link>
          <h1>{title} in Zürich-Altstetten</h1>
          {lead && <p>{lead}</p>}
        </div>

        {/* ── Main Container ── */}
        <div className="serviceContainer">
          {/* Main Visual */}
          <div className="serviceImageWrap">
            <Image
              src={service.img}
              alt={service.imgAlt}
              width={900}
              height={400}
              priority
              sizes="(max-width: 920px) 86vw, (max-width: 1359px) 794px, 1014px"
            />
          </div>

          {/* Main text: locked sections */}
          {sections.map((s) => (
            <section key={s.heading} className="serviceSection">
              <h2>{s.heading}</h2>
              <p>{s.text}</p>
            </section>
          ))}

          {/* General medical information, not from the locked facts */}
          {general && (
            <section className="serviceSection">
              <h2>Allgemeine Hinweise</h2>
              {general.map((text) => <p key={text}>{text}</p>)}
            </section>
          )}

          {/* FAQ */}
          {faqs && (
            <section className="serviceFaq">
              <h2>Häufige Fragen</h2>
              {faqs.map((faq) => (
                <div key={faq.q} className="serviceFaqItem">
                  <h3 className="serviceFaqQuestion">{faq.q}</h3>
                  <p className="serviceFaqAnswer">{faq.a}</p>
                </div>
              ))}
            </section>
          )}

          {/* Doctors linked to this service (doctorsDetailedData.js) */}
          {doctors.length > 0 && (
            <section className="serviceSection">
              <h2>Ihre Ärzte</h2>
              <div className="serviceDoctors">
                {doctors.map((d) => (
                  <Link key={d.slug} href={`/aerzte/${d.slug}`} className="otherServiceCard serviceDoctor">
                    <Image src={d.photo} alt="" width={64} height={64} loading="lazy" className="serviceDoctorImg" />
                    <span>
                      <span className="serviceDoctorName">{d.name}</span>
                      <span className="serviceDoctorRole">{d.role}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Booking */}
          <section className="finalContactBox">
            <h2>Termin buchen</h2>
            <BookingText />

            <div className="finalMetaGrid">
              <div className="finalMetaItem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '3px', color: 'var(--teal-light, #1a7caf)' }}>
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  <strong>Standort:</strong>
                  Hausarztpraxis Zürich-Altstetten<br />
                  {SITE.address}
                </div>
              </div>
              <div className="finalMetaItem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '3px', color: 'var(--teal-light, #1a7caf)' }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div>
                  <strong>Telefon:</strong>
                  <a href={`tel:${SITE.phoneTel}`} style={{ color: 'var(--teal-text)', fontWeight: 600, display: 'inline-block', padding: '2px 0' }}>
                    {SITE.phone}
                  </a>
                </div>
              </div>
              <div className="finalMetaItem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '3px', color: 'var(--teal-light, #1a7caf)' }}>
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <div>
                  <strong>Öffnungszeiten:</strong>
                  {SITE.hours}
                </div>
              </div>
            </div>

            <div className="finalCtaBtns">
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btnPrimary"
                style={{ padding: '14px 30px', fontSize: 15 }}
              >
                <CalendarIcon /> Online Termin buchen
              </a>
              <a
                href={`tel:${SITE.phoneTel}`}
                className="btn btnOutline"
                style={{ padding: '14px 28px', fontSize: 15 }}
              >
                <PhoneIcon /> <span>Praxis anrufen: <span style={{ whiteSpace: 'nowrap' }}>{SITE.phone}</span></span>
              </a>
            </div>
          </section>

          {/* Not twice on the page that already has it as main photo */}
          {service.img !== '/images/praxis/empfang.webp' && (
            <Image
              src="/images/praxis/empfang.webp"
              alt="Empfang – Hausarztpraxis Zürich-Altstetten"
              width={900}
              height={320}
              loading="lazy"
              className="servicePraxisImg"
            />
          )}

          {/* Internal links to other service pages */}
          <section className="otherServicesSection">
            <h2>Weitere medizinische Leistungen in Zürich-Altstetten</h2>
            <div className="otherServicesGrid">
              {getServices(relatedSlugs).map((s) => (
                <Link key={s.slug} href={s.href} className="otherServiceCard">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Link>
              ))}
              {articlesFor(slug).map((a) => (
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
    </>
  );
}
