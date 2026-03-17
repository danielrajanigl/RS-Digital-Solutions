// =============================================================================
// SEO — Visual Breadcrumbs + BreadcrumbList JSON-LD
// =============================================================================

'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { generateBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from './JsonLd';

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const jsonLd = generateBreadcrumbJsonLd(items);

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="font-body">
        <ol className="flex flex-wrap items-center gap-1 text-sm">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li key={item.href} className="flex items-center gap-1">
                {index > 0 && (
                  <ChevronRight
                    size={14}
                    className="flex-shrink-0"
                    style={{ color: '#8899aa' }}
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span
                    className="font-medium"
                    style={{ color: '#2c3e50' }}
                    aria-current="page"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="transition-colors hover:underline"
                    style={{ color: '#8899aa' }}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
