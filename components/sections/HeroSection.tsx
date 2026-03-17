'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowDown } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';

const textReveal = {
  hidden: { y: '110%' },
  visible: (i: number) => ({
    y: '0%',
    transition: { delay: 0.3 + i * 0.14, duration: 0.9, ease: [0.76, 0, 0.24, 1] },
  }),
};

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.8 + i * 0.12, duration: 0.7, ease: [0.4, 0, 0.2, 1] },
  }),
};

function renderHeadlineLine(line: string) {
  // Wrap text inside *markers* with italic + accent color
  const parts = line.split(/(\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em
          key={idx}
          style={{
            color: 'var(--color-blue)',
            fontStyle: 'italic',
          }}
        >
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function HeroSection() {
  const t = useTranslations('hero');
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Parallax transforms
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Smooth spring
  const smoothY = useSpring(yText, { stiffness: 100, damping: 30 });

  const headline = t('headline').split('\n');

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
      aria-label="Hero"
      style={
        {
          '--color-dark': '#1a2332',
          '--color-blue': '#7EB4E2',
          '--color-text-muted': '#8899aa',
          '--color-border': '#e1ecf7',
        } as React.CSSProperties
      }
    >
      {/* ─── Background ─── */}
      <div className="absolute inset-0 z-0">
        {/* Solid dark base */}
        <div
          className="absolute inset-0"
          style={{ background: 'var(--color-dark)' }}
        />

        {/* Subtle radial blue glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 30% 50%, rgba(126,180,226,0.08) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* ─── Main Content ─── */}
      <motion.div
        style={{ y: smoothY, opacity }}
        className="relative z-10 flex-1 flex flex-col justify-center"
      >
        <div
          style={{ padding: '80px 10%' }}
          className="max-w-[1200px]"
        >
          {/* Eyebrow */}
          <motion.span
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="block mb-10 text-[11px] font-medium uppercase"
            style={{
              letterSpacing: '5px',
              color: 'var(--color-text-muted)',
              opacity: 0.4,
            }}
          >
            {t('eyebrow')}
          </motion.span>

          {/* Headline — clip-reveal per line */}
          <h1
            className="mb-8"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: 'clamp(2.6rem, 5.5vw, 5.2rem)',
              lineHeight: 1.08,
              color: '#ffffff',
            }}
          >
            {headline.map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.span
                  className="block"
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={textReveal}
                >
                  {renderHeadlineLine(line)}
                </motion.span>
              </div>
            ))}
          </h1>

          {/* Subline */}
          <motion.p
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            style={{
              fontWeight: 300,
              opacity: 0.5,
              maxWidth: '400px',
              lineHeight: 1.7,
              fontSize: '1rem',
              color: '#ffffff',
            }}
            className="mb-12"
          >
            {t('subline')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="flex flex-col sm:flex-row items-start gap-4"
          >
            <MagneticButton href="#contact" variant="primary">
              {t('cta_primary')}
            </MagneticButton>

            <MagneticButton href="#portfolio" variant="ghost">
              {t('cta_secondary')}
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* ─── Scroll Hint — bottom right, vertical ─── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        style={{ opacity }}
        className="absolute bottom-10 right-10 z-10 flex flex-col items-center gap-3"
      >
        <span
          className="text-[10px] font-medium uppercase"
          style={{
            writingMode: 'vertical-rl',
            letterSpacing: '3px',
            color: 'var(--color-text-muted)',
            opacity: 0.4,
          }}
        >
          {t('scroll_hint')}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ArrowDown
            size={14}
            style={{ color: 'var(--color-text-muted)', opacity: 0.4 }}
          />
        </motion.div>
      </motion.div>

      {/* ─── Bottom Transition ─── */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, #ffffff 100%)',
        }}
      />
    </section>
  );
}
