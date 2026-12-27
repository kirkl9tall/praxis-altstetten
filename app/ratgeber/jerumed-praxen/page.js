import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterClient from '@/components/FooterClient';
import ClinicFinder from '@/components/ClinicFinder';
import JsonLdScript, { breadcrumb } from '@/components/JsonLdScript';
import { CLINICS } from '@/data/network';
import { SHARE_IMAGE } from '@/data/shareImage';

const URL = 'https://praxis-altstetten.ch/ratgeber/jerumed-praxen';
const TITLE = 'Praxen Jerumed: Hausarztpraxen im Kanton Zürich';
const DESCRIPTION =
  'Die Hausarztpraxen der Praxen Jerumed in Zürich-Altstetten, Zürich-Seefeld, Dübendorf, Winterthur und Wald ZH: Adresse und Website jeder Praxis.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: [SHARE_IMAGE], type: 'website', locale: 'de_CH' },
};

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${URL}#page`,
  url: URL,
  name: 'Praxen Jerumed im Kanton Zürich',
  description: DESCRIPTION,
  inLanguage: 'de-CH',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: CLINICS.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      url: c.url || 'https://praxis-altstetten.ch',
    })),
  },
};

export default function JerumedPraxenPage() {
  return (
    <>
      <Navbar />
      <JsonLdScript data={pageSchema} />
      <JsonLdScript
        data={breadcrumb([['Startseite', ''], ['Ratgeber', '/ratgeber'], ['Praxen Jerumed', '/ratgeber/jerumed-praxen']])}
      />
      <main id="main" tabIndex={-1} className="guide">
        <div className="guideTop guideTopPlain">
          <div className="guideInner">
            <nav aria-label="Breadcrumb"><Link href="/ratgeber" className="guideBack">← Ratgeber</Link></nav>
            <header className="guideHead">
              <h1>Praxen Jerumed im Kanton Zürich</h1>
              <p>
                Die Hausarztpraxis Zürich-Altstetten gehört zu den Praxen Jerumed. Wählen Sie die Praxis in Ihrer
                Nähe: Jeder Link führt direkt zur Website dieser Praxis.
              </p>
            </header>
          </div>
        </div>

        <section className="guideInner guideCities" aria-labelledby="praxen-orte">
          <h2 id="praxen-orte" className="guideTitle">Hausarztpraxen nach Ort</h2>
          <ClinicFinder />
          <p className="guideNote">
            Alle Standorte finden Sie auf der Website der{' '}
            <a href="https://praxen-jerumed.ch/de" target="_blank" rel="noopener" className="guideLink">Praxen Jerumed</a>.
            Unsere Website stammt von{' '}
            <a href="https://jerumed-nexus.ch" target="_blank" rel="noopener" className="guideLink">Jerumed Nexus</a>.
          </p>
        </section>
      </main>
      <FooterClient />
    </>
  );
}
