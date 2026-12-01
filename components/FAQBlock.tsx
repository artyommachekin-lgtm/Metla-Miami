import React from 'react';
import { HelpCircle } from 'lucide-react';
import type { FAQItem } from '@/components/FAQSchema';

interface FAQBlockProps {
  heading: string;
  faqs: FAQItem[];
  /** Outer spacing; defaults to the area pages' mb-12. */
  className?: string;
}

/**
 * Visible FAQ block (the design the area pages use). Pass the same array that feeds
 * <FAQSchema>, so the structured data and the visible questions cannot drift apart.
 */
const FAQBlock: React.FC<FAQBlockProps> = ({ heading, faqs, className = 'mb-12' }) => {
  if (faqs.length === 0) return null;
  return (
    <div className={className}>
      <h2 className="text-2xl font-serif font-bold text-slate-900 mb-6">
        {heading}
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-4 bg-slate-50">
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                <h3 className="font-bold text-slate-900">{faq.question}</h3>
              </div>
            </div>
            <div className="p-4">
              <p className="text-slate-600 text-sm">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQBlock;
