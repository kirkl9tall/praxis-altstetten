import Image from 'next/image';
import Link from 'next/link';
import Stethoscope from 'lucide-react/dist/esm/icons/stethoscope.mjs';
import Thermometer from 'lucide-react/dist/esm/icons/thermometer.mjs';
import CalendarClock from 'lucide-react/dist/esm/icons/calendar-clock.mjs';
import Bandage from 'lucide-react/dist/esm/icons/bandage.mjs';
import Ear from 'lucide-react/dist/esm/icons/ear.mjs';
import Droplets from 'lucide-react/dist/esm/icons/droplets.mjs';
import Microscope from 'lucide-react/dist/esm/icons/microscope.mjs';
import HeartPulse from 'lucide-react/dist/esm/icons/heart-pulse.mjs';
import Wind from 'lucide-react/dist/esm/icons/wind.mjs';
import ScanLine from 'lucide-react/dist/esm/icons/scan-line.mjs';
import ClipboardCheck from 'lucide-react/dist/esm/icons/clipboard-check.mjs';
import Syringe from 'lucide-react/dist/esm/icons/syringe.mjs';
import Car from 'lucide-react/dist/esm/icons/car.mjs';
import FileText from 'lucide-react/dist/esm/icons/file-text.mjs';
import Pill from 'lucide-react/dist/esm/icons/pill.mjs';
import Route from 'lucide-react/dist/esm/icons/route.mjs';
import Heart from 'lucide-react/dist/esm/icons/heart.mjs';
import UserRound from 'lucide-react/dist/esm/icons/user-round.mjs';
import ShieldCheck from 'lucide-react/dist/esm/icons/shield-check.mjs';
import Share2 from 'lucide-react/dist/esm/icons/share-2.mjs';
import ArrowLeft from 'lucide-react/dist/esm/icons/arrow-left.mjs';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { SERVICE_GROUPS } from '@/data/services';
import { placeCard, stepsBetween } from './carouselPlace';

const ICONS = {
  stethoscope: Stethoscope,
  thermometer: Thermometer,
  calendar: CalendarClock,
  bandage: Bandage,
  ear: Ear,
  droplets: Droplets,
  microscope: Microscope,
  heartPulse: HeartPulse,
  wind: Wind,
  scan: ScanLine,
  clipboard: ClipboardCheck,
  syringe: Syringe,
  car: Car,
  file: FileText,
  pill: Pill,
  route: Route,
  heart: Heart,
  person: UserRound,
};

/* The groups as JSON-LD, same names and texts as the visible cards */
export const SERVICES_CATALOG = {
  '@type': 'OfferCatalog',
  name: 'Unsere Leistungen',
  itemListElement: SERVICE_GROUPS.map((group) => ({
    '@type': 'OfferCatalog',
    name: group.title,
    itemListElement: group.services.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: s.title,
        description: s.text,
        url: `https://praxis-altstetten.ch${s.href}`,
      },
    })),
  })),
};

/* The link on the title covers the whole card */
function ServiceCard({ service, Heading, place }) {
  const Icon = ICONS[service.icon];
  return (
    <li
      id={`service-card-${service.slug}`}
      className={`serviceCard serviceCardLinked${place?.x === 0 ? ' isMiddle' : ''}`}
      style={place && { '--x': place.x, '--s': place.scale, '--o': place.opacity, '--z': place.z }}
    >
      <div className="cardMediaWrap">
        <Image
          className="cardMediaImg"
          src={service.img}
          alt={service.imgAlt}
          width={400}
          height={240}
          sizes={place ? '(max-width: 700px) 300px, (max-width: 1499px) 350px, 430px' : undefined}
          loading="lazy"
        />
      </div>
      <div className="cardBodyWrap">
        <div className="cardTitleRow">
          {!place && (
            <span className="cardIconBubble" aria-hidden="true">
              <Icon size={19} />
            </span>
          )}
          <Heading className="cardTitle">
            <Link href={service.href} className="cardLink">{service.title}</Link>
          </Heading>
        </div>
        <p className="cardShortDesc">{service.text}</p>
        <div className="cardActionRow" aria-hidden="true">
          <span className="cardActionText">Mehr erfahren</span>
          <span className="cardActionCircle"><ArrowRight size={15} strokeWidth={2.5} /></span>
        </div>
      </div>
    </li>
  );
}

function CardList({ services, level, carousel = false }) {
  return (
    <ul className={`serviceGroupList serviceGroupList${services.length}`} role="list">
      {services.map((s, i) => (
        <ServiceCard
          key={s.slug}
          service={s}
          Heading={`h${level}`}
          place={carousel ? placeCard(stepsBetween(0, i, services.length), services.length) : null}
        />
      ))}
    </ul>
  );
}

/* The four groups as a grid, used on /leistungen.
   renderDetails(service) adds the full text of a service, or null for none. */
export default function ServiceGroups({ level = 3, renderDetails }) {
  const GroupHeading = `h${level}`;
  return SERVICE_GROUPS.map((group) => (
    <div key={group.title} className="serviceGroup">
      <GroupHeading className="serviceGroupTitle">{group.title}</GroupHeading>
      <CardList services={group.services} level={level + 1} />
      {renderDetails && group.services.map(renderDetails)}
    </div>
  ));
}

const SCENE_ICONS = [Stethoscope, Microscope, ShieldCheck, Share2];

/* The four groups as carousels, used on the homepage inside ServiceCarousels */
export function ServiceScenes() {
  return SERVICE_GROUPS.map((group, i) => {
    const Icon = SCENE_ICONS[i];
    const titleId = `service-group-${i + 1}`;
    return (
      <div key={group.title} className={`serviceScene serviceScene${i + 1}`}>
        <div className="serviceSceneHeader">
          <span className="serviceSceneIcon" aria-hidden="true"><Icon size={28} strokeWidth={1.7} /></span>
          <h3 id={titleId} className="serviceGroupTitle">{group.title}</h3>
        </div>
        <div className="serviceCarousel" role="group" aria-roledescription="Karussell" aria-labelledby={titleId}>
          <CardList services={group.services} level={4} carousel />
          <div className="carouselControls">
            <button type="button" className="carouselArrow carouselPrev" aria-label="Vorherige Leistung">
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <div className="carouselDots">
              {group.services.map((s, j) => (
                <button
                  key={s.slug}
                  type="button"
                  className="carouselDot"
                  aria-label={`${s.title} anzeigen`}
                  aria-current={j === 0 ? 'true' : undefined}
                />
              ))}
            </div>
            <button type="button" className="carouselArrow carouselNext" aria-label="Nächste Leistung">
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  });
}
