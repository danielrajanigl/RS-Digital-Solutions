'use client';

import { useInView } from 'react-intersection-observer';

interface UseRevealOptions {
  threshold?: number;
  triggerOnce?: boolean;
  delay?: number;
}

export function useReveal({
  threshold = 0.15,
  triggerOnce = true,
}: UseRevealOptions = {}) {
  const { ref, inView } = useInView({ threshold, triggerOnce });
  return { ref, inView };
}

// Framer Motion variants for common reveal patterns
export const revealVariants = {
  fadeUp: {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number = 0) => ({
      opacity: 1, y: 0,
      transition: { delay: i * 0.1, duration: 0.65, ease: [0.4, 0, 0.2, 1] },
    }),
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: (i: number = 0) => ({
      opacity: 1,
      transition: { delay: i * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    }),
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (i: number = 0) => ({
      opacity: 1, scale: 1,
      transition: { delay: i * 0.1, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
    }),
  },
  slideRight: {
    hidden: { opacity: 0, x: -40 },
    visible: (i: number = 0) => ({
      opacity: 1, x: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] },
    }),
  },
  slideLeft: {
    hidden: { opacity: 0, x: 40 },
    visible: (i: number = 0) => ({
      opacity: 1, x: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] },
    }),
  },
  stagger: {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 },
    },
  },
};
