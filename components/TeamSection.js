'use client';
import Image from 'next/image';
import Link from 'next/link';
import { SITE, TEAM } from '@/data/siteData';
import { GROUP_TEAM } from '@/data/groupTeam';
import DoctorIcon from '@/components/DoctorIcon';
import TeamFocus from '@/components/TeamFocus';
import FadeIn from '@/components/FadeIn';
import SectionTitle from '@/components/SectionTitle';

/* The doctors of this practice first, then the colleagues of the other Praxen Jerumed */
const WHOLE_TEAM = [
  ...TEAM.map((t) => ({ ...t, href: `/aerzte/${t.slug}`, places: 'Zürich-Altstetten' })),
  ...GROUP_TEAM.map((t) => ({ ...t, href: t.url })),
];

export default function TeamSection() {
  return (
    <section id="team" className="team">
      <div className="teamInner">
        <SectionTitle sub="Unser Team" title="Wir sprechen Ihre Sprache in Zürich-Altstetten" />
        <FadeIn>
          <p className="teamDesc">Unser Ärzteteam besteht aus erfahrenen und engagierten Ärztinnen und Ärzten, die sich mit Kompetenz und Menschlichkeit um Ihre Gesundheit kümmern. Bei jeder Person steht, wo ihre Sprechstunde stattfindet.</p>
        </FadeIn>
        <TeamFocus />
        <div className="teamGrid teamAll">
          {WHOLE_TEAM.map((t, i) => (
            <FadeIn key={t.href}>
              <Link href={t.href} {...(t.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="teamCard teamCardClickable" style={{ animationDelay: `-${i * 0.8}s` }}>
                {t.photo ? (
                  <Image
                    src={t.photo}
                    alt={t.name}
                    className="teamPhoto"
                    width={240}
                    height={240}
                    sizes="(max-width: 600px) 96px, (max-width: 1499px) 220px, 270px"
                    style={{ objectFit: 'cover', objectPosition: 'top center' }}
                  />
                ) : (
                  <span className="teamPhoto teamIcon"><DoctorIcon /></span>
                )}
                <h3>{t.name}</h3>
                {t.role && <p>{t.role}</p>}
                {t.roleDetail && <p>{t.roleDetail}</p>}
                {t.languages && <p className="teamLanguages">🌐 {t.languages}</p>}
                <p className="teamPlace">Sprechstunde in: {t.places}</p>
                <span className="teamMore">Vollständiges Profil ansehen →</span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
