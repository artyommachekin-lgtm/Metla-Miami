'use client';

// Counts taps on phone links (order SITE-SIGNALS-2). One click listener on the document: when a click lands
// inside a link whose href starts with "tel:", it sends the "Phone tap" event with the page path and the last
// four digits of the number. It never prevents or changes the click, and it renders nothing.

import { useEffect } from 'react';
import { track } from '@vercel/analytics';

export default function AnalyticsEvents() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const href = target.closest('a')?.getAttribute('href') ?? '';
      if (!href.startsWith('tel:')) return;
      const digits = href.replace(/\D/g, '');
      track('Phone tap', { page: window.location.pathname, line: digits.slice(-4) });
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
