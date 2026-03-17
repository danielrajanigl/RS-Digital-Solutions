// =============================================================================
// /leistungen — Services Overview Page (Server Component)
// =============================================================================

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ServiceGrid } from '@/components/pages/ServiceGrid';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { generateOrganizationJsonLd, generateBreadcrumbJsonLd } from '@/lib/seo';
import { services } from '@/data/services';
import { locales } from '@/lib/i18n';

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const { locale } = params;

  return {
    title: 'Unsere Leistungen | RS Creative Webdesign',
    description:
      'Webdesign, SEO, Branding, Social Media, Online-Marketing, KI-Lösungen und Gastronomie-Websites — alle digitalen Services von RS Creative Webdesign aus Stuttgart.',
    openGraph: {
      type: 'website',
      locale: locale === 'de' ? 'de_DE' : 'en_US',
      url: 'https://rs-creative.de/leistungen',
      siteName: 'RS Creative Webdesign',
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: 'https://rs-creative.de/leistungen',
      languages: {
        'de': 'https://rs-creative.de/leistungen',
        'en': 'https://rs-creative.de/en/leistungen',
        'x-default': 'https://rs-creative.de/leistungen',
      },
    },
  };
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default async function LeistungenPage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;

  if (!locales.includes(locale as any)) notFound();

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Leistungen', href: '/leistungen' },
  ];

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        {/* JSON-LD */}
        <JsonLd data={generateOrganizationJsonLd()} />

        {/* Hero */}
        <section
          className="relative overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, var(--color-ice) 0%, var(--color-frost) 50%, #ffffff 100%)',
            paddingTop: 'calc(var(--header-h) + clamp(2rem, 4vw, 4rem))',
            paddingBottom: 'clamp(3rem, 6vw, 6rem)',
          }}
        >
          <div className="container">
            <div style={{ marginBottom: '2rem' }}>
              <Breadcrumbs items={breadcrumbItems} />
            </div>

            <h1
              className="font-display"
              style={{
                fontWeight: 300,
                fontSize: 'clamp(2.4rem, 4.5vw, 4.5rem)',
                lineHeight: 1.1,
                color: 'var(--color-dark)',
                marginBottom: '1.5rem',
                maxWidth: '900px',
              }}
            >
              Digitale Lösungen für Ihr Unternehmen
            </h1>

            <p
              style={{
                fontSize: 'clamp(1rem, 0.9rem + 0.3vw, 1.125rem)',
                color: 'var(--color-text-muted)',
                lineHeight: 1.7,
                maxWidth: '600px',
              }}
            >
              Von der ersten Idee bis zur fertigen Umsetzung — wir begleiten Sie
              mit maßgeschneiderten digitalen Services. Entdecken Sie unser
              Leistungsportfolio und finden Sie die passende Lösung für Ihre
              Ziele.
            </p>
          </div>
        </section>

        {/* Service Grid */}
        <section className="section-py" style={{ background: 'var(--color-bg)' }}>
          <div className="container">
            <ServiceGrid services={services} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
