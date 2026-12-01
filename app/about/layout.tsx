import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGES } from '@/utils/seo';

// This page is a client component and cannot export metadata itself.
// Without this file it inherits the homepage's title and canonical from app/layout.tsx.
export const metadata: Metadata = {
  title: 'About Us | Metla House Cleaning Miami',
  description: 'How Metla House Cleaning came to Miami: the 50-point checklist from our San Diego team, cleaners chosen 1 in 50, and service built for South Florida homes.',
  alternates: { canonical: '/about' },
  openGraph: { type: 'website', images: DEFAULT_OG_IMAGES, title: 'About Us | Metla House Cleaning Miami', url: '/about' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
