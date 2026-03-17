'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  const styles: Record<string, React.CSSProperties> = {
    primary: {
      background: 'var(--color-blue)',
      color: 'white',
      border: '2px solid var(--color-blue)',
    },
    secondary: {
      background: 'var(--color-dark)',
      color: 'white',
      border: '2px solid var(--color-dark)',
    },
    ghost: {
      background: 'rgba(253,248,240,0.1)',
      color: 'rgba(253,248,240,0.9)',
      border: '2px solid rgba(253,248,240,0.25)',
      backdropFilter: 'blur(8px)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--color-blue)',
      border: '2px solid var(--color-blue)',
    },
  };

  const baseClasses = `
    group relative inline-flex items-center justify-center gap-2
    px-7 py-3.5 rounded-full font-semibold text-sm tracking-wide
    transition-all duration-200 cursor-pointer select-none
    disabled:opacity-50 disabled:cursor-not-allowed
    ${className}
  `;

  const inner = (
    <div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="inline-block">
      <motion.div
        animate={{ x: position.x, y: position.y }}
        transition={{ type: 'spring', stiffness: 350, damping: 20 }}
      >
        {href ? (
          <Link
            href={href}
            className={baseClasses}
            style={styles[variant]}
          >
            <ShineOverlay />
            <span className="relative z-10">{children}</span>
          </Link>
        ) : (
          <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={baseClasses}
            style={styles[variant]}
          >
            <ShineOverlay />
            <span className="relative z-10">{children}</span>
          </button>
        )}
      </motion.div>
    </div>
  );

  return inner;
}

function ShineOverlay() {
  return (
    <span
      className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none overflow-hidden"
    >
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)',
          backgroundSize: '200% 100%',
          animation: 'shine 0.4s ease forwards',
        }}
      />
    </span>
  );
}
