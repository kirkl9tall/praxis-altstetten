import { notFound } from 'next/navigation';
import { TEAM, SITE } from '@/data/siteData';
import { getServices } from '@/data/services';
import { DOCTORS_DETAILED } from '@/data/doctorsDetailedData';
import { CLINIC, doctorId } from '@/data/clinicSchema';
import { SHARE_IMAGE } from '@/data/shareImage';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterClient from '@/components/FooterClient';
import {
  PhoneIcon,
  CalendarIcon,
  MapPinIcon,
  ClockIcon,
  ArrowRightIcon,
} from '@/components/Icons';

export async function generateStaticParams() {
  const slugs = new Set([
    ...TEAM.map((member) => member.slug),
    ...Object.keys(DOCTORS_DETAILED),
  ]);
  return Array.from(slugs).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const detailed = DOCTORS_DETAILED[slug];
  const member = TEAM.find((m) => m.slug === slug);
  if (!member) return {};

  const name = member?.name;
  const title = detailed?.metaTitle || `${name} – Hausarztpraxis Zürich-Altstetten`;
  const description = detailed?.metaDesc || member?.bio;

  return {
    title,
    description,
    alternates: {
      canonical: `https://praxis-altstetten.ch/aerzte/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://praxis-altstetten.ch/aerzte/${slug}`,
      images: [SHARE_IMAGE],
      type: 'profile',
      locale: 'de_CH',
    },
  };
}

