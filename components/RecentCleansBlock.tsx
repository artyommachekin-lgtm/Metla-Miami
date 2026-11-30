import Link from 'next/link';
import RecentCleanCard from './RecentCleanCard';
import { getRecentCleansForArea } from '@/data/recent-cleans';

// Server component for a focus-area page: renders nothing unless the area has
// approved entries AND the /recent-cleans page is public (8+ approved entries).
export default function RecentCleansBlock({ areaSlug, areaName }: { areaSlug: string; areaName: string }) {
  const entries = getRecentCleansForArea(areaSlug, 3); // two or three per focus page
  if (entries.length === 0) return null;
  return (
    <section className="py-12 bg-slate-50 border-t border-slate-100" aria-labelledby="recent-cleans-heading">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 id="recent-cleans-heading" className="text-2xl font-serif font-bold text-slate-900 mb-6 text-center">
            Recent cleans in {areaName}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {entries.map((e) => (
              <RecentCleanCard key={e.id} entry={e} linkArea={false} />
            ))}
          </div>
          <p className="text-center mt-8">
            <Link href="/recent-cleans" className="text-teal-700 font-semibold underline hover:text-teal-900">
              See all recent cleans across South Florida
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
