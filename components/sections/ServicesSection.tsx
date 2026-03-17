'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useReveal, revealVariants } from '@/lib/useReveal';

interface ServiceItem {
  icon: string;
  title: string;
  desc: string;
  tags: string[];
}

function ServiceRow({ item, index }: { item: ServiceItem; index: number }) {
  const { ref, inView } = useReveal();
  const number = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      ref={ref}
      custom={index}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={revealVariants.fadeUp}
      style={{
        display: 'grid',
        gridTemplateColumns: '60px 1fr 1.2fr',
        gap: '40px',
        borderTop: '1px solid var(--color-border)',
        padding: '40px 0',
        alignItems: 'start',
      }}
    >
      {/* Number */}
      <span
        className="font-display"
        style={{
          fontSize: '28px',
          fontWeight: 300,
          color: 'var(--color-blue)',
          lineHeight: 1,
          paddingTop: '2px',
        }}
      >
        {number}
      </span>

      {/* Title + Arrow Link */}
      <div>
        <h3
          className="font-display"
          style={{
            fontSize: '22px',
            fontWeight: 400,
            color: 'var(--color-dark)',
            margin: 0,
            lineHeight: 1.4,
          }}
        >
          {item.title}
        </h3>
        <span
          style={{
            display: 'inline-block',
            marginTop: '12px',
            fontSize: '12px',
            letterSpacing: '2px',
            color: 'var(--color-blue)',
            textTransform: 'uppercase',
          }}
        >
          → Mehr erfahren
        </span>
      </div>

      {/* Description */}
      <p
        style={{
          fontSize: '14px',
          color: 'var(--color-text-muted)',
          lineHeight: 1.8,
          margin: 0,
        }}
      >
        {item.desc}
      </p>
    </motion.div>
  );
}

export function ServicesSection() {
  const t = useTranslations('services');
  const { ref: headRef, inView: headInView } = useReveal();
  const allItems = t.raw('items') as ServiceItem[];
  const items = allItems.slice(0, 4);

  return (
    <section id="services" className="section-py" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        {/* Header — two-column grid */}
        <div
          ref={headRef}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'end',
            marginBottom: '100px',
          }}
        >
          <div>
            <motion.div
              initial="hidden"
              animate={headInView ? 'visible' : 'hidden'}
              variants={revealVariants.fadeUp}
              className="section-label"
            >
              {t('label')}
            </motion.div>
            <motion.h2
              custom={0.5}
              initial="hidden"
              animate={headInView ? 'visible' : 'hidden'}
              variants={revealVariants.fadeUp}
              style={{
                whiteSpace: 'pre-line',
                color: 'var(--color-dark)',
                margin: 0,
              }}
            >
              {'Was wir\nfür Sie tun.'}
            </motion.h2>
          </div>

          <motion.p
            custom={1}
            initial="hidden"
            animate={headInView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            style={{
              color: 'var(--color-text-muted)',
              maxWidth: '380px',
              margin: 0,
              lineHeight: 1.7,
            }}
          >
            {t('subline')}
          </motion.p>
        </div>

        {/* Service Items */}
        <div>
          {items.map((item, i) => (
            <ServiceRow key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
