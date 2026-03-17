'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Globe,
  Search,
  Palette,
  ShoppingCart,
  Megaphone,
  Code,
  BarChart3,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { useReveal, revealVariants } from '@/lib/useReveal';

interface ServiceCardData {
  slug: string;
  name: string;
  description: string;
  icon: string;
}

interface ServiceGridProps {
  services: ServiceCardData[];
}

// Map icon string names to Lucide components
const iconMap: Record<string, LucideIcon> = {
  globe: Globe,
  search: Search,
  palette: Palette,
  'shopping-cart': ShoppingCart,
  megaphone: Megaphone,
  code: Code,
  'bar-chart': BarChart3,
  smartphone: Smartphone,
};

function ServiceCard({ service, index }: { service: ServiceCardData; index: number }) {
  const IconComponent = iconMap[service.icon] || Globe;

  return (
    <motion.div custom={index} variants={revealVariants.fadeUp}>
      <Link
        href={`/leistungen/${service.slug}`}
        className="group block h-full"
        style={{
          padding: 'clamp(1.5rem, 2.5vw, 2rem)',
          background: 'var(--color-surface)',
          borderRadius: '12px',
          border: '1px solid var(--color-border)',
          transition:
            'border-color var(--dur-base) var(--ease-smooth), box-shadow var(--dur-base) var(--ease-smooth), transform var(--dur-base) var(--ease-smooth)',
          display: 'flex',
          flexDirection: 'column',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-blue)';
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(126, 180, 226, 0.15)';
          e.currentTarget.style.transform = 'translateY(-4px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-border)';
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        {/* Icon */}
        <div
          className="flex items-center justify-center rounded-lg"
          style={{
            width: '48px',
            height: '48px',
            background: 'var(--color-ice)',
            color: 'var(--color-blue)',
            marginBottom: '20px',
          }}
        >
          <IconComponent size={22} />
        </div>

        {/* Title */}
        <h3
          className="font-display"
          style={{
            fontSize: '20px',
            fontWeight: 400,
            color: 'var(--color-dark)',
            marginBottom: '10px',
          }}
        >
          {service.name}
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
          {service.description}
        </p>

        {/* Link hint */}
        <span
          style={{
            display: 'inline-block',
            marginTop: '16px',
            fontSize: '12px',
            letterSpacing: '2px',
            color: 'var(--color-blue)',
            textTransform: 'uppercase',
          }}
        >
          &rarr; Mehr erfahren
        </span>
      </Link>
    </motion.div>
  );
}

export function ServiceGrid({ services }: ServiceGridProps) {
  const { ref, inView } = useReveal();

  return (
    <section className="section-py" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={revealVariants.stagger}
          style={{
            display: 'grid',
            gap: 'clamp(1.25rem, 2vw, 1.75rem)',
          }}
          className="grid-cols-1 sm:!grid-cols-2 lg:!grid-cols-3"
        >
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
