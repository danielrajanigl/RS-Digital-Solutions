'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useReveal, revealVariants } from '@/lib/useReveal';

export function AboutSection() {
  const t = useTranslations('about');
  const sectionRef = useRef<HTMLElement>(null);
  const { ref: leftRef, inView: leftInView } = useReveal();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const quoteY = useTransform(scrollYProgress, [0, 1], ['20px', '-20px']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-py"
      style={{ background: 'var(--color-bg)' }}
    >
      <div className="container">
        <div
          className="grid lg:grid-cols-2"
          style={{ gap: '80px' }}
        >
          {/* ─── Left Column ─── */}
          <div ref={leftRef}>
            <motion.div
              initial="hidden"
              animate={leftInView ? 'visible' : 'hidden'}
              variants={revealVariants.fadeUp}
              className="section-label"
            >
              {t('label')}
            </motion.div>

            <motion.h2
              custom={0.5}
              initial="hidden"
              animate={leftInView ? 'visible' : 'hidden'}
              variants={revealVariants.fadeUp}
              className="mb-6"
              style={{ color: 'var(--color-dark)' }}
            >
              {t('headline')}.
            </motion.h2>

            <motion.p
              custom={1}
              initial="hidden"
              animate={leftInView ? 'visible' : 'hidden'}
              variants={revealVariants.fadeUp}
              className="text-lg mb-5 leading-relaxed"
              style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
            >
              {t('subline')}
            </motion.p>

            <motion.p
              custom={1.5}
              initial="hidden"
              animate={leftInView ? 'visible' : 'hidden'}
              variants={revealVariants.fadeUp}
              className="text-lg leading-relaxed"
              style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
            >
              Kein Template-Denken. Jedes Projekt wird von Grund auf neu gedacht.
              Wir denken langfristig — Ihre Erfolge sind unsere Erfolge.
            </motion.p>
          </div>

          {/* ─── Right Column ─── */}
          <div style={{ paddingTop: '60px' }}>
            <motion.blockquote
              style={{
                y: quoteY,
                paddingLeft: '20px',
                borderLeft: '2px solid var(--color-blue)',
                fontFamily: 'var(--font-display)',
                fontSize: '24px',
                fontWeight: 300,
                fontStyle: 'italic',
                lineHeight: 1.5,
                color: 'var(--color-dark)',
                margin: 0,
              }}
            >
              &ldquo;Wir glauben an Design, das nicht schreit — sondern überzeugt.&rdquo;
            </motion.blockquote>

            <p
              style={{
                fontSize: '12px',
                color: 'var(--color-text-muted)',
                letterSpacing: '1px',
                marginTop: '16px',
                paddingLeft: '20px',
              }}
            >
              — RS Creative, seit 2017
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
