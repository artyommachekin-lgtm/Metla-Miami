import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import RecentCleanCard from '@/components/RecentCleanCard';
import { getApprovedRecentCleans, isRecentCleansPublic, type RecentClean } from '@/data/recent-cleans';
import { DEFAULT_OG_IMAGES } from '@/utils/seo';
import { FOCUS_AREA_SLUGS } from '@/constants';

const pageTitle = 'Recent Cleans in South Florida | Metla House Cleaning Miami';
const pageDescription =
  "Examples of Metla's work from Pembroke Pines to Doral: standard, deep, move-out, turnover and post-construction cleans. Licensed, bonded and insured.";

export function generateMetadata(): Metadata {
  if (!isRecentCleansPublic()) return { robots: { index: false } };
  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: '/recent-cleans' },
    openGraph: { type: 'website', images: DEFAULT_OG_IMAGES, title: pageTitle, description: pageDescription, url: '/recent-cleans' },
    twitter: { card: 'summary_large_image', title: pageTitle, description: pageDescription },
  };
}

// Groups by area, in the focus-area order of LOCATIONS-PLAN.md (other labels last).
function groupByArea(entries: RecentClean[]) {
  const groups: { label: string; slug?: string; entries: RecentClean[] }[] = [];
  for (const e of entries) {
    let g = groups.find((x) => x.label === e.areaLabel);
    if (!g) {
      g = { label: e.areaLabel, slug: e.areaSlug, entries: [] };
      groups.push(g);
    }
    g.entries.push(e);
  }
  const rank = (slug?: string) => {
    const i = (FOCUS_AREA_SLUGS as readonly string[]).indexOf(slug ?? '');
    return i === -1 ? FOCUS_AREA_SLUGS.length : i;
  };
  return groups.sort((a, b) => rank(a.slug) - rank(b.slug));
}

export default function RecentCleansPage() {
  // Safety switch: below 8 approved entries the page does not exist.
  if (!isRecentCleansPublic()) notFound();
  const groups = groupByArea(getApprovedRecentCleans());

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Recent Cleans in South Florida</h1>
          <p className="text-lg text-slate-300">Our work across nine South Florida cities, from Pembroke Pines to Doral.</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl text-slate-700 leading-relaxed space-y-4">
          <p>
            Every photo on this page is a real after-photo from a Metla clean, taken by our technicians when the work was
            finished, and each one goes up only after the owner of Metla House Cleaning has looked at the photo and the
            words. Nothing comes from a stock library. You will see whole rooms rather than close-ups, because that is how
            a home actually feels when you walk back in.
          </p>
          <p>
            We clean in every one of the cities below, so the photos serve as examples of our work on the pages that need
            them. The words under each photo say which service it shows and where we offer it; they are not a description
            of the home in the picture, and we never name the client, the cleaner, the street or the building. The entries
            cover <Link href="/service/standard-cleaning" className="text-teal-700 underline">standard cleaning</Link>,{' '}
            <Link href="/service/deep-cleaning-miami" className="text-teal-700 underline">deep cleaning</Link>,{' '}
            <Link href="/service/move-in-out-cleaning" className="text-teal-700 underline">move-in and move-out cleaning</Link>,{' '}
            <Link href="/service/vacation-rental-cleaning-airbnb" className="text-teal-700 underline">vacation rental turnovers</Link>{' '}
            and <Link href="/service/post-construction-cleaning-miami" className="text-teal-700 underline">post-construction cleaning</Link>.
            Browse every area we serve on our{' '}
            <Link href="/locations" className="text-teal-700 underline">South Florida service areas</Link> page.
          </p>
          <p>
            New entries are added month by month as the owner approves them, and each one also appears on its city&apos;s
            page under &ldquo;Recent cleans&rdquo;, so you can see examples of our work close to home.
          </p>
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.label} className="pb-12">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-6">
              {g.slug ? (
                <Link href={`/location/${g.slug}`} className="hover:text-teal-700">House cleaning in {g.label}</Link>
              ) : (
                <>{g.label}</>
              )}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {g.entries.map((e) => (
                <RecentCleanCard key={e.id} entry={e} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 bg-teal-700 text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-serif font-bold mb-4">Want your home to feel like this?</h2>
          <p className="text-teal-100 mb-8">Request a quote online in about a minute.</p>
          <Link href="/booking" className="inline-block bg-white text-teal-900 px-8 py-4 rounded-sm font-bold hover:bg-slate-100">
            Book a cleaning
          </Link>
        </div>
      </section>
    </div>
  );
}
