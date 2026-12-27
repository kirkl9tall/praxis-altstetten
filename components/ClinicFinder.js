import Link from 'next/link';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { CLINICS, TOPICS } from '@/data/network';

/* Same group, so the links stay open for search engines; new tab like in the footer */
function ClinicLink({ clinic, path = '/', className, children }) {
  if (clinic.home) return <Link href={path} className={className}>{children}</Link>;
  return (
    <a href={`${clinic.url}${path}`} target="_blank" rel="noopener" className={className}>
      {children}
      <span className="srOnly"> (öffnet in neuem Tab)</span>
    </a>
  );
}

/* The clinics by city. With a topic, the whole row opens the clinic's own page about it;
   without one, the city opens the website and the topics are listed beside it. */
export default function ClinicFinder({ topic }) {
  return (
    <ul className="cityList" role="list">
      {CLINICS.map((clinic) => (
        <li key={clinic.city} className={`cityRow${topic ? ' cityRowSingle' : ''}`}>
          <h3 className="cityName">
            <ClinicLink clinic={clinic} path={topic && clinic.pages[topic]} className="cityMain">
              {topic && <span className="srOnly">{TOPICS[topic]} in </span>}
              {clinic.city}
            </ClinicLink>
          </h3>
          <p className="cityAddress">
            <strong>{clinic.name}</strong>
            <span>{clinic.address}</span>
          </p>
          {topic ? (
            <span className="cityGo" aria-hidden="true">{TOPICS[topic]} <ArrowRight size={18} /></span>
          ) : (
            <ul className="cityTopics" role="list">
              {Object.entries(TOPICS).map(([key, label]) => (
                <li key={key}>
                  <ClinicLink clinic={clinic} path={clinic.pages[key]} className="cityTopic">
                    {label}<span className="srOnly"> in {clinic.city}</span>
                  </ClinicLink>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
