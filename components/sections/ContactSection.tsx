'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useReveal, revealVariants } from '@/lib/useReveal';

const schema = z.object({
  name:    z.string().min(2, 'Bitte mindestens 2 Zeichen eingeben.'),
  email:   z.string().email('Bitte eine gültige E-Mail-Adresse eingeben.'),
  service: z.string().min(1, 'Bitte eine Leistung auswählen.'),
  message: z.string().min(15, 'Bitte mindestens 15 Zeichen eingeben.'),
  privacy: z.literal(true, { errorMap: () => ({ message: 'Bitte zustimmen.' }) }),
});

type FormData = z.infer<typeof schema>;

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <motion.p
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-xs mt-1.5 flex items-center gap-1"
      style={{ color: '#c0392b' }}
      role="alert"
    >
      <AlertCircle size={12} /> {message}
    </motion.p>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 0',
  border: 'none',
  borderBottom: '1px solid #c5d5e5',
  background: 'transparent',
  fontFamily: 'inherit',
  fontSize: '15px',
  fontWeight: 300,
  color: 'var(--color-text)',
  outline: 'none',
  transition: 'border-color 0.2s',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '10px',
  letterSpacing: '2px',
  textTransform: 'uppercase',
  color: 'var(--color-text-muted)',
  marginBottom: '6px',
};

