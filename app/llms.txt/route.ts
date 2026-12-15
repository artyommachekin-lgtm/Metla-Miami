// /llms.txt, built at build time from the same data the pages use, plus the approved fixed text in data/llms-text.ts.
import { SERVICES, LOCATIONS, FOCUS_AREA_SLUGS, PHONE_NUMBER, BUSINESS_HOURS } from '@/constants';
import { BLOG_POSTS } from '@/data/blog-posts';
import { isRecentCleansPublic } from '@/data/recent-cleans';
import { SITE_CONFIG } from '@/src/config/site-config';
import {
  LLMS_SUMMARY,
  LLMS_ABOUT,
  LLMS_SEARCH_WORDS,
  LLMS_PRICE_LINES,
  LLMS_PRICE_NOTE,
  LLMS_SERVICE_LINES,
  LLMS_SAME_DAY_LINE,
  LLMS_SPECIALS_LINE,
} from '@/data/llms-text';

export const dynamic = 'force-static';

const HEADING = '# Metla House Cleaning - Miami';

function buildLlmsTxt(): string {
  const base = SITE_CONFIG.baseUrl;
  const link = (name: string, path: string) => `- [${name}](${base}${path})`;
  const hours = `${BUSINESS_HOURS.days}, ${BUSINESS_HOURS.open} to ${BUSINESS_HOURS.close}`;

  const out: string[] = [HEADING, '', `> ${LLMS_SUMMARY}`, ''];

  out.push('## About', LLMS_ABOUT, '', LLMS_SEARCH_WORDS, '', `Hours: ${hours}`, '');

  out.push('## Services');
  for (const s of SERVICES) {
    const line = LLMS_SERVICE_LINES[s.slug];
    if (!line) throw new Error(`llms.txt: no approved line for service "${s.slug}" in data/llms-text.ts`);
    out.push(`${link(s.title, `/service/${s.slug}`)}: ${line}`);
  }
  out.push(`${link('Same-Day Cleaning', '/same-day-cleaning')}: ${LLMS_SAME_DAY_LINE}`, '');

  out.push('## Prices', ...LLMS_PRICE_LINES, '', LLMS_PRICE_NOTE, '');

  out.push('## Service Areas', '### Focus areas');
  const focus = new Set<string>(FOCUS_AREA_SLUGS);
  for (const slug of FOCUS_AREA_SLUGS) {
    const loc = LOCATIONS.find((l) => l.slug === slug);
    if (!loc) throw new Error(`llms.txt: focus area "${slug}" is not in LOCATIONS`);
    out.push(link(loc.name, `/location/${loc.slug}`));
  }
  const groups = new Map<string, string[]>();
  for (const loc of LOCATIONS) {
    if (focus.has(loc.slug)) continue;
    if (!groups.has(loc.type)) groups.set(loc.type, []);
    groups.get(loc.type)!.push(link(loc.name, `/location/${loc.slug}`));
  }
  for (const [type, items] of groups) out.push('', `### ${type}`, ...items);
  out.push('');

  out.push(
    '## Key Pages',
    link('Home', '/'),
    link('Book a Cleaning', '/booking'),
    link('About Us', '/about'),
    link('House Cleaning Overview', '/house-cleaning'),
    link('All Locations', '/locations'),
    link('Blog', '/blog'),
    link('FAQ', '/faq'),
    link('Policies', '/policies'),
    link('Same-Day Cleaning', '/same-day-cleaning'),
  );
  if (isRecentCleansPublic()) out.push(link('Recent Cleans', '/recent-cleans'));
  const cut = LLMS_SPECIALS_LINE.indexOf(': ');
  if (cut < 1) throw new Error('llms.txt: the Specials line has no "Name: description" form');
  out.push(`${link(LLMS_SPECIALS_LINE.slice(0, cut), '/specials')}: ${LLMS_SPECIALS_LINE.slice(cut + 2)}`, '');

  out.push('## Guides');
  const byCategory = new Map<string, string[]>();
  for (const p of BLOG_POSTS) {
    if (!byCategory.has(p.category)) byCategory.set(p.category, []);
    byCategory.get(p.category)!.push(link(p.title, `/blog/${p.slug}`));
  }
  let first = true;
  for (const [category, items] of byCategory) {
    if (!first) out.push('');
    first = false;
    out.push(`### ${category}`, ...items);
  }
  out.push('');

  out.push(
    '## Contact',
    `- Phone: ${PHONE_NUMBER}`,
    `- Website: ${base}`,
    `- Booking: ${base}/booking`,
    `- Hours: ${hours}`,
  );

  return out.join('\n').trimEnd() + '\n';
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
