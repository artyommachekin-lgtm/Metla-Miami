import Link from 'next/link';
import RecentCleanCard from './RecentCleanCard';
import { getRecentCleansForService } from '@/data/recent-cleans';

// Heading per service page. Custom jobs get no block.
const HEADINGS: Record<string, string> = {
  'standard-cleaning': 'Recent standard cleans across South Florida',
  'deep-cleaning-miami': 'Recent deep cleans across South Florida',
  'move-in-out-cleaning': 'Recent move-in and move-out cleans across South Florida',
  'vacation-rental-cleaning-airbnb': 'Recent vacation rental cleans across South Florida',
  'post-construction-cleaning-miami': 'Recent post-construction cleans across South Florida',
};

// Server component for a service page: up to four approved entries of that service, from
// different areas where possible, each card linking to its area page. Renders nothing when the
// service has no approved entries or the /recent-cleans page is not public (under 8 approved).
export default function RecentCleansServiceBlock({ serviceSlug }: { serviceSlug: string }) {
  const heading = HEADINGS[serviceSlug];
  if (!heading) return null;
  const entries = getRecentCleansForService(serviceSlug, 4);
  if (entries.length === 0) return null;
  return (
    <section className="mt-12 pt-12 border-t border-slate-200" aria-labelledby="recent-cleans-service-heading">
      <h2 id="recent-cleans-service-heading" className="text-2xl font-serif font-bold text-slate-900 mb-6 text-center">
        {heading}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {entries.map((e) => (
          <RecentCleanCard key={e.id} entry={e} linkArea />
        ))}
      </div>
      <p className="text-center mt-8">
        <Link href="/recent-cleans" className="text-teal-700 font-semibold underline hover:text-teal-900">
          See all recent cleans across South Florida
        </Link>
      </p>
    </section>
  );
}
