import { NextResponse } from 'next/server';
import { SERVICES } from '@/data/services';
import { TEAM } from '@/data/siteData';

/* Photos that got a descriptive name */
const RENAMED_IMAGES = {
  '/images/praxis/1x.webp': '/images/praxis/empfang.webp',
  '/images/praxis/3x.webp': '/images/praxis/behandlungsraum-mit-liege.webp',
  '/images/praxis/4x.webp': '/images/praxis/wartebereich.webp',
  '/images/praxis/5x.webp': '/images/praxis/behandlungsraum-mit-schreibtisch.webp',
  '/images/praxis/6x.webp': '/images/praxis/behandlungsraum-mit-schraenken.webp',
  '/images/services/Notfallpraxis.webp': '/images/services/aerztliches-gespraech.webp',
  '/images/team/Dr.%20Chris.webp': '/images/team/dr-christos-bachtsetzis.webp',
};

const GONE_PATTERNS = [
  /^\/feed(\/.*)?$/i,
  /^\/comments\/feed(\/.*)?$/i,
  /^\/wp-(content|admin|includes|json)(\/.*)?$/i,
  /^\/wp-.*\.php$/i,
  /^\/xmlrpc\.php$/i,
];

// Names of services on the old site that are called differently now
const OLD_SERVICE_NAMES = {
  'weitere-untersuchungen': 'vorsorge-checkup',
  'check-ups': 'vorsorge-checkup',
  mineralmangel: 'eiseninfusion-labor',
  notfallpraxis: 'akutsprechstunde',
  'notfallpraxis-walk-in': 'akutsprechstunde',
  fahreignungsabklaerung: 'verkehrsmedizin',
};

function serviceAddress(name = '') {
  const slug = name.toLowerCase();
  const service = SERVICES.find((s) => s.slug === (OLD_SERVICE_NAMES[slug] || slug));
  return service ? service.href : '/leistungen';
}

/* Old addresses had the name with or without its title: "dr-amin-zahran", "amin-zahran" */
const withoutTitle = (slug) => slug.toLowerCase().replace(/^(pd-)?(dipl-arzt-|dr-)?(med-)?/, '');

function doctorAddress(name = '') {
  const doctor = TEAM.find((m) => withoutTitle(m.slug) === withoutTitle(name));
  return doctor ? `/aerzte/${doctor.slug}` : '/#team';
}

// Mapping of historical 404 URLs to clean 301 destinations
const REDIRECT_MAP = [
  // 1. Old service pages with a new name
  { test: /^\/leistungen\/check-ups\/?$/i, dest: '/leistungen/vorsorge-checkup' },
  { test: /^\/leistungen\/mineralmangel\/?$/i, dest: '/leistungen/eiseninfusion-labor' },
  { test: /^\/leistungen\/notfallpraxis(-walk-in)?\/?$/i, dest: '/leistungen/akutsprechstunde' },
  { test: /^\/notfallpraxis(-walk-in)?\/?$/i, dest: '/leistungen/akutsprechstunde' },
  { test: /^\/walk-in\/?$/i, dest: '/leistungen/akutsprechstunde' },
  // 3. /service/…: the page with that name, otherwise the overview
  { test: /^\/service(?:\/([^/]+))?(\/.*)?$/i, dest: (m) => serviceAddress(m[1]) },
  // 5. leistungen-alt (e.g. /leistungen-alt/unsere/author/kensy/)
  { test: /^\/leistungen-alt(\/.*)?$/i, dest: '/#services' },
  // 6. Old service listing
  { test: /^\/hausarztpraxis-zurich-altstetten-leistungen\/?$/i, dest: '/#services' },
  // 7. galerie (e.g. /galerie/4-columns-gallery/, /galerie/2-columns-gallery/)
  { test: /^\/galerie(\/.*)?$/i, dest: '/#about' },
  { test: /^\/Galerienartikel-Typ(\/.*)?$/i, dest: '/#about' },
  // 8. author (e.g. /author/kensy/)
  { test: /^\/author(\/.*)?$/i, dest: '/#team' },
  // 9. /team/… and /doctor/…: the profile of that doctor, otherwise the team section
  { test: /^\/(aerzte|doctor|team)\/(dr-)?(dimitrios-)?patsavoudis\/?$/i, dest: '/' },
  { test: /^\/(?:doctor|team)(?:\/([^/]+))?(\/.*)?$/i, dest: (m) => doctorAddress(m[1]) },
  { test: /^\/hausaerzte-zuerich-altstetten(\/.*)?$/i, dest: '/#team' },
  // 10. home & 810
  { test: /^\/home\/?$/i, dest: '/' },
  { test: /^\/810\/?$/i, dest: '/' },
  // 11. FAQ
  { test: /^\/faq(s)?\/?$/i, dest: '/#faq' },
  // 12. category
  { test: /^\/category(\/.*)?$/i, dest: '/' },
  // 13. Appointments, vacancies, contact
  { test: /^\/(freie-stellen|stellenangebote?)\/?$/i, dest: '/#contact' },
  { test: /^\/make-an-appointment\/?$/i, dest: '/#contact' },
  { test: /^\/hausarztpraxis-altstetten-zuerich-kontakt\/?$/i, dest: '/#contact' },
  { test: /^\/(contact|kontakt)\/?$/i, dest: '/#contact' },
  { test: /^\/termin\/?$/i, dest: '/#contact' },
  // 14. Old blog & news
  { test: /^\/neuigkeiten-hausarztpraxis-zuerich-atlstetten\/?$/i, dest: '/' },
  { test: /^\/grippesaison-gesundheitstipps-fur-den-winter\/?$/i, dest: '/' },
  // 15. About / Über uns
  { test: /^\/(about|uber-uns|qualitaet-akkreditierung)\/?$/i, dest: '/#about' },
  // 16. Impressum: other spellings and old addresses
  { test: /^\/(de\/)?impressum(\.html)?\/?$/i, dest: '/impressum' },
  { test: /^\/(imprint|legal-notice|rechtliches)\/?$/i, dest: '/impressum' },
  // 17. Doctors overview
  { test: /^\/(aerzte|ueber-uns)\/?$/i, dest: '/#team' },
];

