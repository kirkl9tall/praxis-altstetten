/**
 * Dynamic Sitemap Generator – Hausarztpraxis Zürich Altstetten
 * Generates /sitemap.xml automatically with current lastmod.
 */

import { SERVICES, TEAM } from '@/data/siteData';
import { DOCTORS_DETAILED } from '@/data/doctorsDetailedData';

const BASE_URL = 'https://praxis-altstetten.ch';

export default function sitemap() {
  const currentDate = new Date();

  /* ── Static pages ── */
  const staticPages = [
    {
      url: BASE_URL,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/verkehrsmedizin`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/impressum`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/datenschutz`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/cookies`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];

  /* ── Dynamic service pages (all 12 rewritten services) ── */
  const servicePages = SERVICES.map((service) => ({
    url: `${BASE_URL}/leistungen/${service.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  /* ── Dynamic doctor profile pages ── */
  const doctorSlugs = Array.from(
    new Set([...TEAM.map((member) => member.slug), ...Object.keys(DOCTORS_DETAILED)])
  );
  const doctorPages = doctorSlugs.map((slug) => ({
    url: `${BASE_URL}/aerzte/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...staticPages, ...servicePages, ...doctorPages];
}
