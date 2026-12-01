import type { Metadata } from 'next';
import BookingContent from './BookingContent';
import { DEFAULT_OG_IMAGES } from '@/utils/seo';

const pageTitle = 'Request a Quote | Metla House Cleaning Miami';
const pageDescription = 'Request a free quote for professional house cleaning in Miami. The form takes 60 seconds and we call you back with your price.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: '/booking' },
  openGraph: { type: 'website', images: DEFAULT_OG_IMAGES, title: pageTitle, description: pageDescription, url: '/booking' },
  twitter: { card: 'summary_large_image', title: pageTitle, description: pageDescription },
};

export default function BookingPage() {
  return <BookingContent />;
}
