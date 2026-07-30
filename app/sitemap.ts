import type { MetadataRoute } from 'next';

const SITE_URL = 'https://avengers-doomsday.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const sections = ['', '#trailers', '#news', '#timeline', '#cast', '#watch', '#doom', '#multiverse', '#characters'];
  return sections.map((s) => ({
    url: `${SITE_URL}/${s}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: s === '' ? 1 : 0.7,
  }));
}