export function ContactSection() {
  const t = useTranslations('contact');
  const { ref, inView } = useReveal();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const services = t.raw('services') as string[];

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  const contactItems = [
    { label: 'Standort', value: 'Stuttgart' },
    { label: 'E-Mail', value: 'hello@rs-creative.de' },
    { label: 'Erreichbarkeit', value: 'Mo-Fr 9-18' },
  ];

  return (
    <section
      id="contact"
      className="section-py"
      style={{ background: 'var(--color-bg)' }}
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* ─── Left Column ─── */}
          <div ref={ref}>
            <motion.div
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={revealVariants.fadeUp}
              className="section-label"
            >
              {t('label')}
            </motion.div>

            <motion.h2
              custom={0.5}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={revealVariants.fadeUp}
              style={{ color: 'var(--color-dark)', marginBottom: '16px' }}
            >
              {t('headline')}
            </motion.h2>

            <motion.p
              custom={1}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={revealVariants.fadeUp}
              style={{
                color: 'var(--color-text-muted)',
                marginBottom: '40px',
                fontSize: '16px',
                lineHeight: 1.7,
              }}
            >
              {t('subline')}
            </motion.p>

            {/* Contact Info Items */}
            {contactItems.map((item, i) => (
              <motion.div
                key={i}
                custom={1.5 + i * 0.2}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                variants={revealVariants.fadeUp}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px 0',
                  borderBottom: '1px solid var(--color-border)',
                }}
              >
                <span style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
                  {item.label}
                </span>
                <span style={{ color: 'var(--color-text)', fontSize: '14px' }}>
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>

          {/* ─── Right Column — Form ─── */}
          <motion.div
            custom={1}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={revealVariants.fadeUp}
          >
            <div
              style={{
                background: 'var(--color-ice)',
                padding: '40px',
                borderRadius: '12px',
                border: '1px solid var(--color-border)',
              }}
            >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                /* ─── Success State ─── */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.1 }}
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{ background: 'var(--color-ice)', color: 'var(--color-blue)' }}
                  >
                    <CheckCircle2 size={32} />
                  </motion.div>
                  <h3
                    className="font-display text-2xl mb-3"
                    style={{ color: 'var(--color-dark)' }}
                  >
                    {t('success_title')}
                  </h3>
                  <p style={{ color: 'var(--color-text-muted)' }}>{t('success_msg')}</p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-8 text-sm underline underline-offset-4 transition-colors"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Neue Anfrage senden
                  </button>
                </motion.div>
              ) : (
                /* ─── Form ─── */
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  aria-label="Kontaktformular"
                  style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
                >
                  {/* Name */}
                  <div>
                    <label htmlFor="name" style={labelStyle}>
                      {t('name')} *
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Daniel Raja-Nigl"
                      {...register('name')}
                      style={{
                        ...inputStyle,
                        borderBottomColor: errors.name ? '#e74c3c' : '#c5d5e5',
                      }}
                      onFocus={e => { e.target.style.borderBottomColor = 'var(--color-blue)'; }}
                      onBlur={e => { e.target.style.borderBottomColor = errors.name ? '#e74c3c' : '#c5d5e5'; }}
                    />
                    <FieldError message={errors.name?.message} />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" style={labelStyle}>
                      {t('email')} *
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="hello@example.com"
                      {...register('email')}
                      style={{
                        ...inputStyle,
                        borderBottomColor: errors.email ? '#e74c3c' : '#c5d5e5',
                      }}
                      onFocus={e => { e.target.style.borderBottomColor = 'var(--color-blue)'; }}
                      onBlur={e => { e.target.style.borderBottomColor = errors.email ? '#e74c3c' : '#c5d5e5'; }}
                    />
                    <FieldError message={errors.email?.message} />
                  </div>

                  {/* Service */}
                  <div>
                    <label htmlFor="service" style={labelStyle}>
                      {t('service')} *
                    </label>
                    <select
                      id="service"
                      {...register('service')}
                      style={{
                        ...inputStyle,
                        borderBottomColor: errors.service ? '#e74c3c' : '#c5d5e5',
                        appearance: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <option value="">{t('service_placeholder')}</option>
                      {services.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <FieldError message={errors.service?.message} />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" style={labelStyle}>
                      {t('message')} *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder={t('message_placeholder')}
                      {...register('message')}
                      style={{
                        ...inputStyle,
                        resize: 'vertical',
                        minHeight: '120px',
                        borderBottomColor: errors.message ? '#e74c3c' : '#c5d5e5',
                      }}
                      onFocus={e => { e.target.style.borderBottomColor = 'var(--color-blue)'; }}
                      onBlur={e => { e.target.style.borderBottomColor = errors.message ? '#e74c3c' : '#c5d5e5'; }}
                    />
                    <FieldError message={errors.message?.message} />
                  </div>

                  {/* Privacy */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        {...register('privacy')}
                        className="mt-0.5 w-4 h-4 rounded flex-shrink-0"
                        style={{ accentColor: 'var(--color-blue)' }}
                      />
                      <span style={{ fontSize: '12px', lineHeight: 1.6, color: 'var(--color-text-muted)' }}>
                        {t('privacy')}{' '}
                        <a
                          href="/datenschutz"
                          className="underline underline-offset-2 transition-colors"
                          style={{ color: 'var(--color-dark)' }}
                          target="_blank"
                          rel="noopener"
                        >
                          Datenschutzerklärung
                        </a>
                      </span>
                    </label>
                    <FieldError message={errors.privacy?.message} />
                  </div>

                  {/* Error Banner */}
                  <AnimatePresence>
                    {status === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-sm"
                        style={{ color: '#c0392b' }}
                      >
                        <AlertCircle size={16} /> {t('error_msg')}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Submit */}
                  <div>
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      style={{
                        background: 'var(--color-blue)',
                        color: 'white',
                        padding: '14px 32px',
                        borderRadius: '8px',
                        fontSize: '13px',
                        fontWeight: 500,
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        border: 'none',
                        cursor: 'pointer',
                        width: '100%',
                        fontFamily: 'inherit',
                        opacity: status === 'loading' ? 0.6 : 1,
                        transition: 'opacity 0.2s',
                      }}
                    >
                      {status === 'loading' ? (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                            style={{
                              display: 'inline-block',
                              width: '12px',
                              height: '12px',
                              border: '2px solid var(--color-border)',
                              borderTopColor: 'var(--color-blue)',
                              borderRadius: '50%',
                            }}
                          />
                          {t('submitting')}
                        </span>
                      ) : (
                        'Nachricht senden \u2192'
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
