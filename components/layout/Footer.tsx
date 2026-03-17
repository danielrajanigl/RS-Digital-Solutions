'use client';

import { motion } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { Instagram, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import { useReveal, revealVariants } from '@/lib/useReveal';

const anchorLinks = [
  { key: 'portfolio', href: '#portfolio' },
  { key: 'about', href: '#about' },
  { key: 'contact', href: '#contact' },
];

const pageLinks = [
  { key: 'leistungen', href: '/leistungen' },
  { key: 'guides', href: '/guides' },
];

const serviceLinks = [
  { key: 'webdesign', href: '/leistungen/webdesign' },
  { key: 'seo', href: '/leistungen/seo' },
  { key: 'branding', href: '/leistungen/branding' },
  { key: 'social-media', href: '/leistungen/social-media' },
  { key: 'marketing', href: '/leistungen/marketing' },
  { key: 'ki-loesungen', href: '/leistungen/ki-loesungen' },
  { key: 'gastronomie', href: '/leistungen/gastronomie' },
];

const socials = [
  { icon: Instagram, href: 'https://instagram.com/rscreative', label: 'Instagram' },
  { icon: Linkedin,  href: 'https://linkedin.com/company/rscreative', label: 'LinkedIn' },
  { icon: Github,    href: 'https://github.com/rscreative', label: 'GitHub' },
];

export function Footer() {
  const t = useTranslations();
  const nav = useTranslations('nav');
  const footer = useTranslations('footer');
  const leistungen = useTranslations('leistungen');
  const locale = useLocale();
  const localePath = locale === 'de' ? '' : `/${locale}`;
  const { ref, inView } = useReveal({ threshold: 0.05 });

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      ref={ref}
      style={{ background: 'var(--color-dark)', color: 'rgba(253,248,240,0.65)' }}
    >
      {/* ─── CTA Banner ─── */}
      <div
        className="border-b"
        style={{ borderColor: 'rgba(253,248,240,0.08)' }}
      >
        <div className="container py-16">
          <motion.div
            initial="hidden" animate={inView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            className="flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div>
              <p className="text-xs tracking-widest uppercase mb-2" style={{ color: 'var(--color-blue)' }}>
                Bereit?
              </p>
              <h2 className="text-white" style={{ fontSize: 'clamp(1.5rem, 2vw + 1rem, 2.5rem)' }}>
                Lassen Sie uns zusammenarbeiten.
              </h2>
            </div>
            <a
              href="#contact"
              className="group flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-white transition-all whitespace-nowrap"
              style={{ background: 'var(--color-blue)', border: '2px solid var(--color-blue)' }}
            >
              Projekt starten
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>
      </div>

      {/* ─── Main Footer Grid ─── */}
      <div className="container py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <motion.div
            initial="hidden" animate={inView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                style={{ background: 'var(--color-blue)' }}
              >
                RS
              </div>
              <span className="font-display font-semibold text-xl text-white">Creative</span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(253,248,240,0.45)' }}>
              {footer('tagline')}
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
                  style={{ background: 'rgba(253,248,240,0.08)', color: 'rgba(253,248,240,0.6)' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'var(--color-blue)';
                    (e.currentTarget as HTMLElement).style.color = 'white';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(253,248,240,0.08)';
                    (e.currentTarget as HTMLElement).style.color = 'rgba(253,248,240,0.6)';
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial="hidden" animate={inView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            custom={0.3}
          >
            <h4
              className="text-xs font-semibold tracking-widest uppercase mb-5"
              style={{ color: 'rgba(253,248,240,0.35)' }}
            >
              {footer('nav_label')}
            </h4>
            <ul className="space-y-3">
              {pageLinks.map(({ key, href }) => (
                <li key={key}>
                  <Link
                    href={`${localePath}${href}`}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: 'rgba(253,248,240,0.55)' }}
                  >
                    {nav(key)}
                  </Link>
                </li>
              ))}
              {anchorLinks.map(({ key, href }) => (
                <li key={key}>
                  <a
                    href={href}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: 'rgba(253,248,240,0.55)' }}
                  >
                    {nav(key)}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial="hidden" animate={inView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            custom={0.5}
          >
            <h4
              className="text-xs font-semibold tracking-widest uppercase mb-5"
              style={{ color: 'rgba(253,248,240,0.35)' }}
            >
              {leistungen('title')}
            </h4>
            <ul className="space-y-3 text-sm" style={{ color: 'rgba(253,248,240,0.55)' }}>
              {serviceLinks.map(({ key, href }) => (
                <li key={key}>
                  <Link
                    href={`${localePath}${href}`}
                    className="transition-colors hover:text-white"
                  >
                    {leistungen(`services.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal + Contact */}
          <motion.div
            initial="hidden" animate={inView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
            custom={0.7}
          >
            <h4
              className="text-xs font-semibold tracking-widest uppercase mb-5"
              style={{ color: 'rgba(253,248,240,0.35)' }}
            >
              {footer('legal_label')}
            </h4>
            <ul className="space-y-3 text-sm mb-8" style={{ color: 'rgba(253,248,240,0.55)' }}>
              <li><Link href="/impressum" className="transition-colors hover:text-white">{footer('impressum')}</Link></li>
              <li><Link href="/datenschutz" className="transition-colors hover:text-white">{footer('datenschutz')}</Link></li>
              <li>
                <button
                  onClick={() => {
                    const event = new CustomEvent('openCookieSettings');
                    window.dispatchEvent(event);
                  }}
                  className="text-left transition-colors hover:text-white"
                  style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', font: 'inherit' }}
                >
                  {footer('cookies')}
                </button>
              </li>
            </ul>

            <div className="text-xs space-y-1" style={{ color: 'rgba(253,248,240,0.3)' }}>
              <p>Stuttgart, Deutschland</p>
              <p>hello@rs-creative.de</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ─── Bottom Bar ─── */}
      <div
        className="border-t"
        style={{ borderColor: 'rgba(253,248,240,0.07)' }}
      >
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: 'rgba(253,248,240,0.3)' }}>
            {footer('copyright')}
          </p>

          {/* Back to top */}
          <button
            onClick={scrollTop}
            className="flex items-center gap-1.5 text-xs transition-colors hover:text-white"
            style={{ color: 'rgba(253,248,240,0.35)', background: 'none', border: 'none', cursor: 'pointer' }}
            aria-label="Zurück nach oben"
          >
            Nach oben
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            >
              ↑
            </motion.div>
          </button>
        </div>
      </div>
    </footer>
  );
}
