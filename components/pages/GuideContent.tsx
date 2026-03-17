'use client';

import { motion } from 'framer-motion';
import { useReveal, revealVariants } from '@/lib/useReveal';

interface GuideSection {
  h2: string;
  content: string;
  list?: string[];
  table?: { headers: string[]; rows: string[][] };
}

interface GuideContentProps {
  sections: GuideSection[];
}

function GuideSectionBlock({ section, index }: { section: GuideSection; index: number }) {
  const { ref, inView } = useReveal();

  return (
    <motion.article
      ref={ref}
      custom={index}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={revealVariants.fadeUp}
      style={{ marginBottom: 'clamp(2.5rem, 4vw, 4rem)' }}
    >
      {/* H2 */}
      <h2
        className="font-display"
        style={{
          fontWeight: 300,
          color: 'var(--color-dark)',
          marginBottom: '1rem',
        }}
      >
        {section.h2}
      </h2>

      {/* Content paragraph */}
      <p
        style={{
          fontSize: 'clamp(1rem, 0.9rem + 0.3vw, 1.125rem)',
          color: 'var(--color-text-muted)',
          lineHeight: 1.8,
          marginBottom: section.list || section.table ? '1.5rem' : '0',
        }}
      >
        {section.content}
      </p>

      {/* Optional bullet list */}
      {section.list && section.list.length > 0 && (
        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
            marginBottom: section.table ? '1.5rem' : '0',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          {section.list.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3"
              style={{
                fontSize: '15px',
                color: 'var(--color-text)',
                lineHeight: 1.7,
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'var(--color-blue)',
                  marginTop: '9px',
                  flexShrink: 0,
                }}
              />
              {item}
            </li>
          ))}
        </ul>
      )}

      {/* Optional table */}
      {section.table && (
        <div
          style={{
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
            borderRadius: '10px',
            border: '1px solid var(--color-border)',
          }}
        >
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              minWidth: '480px',
              fontSize: '14px',
            }}
          >
            <thead>
              <tr style={{ background: 'var(--color-ice)' }}>
                {section.table.headers.map((header) => (
                  <th
                    key={header}
                    className="font-body"
                    style={{
                      padding: '14px 18px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: 'var(--color-dark)',
                      fontSize: '13px',
                      letterSpacing: '0.03em',
                      borderBottom: '1px solid var(--color-border)',
                    }}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  style={{
                    borderBottom:
                      rowIdx < section.table!.rows.length - 1
                        ? '1px solid var(--color-border)'
                        : 'none',
                  }}
                >
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      style={{
                        padding: '12px 18px',
                        color: 'var(--color-text)',
                        lineHeight: 1.6,
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.article>
  );
}

export function GuideContent({ sections }: GuideContentProps) {
  return (
    <section className="section-py" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <div style={{ maxWidth: '800px' }}>
          {sections.map((section, i) => (
            <GuideSectionBlock key={i} section={section} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
