import Link from 'next/link';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { SERVICES_INTRO } from '@/data/services';
import { CLINIC } from '@/data/clinicSchema';
import { ServiceScenes, SERVICES_CATALOG } from '@/components/ServiceGroups';
import ServiceCarousels from '@/components/ServiceCarousels';

const SERVICES_SCHEMA = {
  '@context': 'https://schema.org',
  ...CLINIC,
  hasOfferCatalog: SERVICES_CATALOG,
};

export default function ServicesSection() {
  return (
    <section id="services" className="servicesSection servicesSectionScenes" aria-labelledby="services-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICES_SCHEMA) }}
      />

      <div className="servicesInner">
        <div className="servicesHeader">
          <div className="servicesEyebrow">
            <span className="servicesEyebrowDot" />
            <span>Was wir bieten</span>
          </div>
          <h2 id="services-title" className="servicesTitle">Unsere Leistungen</h2>
          <p className="servicesIntro">{SERVICES_INTRO}</p>
        </div>
      </div>

      <ServiceCarousels>
        <ServiceScenes />
      </ServiceCarousels>

      <div className="servicesAll">
        <Link href="/leistungen" className="btn btnOutline">
          Alle Leistungen ansehen <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
