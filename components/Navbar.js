'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE, NAV_LINKS, navHref } from '@/data/siteData';
import { MenuIcon, CloseIcon } from '@/components/Icons';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtnRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    h();
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  /* Escape closes the phone menu and puts the focus back on its button */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      menuBtnRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'navbarScrolled' : ''}`} role="navigation" aria-label="Hauptnavigation">
      <div className="navInner">
        <Link href="/" className="navLogo" onClick={closeMenu}>
          <Image
            src={SITE.logoUrl}
            alt="Hausarztpraxis Zürich-Altstetten"
            className="navLogoImg"
            width={328}
            height={96}
            priority
            sizes="(max-width: 768px) 150px, 328px"
          />
        </Link>
        <div className="navLinks">
          {NAV_LINKS.map((l) => (
            <Link key={l.id} href={navHref(l.id, pathname)} className="navLink">{l.label}</Link>
          ))}
          <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ padding: '10px 24px', fontSize: 14 }}>Termin buchen</a>
        </div>
        <button ref={menuBtnRef} type="button" className="mobileMenuBtn" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Menü schliessen' : 'Menü öffnen'}>{menuOpen ? <CloseIcon /> : <MenuIcon />}</button>
      </div>
      {menuOpen && (
        <div id="mobile-menu" className="mobileMenu">
          {NAV_LINKS.map((l) => <Link key={l.id} href={navHref(l.id, pathname)} className="mobileMenuItem" onClick={closeMenu}>{l.label}</Link>)}
          <div style={{ paddingTop: 16 }}><a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ width: '100%', justifyContent: 'center' }}>Termin buchen</a></div>
        </div>
      )}
    </nav>
  );
}
