'use client';

import { motion } from 'framer-motion';
import { useReveal, revealVariants } from '@/lib/useReveal';

interface Step {
  step: number;
  title: string;
  description: string;
}

interface ProcessStepsProps {
  steps: Step[];
}

function StepItem({ step, index }: { step: Step; index: number }) {
  const { ref, inView } = useReveal();

  return (
    <motion.div
      ref={ref}
      custom={index}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={revealVariants.fadeUp}
      className="relative flex flex-col items-center text-center lg:items-start lg:text-left"
    >
      {/* Number circle */}
      <div
        className="relative z-10 flex items-center justify-center rounded-full font-display"
        style={{
          width: '56px',
          height: '56px',
          background: 'var(--color-blue)',
          color: '#ffffff',
          fontSize: '22px',
          fontWeight: 400,
          marginBottom: '20px',
          flexShrink: 0,
        }}
      >
        {step.step}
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
        {step.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontSize: '14px',
          color: 'var(--color-text-muted)',
          lineHeight: 1.7,
          maxWidth: '280px',
        }}
      >
        {step.description}
      </p>
    </motion.div>
  );
}

export function ProcessSteps({ steps }: ProcessStepsProps) {
  const { ref, inView } = useReveal();

  return (
    <section className="section-py" style={{ background: 'var(--color-bg-alt)' }}>
      <div className="container">
        {/* Section header */}
        <div ref={ref} style={{ marginBottom: 'clamp(2.5rem, 4vw, 4rem)' }}>
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            className="section-label"
          >
            Unser Prozess
          </motion.div>
          <motion.h2
            custom={0.5}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            style={{ color: 'var(--color-dark)', margin: 0 }}
          >
            So arbeiten wir.
          </motion.h2>
        </div>

        {/* Steps grid with connecting line */}
        <div className="relative">
          {/* Connecting line — horizontal on desktop, vertical on mobile */}
          <div
            className="absolute hidden lg:block"
            style={{
              top: '28px',
              left: '28px',
              right: '28px',
              height: '2px',
              background: 'var(--color-border)',
              zIndex: 0,
            }}
          />
          <div
            className="absolute block lg:hidden"
            style={{
              top: '0',
              bottom: '0',
              left: '50%',
              width: '2px',
              transform: 'translateX(-50%)',
              background: 'var(--color-border)',
              zIndex: 0,
            }}
          />

          {/* Steps */}
          <div
            style={{
              display: 'grid',
              gap: 'clamp(2rem, 4vw, 3rem)',
              position: 'relative',
              zIndex: 1,
            }}
            className="grid-cols-1 lg:!grid-cols-4"
          >
            {steps.map((step, i) => (
              <StepItem key={step.step} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
