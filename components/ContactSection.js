// Server Component
import { SITE } from '@/data/siteData';
import { MapPinIcon, PhoneIcon, MailIcon, CalendarIcon, StarIcon } from '@/components/Icons';
import FadeIn from '@/components/FadeIn';
import MapEmbed from '@/components/MapEmbed';
import SectionTitle from '@/components/SectionTitle';

export default function ContactSection() {
  const contacts = [
    { icon: <MapPinIcon />, title: 'Adresse', lines: [SITE.addressStreet, SITE.addressCity, ...SITE.directions], href: SITE.mapsLink },
    { icon: <PhoneIcon />, title: 'Telefon', lines: [SITE.phone], href: `tel:${SITE.phoneTel}` },
    { icon: <MailIcon />, title: 'E-Mail', lines: [SITE.email], href: `mailto:${SITE.email}` },
    { icon: <CalendarIcon />, title: 'Online Termin', lines: ['Jetzt buchen'], href: SITE.bookingUrl },
    { icon: <StarIcon />, title: 'Google Bewertung', lines: ['Bewerten Sie uns'], href: SITE.googleReview },
  ];

  return (
    <section id="contact" className="contact">
      <div className="contactInner">
        <SectionTitle sub="Kontakt" title="So erreichen Sie uns" />
        <div className="contactGrid">
          {contacts.map((c, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="contactCard">
                <div className="contactCardIcon">{c.icon}</div>
                <div>
                  <h3>{c.title}</h3>
                  {c.lines.map((l, j) => <p key={j}>{l}</p>)}
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.2}>
          <MapEmbed src={SITE.mapEmbed} link={SITE.mapsLink}>
            <p><strong>{SITE.name}</strong></p>
            <p>{SITE.addressStreet}, {SITE.addressCity}</p>
          </MapEmbed>
        </FadeIn>
      </div>
    </section>
  );
}
