import '@/styles/globals.css';
import '@/styles/components.css';
import JsonLd from '@/components/JsonLd';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import AnalyticsTracker from '@/components/AnalyticsTracker';
import ScrollMotion from '@/components/ScrollMotion';
import CookieConsent from '@/components/CookieConsent';
import { SHARE_IMAGE } from '@/data/shareImage';


/* ── Viewport (Next.js 14+ best practice: separate export) ── */
export const viewport = {
  themeColor: '#1A6E73',
  width: 'device-width',
  initialScale: 1,
};

/* ── Global Metadata ── */
export const metadata = {
  title: "Hausarztpraxis Zürich-Altstetten | Hausarzt Altstetten",
  description:
    "Hausarztpraxis in Zürich-Altstetten, Badenerstrasse 621: Akutsprechstunde, Check-up, Impfungen. Neue Patienten willkommen. Sprechstunde nur mit Termin.",
  metadataBase: new URL("https://praxis-altstetten.ch"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    url: '/',
    type: 'website',
    locale: 'de_CH',
    title: "Hausarztpraxis Zürich-Altstetten | Hausarzt Altstetten",
    description: "Hausarztpraxis in Zürich-Altstetten, Badenerstrasse 621: Akutsprechstunde, Check-up, Impfungen. Neue Patienten willkommen. Sprechstunde nur mit Termin.",
    images: [SHARE_IMAGE],
  },

  /* ── Twitter Card ── */
  // Title, text and image come from each page's openGraph
  twitter: {
    card: 'summary_large_image',
  },

  /* ── Icons / Favicon ── */
  // Next.js automatically uses app/icon.png and app/apple-icon.png

  /* ── Verification ── */
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || 'iHZoLgr8WF9lElvQJUEZSOp_fRQJh2lJnSAd_sR17yg',
    // yandex: process.env.YANDEX_SITE_VERIFICATION || '',
    // bing: process.env.BING_SITE_VERIFICATION || '',
  },

  /* ── Additional Meta Tags for Local SEO ── */
  other: {
    'geo.region': 'CH-ZH',
    'geo.placename': 'Zürich-Altstetten',
    'geo.position': '47.3857252;8.492334',
    'ICBM': '47.3857252, 8.492334',
    'revisit-after': '7 days',
    'content-language': 'de-CH',
  },

  /* ── Category ── */
  category: 'medical',

  /* ── Creator ── */
  creator: 'Jerumed Nexus GmbH',
  publisher: 'Hausarztpraxis Zürich-Altstetten',
};

import { Playfair_Display, Source_Sans_3 } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
  display: 'swap',
});

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans-3',
  display: 'swap',
});

export default function RootLayout({ children }) {
  return (
    <html lang="de-CH" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body>
        <a href="#main" className="skipLink">Zum Inhalt springen</a>
        <CookieConsent />
        <AnalyticsTracker />
        <JsonLd />
        {children}
        <StickyMobileCTA />
        <ScrollMotion />
      </body>
    </html>
  );
}
