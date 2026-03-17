'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useReveal, revealVariants } from '@/lib/useReveal';
import { JsonLd } from '@/components/seo/JsonLd';
import { generateFAQJsonLd } from '@/lib/seo';

interface ServiceFAQProps {
  faqs: { question: string; answer: string }[];
  title?: string;
}

function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            style={{ borderTop: '1px solid var(--color-border)' }}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-6 text-left"
              style={{ padding: '24px 0' }}
            >
              <span
                className="font-display transition-colors"
                style={{
                  fontSize: '20px',
                  fontWeight: 400,
                  color: isOpen ? 'var(--color-blue)' : 'var(--color-dark)',
                }}
              >
                {item.question}
              </span>
              <motion.div
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="flex-shrink-0 rounded-full flex items-center justify-center transition-colors"
                style={{
                  width: '32px',
                  height: '32px',
                  background: isOpen ? 'var(--color-blue)' : 'var(--color-ice)',
                  color: isOpen ? '#ffffff' : 'var(--color-blue)',
                }}
              >
                <Plus size={16} />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: 'var(--color-text-muted)', paddingBottom: '24px' }}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function ServiceFAQ({ faqs, title = 'Häufige Fragen' }: ServiceFAQProps) {
  const { ref, inView } = useReveal();

  const faqJsonLd = generateFAQJsonLd(faqs);

  return (
    <section className="section-py" style={{ background: 'var(--color-bg)' }}>
      <JsonLd data={faqJsonLd} />
      <div className="container">
        <div style={{ maxWidth: '800px' }}>
          {/* Label + Headline */}
          <div ref={ref} style={{ marginBottom: '60px' }}>
            <motion.div
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={revealVariants.fadeUp}
              className="section-label"
            >
              FAQ
            </motion.div>
            <motion.h2
              custom={0.5}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={revealVariants.fadeUp}
            >
              {title}
            </motion.h2>
          </div>

          {/* Accordion */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            custom={1}
          >
            <FAQAccordion items={faqs} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
