'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useReveal, revealVariants } from '@/lib/useReveal';

interface GuideCTAProps {
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
}

export function GuideCTA({ title, description, buttonText, buttonHref }: GuideCTAProps) {
  const { ref, inView } = useReveal();

  return (
    <section className="section-py" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={revealVariants.fadeUp}
          style={{
            background: 'linear-gradient(135deg, var(--color-dark) 0%, #2c3e50 100%)',
            borderRadius: '16px',
            padding: 'clamp(2.5rem, 5vw, 4rem)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle blue glow */}
          <div
            style={{
              position: 'absolute',
              top: '-50%',
              right: '-20%',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(126, 180, 226, 0.12) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
            {/* Title */}
            <h2
              className="font-display"
              style={{
                fontWeight: 300,
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                lineHeight: 1.15,
                color: '#ffffff',
                marginBottom: '1rem',
              }}
            >
              {title}
            </h2>

            {/* Description */}
            <p
              style={{
                fontSize: 'clamp(0.95rem, 0.9rem + 0.2vw, 1.0625rem)',
                color: 'rgba(255, 255, 255, 0.7)',
                lineHeight: 1.7,
                marginBottom: '2rem',
              }}
            >
              {description}
            </p>

            {/* CTA Button */}
            <Link
              href={buttonHref}
              className="inline-flex items-center gap-2 font-body transition-all"
              style={{
                padding: '14px 32px',
                background: 'var(--color-blue)',
                color: '#ffffff',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 500,
                letterSpacing: '0.03em',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-blue-dark)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--color-blue)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {buttonText}
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
