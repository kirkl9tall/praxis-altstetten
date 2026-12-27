import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterClient from '@/components/FooterClient';
import { SHARE_IMAGE } from '@/data/shareImage';

const TITLE = 'Seite nicht gefunden | Hausarztpraxis Zürich-Altstetten';

export const metadata = {
  title: TITLE,
  description: 'Diese Adresse gibt es auf unserer Website nicht oder nicht mehr.',
  alternates: { canonical: null },
  openGraph: { title: TITLE, images: [SHARE_IMAGE], type: 'website', locale: 'de_CH' },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="servicesSection servicesPage">
        <div className="servicesInner">
          <div className="servicesHeader">
            <h1 className="servicesTitle">Seite nicht gefunden</h1>
            <p className="servicesIntro">Diese Adresse gibt es auf unserer Website nicht oder nicht mehr.</p>
            <h2 className="notFoundNext">Hier geht es weiter</h2>
            <div className="notFoundLinks">
              <Link href="/" className="btn btnPrimary">Startseite</Link>
              <Link href="/leistungen" className="btn btnPrimary">Leistungen</Link>
              <Link href="/#contact" className="btn btnPrimary">Kontakt</Link>
            </div>
          </div>
        </div>
      </main>
      <FooterClient />
    </>
  );
}
