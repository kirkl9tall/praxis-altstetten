import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterClient from '@/components/FooterClient';
import ClinicFinder from '@/components/ClinicFinder';
import ArticleTeasers from '@/components/ArticleTeasers';
import DateLine from '@/components/DateLine';
import JsonLdScript, { breadcrumb } from '@/components/JsonLdScript';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { ARTICLES } from '@/data/articles';
import { NEWS } from '@/data/news';
import { getService } from '@/data/services';
import { SHARE_IMAGE } from '@/data/shareImage';

const URL = 'https://praxis-altstetten.ch/ratgeber';
const TITLE = 'Ratgeber & Aktuelles | Hausarztpraxis Zürich-Altstetten';
const DESCRIPTION =
  'Ratgeber und Aktuelles aus der Hausarztpraxis Zürich-Altstetten: Eiseninfusion, Verkehrsmedizin ab 75, Gesundheitscheck und Praxen in Ihrer Nähe.';
const INTRO =
  'Antworten auf häufige Fragen zu unseren Leistungen: wie eine Untersuchung abläuft, was Sie mitbringen und wer bezahlt.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: [SHARE_IMAGE], type: 'website', locale: 'de_CH' },
};

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${URL}#blog`,
  url: URL,
  name: 'Ratgeber & Aktuelles',
  description: INTRO,
  inLanguage: 'de-CH',
  publisher: { '@id': 'https://praxis-altstetten.ch/#clinic' },
  blogPost: ARTICLES.map((a) => ({
    '@type': 'BlogPosting',
    '@id': `${URL}/${a.slug}#article`,
    headline: a.title,
    url: `${URL}/${a.slug}`,
    ...(a.date && { datePublished: a.date }),
  })),
};

/* The first article is the lead story, all others follow below */
const [LEAD, ...MORE] = ARTICLES;

export default function RatgeberPage() {
  const leadService = getService(LEAD.serviceSlug);
  return (
    <>
      <Navbar />
      <JsonLdScript data={pageSchema} />
      <JsonLdScript data={breadcrumb([['Startseite', ''], ['Ratgeber', '/ratgeber']])} />
      <main id="main" tabIndex={-1} className="guide">
        <div className="guideTop">
          <div className="guideInner">
            <nav aria-label="Breadcrumb"><Link href="/" className="guideBack">← Startseite</Link></nav>
            <header className="guideHead">
              <h1>Ratgeber &amp; Aktuelles</h1>
              <p>{INTRO}</p>
            </header>
            <article className="lead">
              <div className="leadPhoto">
                <Image src={leadService.img} alt={leadService.imgAlt} width={1200} height={800} sizes="(max-width: 900px) 92vw, 60vw" priority />
              </div>
              <div className="leadText">
                <h2><Link href={`/ratgeber/${LEAD.slug}`} className="coverLink">{LEAD.title}</Link></h2>
                <p>{LEAD.intro}</p>
                <DateLine date={LEAD.date} />
                <span className="leadGo" aria-hidden="true">Beitrag lesen <ArrowRight size={20} /></span>
              </div>
            </article>
          </div>
        </div>

        <section className="guideInner guideMore" aria-labelledby="ratgeber-artikel">
          <h2 id="ratgeber-artikel" className="guideTitle">Weitere Beiträge</h2>
          <ArticleTeasers articles={MORE} />
        </section>

        <section className="guideNews" aria-labelledby="ratgeber-aktuelles">
          <div className="guideInner guideSplit">
            <h2 id="ratgeber-aktuelles" className="guideTitle">Aktuelles aus der Praxis</h2>
            <ul className="newsList" role="list">
              {NEWS.map((n) => (
                <li key={n.title}>
                  <DateLine date={n.date} />
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                  <Link href={n.href} className="guideLink">{n.linkText}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="guideInner guideCities" aria-labelledby="ratgeber-praxen">
          <h2 id="ratgeber-praxen" className="guideTitle">Welche Praxis ist in Ihrer Nähe?</h2>
          <ClinicFinder />
          <Link href="/ratgeber/jerumed-praxen" className="guideLink">Mehr über die Praxen Jerumed</Link>
        </section>
      </main>
      <FooterClient />
    </>
  );
}
