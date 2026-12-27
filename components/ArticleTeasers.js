import Image from 'next/image';
import Link from 'next/link';
import DateLine from '@/components/DateLine';
import { getService } from '@/data/services';

/* Articles as photo and headline; the link on the title covers the whole teaser */
export default function ArticleTeasers({ articles }) {
  return (
    <ul className="teaserList" role="list">
      {articles.map((a) => {
        const service = getService(a.serviceSlug);
        return (
          <li key={a.slug} className="teaser">
            <div className="teaserPhoto">
              <Image src={service.img} alt={service.imgAlt} width={1200} height={800} sizes="(max-width: 700px) 92vw, 600px" loading="lazy" />
            </div>
            <h3><Link href={`/ratgeber/${a.slug}`} className="coverLink">{a.title}</Link></h3>
            <p>{a.intro}</p>
            <DateLine date={a.date} />
          </li>
        );
      })}
    </ul>
  );
}
