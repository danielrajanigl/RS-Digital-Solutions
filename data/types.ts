// =============================================================================
// Programmatic SEO — TypeScript Interfaces
// =============================================================================

export interface City {
  slug: string;
  name: string;
  population: number;
  distanceKm: number;
  region: 'nord' | 'ost' | 'sued' | 'west';
  description: string;
  industries: string[];
  gastroHighlight: string;
  neighbors: string[];
  coordinates: { lat: number; lng: number };
}

export interface Service {
  slug: string;
  name: string;
  titleTemplate: string;
  h1: string;
  description: string;
  metaDescription: string;
  keywords: string[];
  icon: string;
  features: { title: string; description: string }[];
  process: { step: number; title: string; description: string }[];
  pricing: { tier: string; price: string; includes: string[] }[];
  faqs: FAQ[];
}

export interface Guide {
  slug: string;
  title: string;
  metaDescription: string;
  category:
    | 'gastro'
    | 'webdesign'
    | 'seo'
    | 'branding'
    | 'social-media'
    | 'ki'
    | 'marketing';
  keywords: string[];
  relatedServices: string[];
  sections: GuideSection[];
  faqs: FAQ[];
}

export interface GuideSection {
  h2: string;
  content: string;
  list?: string[];
  table?: { headers: string[]; rows: string[][] };
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface CityServiceContent {
  h1: string;
  intro: string;
  localFaqs: FAQ[];
}
