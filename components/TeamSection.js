'use client';
import Image from 'next/image';
import Link from 'next/link';
import { SITE, TEAM } from '@/data/siteData';
import { GROUP_TEAM } from '@/data/groupTeam';
import FadeIn from '@/components/FadeIn';
import SectionTitle from '@/components/SectionTitle';
import User from 'lucide-react/dist/esm/icons/user.mjs';

export default function TeamSection() {
  return (
    <section id="team" className="team">
      <div className="teamInner">
        <SectionTitle sub="Unser Team" title="Wir sprechen Ihre Sprache in Zürich-Altstetten" />
        <FadeIn>
          <p className="teamDesc">Unser Ärzteteam besteht aus erfahrenen und engagierten Ärztinnen und Ärzten, die sich mit Kompetenz und Menschlichkeit um Ihre Gesundheit kümmern.</p>
        </FadeIn>
        <div className="teamGrid">
          {TEAM.map((t, i) => (
            <FadeIn key={t.slug || i}>
              <Link href={`/aerzte/${t.slug}`} className="teamCard teamCardClickable" style={{ animationDelay: `-${i * 0.8}s` }}>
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
                  <div className="teamAvatar">
                    <User size={110} strokeWidth={1.5} color="var(--teal-dark)" />
                  </div>
                )}
                <h3>{t.name}</h3>
                <p>{t.role}</p>
                {t.roleDetail && <p>{t.roleDetail}</p>}
                {t.languages && <p className="teamLanguages">🌐 {t.languages}</p>}
                <span className="teamMore">Vollständiges Profil ansehen →</span>
              </Link>
            </FadeIn>
          ))}
        </div>
        <FadeIn>
          <div className="groupTeam">
            <h3>Ärzteteam unserer weiteren Praxen</h3>
            <p>Auch sie gehören zu den Praxen Jerumed. Ihre Sprechstunde findet am genannten Standort statt, nicht in Zürich-Altstetten.</p>
            <ul className="groupTeamList" role="list">
              {GROUP_TEAM.map((d) => (
                <li key={d.url}>
                  <span className="groupTeamInitials" aria-hidden="true">{d.initials}</span>
                  <p>
                    <a href={d.url} target="_blank" rel="noopener noreferrer">{d.name}</a>
                    <span><strong>Sprechstunde in: {d.places}</strong></span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
