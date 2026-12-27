import { SITE, FEATURES } from '@/data/siteData';
import Image from 'next/image';
import {
  PhoneIcon, MailIcon, MapPinIcon, ClockIcon, CalendarIcon,
  ArrowRightIcon, FacebookIcon, InstagramIcon, GoogleIcon,
} from '@/components/Icons';
import FadeIn from '@/components/FadeIn';
import Stethoscope from 'lucide-react/dist/esm/icons/stethoscope.mjs';
import Microscope from 'lucide-react/dist/esm/icons/microscope.mjs';
import Pill from 'lucide-react/dist/esm/icons/pill.mjs';
import ShieldCheck from 'lucide-react/dist/esm/icons/shield-check.mjs';

/* ── Client Component Islands ── */
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import NaturmedizinSection from '@/components/NaturmedizinSection';
import TeamSection from '@/components/TeamSection';
import FaqSection from '@/components/FaqSection';
import ContactSection from '@/components/ContactSection';
import FooterClient from '@/components/FooterClient';

const FEATURE_ICONS = {
  diagnostik: Stethoscope,
  labor: Microscope,
  apotheke: Pill,
  praevention: ShieldCheck,
};

/* ══════════ MAIN PAGE (Server Component) ══════════ */
export default function HomePage() {
  return (
    <>
      {/* ══════════ TOP BAR (Server-rendered) ══════════ */}
      <div className="topBar" role="banner">
        <div className="topBarInner">
          <div className="topBarLeft">
            <span className="topBarItem"><ClockIcon size={16} /> {SITE.hours}</span>
            <span className="topBarItem"><MapPinIcon size={16} /> {SITE.address}</span>
          </div>
          <div className="topBarSocial">
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Besuchen Sie uns auf Facebook"><FacebookIcon /></a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Besuchen Sie uns auf Instagram"><InstagramIcon /></a>
            <a href={SITE.googleReview} target="_blank" rel="noopener noreferrer" aria-label="Besuchen Sie uns auf Google"><GoogleIcon /></a>
          </div>
        </div>
      </div>

      {/* ══════════ NAVBAR (Client Island) ══════════ */}
      <Navbar />

      <main id="main" tabIndex={-1}>

      {/* ══════════ HERO (Client Island) ══════════ */}
      <HeroSection />

      {/* ══════════ FEATURES (Server-rendered with FadeIn islands) ══════════ */}
      <section id="about" className="features">
        <div className="featuresInner">
          <div className="featuresGrid">
            {FEATURES.map((f, i) => {
              const IconComponent = FEATURE_ICONS[f.iconKey];
              return (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="featureCard">
                    <div className="featureEmoji" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', width: 52, height: 52, borderRadius: '50%', background: 'var(--teal-pale)' }}>
                      {IconComponent ? <IconComponent size={24} color="var(--teal-dark)" strokeWidth={2} /> : null}
                    </div>
                    <div className="featureLabel">{f.label}</div>
                    <div className="featureSub">{f.sub}</div>
                    {f.desc && <div className="featureDesc">{f.desc}</div>}
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ SERVICES (Server-rendered) ══════════ */}
      <ServicesSection />

      {/* ══════════ NATURMEDIZIN (Client Island) ══════════ */}
      <NaturmedizinSection />

      {/* ══════════ MED-ESTHEC BANNER (Server-rendered) ══════════ */}
      <section className="medEsthec">
        <div className="medEsthecInner">
          <FadeIn className="medEsthecContent">
            <div className="medEsthecLogoWrap">
              <Image
                src="/images/medesthec-logo.webp"
                alt="Med-Esthec"
                className="medEsthecLogo"
                width={400}
                height={120}
                sizes="(max-width: 768px) 100vw, 400px"
              />
            </div>
            <div className="medEsthecText">
              <p className="medEsthecSub">Auch in unserer Praxis</p>
              <h2 className="medEsthecTitle">Ästhetische Medizin</h2>
              <p className="medEsthecDesc">
                Hautverjüngung, Faltenbehandlung, PRP-Therapie und mehr — professionelle ästhetische Behandlungen direkt in unserer Praxis in Altstetten.
              </p>
              <a href="https://www.med-esthec.ch" target="_blank" rel="noopener noreferrer" className="btn btnMedEsthec">
                Mehr über Med-Esthec erfahren <ArrowRightIcon />
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════ PREVENTION (Server-rendered) ══════════ */}
      <section className="prevention">
        <div className="preventionDots" />
        <div className="preventionInner">
          <FadeIn>
            <div className="sectionTitle">
              <p className="sectionSub sectionSubLight">Prävention &amp; Pflege</p>
              <h2 className="sectionH2 sectionH2Light">Prävention ist der Schlüssel zu einem gesunden Leben</h2>
              <div className="sectionLine" />
            </div>
            <p>Wir beraten Sie zu Ernährung, Bewegung, Stressbewältigung und Krankheitsfrüherkennung. Durch gezielte Prävention helfen wir Ihnen, Risiken frühzeitig zu erkennen.</p>
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnGreenDark" style={{ fontSize: 16, padding: '16px 36px' }}><CalendarIcon /> Jetzt Termin vereinbaren</a>
          </FadeIn>
        </div>
      </section>

      {/* ══════════ FAQ SECTION (Server-rendered) ══════════ */}
      <FaqSection />

      {/* ══════════ TEAM (Client Island) ══════════ */}
      <TeamSection />

      {/* ══════════ CONTACT (Client Island) ══════════ */}
      <ContactSection />

      {/* ══════════ HOURS STRIP (Server-rendered) ══════════ */}
      <section className="hoursStrip">
        <div className="hoursInner">
          <div className="hoursText"><ClockIcon /><strong>Öffnungszeiten:</strong><span>{SITE.hours}</span></div>
          <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnWhite" style={{ padding: '10px 28px', fontSize: 14 }}>Jetzt Termin buchen</a>
        </div>
      </section>

      </main>

      {/* ══════════ FOOTER (Client Island) ══════════ */}
      <FooterClient />
    </>
  );
}
