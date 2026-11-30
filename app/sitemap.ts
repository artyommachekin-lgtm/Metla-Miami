import type { MetadataRoute } from 'next';
import { SERVICES, LOCATIONS } from '@/constants';
import { BLOG_POSTS } from '@/data/blog-posts';
import { SITE_CONFIG } from '@/src/config/site-config';
import { isRecentCleansPublic, getRecentCleansLastModified } from '@/data/recent-cleans';

// Real "last modified" dates, kept by hand: change a date only when that page's
// content changes. (Before 11/20/2026 every page claimed the build time.)
const CONTENT_UPDATED = '2026-11-20'; // claims and titles fix round, both sites
const PAGE_UPDATED: Record<string, string> = {
  '/specials': '2026-11-17',
  // 11/24/2026 focus-area round
  '/locations': '2026-11-30', // 11/30/2026: link to /recent-cleans
  // 11/30/2026 Recent Cleans: blocks on the nine focus pages and the five service pages; /locations links to /recent-cleans
  '/location/pembroke-pines': '2026-11-30',
  '/location/miramar': '2026-11-30',
  '/location/cooper-city': '2026-11-30',
  '/location/davie': '2026-11-30',
  '/location/plantation': '2026-11-30',
  '/location/sunrise': '2026-11-30',
  '/location/weston': '2026-11-30',
  '/location/miami-lakes': '2026-11-30',
  '/location/doral': '2026-11-30',
  '/service/standard-cleaning': '2026-11-30',
  '/service/deep-cleaning-miami': '2026-11-30',
  '/service/move-in-out-cleaning': '2026-11-30',
  '/service/vacation-rental-cleaning-airbnb': '2026-11-30',
  '/service/post-construction-cleaning-miami': '2026-11-30',
};
const updated = (path: string) => new Date(PAGE_UPDATED[path] ?? CONTENT_UPDATED);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.baseUrl;

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: updated('/'), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: updated('/about'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/booking`, lastModified: updated('/booking'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/faq`, lastModified: updated('/faq'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/policies`, lastModified: updated('/policies'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/locations`, lastModified: updated('/locations'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/house-cleaning`, lastModified: updated('/house-cleaning'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/same-day-cleaning`, lastModified: updated('/same-day-cleaning'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/specials`, lastModified: updated('/specials'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/blog`, lastModified: updated('/blog'), changeFrequency: 'weekly', priority: 0.7 },
  ];

  const servicePages = SERVICES.map((s) => ({
    url: `${baseUrl}/service/${s.slug}`, lastModified: updated(`/service/${s.slug}`),
    changeFrequency: 'monthly' as const, priority: 0.8,
  }));

  const locationPages = LOCATIONS.map((l) => ({
    url: `${baseUrl}/location/${l.slug}`, lastModified: updated(`/location/${l.slug}`),
    changeFrequency: 'monthly' as const, priority: 0.7,
  }));

  const blogPages = BLOG_POSTS.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(p.dateModified || p.datePublished),
    changeFrequency: 'monthly' as const, priority: 0.6,
  }));

  // Only when 8+ jobs are approved (data/recent-cleans.ts safety switch); dated by the newest approval.
  const recentCleansPages: MetadataRoute.Sitemap = isRecentCleansPublic()
    ? [{ url: `${baseUrl}/recent-cleans`, lastModified: getRecentCleansLastModified() ?? updated('/recent-cleans'), changeFrequency: 'weekly', priority: 0.7 }]
    : [];

  return [...staticPages, ...recentCleansPages, ...servicePages, ...locationPages, ...blogPages];
}
