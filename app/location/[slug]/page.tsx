import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCATIONS, COMPANY_NAME, FOCUS_AREA_SLUGS } from '@/constants';
import LocationPageContent from './LocationPageContent';
import RecentCleansBlock from '@/components/RecentCleansBlock';
import { DEFAULT_OG_IMAGES, fitTitle } from '@/utils/seo';

// Area pages whose description states the price ranges (add a slug here in a later round)
const PRICE_DESCRIPTION_SLUGS = ['davie', 'pembroke-pines', 'weston'];

export function generateStaticParams() {
  return LOCATIONS.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const location = LOCATIONS.find(l => l.slug === slug);
  if (!location) return {};
  const title = fitTitle(
    `Top-Rated House Cleaning in ${location.name}, FL | Metla`,
    `Top-Rated House Cleaning in ${location.name} | Metla`,
  );
  const summary = location.description.charAt(0).toLowerCase() + location.description.slice(1);
  const description = PRICE_DESCRIPTION_SLUGS.includes(slug)
    ? `House cleaning in ${location.name}, FL: standard $120-$300, deep $200-$500, priced by the job. Licensed, bonded and insured.`
    : [
      `House cleaning in ${location.name}: ${summary} Licensed, bonded and insured.`,
      `House cleaning in ${location.name}: ${summary}`,
    ].find((d) => d.length <= 155) ?? location.description;
  return {
    title, description,
    alternates: { canonical: `/location/${slug}` },
    openGraph: { type: 'website', images: DEFAULT_OG_IMAGES, title, description, url: `/location/${slug}` },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function LocationRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = LOCATIONS.find(l => l.slug === slug);
  if (!location) notFound();
  // Recent Cleans block on the nine focus-area pages only
  const isFocus = (FOCUS_AREA_SLUGS as readonly string[]).includes(slug);
  return (
    <LocationPageContent
      slug={slug}
      recentCleans={isFocus ? <RecentCleansBlock areaSlug={slug} areaName={location!.name} /> : null}
    />
  );
}
