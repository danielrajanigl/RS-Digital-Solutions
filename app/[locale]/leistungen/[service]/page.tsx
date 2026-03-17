// =============================================================================
// /leistungen/[service] — Service Pillar Page (Server Component)
// =============================================================================

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ServiceHero } from '@/components/pages/ServiceHero';
import { PricingTable } from '@/components/pages/PricingTable';
import { ProcessSteps } from '@/components/pages/ProcessSteps';
import { ServiceFAQ } from '@/components/pages/ServiceFAQ';
import { GuideCTA } from '@/components/pages/GuideCTA';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  generateServiceJsonLd,
  generateFAQJsonLd,
  generateBreadcrumbJsonLd,
} from '@/lib/seo';
import { services } from '@/data/services';
import { cities } from '@/data/cities';
import { locales } from '@/lib/i18n';

import type { Service } from '@/data/types';

// ---------------------------------------------------------------------------
// Static Params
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
  return SERVICE_SLUGS.map((service) => ({ service }));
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
  params: { locale: string; service: string };
}): Promise<Metadata> {
  const { locale, service: serviceSlug } = params;
  const service = getServiceBySlug(serviceSlug);

  if (!service) return {};

  const url = `https://rs-creative.de/leistungen/${service.slug}`;

  return {
    title: `${service.name} | RS Creative Webdesign`,
    description: service.metaDescription,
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
        'de': `https://rs-creative.de/leistungen/${service.slug}`,
        'en': `https://rs-creative.de/en/leistungen/${service.slug}`,
        'x-default': `https://rs-creative.de/leistungen/${service.slug}`,
      },
    },
  };
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default async function ServicePage({
  params,
}: {
  params: { locale: string; service: string };
}) {
  const { locale, service: serviceSlug } = params;

  if (!locales.includes(locale as any)) notFound();

  const service = getServiceBySlug(serviceSlug);
  if (!service) notFound();

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Leistungen', href: '/leistungen' },
    { label: service.name, href: `/leistungen/${service.slug}` },
  ];

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        {/* JSON-LD: ProfessionalService */}
        <JsonLd data={generateServiceJsonLd(service)} />
        {/* JSON-LD: FAQPage */}
        <JsonLd data={generateFAQJsonLd(service.faqs)} />
        {/* JSON-LD: BreadcrumbList */}
        <JsonLd data={generateBreadcrumbJsonLd(breadcrumbItems)} />

        {/* Hero */}
        <ServiceHero
          title={service.h1}
          subtitle={service.description}
          tags={service.keywords.slice(0, 5)}
          breadcrumbItems={breadcrumbItems}
        />

        {/* Features */}
        <section className="section-py" style={{ background: 'var(--color-bg)' }}>
          <div className="container">
            <h2
              className="font-display"
              style={{
                fontWeight: 300,
                fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                lineHeight: 1.15,
                color: 'var(--color-dark)',
                marginBottom: 'clamp(2rem, 4vw, 3rem)',
              }}
            >
              Was wir für Sie tun
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(1, 1fr)',
                gap: 'clamp(1.25rem, 2vw, 2rem)',
              }}
              className="sm:!grid-cols-2 lg:!grid-cols-3"
            >
              {service.features.map((feature) => (
                <div
                  key={feature.title}
                  style={{
                    background: 'var(--color-surface)',
                    borderRadius: '12px',
                    padding: 'clamp(1.25rem, 2.5vw, 2rem)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <h3
                    className="font-display"
                    style={{
                      fontSize: '18px',
                      fontWeight: 400,
                      color: 'var(--color-dark)',
                      marginBottom: '8px',
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '14px',
                      color: 'var(--color-text-muted)',
                      lineHeight: 1.7,
                    }}
                  >
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <ProcessSteps steps={service.process} />

        {/* Pricing */}
        <PricingTable tiers={service.pricing} />

        {/* FAQ */}
        <ServiceFAQ faqs={service.faqs} />

        {/* City Links: "In Ihrer Stadt" */}
        <section className="section-py" style={{ background: 'var(--color-frost)' }}>
          <div className="container">
            <h2
              className="font-display"
              style={{
                fontWeight: 300,
                fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                lineHeight: 1.15,
                color: 'var(--color-dark)',
                marginBottom: '0.75rem',
              }}
            >
              {service.name} in Ihrer Stadt
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 0.9rem + 0.3vw, 1.125rem)',
                color: 'var(--color-text-muted)',
                lineHeight: 1.7,
                maxWidth: '600px',
                marginBottom: 'clamp(2rem, 4vw, 3rem)',
              }}
            >
              Wir betreuen Unternehmen im gesamten Großraum Stuttgart. Finden Sie
              Informationen zu {service.name} in Ihrer Stadt.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px',
              }}
              className="sm:!grid-cols-3 lg:!grid-cols-5"
            >
              {cities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/leistungen/${service.slug}/${city.slug}`}
                  style={{
                    display: 'block',
                    background: 'var(--color-surface)',
                    borderRadius: '8px',
                    padding: '14px 18px',
                    fontSize: '14px',
                    fontWeight: 500,
                    color: 'var(--color-dark)',
                    textDecoration: 'none',
                    border: '1px solid var(--color-border)',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                  }}
                  className="hover:!border-[var(--color-blue)] hover:shadow-sm"
                >
                  {city.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <GuideCTA
          title="Bereit für den nächsten Schritt?"
          description="Lassen Sie uns gemeinsam Ihre digitale Präsenz auf das nächste Level bringen. Unverbindliches Erstgespräch — kostenlos."
          buttonText="Kostenloses Erstgespräch vereinbaren"
          buttonHref="#contact"
        />
      </main>
      <Footer />
    </>
  );
}
