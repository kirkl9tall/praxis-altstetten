'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE, NAV_LINKS, FOOTER_PARTNERS, navHref } from '@/data/siteData';
import { SERVICES } from '@/data/services';
import ChevronDown from 'lucide-react/dist/esm/icons/chevron-down.mjs';
import { CookieSettingsButton } from '@/components/CookieConsent';
import {
  PhoneIcon, MailIcon, MapPinIcon,
  FacebookIcon, InstagramIcon, StarIcon,
} from '@/components/Icons';

/* A plain column on wide screens. On phones the title is a button that opens the list.
   The links are always in the HTML. */
function FooterGroup({ id, title, href, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="footerGroup">
      <h3>
        <span className="footerGroupTitle">{href ? <Link href={href}>{title}</Link> : title}</span>
        <button type="button" className="footerGroupBtn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {title}
          <ChevronDown size={20} aria-hidden="true" />
        </button>
      </h3>
      <div id={id} className={open ? 'footerGroupList isOpen' : 'footerGroupList'}>
        {href && <Link href={href} className="footerLink footerAllLink">Alle {title}</Link>}
        {children}
      </div>
    </div>
  );
}

export default function FooterClient() {
  const pathname = usePathname();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footerInner">
        <div className="footerGrid">
          {/* Col 1 – Logo & partner */}
          <div>
            <div className="footerLogo">
              <Image
                src={SITE.logoUrl}
                alt="Hausarztpraxis Zürich-Altstetten"
                className="footerLogoImg"
                width={328}
                height={96}
                sizes="(max-width: 768px) 150px, 328px"
              />
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.75, maxWidth: 300, marginBottom: 24 }}>Erstversorgung dringender Fälle in der Praxis.</p>
            {/* Partner */}
            <div style={{ marginTop: 8 }}>
              <p style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10, color: 'rgba(255,255,255,.8)' }}>Partner</p>
              <a href="https://www.laborteam.ch" target="_blank" rel="noopener noreferrer" aria-label="Partner: Labor Team Webseite besuchen" style={{ display: 'inline-block' }}>
                <Image
                  src="/images/labor-team.webp"
                  alt="Labor Team"
                  width={75}
                  height={50}
                  sizes="75px"
                  style={{ height: 50, width: 'auto', borderRadius: 6, opacity: 0.85, transition: 'opacity .3s' }}
                />
              </a>
            </div>
          </div>

          {/* Col 2 – Navigation */}
          <FooterGroup id="footer-navigation" title="Navigation">
            {NAV_LINKS.map((l) => <Link key={l.id} href={navHref(l.id, pathname)} className="footerLink">{l.label}</Link>)}
          </FooterGroup>

          {/* Col 3 – Leistungen (clickable!) */}
          <FooterGroup id="footer-leistungen" title="Leistungen" href="/leistungen">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={s.href} className="footerLink">{s.title}</Link>
            ))}
          </FooterGroup>

          {/* Col 4 – Partner & Links */}
          <FooterGroup id="footer-partner" title="Partner-Praxen">
            {FOOTER_PARTNERS.map((p) => (
              <a key={p.label} href={p.link} target="_blank" rel="noopener noreferrer" className="footerLink">{p.label}</a>
            ))}
          </FooterGroup>

          {/* Col 5 – Contact */}
          <div>
            <h3>Kontakt & Anfahrt</h3>
            <div className="footerContactItem"><MapPinIcon size={18} /><span>{SITE.address}</span></div>
            <div className="footerContactItem"><PhoneIcon size={18} /><a href={`tel:${SITE.phoneTel}`}>{SITE.phone}</a></div>
            <div className="footerContactItem"><MailIcon size={18} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
            <div className="footerContactItem"><StarIcon size={18} /><a href={SITE.googleReview} target="_blank" rel="noopener noreferrer">Auf Google bewerten</a></div>
            <div className="footerSocial">
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Besuchen Sie uns auf Facebook"><FacebookIcon /></a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Besuchen Sie uns auf Instagram"><InstagramIcon /></a>
            </div>
          </div>
        </div>

        {/* Bottom bar with legal links */}
        <div className="footerBottom">
          <p>&copy; {new Date().getFullYear()} Hausarztpraxis Zürich-Altstetten. Alle Rechte vorbehalten.</p>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
            <Link href="/impressum" className="footerLegal">Impressum</Link>
            <Link href="/datenschutz" className="footerLegal">Datenschutz</Link>
            <Link href="/cookies" className="footerLegal">Cookies</Link>
            <CookieSettingsButton className="footerLegal" />
            <span className="hideOnMobile" style={{ color: 'rgba(255,255,255,.3)' }}>|</span>
            <a href="https://jerumed-nexus.ch" target="_blank" rel="noopener noreferrer" style={{ color: '#3ab0e2', textDecoration: 'none', display: 'inline-block', padding: '3px 0' }} title="Jerumed Nexus">Designed by Jerumed Nexus</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
