/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  // middleware.js removes the slash itself, so an old URL with a slash needs one redirect, not two
  skipTrailingSlashRedirect: true,
  compress: true,
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },

  async redirects() {
    return [
      {
        source: '/verkehrsmed',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/verkehrsmed/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/verkeh',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/verkeh/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/altstetten/verkehrsmedizin',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/altstetten/verkehrsmedizin/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/leistungen/fahreignungsabklaerung',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/leistungen/fahreignungsabklaerung/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/leistungen/verkehrsmedizin',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/leistungen/verkehrsmedizin/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/verkehrsmedizin/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.praxis-altstetten.ch' }],
        destination: 'https://praxis-altstetten.ch/:path*',
        permanent: true,
      },
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/home/',
        destination: '/',
        permanent: true,
      },
      {
        source: '/810',
        destination: '/',
        permanent: true,
      },
      {
        source: '/810/',
        destination: '/',
        permanent: true,
      },
      {
        source: '/leistungen-alt/:path*',
        destination: '/#services',
        permanent: true,
      },
      {
        source: '/hausarztpraxis-zurich-altstetten-leistungen',
        destination: '/#services',
        permanent: true,
      },
      {
        source: '/hausarztpraxis-zurich-altstetten-leistungen/',
        destination: '/#services',
        permanent: true,
      },
      {
        source: '/galerie',
        destination: '/#about',
        permanent: true,
      },
      {
        source: '/galerie/:path*',
        destination: '/#about',
        permanent: true,
      },
      {
        source: '/Galerienartikel-Typ/:path*',
        destination: '/#about',
        permanent: true,
      },
      {
        source: '/author/:path*',
        destination: '/#team',
        permanent: true,
      },
      {
        source: '/hausaerzte-zuerich-altstetten',
        destination: '/#team',
        permanent: true,
      },
      {
        source: '/hausaerzte-zuerich-altstetten/:path*',
        destination: '/#team',
        permanent: true,
      },
      {
        source: '/freie-stellen',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/freie-stellen/',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/make-an-appointment',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/make-an-appointment/',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/hausarztpraxis-altstetten-zuerich-kontakt',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/hausarztpraxis-altstetten-zuerich-kontakt/',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/contact/',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/kontakt',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/kontakt/',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/termin',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/termin/',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/about',
        destination: '/#about',
        permanent: true,
      },
      {
        source: '/about/',
        destination: '/#about',
        permanent: true,
      },
      {
        source: '/uber-uns',
        destination: '/#about',
        permanent: true,
      },
      {
        source: '/uber-uns/',
        destination: '/#about',
        permanent: true,
      },
      {
        source: '/faq',
        destination: '/#faq',
        permanent: true,
      },
      {
        source: '/faq/',
        destination: '/#faq',
        permanent: true,
      },
      {
        source: '/faqs',
        destination: '/#faq',
        permanent: true,
      },
      {
        source: '/faqs/',
        destination: '/#faq',
        permanent: true,
      },
      {
        source: '/category/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/neuigkeiten-hausarztpraxis-zuerich-atlstetten',
        destination: '/',
        permanent: true,
      },
      {
        source: '/neuigkeiten-hausarztpraxis-zuerich-atlstetten/',
        destination: '/',
        permanent: true,
      },
      {
        source: '/grippesaison-gesundheitstipps-fur-den-winter',
        destination: '/',
        permanent: true,
      },
      {
        source: '/grippesaison-gesundheitstipps-fur-den-winter/',
        destination: '/',
        permanent: true,
      },
      {
        source: '/impressum/',
        destination: '/impressum',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
