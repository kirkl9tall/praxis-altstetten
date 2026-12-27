import { SHARE_IMAGE } from '@/data/shareImage';
import { SITE } from '@/data/siteData';
import { CookieSettingsButton } from '@/components/CookieConsent';

export const metadata = {
  title: 'Cookie-Richtlinie',
  description:
    'Cookie-Richtlinie der Hausarztpraxis Zürich-Altstetten: Informationen zur Verwendung von Cookies auf der Website. Sprechstunde nur mit Termin.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://praxis-altstetten.ch/cookies',
  },
  openGraph: {
    title: 'Cookie-Richtlinie',
    url: 'https://praxis-altstetten.ch/cookies',
    images: [SHARE_IMAGE],
    type: 'website',
    locale: 'de_CH',
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': 'https://praxis-altstetten.ch/cookies#breadcrumb',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://praxis-altstetten.ch' },
    { '@type': 'ListItem', position: 2, name: 'Cookie-Richtlinie', item: 'https://praxis-altstetten.ch/cookies' },
  ],
};

export default function Cookies() {
  return (
    <main id="main" tabIndex={-1} className="legalPage">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <style>{`
        .legalPage { font-family: var(--f-body); color: var(--text); background: var(--warm-white); min-height: 100vh; }
        .legalHero { background: linear-gradient(135deg, var(--navy), var(--navy-dark)); padding: clamp(36px, 6vw, 48px) clamp(16px, 4vw, 24px) clamp(32px, 5vw, 44px); text-align: center; }
        .legalHero h1 { font-family: var(--f-head); font-size: clamp(24px, 4.5vw, 40px); font-weight: 700; color: white; margin-bottom: 8px; }
        .legalHero p { color: rgba(255,255,255,.6); font-size: clamp(13px, 2vw, 15px); }
        .legalBack { display: inline-flex; align-items: center; min-height: 24px; gap: 6px; color: var(--teal-light); font-size: 14px; font-weight: 600; text-decoration: none; margin-bottom: 20px; transition: opacity .2s; }
        .legalBack:hover { opacity: .7; }
        .legalBody { max-width: 760px; margin: 0 auto; padding: clamp(32px, 5vw, 48px) clamp(16px, 4vw, 24px) clamp(48px, 8vw, 80px); }
        .legalBody h2 { font-family: var(--f-head); font-size: clamp(19px, 3vw, 22px); font-weight: 700; color: var(--navy); margin: 36px 0 14px; }
        .legalBody h2:first-child { margin-top: 0; }
        .legalBody h3 { font-family: var(--f-head); font-size: clamp(15.5px, 2.5vw, 17px); font-weight: 600; color: var(--navy); margin: 24px 0 10px; }
        .legalBody p, .legalBody li { font-size: 15px; line-height: 1.85; color: var(--text-light); margin-bottom: 14px; overflow-wrap: break-word; }
        .legalBody ul { padding-left: 20px; margin-bottom: 16px; }
        .legalBody li { margin-bottom: 6px; }
        .legalBody a { color: var(--teal-text); text-decoration: underline; word-break: break-all; }
        .cookieSettingsLink { background: none; border: none; padding: 0; font: inherit; font-weight: 600; color: var(--teal-text); text-decoration: underline; cursor: pointer; }
        .tableWrapper { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; margin: 16px 0 24px; border-radius: 8px; border: 1px solid var(--border); }
        .cookieTable { width: 100%; min-width: 500px; border-collapse: collapse; font-size: 14px; margin: 0; }
        .cookieTable th { background: var(--cream); padding: 12px 14px; text-align: left; font-weight: 600; color: var(--navy); border-bottom: 1px solid var(--border); }
        .cookieTable td { padding: 10px 14px; border-bottom: 1px solid var(--border); color: var(--text-light); }
      `}</style>

      <div className="legalHero">
        <a href="/" className="legalBack">← Zurück zur Startseite</a>
        <h1>Cookie-Richtlinie</h1>
        <p>Informationen zur Verwendung von Cookies</p>
      </div>

      <div className="legalBody">
        <h2>1. Was sind Cookies?</h2>
        <p>Cookies sind kleine Textdateien, die beim Besuch einer Website auf Ihrem Computer oder Mobilgerät gespeichert werden. Sie ermöglichen es der Website, sich an Ihre Aktionen und Einstellungen über einen bestimmten Zeitraum hinweg zu erinnern, sodass Sie diese nicht bei jedem erneuten Besuch neu eingeben müssen.</p>

        <h2>2. Welche Cookies verwenden wir?</h2>

        <h3>2.1 Technisch notwendige Speicherung</h3>
        <p>Unsere Website selbst setzt keine technisch notwendigen Cookies. Wir speichern nur Ihre Wahl im Cookie-Hinweis. Dieser Eintrag liegt im lokalen Speicher Ihres Browsers und wird nicht an uns übermittelt.</p>
        <div className="tableWrapper" tabIndex={0} role="region" aria-label="Tabelle: Technisch notwendige Speicherung">
          <table className="cookieTable">
            <thead>
              <tr><th>Eintrag</th><th>Zweck</th><th>Dauer</th></tr>
            </thead>
            <tbody>
              <tr><td>cookie-consent</td><td>Speichert, ob Sie Google Analytics akzeptiert oder abgelehnt haben</td><td>Bis Sie die Browserdaten löschen</td></tr>
            </tbody>
          </table>
        </div>

        <h3>2.2 Google Analytics (nur mit Ihrer Einwilligung)</h3>
        <p>Google Analytics wird erst geladen, wenn Sie im Cookie-Hinweis auf «Akzeptieren» klicken. Vorher und nach «Ablehnen» wird keine Verbindung zu Google Analytics aufgebaut und kein Analytics-Cookie gesetzt. Funktionen für Werbung sind ausgeschaltet.</p>
        <div className="tableWrapper" tabIndex={0} role="region" aria-label="Tabelle: Google Analytics">
          <table className="cookieTable">
            <thead>
              <tr><th>Cookie</th><th>Anbieter</th><th>Zweck</th><th>Dauer</th></tr>
            </thead>
            <tbody>
              <tr><td>_ga</td><td>Google LLC</td><td>Unterscheidet Besucherinnen und Besucher für die Statistik</td><td>Bis zu 2 Jahre</td></tr>
              <tr><td>_ga_C7GBELNGF5</td><td>Google LLC</td><td>Speichert den Stand des Besuchs für die Statistik</td><td>Bis zu 2 Jahre</td></tr>
            </tbody>
          </table>
        </div>

        <h3>2.3 Google Maps (nur nach Ihrem Klick)</h3>
        <p>Auf der Startseite können Sie im Bereich «Kontakt» eine Karte von Google Maps laden. Sie wird erst geladen, wenn Sie auf «Karte laden» klicken. Vorher wird keine Verbindung zu Google Maps aufgebaut. Nach dem Klick werden Daten an Google LLC übertragen, und Google kann Cookies setzen. Ihr Klick wird nicht gespeichert: Beim nächsten Aufruf der Seite ist die Karte wieder ausgeschaltet.</p>

        <h3>2.4 Online-Terminbuchung</h3>
        <p>Die Online-Terminbuchung über arzt-direkt ist nur verlinkt. Erst wenn Sie den Link öffnen, gelangen Sie auf die Website dieses Anbieters. Dort gelten dessen Bestimmungen zu Cookies und Datenschutz.</p>

        <h3>2.5 Schriftarten</h3>
        <p>Die Schriftarten werden von unserer eigenen Website geladen. Dafür wird keine Verbindung zu Google aufgebaut.</p>

        <h2>3. Wie können Sie Cookies verwalten?</h2>
        <p>Sie können Ihren Browser so einstellen, dass Cookies blockiert oder gelöscht werden. Die meisten Browser akzeptieren Cookies automatisch, bieten aber die Möglichkeit, diese Einstellung zu ändern.</p>
        <ul>
          <li><strong>Chrome:</strong> Einstellungen → Datenschutz und Sicherheit → Cookies</li>
          <li><strong>Firefox:</strong> Einstellungen → Datenschutz & Sicherheit → Cookies</li>
          <li><strong>Safari:</strong> Einstellungen → Datenschutz → Cookies</li>
          <li><strong>Edge:</strong> Einstellungen → Datenschutz → Cookies</li>
        </ul>
        <p>Bitte beachten Sie, dass bei Deaktivierung von Cookies die Funktionalität unserer Website eingeschränkt sein kann.</p>

        <h2>4. Einwilligung</h2>
        <p>Beim ersten Besuch fragen wir Sie, ob wir Google Analytics verwenden dürfen. Die Schaltflächen «Akzeptieren» und «Ablehnen» sind gleichwertig. Ihre Wahl können Sie jederzeit ändern: <CookieSettingsButton className="cookieSettingsLink" />. Wenn Sie nachträglich ablehnen, wird Google Analytics nicht mehr geladen, und die Analytics-Cookies werden gelöscht.</p>

        <h2>5. Weitere Informationen</h2>
        <p>Weitere Informationen zum Datenschutz finden Sie in unserer <a href="/datenschutz">Datenschutzerklärung</a>.</p>
        <p>Bei Fragen zur Verwendung von Cookies kontaktieren Sie uns unter:<br />
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>

        <p style={{ marginTop: 36, fontSize: 13, color: 'var(--text-light)' }}>Stand: Dezember 2026</p>
      </div>
    </main>
  );
}
