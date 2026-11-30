import Image from 'next/image';
import Link from 'next/link';
import { formatMonth, type RecentClean } from '@/data/recent-cleans';

// Server component: one job entry (photo, month, area, service, the owner's words).
// Every photo sits in a frame of one fixed shape (16:9) and is drawn with `fill`, so the
// site-wide `img[width][height] { height: auto }` rule cannot change its height: cards in a
// row line up whatever the shape of the file. `position` moves the crop when the middle cuts the subject.
export default function RecentCleanCard({ entry, linkArea = true }: { entry: RecentClean; linkArea?: boolean }) {
  const photos = entry.photos.slice(0, 2);
  const two = photos.length > 1;
  return (
    <article className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className={two ? 'grid grid-cols-2 gap-1' : ''}>
        {photos.map((p) => (
          <div key={p.src} className="relative aspect-[16/9] overflow-hidden bg-slate-100">
            <Image
              src={p.src}
              fill
              alt={p.alt}
              loading="lazy"
              sizes={two ? '(max-width: 768px) 50vw, 240px' : '(max-width: 768px) 100vw, 480px'}
              className="object-cover"
              style={p.position ? { objectPosition: p.position } : undefined}
            />
          </div>
        ))}
      </div>
      <div className="p-5">
        <p className="text-xs uppercase tracking-widest text-teal-700 font-semibold mb-2">
          {formatMonth(entry.month)} &middot;{' '}
          {entry.areaSlug && linkArea ? (
            <Link href={`/location/${entry.areaSlug}`} className="underline hover:text-teal-900">
              {entry.areaLabel}
            </Link>
          ) : (
            entry.areaLabel
          )}{' '}
          &middot;{' '}
          <Link href={`/service/${entry.serviceSlug}`} className="underline hover:text-teal-900">
            {entry.serviceLabel}
          </Link>
        </p>
        <div className="text-slate-700 leading-relaxed space-y-3">
          {entry.text.split('\n\n').map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
