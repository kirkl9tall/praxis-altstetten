/**
 * Dynamic Sitemap Generator – Hausarztpraxis Zürich-Altstetten
 * Generates /sitemap.xml. No lastmod: we have no real change dates, and a build date would be wrong.
 */

import { TEAM } from '@/data/siteData';
import { SERVICES } from '@/data/services';
import { ARTICLES } from '@/data/articles';
import { DOCTORS_DETAILED } from '@/data/doctorsDetailedData';

const BASE_URL = 'https://praxis-altstetten.ch';

export default function sitemap() {
  /* ── Static pages (/datenschutz and /cookies are noindex, so they are not listed) ── */
  const staticPages = [
    {
      url: BASE_URL,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/leistungen`,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/verkehrsmedizin`,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/impressum`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  /* ── Service pages under /leistungen (/verkehrsmedizin is listed above) ── */
  const servicePages = SERVICES.filter((service) => service.href.startsWith('/leistungen/')).map((service) => ({
    url: `${BASE_URL}${service.href}`,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  /* ── Dynamic doctor profile pages ── */
  const doctorSlugs = Array.from(
    new Set([...TEAM.map((member) => member.slug), ...Object.keys(DOCTORS_DETAILED)])
  );
  const doctorPages = doctorSlugs.map((slug) => ({
    url: `${BASE_URL}/aerzte/${slug}`,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  /* ── Ratgeber: overview, clinics by city and articles ── */
  const guidePages = ['', '/jerumed-praxen', ...ARTICLES.map((a) => `/${a.slug}`)].map((path) => ({
    url: `${BASE_URL}/ratgeber${path}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticPages, ...servicePages, ...doctorPages, ...guidePages];
}
