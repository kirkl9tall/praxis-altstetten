import { SITE } from '@/data/siteData';
import MedicalHero from '@/components/MedicalHero';
import { PhoneIcon, CalendarIcon } from '@/components/Icons';

export default function HeroSection() {
  return (
    <section id="hero" className="hero" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="heroOrb1" /><div className="heroOrb2" /><div className="heroDots" />
      <div className="heroInnerFlex">
        {/* Text */}
        <div className="heroContent">
          <div className="heroBadgesContainer">
            <div className="heroBadge"><span className="heroBadgeDot" />IHRE GESUNDHEIT IM FOKUS</div>
            <div className="heroBadge"><span className="heroBadgeDot" />PERSÖNLICHE BETREUUNG &amp; ONLINE RUND UM DIE UHR BUCHEN</div>
            <div className="heroBadge"><span className="heroBadgeDot" />BADENERSTRASSE 621</div>
          </div>
          <h1 className="heroTitle">Hausarztpraxis <br className="hideOnMobile" /><span className="heroTitleAccent">Zürich-Altstetten</span></h1>
          <p className="heroDesc">Ihr zuverlässiger medizinischer Ansprechpartner im Herzen von Zürich-Altstetten an der Badenerstrasse 621. Umfassende hausärztliche Grundversorgung, individuelle Diagnostik und ganzheitliche Betreuung für die ganze Familie.</p>
          <div className="heroBtns">
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnWhite heroBtnBook"><CalendarIcon /> Online Termin Buchen</a>
            <a href={`tel:${SITE.phoneTel}`} className="btn btnSecondary heroBtnCall"><PhoneIcon /> <span><span style={{ whiteSpace: 'nowrap' }}>{SITE.phone}</span> Anrufen</span></a>
          </div>
          <div className="heroLangText">
            Wir sind in acht Sprachen für Sie da.
          </div>
        </div>
        {/* Hidden on phones by .heroVisual */}
        <div className="heroVisual">
          <MedicalHero />
        </div>
      </div>
    </section>
  );
}
