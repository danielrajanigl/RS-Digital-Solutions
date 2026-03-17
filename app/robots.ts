// =============================================================================
// Robots.txt — Next.js MetadataRoute
// =============================================================================

import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: '/api/',
      },
    ],
    sitemap: 'https://rs-creative.de/sitemap.xml',
  };
}
