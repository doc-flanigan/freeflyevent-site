import type { MetadataRoute } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://freeflyevent.com';

/**
 * Real last-modified date per page (the last commit that changed the page's
 * content). Never use the build time: every deploy would claim every page
 * changed, and search engines learn to ignore lastmod (Grok audit 2026-12-01).
 * Bump a page's date in the same commit that changes its content.
 * Pages whose status copy flips by ISR (banner, live/ended lines) keep their
 * last content-edit date; the flip itself is not a content edit.
 */
const PAGE_DATES: Record<string, string> = {
  '/': '2026-12-01',
  '/is-star-citizen-free': '2026-12-01',
  '/next-free-fly': '2026-12-01',
  '/foundation-festival-2026': '2026-11-05',
  '/free-fly-schedule': '2026-12-01',
  '/free-ships-right-now': '2026-12-01',
  '/iae-2956': '2026-11-28',
  '/event-guide': '2026-11-02',
  '/event-history': '2026-12-01',
  '/glossary': '2026-11-05',
  '/should-i-buy': '2026-11-06',
};

type Entry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
};

const PAGES: Entry[] = [
  { path: '/', changeFrequency: 'daily', priority: 1.0 },
  { path: '/is-star-citizen-free', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/next-free-fly', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/foundation-festival-2026', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/free-fly-schedule', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/free-ships-right-now', changeFrequency: 'daily', priority: 0.9 },
  { path: '/iae-2956', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/event-guide', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/event-history', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/glossary', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/should-i-buy', changeFrequency: 'monthly', priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, changeFrequency, priority }) => ({
    url: path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    lastModified: new Date(`${PAGE_DATES[path]}T00:00:00Z`),
    changeFrequency,
    priority,
  }));
}
