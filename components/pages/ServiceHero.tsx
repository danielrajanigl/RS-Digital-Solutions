'use client';

import { motion } from 'framer-motion';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';

interface ServiceHeroProps {
  title: string;
  subtitle: string;
  tags: string[];
  breadcrumbItems: { label: string; href: string }[];
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.4, 0, 0.2, 1] },
  }),
};

export function ServiceHero({ title, subtitle, tags, breadcrumbItems }: ServiceHeroProps) {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, var(--color-ice) 0%, var(--color-frost) 50%, #ffffff 100%)',
        paddingTop: 'calc(var(--header-h) + clamp(2rem, 4vw, 4rem))',
        paddingBottom: 'clamp(3rem, 6vw, 6rem)',
      }}
    >
      <div className="container">
        {/* Breadcrumbs */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{ marginBottom: '2rem' }}
        >
          <Breadcrumbs items={breadcrumbItems} />
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="font-display"
          style={{
            fontWeight: 300,
            fontSize: 'clamp(2.4rem, 4.5vw, 4.5rem)',
            lineHeight: 1.1,
            color: 'var(--color-dark)',
            marginBottom: '1.5rem',
            maxWidth: '900px',
          }}
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{
            fontSize: 'clamp(1rem, 0.9rem + 0.3vw, 1.125rem)',
            color: 'var(--color-text-muted)',
            lineHeight: 1.7,
            maxWidth: '600px',
            marginBottom: '2rem',
          }}
        >
          {subtitle}
        </motion.p>

        {/* Tags */}
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-wrap gap-2"
        >
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full font-body"
              style={{
                padding: '6px 16px',
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.03em',
                background: 'rgba(126, 180, 226, 0.12)',
                color: 'var(--color-blue-dark)',
                border: '1px solid rgba(126, 180, 226, 0.2)',
              }}
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
