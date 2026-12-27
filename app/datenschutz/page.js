import { SHARE_IMAGE } from '@/data/shareImage';
import { SITE } from '@/data/siteData';
import { CookieSettingsButton } from '@/components/CookieConsent';

export const metadata = {
  title: 'Datenschutzerklärung',
  description:
    'Datenschutzerklärung der Hausarztpraxis Zürich-Altstetten: Informationen zum Schutz Ihrer persönlichen Daten (DSG). Sprechstunde nur mit Termin.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://praxis-altstetten.ch/datenschutz',
  },
  openGraph: {
    title: 'Datenschutzerklärung',
    url: 'https://praxis-altstetten.ch/datenschutz',
    images: [SHARE_IMAGE],
    type: 'website',
    locale: 'de_CH',
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': 'https://praxis-altstetten.ch/datenschutz#breadcrumb',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://praxis-altstetten.ch' },
    { '@type': 'ListItem', position: 2, name: 'Datenschutzerklärung', item: 'https://praxis-altstetten.ch/datenschutz' },
  ],
};

export default function Datenschutz() {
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
      `}</style>

      <div className="legalHero">
        <a href="/" className="legalBack">← Zurück zur Startseite</a>
        <h1>Datenschutzerklärung</h1>
        <p>Informationen zum Schutz Ihrer Personendaten</p>
      </div>

      <div className="legalBody">
        <h2>1. Allgemein</h2>
        <p>Die Hausarztpraxis Zürich-Altstetten, {SITE.address}, nimmt den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der schweizerischen Datenschutzgesetzgebung (DSG) sowie dieser Datenschutzerklärung.</p>
        <p>Diese Datenschutzerklärung klärt Sie über die Art, den Umfang und Zweck der Verarbeitung von personenbezogenen Daten innerhalb unserer Website auf.</p>

        <h2>2. Verantwortliche Stelle</h2>
        <p>Hausarztpraxis Zürich-Altstetten<br />
        {SITE.addressStreet}<br />
        {SITE.addressCity}<br />
        E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />
        Telefon: {SITE.phone}</p>

        <h2>3. Erhebung und Verarbeitung von Daten</h2>
        <h3>3.1 Beim Besuch der Website</h3>
        <p>Beim Aufrufen unserer Website werden durch den Browser automatisch Informationen an den Server übermittelt. Diese Informationen werden temporär in einem sogenannten Logfile gespeichert. Folgende Informationen werden dabei erfasst:</p>
        <ul>
          <li>IP-Adresse des anfragenden Rechners</li>
          <li>Datum und Uhrzeit des Zugriffs</li>
          <li>Name und URL der abgerufenen Datei</li>
          <li>Verwendeter Browser und ggf. Betriebssystem</li>
          <li>Website, von der aus der Zugriff erfolgt (Referrer-URL)</li>
        </ul>
        <p>Diese Daten werden ausschliesslich zur Sicherstellung eines störungsfreien Betriebs der Website sowie zur Verbesserung unseres Angebots ausgewertet und erlauben uns keinen Rückschluss auf Ihre Person.</p>

        <h3>3.2 Bei Terminbuchung</h3>
        <p>Für die Online-Terminbuchung nutzen wir den Dienst arzt-direkt.de. Bei der Buchung eines Termins werden personenbezogene Daten wie Name, Geburtsdatum und Kontaktdaten direkt an diesen Dienst übermittelt. Es gelten die Datenschutzbestimmungen von arzt-direkt.de.</p>

        <h3>3.3 Bei Kontaktaufnahme</h3>
        <p>Wenn Sie uns per E-Mail oder Telefon kontaktieren, werden die von Ihnen mitgeteilten Daten (z.B. Name, E-Mail-Adresse, Anfrage) zur Bearbeitung Ihres Anliegens gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.</p>

        <h2>4. Ärztliche Schweigepflicht</h2>
        <p>Als Hausarztpraxis unterliegen wir der ärztlichen Schweigepflicht gemäss Art. 321 StGB. Alle medizinischen Daten und Patienteninformationen werden streng vertraulich behandelt und nur im Rahmen der Behandlung und mit Ihrer ausdrücklichen Einwilligung an Dritte (z.B. Labore, Spezialisten) weitergegeben.</p>

        <h2>5. Cookies</h2>
        <p>Cookies von Google Analytics werden nur gesetzt, wenn Sie zustimmen. Ihre Wahl speichern wir im lokalen Speicher Ihres Browsers. Weitere Informationen finden Sie in unserer <a href="/cookies">Cookie-Richtlinie</a>.</p>

        <h2>6. Google Analytics</h2>
        <p>Mit Ihrer Einwilligung verwenden wir Google Analytics, einen Statistikdienst von Google LLC. Damit messen wir, wie unsere Website genutzt wird. Ohne Ihre Einwilligung wird Google Analytics nicht geladen.</p>
        <p>Dabei werden zum Beispiel aufgerufene Seiten, Angaben zu Browser und Gerät, der ungefähre Standort sowie Klicks auf die Online-Terminbuchung, die Telefonnummer und die E-Mail-Adresse erfasst. Der Inhalt von Buchungen, Anrufen oder E-Mails wird nicht an Google Analytics übermittelt. Funktionen für Werbung sind ausgeschaltet.</p>
        <p>Die Daten werden an Google übertragen und können auch in den USA verarbeitet werden. Es gelten die Datenschutzbestimmungen von Google.</p>
        <p>Ihre Einwilligung können Sie jederzeit widerrufen: <CookieSettingsButton className="cookieSettingsLink" />.</p>

        <h2>7. Google Maps</h2>
        <p>Auf der Startseite können Sie eine Karte von Google Maps mit unserem Standort laden. Die Karte wird erst geladen, wenn Sie auf «Karte laden» klicken. Vorher werden keine Daten an Google Maps übertragen. Nach dem Klick werden Daten, zum Beispiel Ihre IP-Adresse, an Google LLC übertragen und können auch in den USA verarbeitet werden. Es gelten die Datenschutzbestimmungen von Google.</p>

        <h2>8. Externe Links</h2>
        <p>Unsere Website kann Links zu externen Websites Dritter enthalten. Auf deren Inhalte haben wir keinen Einfluss und übernehmen keine Verantwortung. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich.</p>

        <h2>9. Ihre Rechte</h2>
        <p>Sie haben jederzeit das Recht:</p>
        <ul>
          <li>Auskunft über Ihre bei uns gespeicherten Daten zu erhalten</li>
          <li>Die Berichtigung unrichtiger Daten zu verlangen</li>
          <li>Die Löschung Ihrer Daten zu verlangen</li>
          <li>Die Einschränkung der Verarbeitung zu verlangen</li>
          <li>Widerspruch gegen die Verarbeitung einzulegen</li>
        </ul>
        <p>Für Auskünfte oder Anfragen zum Datenschutz wenden Sie sich bitte an:<br />
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>

        <h2>10. Änderungen</h2>
        <p>Wir behalten uns vor, diese Datenschutzerklärung jederzeit zu aktualisieren. Die aktuelle Version ist auf unserer Website verfügbar.</p>

        <p style={{ marginTop: 36, fontSize: 13, color: 'var(--text-light)' }}>Stand: Dezember 2026</p>
      </div>
    </main>
  );
}
