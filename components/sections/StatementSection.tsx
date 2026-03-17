'use client';

import { motion } from 'framer-motion';
import { useReveal } from '@/lib/useReveal';

const words = ['Gutes', 'Design', 'schreit', 'nicht.', 'Es', 'überzeugt.'];

const wordVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
};

const lineVariants = {
  hidden: { opacity: 0, scaleX: 0 },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: {
      delay: words.length * 0.1 + 0.2,
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export function StatementSection() {
  const { ref, inView } = useReveal({ threshold: 0.3 });

  // "schreit nicht." are indices 2 and 3
  const isAccentWord = (index: number) => index === 2 || index === 3;

  return (
    <section
      ref={ref}
      style={{
        background: 'var(--color-ice)',
        padding: '120px 10%',
      }}
    >
      <div
        style={{
          maxWidth: '700px',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 4vw, 52px)',
            fontWeight: 300,
            lineHeight: 1.3,
            color: 'var(--color-dark)',
            margin: 0,
          }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              custom={i}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={wordVariants}
              style={{
                display: 'inline-block',
                marginRight: '0.3em',
                ...(isAccentWord(i)
                  ? { fontStyle: 'italic', color: 'var(--color-blue)' }
                  : {}),
              }}
            >
              {word}
            </motion.span>
          ))}
        </h2>

        {/* Decorative line */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={lineVariants}
          style={{
            width: '40px',
            height: '1px',
            background: 'var(--color-blue)',
            margin: '30px auto 0',
            transformOrigin: 'center',
          }}
        />
      </div>
    </section>
  );
}
