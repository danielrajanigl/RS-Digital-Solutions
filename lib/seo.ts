// =============================================================================
// SEO — JSON-LD Structured Data Generators
// =============================================================================

import type { FAQ, Service } from '@/data/types';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const BUSINESS = {
  name: 'RS Creative Webdesign',
  url: 'https://rs-creative.de',
  telephone: '', // Add when available
  email: '', // Add when available
  address: {
    '@type': 'PostalAddress' as const,
    addressLocality: 'Stuttgart',
    addressRegion: 'Baden-Württemberg',
    addressCountry: 'DE',
  },
  geo: {
    '@type': 'GeoCoordinates' as const,
    latitude: 48.7758,
    longitude: 9.1829,
  },
  priceRange: '$$',
  areaServed: {
    '@type': 'GeoCircle' as const,
    geoMidpoint: {
      '@type': 'GeoCoordinates' as const,
      latitude: 48.7758,
      longitude: 9.1829,
    },
    geoRadius: '40000', // 40 km in meters
  },
} as const;

// ---------------------------------------------------------------------------
// generateLocalBusinessJsonLd
// ---------------------------------------------------------------------------

export function generateLocalBusinessJsonLd(
  service: { name: string; slug: string },
  city: { name: string; coordinates: { lat: number; lng: number } },
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${BUSINESS.name} — ${service.name} ${city.name}`,
    url: `${BUSINESS.url}/leistungen/${service.slug}/${city.name.toLowerCase()}/`,
    image: `${BUSINESS.url}/og/${service.slug}.jpg`,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    address: {
      ...BUSINESS.address,
      addressLocality: city.name,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: city.coordinates.lat,
      longitude: city.coordinates.lng,
    },
    priceRange: BUSINESS.priceRange,
    areaServed: {
      '@type': 'City',
      name: city.name,
    },
    parentOrganization: {
      '@type': 'Organization',
      name: BUSINESS.name,
      url: BUSINESS.url,
    },
  };
}

// ---------------------------------------------------------------------------
// generateFAQJsonLd
// ---------------------------------------------------------------------------

export function generateFAQJsonLd(faqs: FAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

// ---------------------------------------------------------------------------
// generateBreadcrumbJsonLd
// ---------------------------------------------------------------------------

export function generateBreadcrumbJsonLd(
  items: { label: string; href: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: `${BUSINESS.url}${item.href}`,
    })),
  };
}

// ---------------------------------------------------------------------------
// generateHowToJsonLd
// ---------------------------------------------------------------------------

export function generateHowToJsonLd(
  title: string,
  steps: { title: string; description: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: title,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
    })),
  };
}

// ---------------------------------------------------------------------------
// generateServiceJsonLd
// ---------------------------------------------------------------------------

export function generateServiceJsonLd(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: BUSINESS.name,
      url: BUSINESS.url,
    },
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: BUSINESS.geo.latitude,
        longitude: BUSINESS.geo.longitude,
      },
      geoRadius: '40000',
    },
    serviceType: service.name,
    url: `${BUSINESS.url}/leistungen/${service.slug}/`,
  };
}

// ---------------------------------------------------------------------------
// generateOrganizationJsonLd
// ---------------------------------------------------------------------------

export function generateOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BUSINESS.name,
    url: BUSINESS.url,
    logo: `${BUSINESS.url}/logo.svg`,
    address: BUSINESS.address,
    geo: BUSINESS.geo,
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: BUSINESS.geo.latitude,
        longitude: BUSINESS.geo.longitude,
      },
      geoRadius: '40000',
    },
    priceRange: BUSINESS.priceRange,
    sameAs: [
      // Add social media URLs when available
    ],
  };
}
