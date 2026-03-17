'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useReveal, revealVariants } from '@/lib/useReveal';

interface PricingTier {
  tier: string;
  price: string;
  includes: string[];
}

interface PricingTableProps {
  tiers: PricingTier[];
}

function PricingCard({
  tier,
  index,
  isHighlighted,
}: {
  tier: PricingTier;
  index: number;
  isHighlighted: boolean;
}) {
  return (
    <motion.div
      custom={index}
      variants={revealVariants.fadeUp}
      style={{
        background: 'var(--color-surface)',
        borderRadius: '12px',
        padding: 'clamp(1.5rem, 3vw, 2.5rem)',
        border: isHighlighted
          ? '2px solid var(--color-blue)'
          : '1px solid var(--color-border)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Highlighted badge */}
      {isHighlighted && (
        <span
          style={{
            position: 'absolute',
            top: '-12px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--color-blue)',
            color: '#ffffff',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '4px 16px',
            borderRadius: '20px',
          }}
        >
          Empfohlen
        </span>
      )}

      {/* Tier name */}
      <h3
        className="font-display"
        style={{
          fontSize: '22px',
          fontWeight: 400,
          color: 'var(--color-dark)',
          marginBottom: '8px',
        }}
      >
        {tier.tier}
      </h3>

      {/* Price */}
      <div style={{ marginBottom: '24px' }}>
        <span
          className="font-display"
          style={{
            fontSize: 'clamp(2rem, 3vw, 2.8rem)',
            fontWeight: 300,
            color: isHighlighted ? 'var(--color-blue)' : 'var(--color-dark)',
            lineHeight: 1.2,
          }}
        >
          {tier.price}
        </span>
      </div>

      {/* Divider */}
      <div
        style={{
          height: '1px',
          background: 'var(--color-border)',
          marginBottom: '24px',
        }}
      />

      {/* Features list */}
      <ul
        style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          flex: 1,
        }}
      >
        {tier.includes.map((feature) => (
          <li
            key={feature}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              fontSize: '14px',
              color: 'var(--color-text)',
              lineHeight: 1.6,
            }}
          >
            <Check
              size={16}
              className="flex-shrink-0"
              style={{
                color: 'var(--color-blue)',
                marginTop: '3px',
              }}
            />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function PricingTable({ tiers }: PricingTableProps) {
  const { ref, inView } = useReveal();

  return (
    <section className="section-py" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={revealVariants.stagger}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: 'clamp(1.25rem, 2vw, 2rem)',
          }}
          className="sm:!grid-cols-2 lg:!grid-cols-3"
        >
          {tiers.map((tier, i) => (
            <PricingCard
              key={tier.tier}
              tier={tier}
              index={i}
              isHighlighted={i === 1}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
