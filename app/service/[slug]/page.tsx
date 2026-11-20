import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERVICES, COMPANY_NAME } from '@/constants';
import ServicePageContent from './ServicePageContent';
import { DEFAULT_OG_IMAGES } from '@/utils/seo';

const SERVICE_META_DESCRIPTIONS: Record<string, string> = {
  'standard-cleaning': 'Weekly or bi-weekly house cleaning in Miami: dusting, floors, bathrooms and kitchen on a 50-point checklist. Licensed, bonded and insured.',
  'deep-cleaning-miami': 'Deep cleaning in Miami, Brickell and Coral Gables: baseboards, ceiling fans, blinds, cabinet fronts and bathrooms. Inside the oven and fridge as add-ons.',
  'post-construction-cleaning-miami': 'Post-construction cleaning in Miami: fine dust removal, interior windows and cabinet detailing after a renovation, with methods safe for new finishes.',
  'vacation-rental-cleaning-airbnb': 'Airbnb and vacation rental turnovers in Miami: same-day turnovers, fresh linens, restocked bathrooms and damage reporting between stays.',
  'move-in-out-cleaning': 'Move-in and move-out cleaning in Miami: inside cabinets, fridge and oven, interior windows and sanitizing, designed to meet property-manager standards.',
};

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find(s => s.slug === slug);
  if (!service) return {};
  const title = `${service.title} Miami | ${COMPANY_NAME}`;
  const description = SERVICE_META_DESCRIPTIONS[service.slug] || service.shortDescription;
  return {
    title, description,
    alternates: { canonical: `/service/${slug}` },
    openGraph: { images: DEFAULT_OG_IMAGES, title, description, url: `/service/${slug}` },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function ServiceRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find(s => s.slug === slug);
  if (!service) notFound();
  return <ServicePageContent slug={slug} />;
}
