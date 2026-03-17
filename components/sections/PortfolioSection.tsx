'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useReveal, revealVariants } from '@/lib/useReveal';

const projects = [
  {
    id: 1,
    title: 'AntepHaus Restaurant',
    subtitle: 'Webdesign & Online-Shop',
    year: '2024',
    category: 'Web & E-Commerce',
    result: '+60% Online-Bestellungen',
    gradient: 'linear-gradient(135deg, #1a2332, #2c3e50)',
  },
  {
    id: 2,
    title: 'NIGL Immobilien',
    subtitle: 'Brand Identity & Web',
    year: '2024',
    category: 'Branding & Web',
    result: '2x mehr Anfragen',
    gradient: 'linear-gradient(135deg, #2c4a3e, #1a3330)',
  },
  {
    id: 3,
    title: 'FoodOase Stuttgart',
    subtitle: 'Multi-Vendor E-Commerce',
    year: '2023',
    category: 'E-Commerce',
    result: 'Multi-Vendor Launch',
    gradient: 'linear-gradient(135deg, #5a9ad4, #3a7ab8)',
  },
  {
    id: 4,
    title: 'Akkilinc Buchhaltung',
    subtitle: 'Corporate Website',
    year: '2023',
    category: 'Webdesign',
    result: 'Professioneller Auftritt',
    gradient: 'linear-gradient(135deg, #3d5a7a, #2a4060)',
  },
  {
    id: 5,
    title: 'Saray Eventcenter',
    subtitle: 'Rebranding & Website',
    year: '2023',
    category: 'Branding',
    result: 'Neue Markenidentität',
    gradient: 'linear-gradient(135deg, #4a6b5a, #2d4a3d)',
  },
  {
    id: 6,
    title: 'FEIEV Kolloquium',
    subtitle: 'Event & Registration',
    year: '2024',
    category: 'Event Platform',
    result: 'Digitale Registrierung',
    gradient: 'linear-gradient(135deg, #5a7090, #3a5070)',
  },
];

/* ─── Featured (first) project ─── */
function FeaturedProject({ project }: { project: (typeof projects)[0] }) {
  const { ref, inView } = useReveal({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ scale: 1.01 }}
      className="group relative overflow-hidden cursor-pointer"
      style={{
        borderRadius: '6px',
        aspectRatio: '16 / 7',
      }}
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        style={{ background: project.gradient }}
      />

      {/* Subtle light wash */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 80%, white, transparent 60%)',
        }}
      />

      {/* Category tag — top right */}
      <div
        className="absolute font-mono"
        style={{
          top: '24px',
          right: '24px',
          fontSize: '10px',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.55)',
          background: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(6px)',
          padding: '6px 14px',
          borderRadius: '3px',
        }}
      >
        {project.category}
      </div>

      {/* Content overlay — bottom left */}
      <div
        className="absolute"
        style={{
          bottom: 0,
          left: 0,
          right: 0,
          padding: '40px',
          background:
            'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 100%)',
        }}
      >
        <span
          className="font-mono"
          style={{
            fontSize: '11px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.5)',
            display: 'block',
            marginBottom: '10px',
          }}
        >
          {project.year}
        </span>

        <h3
          className="font-display"
          style={{
            fontSize: '32px',
            fontWeight: 300,
            lineHeight: 1.2,
            color: '#ffffff',
            marginBottom: '6px',
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontSize: '15px',
            fontWeight: 400,
            color: 'rgba(255,255,255,0.65)',
            marginBottom: '14px',
          }}
        >
          {project.subtitle}
        </p>

        <span
          className="font-mono"
          style={{
            fontSize: '12px',
            letterSpacing: '1px',
            color: 'var(--color-blue, #7EB4E2)',
            background: 'rgba(126,180,226,0.12)',
            padding: '5px 12px',
            borderRadius: '3px',
            display: 'inline-block',
          }}
        >
          {project.result}
        </span>
      </div>
    </motion.div>
  );
}

/* ─── Grid project card ─── */
function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const { ref, inView } = useReveal({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        delay: index * 0.12,
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
      }}
      whileHover={{ scale: 1.02 }}
      className="group relative overflow-hidden cursor-pointer"
      style={{
        borderRadius: '6px',
        aspectRatio: '4 / 3',
      }}
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        style={{ background: project.gradient }}
      />

      {/* Subtle light wash */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 75%, white, transparent 55%)',
        }}
      />

      {/* Category tag — top right */}
      <div
        className="absolute font-mono"
        style={{
          top: '16px',
          right: '16px',
          fontSize: '9px',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.5)',
          background: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(6px)',
          padding: '5px 10px',
          borderRadius: '3px',
        }}
      >
        {project.category}
      </div>

      {/* Content — bottom */}
      <div
        className="absolute"
        style={{
          bottom: 0,
          left: 0,
          right: 0,
          padding: '24px',
          background:
            'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 100%)',
        }}
      >
        <span
          className="font-mono"
          style={{
            fontSize: '10px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.45)',
            display: 'block',
            marginBottom: '8px',
          }}
        >
          {project.year}
        </span>

        <h3
          className="font-display"
          style={{
            fontSize: '22px',
            fontWeight: 300,
            lineHeight: 1.25,
            color: '#ffffff',
            marginBottom: '4px',
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontSize: '13px',
            fontWeight: 400,
            color: 'rgba(255,255,255,0.6)',
            marginBottom: '10px',
          }}
        >
          {project.subtitle}
        </p>

        <span
          className="font-mono"
          style={{
            fontSize: '11px',
            letterSpacing: '0.5px',
            color: 'var(--color-blue, #7EB4E2)',
          }}
        >
          {project.result}
        </span>
      </div>
    </motion.div>
  );
}

/* ─── Section ─── */
export function PortfolioSection() {
  const t = useTranslations('portfolio');
  const { ref: headRef, inView: headInView } = useReveal();

  const [featured, ...rest] = projects;

  return (
    <section
      id="portfolio"
      className="section-py"
      style={{ background: 'var(--color-bg, #ffffff)' }}
    >
      <div className="container">
        {/* ── Header ── */}
        <div ref={headRef} style={{ marginBottom: '60px' }}>
          <motion.div
            initial="hidden"
            animate={headInView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            className="section-label"
          >
            {t('label')}
          </motion.div>

          <motion.h2
            initial="hidden"
            animate={headInView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            custom={1}
            className="font-display"
            style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: 300,
              lineHeight: 1.15,
              color: 'var(--color-dark, #1a2332)',
              marginTop: '16px',
            }}
          >
            Unsere Arbeit.
          </motion.h2>
        </div>

        {/* ── Featured project (large) ── */}
        <div style={{ marginBottom: '20px' }}>
          <AnimatePresence>
            <FeaturedProject project={featured} />
          </AnimatePresence>
        </div>

        {/* ── Grid — 2 per row ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
          }}
        >
          <AnimatePresence>
            {rest.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
