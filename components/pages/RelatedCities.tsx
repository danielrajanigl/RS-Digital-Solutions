'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useReveal, revealVariants } from '@/lib/useReveal';

interface CityLink {
  name: string;
  slug: string;
  distance: number;
}

interface RelatedCitiesProps {
  currentCity: string;
  cities: CityLink[];
  serviceSlug: string;
}

export function RelatedCities({ currentCity, cities, serviceSlug }: RelatedCitiesProps) {
  const { ref, inView } = useReveal();

  // Filter out the current city
  const filteredCities = cities.filter(
    (city) => city.name.toLowerCase() !== currentCity.toLowerCase(),
  );

  if (filteredCities.length === 0) return null;

  return (
    <section className="section-py" style={{ background: 'var(--color-bg-alt)' }}>
      <div className="container">
        {/* Header */}
        <div ref={ref} style={{ marginBottom: 'clamp(2rem, 3vw, 3rem)' }}>
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            className="section-label"
          >
            Standorte
          </motion.div>
          <motion.h2
            custom={0.5}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            style={{ color: 'var(--color-dark)', margin: 0 }}
          >
            Auch in Ihrer N&auml;he
          </motion.h2>
        </div>

        {/* City grid */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={revealVariants.stagger}
          style={{
            display: 'grid',
            gap: '1rem',
          }}
          className="grid-cols-2 sm:!grid-cols-3 lg:!grid-cols-4"
        >
          {filteredCities.map((city, i) => (
            <motion.div key={city.slug} custom={i} variants={revealVariants.fadeUp}>
              <Link
                href={`/leistungen/${serviceSlug}/${city.slug}`}
                className="group block"
                style={{
                  padding: '20px',
                  background: 'var(--color-surface)',
                  borderRadius: '10px',
                  border: '1px solid var(--color-border)',
                  transition: 'border-color var(--dur-base) var(--ease-smooth), box-shadow var(--dur-base) var(--ease-smooth)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-blue)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(126, 180, 226, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-border)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div className="flex items-center gap-2" style={{ marginBottom: '6px' }}>
                  <MapPin
                    size={14}
                    style={{ color: 'var(--color-blue)', flexShrink: 0 }}
                  />
                  <span
                    className="font-display"
                    style={{
                      fontSize: '17px',
                      fontWeight: 400,
                      color: 'var(--color-dark)',
                    }}
                  >
                    {city.name}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: '12px',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  {city.distance} km entfernt
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
