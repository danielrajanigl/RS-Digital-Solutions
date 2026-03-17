// =============================================================================
// Dynamic Sitemap — Next.js MetadataRoute
// =============================================================================

import type { MetadataRoute } from 'next';
import { cities } from '@/data/cities';
import { services } from '@/data/services';
import { guides } from '@/data/guides';

const BASE_URL = 'https://rs-creative.de';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // ── Homepage ──────────────────────────────────────────────────────────
  const homepage: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ];

  // ── Pillar pages (service overview + individual services) ─────────────
  const pillarPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/leistungen`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...services.map((service) => ({
      url: `${BASE_URL}/leistungen/${service.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
  ];

  // ── City × Service pages ──────────────────────────────────────────────
  const cityServicePages: MetadataRoute.Sitemap = services.flatMap((service) =>
    cities.map((city) => ({
      url: `${BASE_URL}/leistungen/${service.slug}/${city.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  );

  // ── Guides overview ───────────────────────────────────────────────────
  const guidesOverview: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/guides`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];

  // ── Individual guide pages ────────────────────────────────────────────
  const guidePages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${BASE_URL}/guides/${guide.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    ...homepage,
    ...pillarPages,
    ...cityServicePages,
    ...guidesOverview,
    ...guidePages,
  ];
}
