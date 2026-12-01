import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGES } from '@/utils/seo';

// This page is a client component and cannot export metadata itself.
// Without this file it inherits the homepage's title and canonical from app/layout.tsx.
export const metadata: Metadata = {
  title: 'Same Day Cleaning Service Miami | Metla House Cleaning',
  description: 'Need a cleaner today in Miami? How same-day house cleaning works, what it covers and how to get on the schedule. Subject to availability.',
  alternates: { canonical: '/same-day-cleaning' },
  openGraph: { type: 'website', images: DEFAULT_OG_IMAGES, title: 'Same Day Cleaning Service Miami | Metla House Cleaning', url: '/same-day-cleaning' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
