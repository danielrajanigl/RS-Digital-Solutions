'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';

const anchorLinks = [
  { key: 'services', href: '#services' },
  { key: 'portfolio', href: '#portfolio' },
  { key: 'about', href: '#about' },
  { key: 'testimonials', href: '#testimonials' },
  { key: 'contact', href: '#contact' },
];

const pageLinks = [
  { key: 'leistungen', href: '/leistungen' },
  { key: 'guides', href: '/guides' },
];

const menuVariants = {
  closed: {
    clipPath: 'circle(0% at calc(100% - 3rem) 3rem)',
    transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
  },
  open: {
    clipPath: 'circle(150% at calc(100% - 3rem) 3rem)',
    transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
  },
};

const navItemVariants = {
  closed: { y: 40, opacity: 0 },
  open: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.76, 0, 0.24, 1] },
  }),
};

export function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(latest > prev && latest > 150);
    setScrolled(latest > 40);
  });

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const close = useCallback(() => setIsOpen(false), []);

  const altLocale = locale === 'de' ? 'en' : 'de';
  const altPath = locale === 'de' ? '/en' : '/';

  return (
    <>
      {/* ─── Header Bar ─── */}
      <motion.header
        animate={{ y: hidden ? '-100%' : 0 }}
        transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
        className={`fixed top-0 left-0 right-0 ${isOpen ? 'z-[110]' : 'z-50'}`}
      >
        <div
          className="transition-all duration-500"
          style={{
            background: scrolled
              ? 'rgba(255,255,255,0.92)'
              : 'transparent',
            backdropFilter: scrolled ? 'blur(16px) saturate(1.5)' : 'none',
            borderBottom: scrolled ? '1px solid rgba(225,236,247,0.5)' : '1px solid transparent',
          }}
        >
          <div className="container flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              href={`/${locale === 'de' ? '' : locale}`}
              className="relative z-10 group"
              aria-label="RS Creative – Startseite"
            >
              <Image
                src="/logo.svg"
                alt="RS Digital Solutions"
                width={40}
                height={40}
                className="transition-all duration-300 group-hover:scale-110"
                style={{ filter: scrolled ? 'none' : 'brightness(0) invert(1)' }}
              />
            </Link>

            {/* Desktop Nav */}
            <nav aria-label="Hauptnavigation" className="hidden lg:flex items-center gap-8">
              {pageLinks.map(({ key, href }) => (
                <Link
                  key={key}
                  href={`${locale === 'de' ? '' : `/${locale}`}${href}`}
                  className="link-underline text-sm font-medium tracking-wide transition-colors"
                  style={{ color: scrolled ? 'var(--color-text-muted)' : 'rgba(255,255,255,0.85)' }}
                  onClick={close}
                >
                  {t(key)}
                </Link>
              ))}
              {anchorLinks.map(({ key, href }) => (
                <a
                  key={key}
                  href={href}
                  className="link-underline text-sm font-medium tracking-wide transition-colors"
                  style={{ color: scrolled ? 'var(--color-text-muted)' : 'rgba(255,255,255,0.85)' }}
                  onClick={close}
                >
                  {t(key)}
                </a>
              ))}
            </nav>

            {/* Desktop Right */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Language Toggle */}
              <Link
                href={altPath}
                className="text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full border transition-all"
                style={{
                  borderColor: scrolled ? 'var(--color-border)' : 'rgba(255,255,255,0.3)',
                  color: scrolled ? 'var(--color-text-muted)' : 'rgba(255,255,255,0.75)',
                }}
              >
                {altLocale.toUpperCase()}
              </Link>

              {/* CTA */}
              <a
                href="#contact"
                className="magnetic-btn px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all"
                style={{ background: 'var(--color-blue)' }}
              >
                {t('cta')}
              </a>
            </div>

            {/* Burger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative z-[110] lg:hidden w-11 h-11 flex items-center justify-center rounded-full transition-all"
              style={{
                background: isOpen ? 'transparent' : scrolled ? 'var(--color-ice)' : 'rgba(255,255,255,0.15)',
              }}
              aria-label={isOpen ? 'Menü schließen' : 'Menü öffnen'}
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <motion.span
                  animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
                  className="block h-0.5 rounded-full origin-center"
                  style={{ background: isOpen ? 'white' : scrolled ? 'var(--color-dark)' : 'white' }}
                />
                <motion.span
                  animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                  className="block h-0.5 rounded-full"
                  style={{ background: isOpen ? 'white' : scrolled ? 'var(--color-dark)' : 'white' }}
                />
                <motion.span
                  animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
                  className="block h-0.5 rounded-full origin-center"
                  style={{ background: isOpen ? 'white' : scrolled ? 'var(--color-dark)' : 'white' }}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* ─── Mobile Fullscreen Menu ─── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[90] lg:hidden"
              style={{ background: 'rgba(26,35,50,0.3)', backdropFilter: 'blur(4px)' }}
              onClick={close}
            />

            {/* Menu Panel */}
            <motion.div
              id="mobile-nav"
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
              className="fixed inset-0 z-[100] lg:hidden flex flex-col"
              style={{ background: 'var(--color-dark)' }}
            >
              <div className="flex flex-col h-full px-8 pt-28 pb-12">
                {/* Nav Links */}
                <nav aria-label="Mobile Navigation" className="flex-1">
                  <ul className="space-y-2">
                    {pageLinks.map(({ key, href }, i) => (
                      <motion.li key={key} custom={i} variants={navItemVariants}>
                        <Link
                          href={`${locale === 'de' ? '' : `/${locale}`}${href}`}
                          onClick={close}
                          className="group flex items-baseline gap-4 py-3 border-b border-white/10"
                        >
                          <span
                            className="text-xs font-mono text-white/30 w-6"
                          >
                            0{i + 1}
                          </span>
                          <span
                            className="font-display text-4xl font-semibold text-white/90 group-hover:text-white transition-colors"
                          >
                            {t(key)}
                          </span>
                        </Link>
                      </motion.li>
                    ))}
                    {anchorLinks.map(({ key, href }, i) => (
                      <motion.li key={key} custom={i + pageLinks.length} variants={navItemVariants}>
                        <a
                          href={href}
                          onClick={close}
                          className="group flex items-baseline gap-4 py-3 border-b border-white/10"
                        >
                          <span
                            className="text-xs font-mono text-white/30 w-6"
                          >
                            0{i + pageLinks.length + 1}
                          </span>
                          <span
                            className="font-display text-4xl font-semibold text-white/90 group-hover:text-white transition-colors"
                          >
                            {t(key)}
                          </span>
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                {/* Bottom Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.4 }}
                  className="space-y-4"
                >
                  <a
                    href="#contact"
                    onClick={close}
                    className="block w-full text-center py-4 rounded-2xl font-semibold text-white text-lg transition-transform active:scale-95"
                    style={{ background: 'var(--color-blue)' }}
                  >
                    {t('cta')}
                  </a>

                  <div className="flex items-center justify-between">
                    <Link
                      href={altPath}
                      onClick={close}
                      className="text-white/50 text-sm font-semibold tracking-widest uppercase hover:text-white transition-colors"
                    >
                      {altLocale.toUpperCase()} Version
                    </Link>
                    <div className="text-white/30 text-xs font-mono">
                      RS Creative Webdesign
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
