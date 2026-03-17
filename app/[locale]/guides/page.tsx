// =============================================================================
// /guides — Guides Overview Page (Server Component)
// =============================================================================

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { generateOrganizationJsonLd } from '@/lib/seo';
import { guides } from '@/data/guides';
import { locales } from '@/lib/i18n';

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

const CATEGORY_ORDER = [
  'gastro',
  'webdesign',
  'seo',
  'branding',
  'social-media',
  'ki',
  'marketing',
] as const;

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
    title: 'Guides & Ratgeber | RS Creative Webdesign',
    description:
      'Praxiswissen für Ihr digitales Business — Ratgeber zu Webdesign, SEO, Branding, Social Media, Gastronomie-Websites, KI-Lösungen und Online-Marketing.',
    openGraph: {
      type: 'website',
      locale: locale === 'de' ? 'de_DE' : 'en_US',
      url: 'https://rs-creative.de/guides',
      siteName: 'RS Creative Webdesign',
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: 'https://rs-creative.de/guides',
      languages: {
        'de': 'https://rs-creative.de/guides',
        'en': 'https://rs-creative.de/en/guides',
        'x-default': 'https://rs-creative.de/guides',
      },
    },
  };
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default async function GuidesPage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;

  if (!locales.includes(locale as any)) notFound();

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Guides', href: '/guides' },
  ];

  // Group guides by category
  const groupedGuides = CATEGORY_ORDER.reduce(
    (acc, category) => {
      const categoryGuides = guides.filter((g) => g.category === category);
      if (categoryGuides.length > 0) {
        acc.push({ category, guides: categoryGuides });
      }
      return acc;
    },
    [] as { category: string; guides: typeof guides }[],
  );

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
              Guides &amp; Ratgeber
            </h1>

            <p
              style={{
                fontSize: 'clamp(1rem, 0.9rem + 0.3vw, 1.125rem)',
                color: 'var(--color-text-muted)',
                lineHeight: 1.7,
                maxWidth: '600px',
              }}
            >
              Praxiswissen für Ihr digitales Business — fundierte Ratgeber zu
              Webdesign, SEO, Branding und mehr. Damit Sie die besten
              Entscheidungen für Ihr Unternehmen treffen.
            </p>
          </div>
        </section>

        {/* Guide Categories */}
        {groupedGuides.map(({ category, guides: categoryGuides }) => (
          <section
            key={category}
            className="section-py"
            style={{
              background: 'var(--color-bg)',
              borderBottom: '1px solid var(--color-border)',
            }}
          >
            <div className="container">
              {/* Category Header */}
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
                {CATEGORY_LABELS[category] || category}
              </h2>

              {/* Guide Cards Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(1, 1fr)',
                  gap: 'clamp(1.25rem, 2vw, 1.75rem)',
                }}
                className="sm:!grid-cols-2 lg:!grid-cols-3"
              >
                {categoryGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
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
                      {CATEGORY_LABELS[guide.category] || guide.category}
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
                      {guide.title}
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
                      {guide.metaDescription}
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
        ))}
      </main>
      <Footer />
    </>
  );
}
