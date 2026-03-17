# RS Creative Webdesign — Website

Professionelle Next.js Website für RS Creative Webdesign.

## Tech Stack

| Technologie | Zweck |
|---|---|
| **Next.js 14** | Framework (App Router) |
| **Framer Motion** | Animationen, Parallax, Page Transitions |
| **Tailwind CSS** | Styling & Design System |
| **next-intl** | DE/EN Internationalisierung |
| **react-hook-form + Zod** | Formular-Validierung |
| **TypeScript** | Typsicherheit |

## Setup

```bash
# 1. Dependencies installieren
npm install

# 2. Umgebungsvariablen konfigurieren
cp .env.example .env.local
# → RESEND_API_KEY eintragen für Kontaktformular-Mails

# 3. Entwicklungsserver starten
npm run dev
# → http://localhost:3000
```

## Projektstruktur

```
rs-creative/
├── app/
│   ├── [locale]/          # Locale-aware Routes (DE/EN)
│   │   ├── layout.tsx     # Root Layout + Fonts + SEO
│   │   └── page.tsx       # Homepage (alle Sections)
│   └── api/
│       └── contact/       # Kontaktformular API Route
├── components/
│   ├── layout/
│   │   ├── Header.tsx     # Animated Header + Burger Menu
│   │   └── Footer.tsx     # Footer mit CTA-Banner
│   ├── sections/
│   │   ├── HeroSection.tsx        # Parallax Hero
│   │   ├── ServicesSection.tsx    # Service Cards Grid
│   │   ├── PortfolioSection.tsx   # Filtered Portfolio
│   │   ├── TestimonialsSection.tsx # Auto-Scroll Carousel
│   │   ├── AboutSection.tsx       # Über uns + Werte
│   │   ├── FaqSection.tsx         # Animated Accordion
│   │   └── ContactSection.tsx     # Kontaktformular
│   └── ui/
│       ├── MagneticButton.tsx    # Cursor-Tracking Button
│       └── CookieBanner.tsx      # DSGVO Cookie Consent
├── lib/
│   ├── i18n.ts           # next-intl Konfiguration
│   └── useReveal.ts      # Scroll-Reveal Hook + Variants
├── messages/
│   ├── de.json           # Deutsche Übersetzungen
│   └── en.json           # Englische Übersetzungen
├── styles/
│   └── globals.css       # Design Tokens, Base Styles
├── middleware.ts          # i18n Routing Middleware
└── tailwind.config.js    # Earthy Warm Design System
```

## Design System

### Farben (Earthy Warm)
- `--color-bg`: `#fdf8f0` — Creme Hintergrund
- `--color-bark`: `#3d2b1f` — Dunkelbraun (Primär)
- `--color-clay`: `#c4673a` — Terrakotta (Akzent)
- `--color-moss`: `#5a6b4f` — Moosgrün (Sekundär)
- `--color-sand`: `#e8d8c3` — Sand (Oberflächen)

### Typografie
- **Display/Headlines**: Cormorant Garamond (elegant, serif)
- **Body/UI**: DM Sans (modern, lesbar)
- **Code/Mono**: DM Mono

### Animationen (Framer Motion)
- Burger Menu: Circle Clip-Path Reveal
- Hero: Line-by-Line Text Reveal
- Cards: Fade-Up mit Stagger
- Portfolio: Layout Animation mit AnimatePresence
- Parallax: useScroll + useTransform
- Testimonials: RAF-based Auto-Scroll
- FAQ: Height Accordion

## Kontaktformular aktivieren

In `app/api/contact/route.ts` den Resend-Block einkommentieren:

```bash
npm install resend
```

```ts
// .env.local
RESEND_API_KEY=re_xxxxxxxxxxxx
```

## Deployment (Vercel)

```bash
# Vercel CLI
npm i -g vercel
vercel

# Oder: Push to GitHub → Vercel auto-deploy
```

## DSGVO Compliance

✅ Selbst-gehostete Fonts (lokale `.woff2` empfohlen für Produktion)
✅ Cookie-Consent Banner mit granularen Optionen
✅ Ablehnen-Button gleichwertig mit Akzeptieren
✅ Einwilligung wird 180 Tage gespeichert
✅ Kontaktformular mit Privacy-Checkbox
✅ Impressum + Datenschutz in Footer

## Nächste Schritte

1. [ ] Fonts lokal hosten (Google Fonts durch `.woff2` Dateien ersetzen)
2. [ ] `RESEND_API_KEY` konfigurieren
3. [ ] Echte Projektbilder im Portfolio eintragen
4. [ ] Impressum + Datenschutz Seiten erstellen
5. [ ] Domain konfigurieren + SSL aktivieren
6. [ ] Google Analytics (mit Cookie-Consent-Guard) einbinden
