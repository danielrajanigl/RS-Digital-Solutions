'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { X, Shield } from 'lucide-react';

type Consent = { analytics: boolean; marketing: boolean };

const STORAGE_KEY = 'rs_cookie_consent';
const EXPIRY_DAYS = 180;

function getStoredConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const { consent, expires } = JSON.parse(raw);
    if (Date.now() > expires) { localStorage.removeItem(STORAGE_KEY); return null; }
    return consent;
  } catch { return null; }
}

function storeConsent(consent: Consent) {
  const expires = Date.now() + EXPIRY_DAYS * 24 * 60 * 60 * 1000;
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ consent, expires }));
}

export function CookieBanner() {
  const t = useTranslations('cookie');
  const [visible, setVisible] = useState(false);
  const [consent, setConsent] = useState<Consent>({ analytics: false, marketing: false });

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored) {
      // Small delay for better UX — page loads first
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  // Listen for "open cookie settings" from footer
  useEffect(() => {
    const handler = () => {
      const stored = getStoredConsent();
      if (stored) setConsent(stored);
      setVisible(true);
    };
    window.addEventListener('openCookieSettings', handler);
    return () => window.removeEventListener('openCookieSettings', handler);
  }, []);

  const save = (c: Consent) => {
    storeConsent(c);
    setVisible(false);
    // Fire analytics init if consented
    if (c.analytics && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('consentAnalytics'));
    }
  };

  const acceptAll  = () => save({ analytics: true, marketing: true });
  const rejectAll  = () => save({ analytics: false, marketing: false });
  const saveChoice = () => save(consent);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop for mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] sm:hidden"
            style={{ background: 'rgba(26,35,50,0.5)', backdropFilter: 'blur(4px)' }}
          />

          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label={t('title')}
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '110%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
            className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:bottom-4 sm:w-[420px] z-[300] rounded-3xl shadow-2xl overflow-hidden"
            style={{
              background: 'var(--color-bg)',
              border: '1px solid var(--color-border)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 pt-6 pb-4"
              style={{ borderBottom: '1px solid var(--color-border)' }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--color-ice)', color: 'var(--color-blue)' }}
                >
                  <Shield size={14} />
                </div>
                <span className="font-display font-semibold text-lg" style={{ color: 'var(--color-dark)' }}>
                  {t('title')}
                </span>
              </div>
              <button
                onClick={rejectAll}
                aria-label="Schließen"
                className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                style={{ color: 'var(--color-text-muted)', background: 'var(--color-ice)' }}
              >
                <X size={14} />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-4">
              <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--color-text-muted)' }}>
                {t('desc')}{' '}
                <a href="/datenschutz" className="underline underline-offset-2" style={{ color: 'var(--color-blue)' }}>
                  {t('privacy_link')}
                </a>
              </p>

              {/* Category toggles */}
              <div className="space-y-2.5 mb-5">
                {/* Necessary – always on */}
                <div
                  className="flex items-center justify-between px-4 py-3 rounded-xl"
                  style={{ background: 'var(--color-ice)' }}
                >
                  <div>
                    <div className="text-xs font-semibold" style={{ color: 'var(--color-dark)' }}>{t('necessary')}</div>
                    <div className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{t('necessary_desc')}</div>
                  </div>
                  {/* Always-on pill */}
                  <div
                    className="w-9 h-5 rounded-full flex items-center px-0.5 cursor-not-allowed"
                    style={{ background: 'var(--color-blue)' }}
                    title="Immer aktiv"
                  >
                    <div className="w-4 h-4 rounded-full bg-white ml-auto" />
                  </div>
                </div>

                {/* Analytics */}
                <Toggle
                  id="analytics"
                  label={t('analytics')}
                  desc={t('analytics_desc')}
                  checked={consent.analytics}
                  onChange={(v) => setConsent((p) => ({ ...p, analytics: v }))}
                />

                {/* Marketing */}
                <Toggle
                  id="marketing"
                  label={t('marketing')}
                  desc={t('marketing_desc')}
                  checked={consent.marketing}
                  onChange={(v) => setConsent((p) => ({ ...p, marketing: v }))}
                />
              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={acceptAll}
                  className="w-full py-3 rounded-2xl font-semibold text-sm text-white transition-all active:scale-95"
                  style={{ background: 'var(--color-blue)' }}
                >
                  {t('accept_all')}
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={saveChoice}
                    className="py-2.5 rounded-2xl font-medium text-sm transition-all active:scale-95"
                    style={{
                      background: 'var(--color-ice)',
                      color: 'var(--color-dark)',
                      border: '1.5px solid var(--color-border)',
                    }}
                  >
                    {t('save')}
                  </button>
                  <button
                    onClick={rejectAll}
                    className="py-2.5 rounded-2xl font-medium text-sm transition-all active:scale-95"
                    style={{
                      background: 'transparent',
                      color: 'var(--color-text-muted)',
                      border: '1.5px solid var(--color-border)',
                    }}
                  >
                    {t('reject_all')}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Toggle({
  id, label, desc, checked, onChange,
}: {
  id: string; label: string; desc: string; checked: boolean; onChange: (v: boolean) => void;
}) {
  return (
    <div
      className="flex items-center justify-between px-4 py-3 rounded-xl"
      style={{ background: 'var(--color-bg-alt)' }}
    >
      <div>
        <div className="text-xs font-semibold" style={{ color: 'var(--color-dark)' }}>{label}</div>
        <div className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{desc}</div>
      </div>
      <button
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="w-9 h-5 rounded-full flex items-center px-0.5 transition-all duration-300 flex-shrink-0 ml-4"
        style={{ background: checked ? 'var(--color-blue)' : 'var(--color-border)' }}
      >
        <motion.div
          animate={{ x: checked ? 16 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="w-4 h-4 rounded-full bg-white shadow-sm"
        />
      </button>
    </div>
  );
}
