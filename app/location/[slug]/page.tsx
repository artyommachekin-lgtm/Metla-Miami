import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCATIONS, COMPANY_NAME } from '@/constants';
import LocationPageContent from './LocationPageContent';
import { DEFAULT_OG_IMAGES, fitTitle } from '@/utils/seo';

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
  const description = [
    `House cleaning in ${location.name}: ${summary} Licensed, bonded and insured.`,
    `House cleaning in ${location.name}: ${summary}`,
  ].find((d) => d.length <= 155) ?? location.description;
  return {
    title, description,
    alternates: { canonical: `/location/${slug}` },
    openGraph: { images: DEFAULT_OG_IMAGES, title, description, url: `/location/${slug}` },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function LocationRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = LOCATIONS.find(l => l.slug === slug);
  if (!location) notFound();
  return <LocationPageContent slug={slug} />;
}
