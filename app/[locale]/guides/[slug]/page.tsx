// =============================================================================
// /guides/[slug] — Individual Guide Page (Server Component)
// =============================================================================

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { GuideContent } from '@/components/pages/GuideContent';
import { ServiceFAQ } from '@/components/pages/ServiceFAQ';
import { GuideCTA } from '@/components/pages/GuideCTA';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { generateFAQJsonLd, generateBreadcrumbJsonLd } from '@/lib/seo';
import { guides, getGuideBySlug, getGuidesByCategory } from '@/data/guides';
import { locales } from '@/lib/i18n';

import type { Guide } from '@/data/types';

// ---------------------------------------------------------------------------
// Category labels (German UI)
// ---------------------------------------------------------------------------

const CATEGORY_LABELS: Record<string, string> = {
  gastro: 'Gastronomie',
  webdesign: 'Webdesign',
  seo: 'SEO',
  branding: 'Branding',
  'social-media': 'Social Media',
  ki: 'KI & Digitalisierung',
  marketing: 'Marketing',
};

// ---------------------------------------------------------------------------
// Static Params
// ---------------------------------------------------------------------------

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const { locale, slug } = params;
  const guide = getGuideBySlug(slug);

  if (!guide) return {};

  const url = `https://rs-creative.de/guides/${guide.slug}`;

  return {
    title: `${guide.title} | RS Creative Webdesign`,
    description: guide.metaDescription,
    openGraph: {
      type: 'article',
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
        'de': `https://rs-creative.de/guides/${guide.slug}`,
        'en': `https://rs-creative.de/en/guides/${guide.slug}`,
        'x-default': `https://rs-creative.de/guides/${guide.slug}`,
      },
    },
  };
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default async function GuidePage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const { locale, slug } = params;

  if (!locales.includes(locale as any)) notFound();

  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Guides', href: '/guides' },
    { label: guide.title, href: `/guides/${guide.slug}` },
  ];

  // Related guides: same category, exclude current, limit to 3
  const relatedGuides = getGuidesByCategory(guide.category)
    .filter((g) => g.slug !== guide.slug)
    .slice(0, 3);

  // CTA link to first related service
  const ctaServiceSlug = guide.relatedServices[0] || 'webdesign';

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        {/* JSON-LD: FAQPage */}
        <JsonLd data={generateFAQJsonLd(guide.faqs)} />
        {/* JSON-LD: BreadcrumbList */}
        <JsonLd data={generateBreadcrumbJsonLd(breadcrumbItems)} />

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

            {/* Category Badge */}
            <span
              className="font-body"
              style={{
                display: 'inline-block',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-blue)',
                background: 'var(--color-ice)',
                padding: '5px 12px',
                borderRadius: '4px',
                marginBottom: '1.25rem',
              }}
            >
              {CATEGORY_LABELS[guide.category] || guide.category}
            </span>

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
              {guide.title}
            </h1>

            <p
              style={{
                fontSize: 'clamp(1rem, 0.9rem + 0.3vw, 1.125rem)',
                color: 'var(--color-text-muted)',
                lineHeight: 1.7,
                maxWidth: '600px',
              }}
            >
              {guide.metaDescription}
            </p>
          </div>
        </section>

        {/* Guide Content Sections */}
        <GuideContent sections={guide.sections} />

        {/* FAQ */}
        <ServiceFAQ faqs={guide.faqs} />

        {/* CTA */}
        <GuideCTA
          title="Bereit für den nächsten Schritt?"
          description="Lassen Sie uns gemeinsam Ihr Projekt umsetzen. Wir beraten Sie gerne unverbindlich und finden die passende Lösung."
          buttonText="Jetzt Kontakt aufnehmen"
          buttonHref={`/leistungen/${ctaServiceSlug}`}
        />

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="section-py" style={{ background: 'var(--color-frost)' }}>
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
                Weitere Ratgeber
              </h2>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(1, 1fr)',
                  gap: 'clamp(1.25rem, 2vw, 1.75rem)',
                }}
                className="sm:!grid-cols-2 lg:!grid-cols-3"
              >
                {relatedGuides.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/guides/${related.slug}`}
                    className="group block h-full hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(126,180,226,0.15)] hover:border-[var(--color-blue)]"
                    style={{
                      padding: 'clamp(1.5rem, 2.5vw, 2rem)',
                      background: 'var(--color-surface)',
                      borderRadius: '12px',
                      border: '1px solid var(--color-border)',
                      transition:
                        'border-color var(--dur-base) var(--ease-smooth), box-shadow var(--dur-base) var(--ease-smooth), transform var(--dur-base) var(--ease-smooth)',
                      display: 'flex',
                      flexDirection: 'column',
                      textDecoration: 'none',
                    }}
                  >
                    {/* Category Badge */}
                    <span
                      className="font-body"
                      style={{
                        display: 'inline-block',
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'var(--color-blue)',
                        background: 'var(--color-ice)',
                        padding: '4px 10px',
                        borderRadius: '4px',
                        marginBottom: '16px',
                        alignSelf: 'flex-start',
                      }}
                    >
                      {CATEGORY_LABELS[related.category] || related.category}
                    </span>

                    {/* Title */}
                    <h3
                      className="font-display"
                      style={{
                        fontSize: '20px',
                        fontWeight: 400,
                        color: 'var(--color-dark)',
                        marginBottom: '10px',
                        lineHeight: 1.3,
                      }}
                    >
                      {related.title}
                    </h3>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: '14px',
                        color: 'var(--color-text-muted)',
                        lineHeight: 1.7,
                        margin: 0,
                        flex: 1,
                      }}
                    >
                      {related.metaDescription}
                    </p>

                    {/* Link hint */}
                    <span
                      style={{
                        display: 'inline-block',
                        marginTop: '16px',
                        fontSize: '14px',
                        color: 'var(--color-blue)',
                        fontWeight: 500,
                      }}
                    >
                      Weiterlesen &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
