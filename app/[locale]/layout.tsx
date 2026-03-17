import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { locales } from '@/lib/i18n';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: {
    template: '%s | RS Creative Webdesign',
    default: 'RS Creative Webdesign – Professionelle Websites aus Stuttgart',
  },
  description: 'Wir gestalten digitale Erlebnisse, die Ihre Marke zum Leben erwecken. Webdesign, SEO, Branding & E-Commerce aus Stuttgart.',
  keywords: ['Webdesign Stuttgart', 'Website erstellen', 'SEO', 'Branding', 'Next.js Agentur'],
  authors: [{ name: 'RS Creative Webdesign' }],
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: 'https://rs-creative.de',
    siteName: 'RS Creative Webdesign',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rscreative',
    creator: '@rscreative',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://rs-creative.de',
    languages: {
      'de': 'https://rs-creative.de',
      'en': 'https://rs-creative.de/en',
      'x-default': 'https://rs-creative.de',
    },
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as any)) notFound();

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#fdf8f0" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          {locale === 'de' ? 'Zum Hauptinhalt springen' : 'Skip to main content'}
        </a>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
