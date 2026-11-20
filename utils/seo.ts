import { SITE_CONFIG } from '@/src/config/site-config';

// Share image for every page that has no image of its own (blog posts carry their own).
// A page-level `openGraph` replaces the root one, so each page must list its image.
export const DEFAULT_OG_IMAGES = [
  {
    url: SITE_CONFIG.social.ogImage,
    width: SITE_CONFIG.social.ogImageWidth,
    height: SITE_CONFIG.social.ogImageHeight,
    alt: SITE_CONFIG.companyName,
  },
];

// First candidate of 60 characters or fewer (Google cuts longer titles); else the last one.
export function fitTitle(...candidates: string[]): string {
  return candidates.find((c) => c.length <= 60) ?? candidates[candidates.length - 1];
}
