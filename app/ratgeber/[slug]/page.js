import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import FooterClient from '@/components/FooterClient';
import BookingText from '@/components/BookingText';
import ClinicFinder from '@/components/ClinicFinder';
import ArticleTeasers from '@/components/ArticleTeasers';
import DateLine from '@/components/DateLine';
import JsonLdScript, { breadcrumb } from '@/components/JsonLdScript';
import { CalendarIcon, PhoneIcon } from '@/components/Icons';
import { ARTICLES, getArticle } from '@/data/articles';
import { getService } from '@/data/services';
import { SITE } from '@/data/siteData';
import { CLINIC } from '@/data/clinicSchema';
import { SHARE_IMAGE } from '@/data/shareImage';

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const { metaTitle: title, metaDesc: description } = article;
  const url = `https://praxis-altstetten.ch/ratgeber/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [SHARE_IMAGE], type: 'article', locale: 'de_CH' },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const service = getService(article.serviceSlug);
  const url = `https://praxis-altstetten.ch/ratgeber/${slug}`;
  const words = article.sections.reduce((n, sec) => n + sec.text.split(/\s+/).length, 0);
  const minutes = Math.max(1, Math.round(words / 200));
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.metaDesc,
    url,
    mainEntityOfPage: url,
    image: `https://praxis-altstetten.ch${service.img}`,
    inLanguage: 'de-CH',
    ...(article.date && { datePublished: article.date }),
    author: CLINIC,
    publisher: CLINIC,
  };

  return (
    <>
      <Navbar />
      <JsonLdScript data={articleSchema} />
      <JsonLdScript
        data={breadcrumb([['Startseite', ''], ['Ratgeber', '/ratgeber'], [article.title, `/ratgeber/${slug}`]])}
      />
      <main id="main" tabIndex={-1} className="guide">
        <article>
          <div className="guideTop articleTop">
            <div className="guideInner">
              <nav aria-label="Breadcrumb"><Link href="/ratgeber" className="guideBack">← Ratgeber</Link></nav>
              <header className="articleHead">
                <h1>{article.title}</h1>
                <p>{article.intro}</p>
                <div className="articleMeta">
                  <span>{SITE.name}</span>
                  <DateLine date={article.date} />
                  <span>{minutes} Min. Lesezeit</span>
                </div>
              </header>
              <div className="articlePhoto">
                <Image src={service.img} alt={service.imgAlt} width={1200} height={800} sizes="(max-width: 900px) 92vw, 1240px" priority />
              </div>
            </div>
          </div>

          <div className="guideInner articleBody">
            <aside className="articleSide">
              <nav aria-labelledby="inhalt">
                <h2 id="inhalt">In diesem Beitrag</h2>
                <ol>
                  {article.sections.map((sec, i) => (
                    <li key={sec.heading}><a href={`#frage-${i + 1}`}>{sec.heading}</a></li>
                  ))}
                </ol>
              </nav>
            </aside>
            <div className="articleText">
              {article.sections.map((sec, i) => (
                <section key={sec.heading} id={`frage-${i + 1}`} aria-labelledby={`frage-${i + 1}-titel`}>
                  <h2 id={`frage-${i + 1}-titel`}>{sec.heading}</h2>
                  <p>{sec.lead ? `${sec.lead} ` : ''}{sec.text}</p>
                </section>
              ))}
              <Link href={service.href} className="guideLink">Zur Leistung: {service.title}</Link>
              <section className="articleBooking">
                <h2>Termin buchen</h2>
                <BookingText />
                <div className="articleBtns">
                  <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnWhite">
                    <CalendarIcon /> Termin buchen
                  </a>
                  <a href={`tel:${SITE.phoneTel}`} className="btn btnSecondary"><PhoneIcon /> {SITE.phone}</a>
                </div>
              </section>
            </div>
          </div>
        </article>

        <section className="guideNews" aria-labelledby="praxis-naehe">
          <div className="guideInner">
            <h2 id="praxis-naehe" className="guideTitle">Welche Praxis ist in Ihrer Nähe?</h2>
            <ClinicFinder topic={article.topic} />
          </div>
        </section>

        <section className="guideInner guideMore" aria-labelledby="weitere-beitraege">
          <h2 id="weitere-beitraege" className="guideTitle">Weitere Beiträge</h2>
          <ArticleTeasers articles={ARTICLES.filter((a) => a.slug !== slug).slice(0, 2)} />
        </section>
      </main>
      <FooterClient />
    </>
  );
}
