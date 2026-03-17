'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useReveal } from '@/lib/useReveal';

const testimonial = {
  name: 'Mehmet A.',
  role: 'Geschäftsführer, AntepHaus',
  text: 'RS Creative hat unsere Online-Präsenz komplett transformiert. Der neue Shop läuft einwandfrei und unsere Online-Bestellungen sind seitdem um 60% gestiegen. Absolute Empfehlung!',
  resultNumber: '+60%',
  resultLabel: 'Online-Bestellungen',
};

// Split quote into lines for staggered reveal
function splitIntoLines(text: string, charsPerLine = 55): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (current && (current + ' ' + word).length > charsPerLine) {
      lines.push(current);
      current = word;
    } else {
      current = current ? current + ' ' + word : word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

const lineVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.12,
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
};

const metaVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
};

export function TestimonialsSection() {
  const t = useTranslations('testimonials');
  const { ref, inView } = useReveal();
  const lines = splitIntoLines(testimonial.text);

  return (
    <section
      id="testimonials"
      className="section-py"
      style={{ background: 'var(--color-ice)' }}
    >
      <div className="container">
        <div
          ref={ref}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.5fr',
            gap: '80px',
            alignItems: 'center',
          }}
        >
          {/* Left Column — Meta */}
          <div style={{ textAlign: 'right' }}>
            <motion.div
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={metaVariants}
              custom={0}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '22px',
                fontWeight: 400,
                color: 'var(--color-dark)',
              }}
            >
              {testimonial.name}
            </motion.div>

            <motion.div
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={metaVariants}
              custom={1}
              style={{
                fontSize: '12px',
                color: 'var(--color-text-muted)',
                letterSpacing: '1px',
                marginTop: '4px',
                textTransform: 'uppercase',
              }}
            >
              {testimonial.role}
            </motion.div>

            <motion.div
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={metaVariants}
              custom={2}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '32px',
                fontWeight: 300,
                color: 'var(--color-blue)',
                marginTop: '16px',
              }}
            >
              {testimonial.resultNumber}
            </motion.div>

            <motion.div
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={metaVariants}
              custom={3}
              style={{
                fontSize: '11px',
                color: 'var(--color-text-muted)',
                letterSpacing: '1px',
                textTransform: 'uppercase',
              }}
            >
              {testimonial.resultLabel}
            </motion.div>
          </div>

          {/* Right Column — Quote */}
          <div
            style={{
              paddingLeft: '24px',
              borderLeft: '2px solid var(--color-border)',
            }}
          >
            <blockquote
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(22px, 2.5vw, 32px)',
                fontWeight: 300,
                fontStyle: 'italic',
                lineHeight: 1.5,
                color: 'var(--color-dark)',
                margin: 0,
                padding: 0,
              }}
            >
              {lines.map((line, i) => (
                <motion.span
                  key={i}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  variants={lineVariants}
                  custom={i}
                  style={{ display: 'inline' }}
                >
                  {i === 0 ? '\u201E' : ''}
                  {line}
                  {i < lines.length - 1 ? ' ' : '\u201C'}
                </motion.span>
              ))}
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
