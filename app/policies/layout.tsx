import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGES } from '@/utils/seo';

// This page is a client component and cannot export metadata itself.
// Without this file it inherits the homepage's title and canonical from app/layout.tsx.
export const metadata: Metadata = {
  title: 'Company Policies | Metla House Cleaning Miami',
  description: 'Metla\'s booking, cancellation, payment and 24-hour satisfaction commitment policies for house cleaning in Miami, explained plainly.',
  alternates: { canonical: '/policies' },
  openGraph: { type: 'website', images: DEFAULT_OG_IMAGES, title: 'Company Policies | Metla House Cleaning Miami', url: '/policies' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
