export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  /** Opening line under the H1 on the service's own page; falls back to shortDescription. */
  heroIntro?: string;
  fullDescription: string;
  iconName: string;  // Changed from icon: LucideIcon to string
  benefits: string[];
  slug: string;
  checklist?: Record<string, string[]>;
  focusPoints?: {
    title: string;
    description: string;
    iconName?: string;  // Changed from icon to iconName
  }[];
  suitability?: {
    title?: string;
    text: string;
    points: string[];
    footer: string;
  };
}

export interface Location {
  name: string;
  slug: string;
  description: string;
  detailedContent: string;
  keywords: string[];
  type: 'Gold Coast' | 'Suburban' | 'Urban Core';
  popularServiceIds?: string[];
  // Enhanced content fields
  tagline?: string;
  housingTypes?: string[];
  landmarks?: string[];
  neighborhoods?: string[];
  cleaningChallenges?: {
    title: string;
    description: string;
  }[];
  propertyManagerContent?: string;
  zipCodes?: string[];
  /** Neighbouring areas listed under "We Also Serve Nearby Areas" (pages without it keep the default list). */
  nearbySlugs?: string[];
  /** Page-own questions, shown after the three shared questions (same array feeds the visible block and the FAQ data). */
  extraFaqs?: { question: string; answer: string }[];
}

export interface Testimonial {
  name: string;
  location: string;
  text: string;
  rating: number;
}