export default async function DoctorPage({ params }) {
  const { slug } = await params;
  const detailed = DOCTORS_DETAILED[slug];
  const member = TEAM.find((m) => m.slug === slug);

  if (!member) {
    notFound();
  }

  const { name, role, photo, initials, bio, languages } = member;
  const services = getServices(detailed?.serviceSlugs || [])
    .map((s) => ({ title: s.title, href: s.href }));
  if (detailed?.showLongevityLink) {
    services.push({ title: 'Regenerative Medizin & Longevity', href: '/#naturmedizin' });
  }

  // Person and Physician, same @id as in the clinic's list of doctors
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': ['Person', 'Physician'],
    '@id': doctorId(slug),
    name,
    jobTitle: role,
    description: bio,
    image: photo ? `https://praxis-altstetten.ch${photo}` : undefined,
    url: `https://praxis-altstetten.ch/aerzte/${slug}`,
    worksFor: CLINIC,
    address: CLINIC.address,
    knowsLanguage: languages.split(',').map((l) => l.trim()),
  };

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `https://praxis-altstetten.ch/aerzte/${slug}#breadcrumb`,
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
        name: 'Ärzteteam',
        item: 'https://praxis-altstetten.ch/#team',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: name,
        item: `https://praxis-altstetten.ch/aerzte/${slug}`,
      },
    ],
  };

  // Other doctors for internal linking
  const otherDoctors = TEAM.filter((m) => m.slug !== slug);

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="doctorDetailMain">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
        <style dangerouslySetInnerHTML={{ __html: `
          .doctorDetailMain {
            font-family: var(--f-body, system-ui, sans-serif);
            color: var(--text, #1e293b);
            background: var(--warm-white);
            min-height: 100vh;
          }
          .doctorHero {
            background: linear-gradient(135deg, var(--navy), var(--navy-dark));
            padding: clamp(48px, 6vw, 72px) 24px clamp(60px, 8vw, 90px);
            text-align: center;
            color: white;
            position: relative;
            overflow: hidden;
          }
          .doctorBack {
            display: inline-flex;
            align-items: center;
            min-height: 24px;
            gap: 6px;
            color: var(--teal-light);
            font-size: 14.5px;
            font-weight: 600;
            text-decoration: none;
            margin-bottom: 20px;
            transition: opacity .2s;
          }
          .doctorBack:hover { opacity: .8; }
          .doctorDetailMain h2,
          .doctorDetailMain h3,
          .doctorDetailMain h4 {
            font-family: var(--f-head);
          }
          .doctorHero h1 {
            font-family: var(--f-head, Georgia, serif);
            font-size: clamp(28px, 4vw, 44px);
            font-weight: 700;
            margin: 0 0 12px;
            color: #ffffff;
            line-height: 1.2;
          }
          .doctorRoleBadge {
            display: inline-block;
            background: rgba(71, 191, 196, 0.15);
            color: var(--teal-light);
            padding: 6px 16px;
            border-radius: 30px;
            font-size: 14px;
            font-weight: 600;
            border: 1px solid rgba(71, 191, 196, 0.3);
          }
          .doctorContentWrap {
            max-width: var(--page-width-text);
            margin: -40px auto 60px;
            padding: 0 20px;
            position: relative;
            z-index: 2;
          }
          .doctorProfileCard {
            background: white;
            border-radius: 16px;
            box-shadow: 0 10px 30px -5px rgba(0,0,0,0.08);
            border: 1px solid var(--border);
            overflow: hidden;
            margin-bottom: 30px;
          }
          .doctorProfileHeader {
            display: flex;
            gap: 28px;
            align-items: center;
            padding: 32px;
            border-bottom: 1px solid #f1f5f9;
          }
          @media (max-width: 640px) {
            .doctorProfileHeader {
              flex-direction: column;
              text-align: center;
            }
          }
          .doctorPhotoWrap {
            flex-shrink: 0;
            width: 160px;
            height: 160px;
            border-radius: 50%;
            overflow: hidden;
            border: 4px solid #f8fafc;
            box-shadow: 0 4px 14px rgba(0,0,0,0.1);
            position: relative;
          }
          .doctorPhoto {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: top center;
          }
          .doctorAvatar {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: var(--navy);
            color: var(--teal-light);
            font-size: 48px;
            font-weight: 700;
          }
          .doctorHeaderMeta { flex: 1; }
          .doctorLeadText {
            font-size: 16px;
            line-height: 1.7;
            color: var(--text-light);
            margin: 0;
          }
          .doctorMetaStrip {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
            padding: 24px 32px;
            background: #f8fafc;
            border-bottom: 1px solid #f1f5f9;
          }
          .doctorMetaItem strong {
            display: block;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: var(--text-light);
            margin-bottom: 4px;
          }
          .doctorMetaItem span {
            font-size: 14.5px;
            font-weight: 600;
            color: var(--navy);
          }
          .doctorCtaBox {
            margin-top: 30px;
            background: linear-gradient(135deg, var(--navy), var(--navy-dark));
            color: white;
            border-radius: 16px;
            padding: 36px 32px;
            text-align: center;
          }
          .doctorCtaBox h3 {
            font-size: 22px;
            margin: 0 0 10px;
            color: white;
          }
          .doctorCtaBox p {
            font-size: 15px;
            color: rgba(255,255,255,.9);
            max-width: 600px;
            margin: 0 auto 24px;
            line-height: 1.6;
          }
          .doctorCtaBtns {
            display: flex;
            gap: 14px;
            justify-content: center;
            flex-wrap: wrap;
          }
          .btnDoctorPrimary {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: white;
            color: #155a5e;
            padding: 12px 26px;
            border-radius: 8px;
            font-weight: 600;
            text-decoration: none;
            transition: background .2s;
          }
          .btnDoctorPrimary:hover { background: var(--teal-pale); }
          .doctorCtaBtns a:focus-visible {
            outline: 3px solid white;
            outline-offset: 3px;
          }
          .btnDoctorOutline {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: rgba(255,255,255,0.1);
            color: white;
            padding: 12px 26px;
            border-radius: 8px;
            font-weight: 600;
            text-decoration: none;
            border: 1px solid rgba(255,255,255,0.2);
            transition: background .2s;
          }
          .btnDoctorOutline:hover { background: rgba(255,255,255,0.2); }
          .colleaguesSection {
            margin-top: 40px;
          }
          .colleaguesSection > h2,
          .colleaguesSection > h3 {
            font-size: 18px;
            color: var(--navy);
            margin: 0 0 16px;
          }
          .colleaguesGrid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(max(240px, 30%), 1fr));
            gap: 16px;
          }
          .colleagueCard {
            background: white;
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 16px;
            display: flex;
            align-items: center;
            gap: 14px;
            text-decoration: none;
            transition: transform .2s, box-shadow .2s;
          }
          .colleagueCard:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.06);
          }
          .colleagueImg {
            flex-shrink: 0;
            width: 54px;
            height: 54px;
            border-radius: 50%;
            object-fit: cover;
            border: 2px solid var(--border);
          }
          .colleagueAvatarSmall {
            flex-shrink: 0;
            width: 54px;
            height: 54px;
            border-radius: 50%;
            background: var(--navy);
            color: var(--teal-light);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            font-size: 16px;
          }
          .colleagueInfo h3,
          .colleagueInfo h4 {
            font-size: 16px;
            line-height: 1.3;
            margin: 0 0 2px;
            color: var(--navy);
          }
          .colleagueInfo p {
            font-size: 12px;
            margin: 0 0 4px;
            color: var(--text-light);
          }
          .colleagueLink {
            font-size: 12px;
            color: var(--teal-text);
            font-weight: 600;
          }
        ` }} />

        {/* Hero Banner */}
        <section className="doctorHero">
          <Link href="/#team" className="doctorBack">
            ← Zurück zur Teamübersicht
          </Link>
          <h1>{name}</h1>
          <div className="doctorRoleBadge">{role}</div>
        </section>

        {/* Main Content */}
        <div className="doctorContentWrap">
          <div className="doctorProfileCard">
            <div className="doctorProfileHeader">
              <div className="doctorPhotoWrap">
                {photo ? (
                  <Image
                    src={photo}
                    alt={name}
                    width={160}
                    height={160}
                    className="doctorPhoto"
                    priority
                  />
                ) : (
                  <div className="doctorAvatar">{initials}</div>
                )}
              </div>
              <div className="doctorHeaderMeta">
                <p className="doctorLeadText">{bio}</p>
              </div>
            </div>

            {/* Quick Meta Strip */}
            <div className="doctorMetaStrip">
              <div className="doctorMetaItem">
                <strong>Fachbereich &amp; Titel</strong>
                <span>{role}</span>
              </div>
              <div className="doctorMetaItem">
                <strong>Standort</strong>
                <span>{SITE.name}<br />{SITE.address}</span>
              </div>
              <div className="doctorMetaItem">
                <strong>Gesprochene Sprachen</strong>
                <span>{languages}</span>
              </div>
            </div>
          </div>

          {/* Links to services that match the doctor's title */}
          {services.length > 0 && (
            <div className="colleaguesSection">
              <h2>Leistungen</h2>
              <div className="colleaguesGrid">
                {services.map((s) => (
                  <Link key={s.href} href={s.href} className="colleagueCard">
                    <div className="colleagueInfo">
                      <h3>{s.title}</h3>
                      <span className="colleagueLink">Mehr erfahren →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Booking CTA Box */}
          <div className="doctorCtaBox">
            <h3>Termin bei {name} buchen</h3>
            <p>
              Vereinbaren Sie Ihren Termin ganz einfach online oder kontaktieren Sie unser Praxisteam telefonisch während unserer Sprechzeiten. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich.
            </p>
            <div className="doctorCtaBtns">
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btnDoctorPrimary"
              >
                <CalendarIcon /> Online Termin buchen
              </a>
              <a href={`tel:${SITE.phoneTel}`} className="btnDoctorOutline">
                <PhoneIcon /> <span>Praxis anrufen: <span style={{ whiteSpace: 'nowrap' }}>{SITE.phone}</span></span>
              </a>
            </div>
          </div>

          {/* Internal Linking to Colleagues */}
          {otherDoctors.length > 0 && (
            <div className="colleaguesSection">
              <h3>Weitere Ärztinnen &amp; Ärzte unseres Teams</h3>
              <div className="colleaguesGrid">
                {otherDoctors.map((colleague) => (
                  <Link
                    key={colleague.slug}
                    href={`/aerzte/${colleague.slug}`}
                    className="colleagueCard"
                  >
                    {colleague.photo ? (
                      <Image
                        src={colleague.photo}
                        alt={colleague.name}
                        width={54}
                        height={54}
                        className="colleagueImg"
                        loading="lazy"
                      />
                    ) : (
                      <div className="colleagueAvatarSmall">{colleague.initials}</div>
                    )}
                    <div className="colleagueInfo">
                      <h4>{colleague.name}</h4>
                      <p>{colleague.role}</p>
                      <span className="colleagueLink">Profil ansehen →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <FooterClient />
    </>
  );
}