export function middleware(request) {
  const { pathname, searchParams, host } = request.nextUrl;

  // 1. Canonical 301 from www to non-www
  if (host === 'www.praxis-altstetten.ch' || host === 'ipv4.praxis-altstetten.ch') {
    const canonicalUrl = new URL(request.nextUrl.pathname + request.nextUrl.search, 'https://praxis-altstetten.ch');
    return NextResponse.redirect(canonicalUrl, 301);
  }

  const newImage = RENAMED_IMAGES[pathname];
  if (newImage) return NextResponse.redirect(new URL(newImage, 'https://praxis-altstetten.ch'), 301);

  // 2. 301 Redirects for historical 404 addresses to preserve authority
  for (const rule of REDIRECT_MAP) {
    const match = pathname.match(rule.test);
    if (match) {
      const destination = typeof rule.dest === 'function' ? rule.dest(match) : rule.dest;
      if (destination === pathname) break; // already the right address
      const targetUrl = new URL(destination, 'https://praxis-altstetten.ch');
      return NextResponse.redirect(targetUrl, 301);
    }
  }

  // 3. Return HTTP 410 Gone for pure bot / scanner endpoints with no user equivalent
  for (const pattern of GONE_PATTERNS) {
    if (pattern.test(pathname)) {
      return new NextResponse(null, {
        status: 410,
        statusText: 'Gone',
        headers: {
          'X-Robots-Tag': 'noindex, nofollow',
          'Cache-Control': 'public, max-age=604800, stale-while-revalidate=86400',
        },
      });
    }
  }

  // 4. Strip WordPress search query params (?s=...)
  if (searchParams.has('s')) {
    const url = request.nextUrl.clone();
    url.searchParams.delete('s');
    url.pathname = '/';
    return NextResponse.redirect(url, 301);
  }

  // 5. Strip WordPress pagination query params (?_page=2)
  if (searchParams.has('_page')) {
    const url = request.nextUrl.clone();
    url.searchParams.delete('_page');
    url.pathname = '/';
    return NextResponse.redirect(url, 301);
  }

  // 6. Strip rest_route query params
  if (searchParams.has('rest_route')) {
    return new NextResponse(null, {
      status: 410,
      statusText: 'Gone',
      headers: {
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  // 7. One address per page: without a slash at the end
  if (pathname !== '/' && pathname.endsWith('/')) {
    const url = new URL(request.url);
    url.pathname = pathname.replace(/\/+$/, '');
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png).*)',
  ],
};
