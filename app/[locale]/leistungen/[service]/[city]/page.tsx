// =============================================================================
// /leistungen/[service]/[city] — City-Specific Service Page (Server Component)
// =============================================================================

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ServiceHero } from '@/components/pages/ServiceHero';
import { PricingTable } from '@/components/pages/PricingTable';
import { ServiceFAQ } from '@/components/pages/ServiceFAQ';
import { RelatedCities } from '@/components/pages/RelatedCities';
import { GuideCTA } from '@/components/pages/GuideCTA';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  generateLocalBusinessJsonLd,
  generateFAQJsonLd,
  generateBreadcrumbJsonLd,
} from '@/lib/seo';
import { services } from '@/data/services';
import { cities, getCityBySlug } from '@/data/cities';
import { getCityServiceContent } from '@/data/city-service-content';
import { locales } from '@/lib/i18n';

import type { City, Service } from '@/data/types';

// ---------------------------------------------------------------------------
// Static Params — 7 services x 15 cities = 105 pages
// ---------------------------------------------------------------------------

const SERVICE_SLUGS = [
  'webdesign',
  'seo',
  'branding',
  'social-media',
  'marketing',
  'ki-loesungen',
  'gastronomie',
] as const;

export function generateStaticParams() {
  const params: { service: string; city: string }[] = [];

  for (const serviceSlug of SERVICE_SLUGS) {
    for (const city of cities) {
      params.push({ service: serviceSlug, city: city.slug });
    }
  }

  return params;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export async function generateMetadata({
  params,
}: {
  params: { locale: string; service: string; city: string };
}): Promise<Metadata> {
  const { locale, service: serviceSlug, city: citySlug } = params;
  const service = getServiceBySlug(serviceSlug);
  const city = getCityBySlug(citySlug);

  if (!service || !city) return {};

  const title = `${service.name} ${city.name} — Agentur aus Stuttgart | RS Creative`;
  const description = `${service.name} in ${city.name}: Professionelle Lösungen von RS Creative Webdesign. Lokale Betreuung, persönlicher Ansprechpartner, transparente Preise.`;
  const url = `https://rs-creative.de/leistungen/${service.slug}/${city.slug}`;

  return {
    title,
    description,
    openGraph: {
      type: 'website',
      locale: locale === 'de' ? 'de_DE' : 'en_US',
      url,
      siteName: 'RS Creative Webdesign',
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: url,
      languages: {
        'de': `https://rs-creative.de/leistungen/${service.slug}/${city.slug}`,
        'en': `https://rs-creative.de/en/leistungen/${service.slug}/${city.slug}`,
        'x-default': `https://rs-creative.de/leistungen/${service.slug}/${city.slug}`,
      },
    },
  };
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default async function CityServicePage({
  params,
}: {
  params: { locale: string; service: string; city: string };
}) {
  const { locale, service: serviceSlug, city: citySlug } = params;

  if (!locales.includes(locale as any)) notFound();

  const service = getServiceBySlug(serviceSlug);
  if (!service) notFound();

  const city = getCityBySlug(citySlug);
  if (!city) notFound();

  const content = getCityServiceContent(service.slug, city.slug);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Leistungen', href: '/leistungen' },
    { label: service.name, href: `/leistungen/${service.slug}` },
    { label: city.name, href: `/leistungen/${service.slug}/${city.slug}` },
  ];

  // Neighbor cities for RelatedCities
  const neighborCities = city.neighbors
    .map((slug) => getCityBySlug(slug))
    .filter((c): c is City => c !== undefined)
    .map((c) => ({ name: c.name, slug: c.slug, distance: c.distanceKm }));

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        {/* JSON-LD: ProfessionalService with city areaServed */}
        <JsonLd data={generateLocalBusinessJsonLd(service, city)} />
        {/* JSON-LD: FAQPage */}
        <JsonLd data={generateFAQJsonLd(content.localFaqs)} />
        {/* JSON-LD: BreadcrumbList */}
        <JsonLd data={generateBreadcrumbJsonLd(breadcrumbItems)} />

        {/* Hero */}
        <ServiceHero
          title={content.h1}
          subtitle={content.intro}
          tags={[city.name, service.name, ...service.keywords.slice(0, 3)]}
          breadcrumbItems={breadcrumbItems}
        />

        {/* City-specific intro */}
        <section className="section-py" style={{ background: 'var(--color-bg)' }}>
          <div className="container" style={{ maxWidth: '800px' }}>
            <h2
              className="font-display"
              style={{
                fontWeight: 300,
                fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                lineHeight: 1.15,
                color: 'var(--color-dark)',
                marginBottom: '1.5rem',
              }}
            >
              {service.name} für Unternehmen in {city.name}
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 0.9rem + 0.3vw, 1.125rem)',
                color: 'var(--color-text)',
                lineHeight: 1.8,
                marginBottom: '1.5rem',
              }}
            >
              {city.description}
            </p>
            <p
              style={{
                fontSize: 'clamp(1rem, 0.9rem + 0.3vw, 1.125rem)',
                color: 'var(--color-text)',
                lineHeight: 1.8,
              }}
            >
              Als Webagentur aus Stuttgart betreuen wir Unternehmen in {city.name}{' '}
              {city.distanceKm > 0
                ? `(nur ${city.distanceKm} km entfernt)`
                : ''}{' '}
              mit persönlicher Beratung vor Ort und professioneller Umsetzung
              im Bereich {service.name}.
            </p>
          </div>
        </section>

        {/* Pricing in city */}
        <section
          className="section-py"
          style={{ background: 'var(--color-frost)' }}
        >
          <div className="container">
            <h2
              className="font-display"
              style={{
                fontWeight: 300,
                fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                lineHeight: 1.15,
                color: 'var(--color-dark)',
                marginBottom: 'clamp(2rem, 4vw, 3rem)',
                textAlign: 'center',
              }}
            >
              Was kostet {service.name} in {city.name}?
            </h2>
          </div>
          <PricingTable tiers={service.pricing} />
        </section>

        {/* Local references (placeholder) */}
        <section className="section-py" style={{ background: 'var(--color-bg)' }}>
          <div className="container" style={{ maxWidth: '800px' }}>
            <h2
              className="font-display"
              style={{
                fontWeight: 300,
                fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                lineHeight: 1.15,
                color: 'var(--color-dark)',
                marginBottom: '1.5rem',
              }}
            >
              Referenzen aus {city.name} und Umgebung
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 0.9rem + 0.3vw, 1.125rem)',
                color: 'var(--color-text-muted)',
                lineHeight: 1.8,
              }}
            >
              Wir arbeiten bereits mit Unternehmen aus {city.name} und der
              Region Stuttgart zusammen. Sprechen Sie uns an — wir zeigen Ihnen
              gerne unsere Projekte aus den Branchen{' '}
              {city.industries.slice(0, 3).join(', ')}.
            </p>
          </div>
        </section>

        {/* City-specific FAQs */}
        <ServiceFAQ faqs={content.localFaqs} />

        {/* Related Cities */}
        <RelatedCities
          currentCity={city.name}
          cities={neighborCities}
          serviceSlug={service.slug}
        />

        {/* CTA */}
        <section
          className="section-py"
          style={{
            background:
              'linear-gradient(180deg, var(--color-ice) 0%, var(--color-frost) 100%)',
          }}
        >
          <div
            className="container"
            style={{
              textAlign: 'center',
              maxWidth: '700px',
            }}
          >
            <h2
              className="font-display"
              style={{
                fontWeight: 300,
                fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                lineHeight: 1.15,
                color: 'var(--color-dark)',
                marginBottom: '1rem',
              }}
            >
              Kostenloses Erstgespräch — wir kommen zu Ihnen nach {city.name}
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 0.9rem + 0.3vw, 1.125rem)',
                color: 'var(--color-text-muted)',
                lineHeight: 1.7,
                marginBottom: '2rem',
              }}
            >
              Lassen Sie uns gemeinsam herausfinden, wie wir Ihr Unternehmen in{' '}
              {city.name} digital nach vorne bringen. Unverbindlich und
              kostenlos.
            </p>
            <Link
              href="/#kontakt"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--color-blue)',
                color: '#ffffff',
                padding: '14px 32px',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'background 0.2s',
              }}
              className="hover:!bg-[var(--color-blue-dark)]"
            >
              Jetzt Erstgespräch vereinbaren
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
