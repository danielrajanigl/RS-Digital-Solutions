// =============================================================================
// Programmatic SEO — Leistungen / Services (7 Kernleistungen)
// =============================================================================

import type { Service } from './types';

export const services: Service[] = [
  // ---------------------------------------------------------------------------
  // 1. Webdesign & Entwicklung
  // ---------------------------------------------------------------------------
  {
    slug: 'webdesign',
    name: 'Webdesign & Entwicklung',
    titleTemplate: 'Professionelles Webdesign in {city}',
    h1: 'Webdesign & Entwicklung — Websites, die verkaufen',
    description:
      'Wir entwickeln moderne, schnelle und suchmaschinenoptimierte Websites mit Next.js, React und Tailwind CSS. Jede Website wird individuell auf Ihre Marke und Zielgruppe zugeschnitten — keine Templates, keine Kompromisse.',
    metaDescription:
      'Professionelles Webdesign & Entwicklung mit Next.js und React. Schnelle, SEO-optimierte Websites für Unternehmen in der Region Stuttgart. Jetzt Angebot anfordern.',
    keywords: [
      'Webdesign',
      'Webentwicklung',
      'Next.js',
      'React',
      'Tailwind CSS',
      'Responsive Design',
      'Website erstellen lassen',
      'Webdesign Agentur',
    ],
    icon: 'Monitor',
    features: [
      {
        title: 'Individuelles Design',
        description:
          'Jede Website wird von Grund auf gestaltet — angepasst an Ihre Markenidentität, Zielgruppe und Geschäftsziele. Kein Template-Einerlei, sondern maßgeschneiderte Lösungen.',
      },
      {
        title: 'Blitzschnelle Performance',
        description:
          'Wir setzen auf Next.js und serverseitiges Rendering für optimale Ladezeiten. Google belohnt schnelle Websites mit besseren Rankings — Ihre Besucher mit höherer Conversion.',
      },
      {
        title: 'SEO von Anfang an',
        description:
          'Suchmaschinenoptimierung ist kein Nachgedanke, sondern Kernbestandteil jeder Website. Sauberer Code, strukturierte Daten und technisches SEO sind bei uns Standard.',
      },
      {
        title: 'Responsive auf allen Geräten',
        description:
          'Ob Smartphone, Tablet oder Desktop — Ihre Website sieht überall perfekt aus. Mobile-first-Entwicklung sorgt für ein optimales Erlebnis auf jedem Bildschirm.',
      },
      {
        title: 'CMS & Content-Management',
        description:
          'Bearbeiten Sie Ihre Inhalte selbstständig über ein intuitives Content-Management-System. Wir schulen Sie ein und stehen bei Fragen jederzeit zur Verfügung.',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Erstgespräch & Analyse',
        description:
          'Wir lernen Ihr Unternehmen, Ihre Zielgruppe und Ihre Ziele kennen. In einem kostenlosen Erstgespräch analysieren wir den Status quo und definieren die Anforderungen.',
      },
      {
        step: 2,
        title: 'Konzept & Wireframes',
        description:
          'Auf Basis der Analyse erstellen wir ein detailliertes Konzept mit Seitenstruktur, User Journeys und Wireframes. Sie sehen frühzeitig, wie Ihre Website aufgebaut sein wird.',
      },
      {
        step: 3,
        title: 'Design & Prototyp',
        description:
          'Unser Design-Team gestaltet pixelgenaue Entwürfe in Figma. Sie erhalten einen interaktiven Prototyp, den Sie vor der Entwicklung testen und freigeben.',
      },
      {
        step: 4,
        title: 'Entwicklung & Testing',
        description:
          'Wir setzen das Design mit Next.js, React und Tailwind CSS um. Umfassende Tests auf verschiedenen Geräten und Browsern stellen die Qualität sicher.',
      },
      {
        step: 5,
        title: 'Launch & Betreuung',
        description:
          'Nach dem Go-Live überwachen wir die Performance und stehen für Optimierungen bereit. Auf Wunsch bieten wir laufende Wartung und Weiterentwicklung.',
      },
    ],
    pricing: [
      {
        tier: 'Starter',
        price: 'ab 2.900 €',
        includes: [
          'Bis zu 5 Seiten',
          'Responsive Design',
          'Grundlegendes SEO-Setup',
          'Kontaktformular',
          'SSL-Zertifikat',
          'Google Analytics Einrichtung',
        ],
      },
      {
        tier: 'Professional',
        price: 'ab 5.900 €',
        includes: [
          'Bis zu 15 Seiten',
          'Individuelles Design',
          'CMS-Integration',
          'Erweitertes SEO',
          'Blog-Funktion',
          'Mehrsprachigkeit (DE/EN)',
          'Performance-Optimierung',
          '3 Monate Support',
        ],
      },
      {
        tier: 'Enterprise',
        price: 'ab 12.000 €',
        includes: [
          'Unbegrenzte Seiten',
          'Maßgeschneiderte Funktionen',
          'E-Commerce-Integration',
          'API-Anbindungen',
          'Multilinguale Website',
          'Laufende Wartung & Support',
          'Persönlicher Ansprechpartner',
          'A/B-Testing-Setup',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wie lange dauert die Erstellung einer Website?',
        answer:
          'Je nach Umfang planen wir 4 bis 12 Wochen ein. Eine einfache Website mit 5 Seiten ist in etwa 4-6 Wochen fertig, komplexere Projekte mit CMS, Blog und speziellen Funktionen benötigen 8-12 Wochen. Wir geben Ihnen im Erstgespräch eine realistische Zeitplanung.',
      },
      {
        question: 'Warum setzt ihr auf Next.js statt WordPress?',
        answer:
          'Next.js bietet deutlich bessere Performance, Sicherheit und SEO-Möglichkeiten als WordPress. Die Ladezeiten sind spürbar schneller, es gibt keine Plugin-Sicherheitslücken und Google belohnt moderne Frameworks mit besseren Rankings. Für Content-Pflege binden wir ein Headless CMS an.',
      },
      {
        question: 'Kann ich meine Website selbst pflegen?',
        answer:
          'Ja, absolut. Wir integrieren ein benutzerfreundliches Content-Management-System, über das Sie Texte, Bilder und Inhalte eigenständig ändern können. Dazu erhalten Sie eine persönliche Einschulung und eine Dokumentation.',
      },
      {
        question: 'Was kostet eine professionelle Website?',
        answer:
          'Die Kosten hängen vom Umfang und den gewünschten Funktionen ab. Unsere Starter-Pakete beginnen bei 2.900 €, umfangreichere Projekte liegen zwischen 5.900 € und 12.000 €+. Im kostenlosen Erstgespräch erstellen wir ein individuelles Angebot.',
      },
      {
        question: 'Bietet ihr auch Hosting und Wartung an?',
        answer:
          'Ja, wir bieten Hosting über Vercel oder eigene Server sowie monatliche Wartungspakete an. Diese umfassen Sicherheitsupdates, Performance-Monitoring, regelmäßige Backups und einen priorisierten Support-Kanal.',
      },
      {
        question: 'Ist die Website für Mobilgeräte optimiert?',
        answer:
          'Selbstverständlich. Wir entwickeln nach dem Mobile-first-Prinzip — das bedeutet, die mobile Version wird zuerst gestaltet und dann für größere Bildschirme erweitert. So stellen wir sicher, dass Ihre Website auf jedem Gerät perfekt funktioniert.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. SEO & Suchmaschinenoptimierung
  // ---------------------------------------------------------------------------
  {
    slug: 'seo',
    name: 'SEO & Suchmaschinenoptimierung',
    titleTemplate: 'SEO & Suchmaschinenoptimierung in {city}',
    h1: 'SEO & Suchmaschinenoptimierung — Sichtbar werden, gefunden werden',
    description:
      'Wir bringen Ihr Unternehmen auf Seite 1 bei Google. Mit datengetriebener Suchmaschinenoptimierung, Local SEO und Content-Strategien steigern wir Ihre Sichtbarkeit nachhaltig und messbar.',
    metaDescription:
      'SEO-Agentur in der Region Stuttgart. Local SEO, technische Optimierung und Content-Strategie für mehr Sichtbarkeit bei Google. Kostenlose Erstanalyse anfordern.',
    keywords: [
      'SEO',
      'Suchmaschinenoptimierung',
      'Local SEO',
      'Google Ranking',
      'SEO Agentur',
      'Google My Business',
      'OnPage SEO',
      'OffPage SEO',
    ],
    icon: 'Search',
    features: [
      {
        title: 'Technisches SEO-Audit',
        description:
          'Wir analysieren Ihre Website auf technische Fehler, Ladezeiten, Core Web Vitals und Crawlability. Sie erhalten einen detaillierten Report mit priorisierten Maßnahmen.',
      },
      {
        title: 'Local SEO & Google Maps',
        description:
          'Für lokale Unternehmen optimieren wir Ihr Google Unternehmensprofil, lokale Verzeichnisse und standortbezogene Keywords. So werden Sie in Ihrer Stadt gefunden.',
      },
      {
        title: 'Keyword-Strategie & Content',
        description:
          'Wir identifizieren die profitabelsten Keywords für Ihr Geschäft und erstellen eine Content-Strategie, die diese Suchbegriffe gezielt abdeckt.',
      },
      {
        title: 'OnPage-Optimierung',
        description:
          'Von Meta-Tags über Überschriftenstruktur bis zu internen Verlinkungen — wir optimieren jede Seite Ihrer Website für maximale Suchmaschinen-Relevanz.',
      },
      {
        title: 'Monatliches Reporting',
        description:
          'Sie erhalten transparente monatliche Reports mit Ranking-Entwicklung, Traffic-Zahlen und umgesetzten Maßnahmen. Keine Blackbox, sondern nachvollziehbare Ergebnisse.',
      },
    ],
    process: [
      {
        step: 1,
        title: 'SEO-Audit & Analyse',
        description:
          'Wir analysieren Ihre aktuelle Sichtbarkeit, die Wettbewerber und das Suchvolumen Ihrer relevanten Keywords. Ein umfassendes Audit deckt technische und inhaltliche Schwächen auf.',
      },
      {
        step: 2,
        title: 'Strategie & Keyword-Mapping',
        description:
          'Auf Basis der Analyse erstellen wir eine SEO-Strategie mit priorisierten Keywords, Content-Plan und technischem Fahrplan. Jede Seite bekommt ein klares Keyword-Ziel.',
      },
      {
        step: 3,
        title: 'Technische Optimierung',
        description:
          'Wir beheben technische Fehler, optimieren die Ladezeiten, implementieren strukturierte Daten und sorgen für eine saubere Seitenarchitektur.',
      },
      {
        step: 4,
        title: 'Content & OnPage',
        description:
          'Wir erstellen und optimieren Inhalte, die sowohl Nutzer als auch Suchmaschinen überzeugen. Jeder Text wird für ein spezifisches Keyword-Cluster geschrieben.',
      },
      {
        step: 5,
        title: 'Monitoring & Iteration',
        description:
          'SEO ist ein laufender Prozess. Wir überwachen Rankings, analysieren Nutzerverhalten und passen die Strategie kontinuierlich an neue Entwicklungen an.',
      },
    ],
    pricing: [
      {
        tier: 'Starter',
        price: 'ab 490 €/Monat',
        includes: [
          'SEO-Audit (einmalig)',
          'Keyword-Recherche',
          'Google Unternehmensprofil',
          'Basis-OnPage-Optimierung',
          'Monatlicher Report',
        ],
      },
      {
        tier: 'Professional',
        price: 'ab 990 €/Monat',
        includes: [
          'Umfassendes SEO-Audit',
          'Content-Erstellung (4 Beiträge/Monat)',
          'Technische Optimierung',
          'Local SEO (Multi-Location)',
          'Backlink-Aufbau',
          'Wöchentliches Reporting',
          'Persönlicher SEO-Manager',
        ],
      },
      {
        tier: 'Enterprise',
        price: 'ab 2.400 €/Monat',
        includes: [
          'Vollumfängliche SEO-Betreuung',
          'Content-Strategie & Produktion',
          'Programmatic SEO',
          'Internationales SEO',
          'Wettbewerbsanalysen',
          'Conversion-Rate-Optimierung',
          'Dediziertes SEO-Team',
          'Wöchentliche Strategy-Calls',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wie schnell sehe ich Ergebnisse bei SEO?',
        answer:
          'Erste Verbesserungen sind oft schon nach 4-8 Wochen sichtbar, besonders bei technischen Optimierungen und Local SEO. Nachhaltige Top-Rankings für umkämpfte Keywords benötigen in der Regel 3-6 Monate. SEO ist eine Investition, die mit der Zeit exponentiell wächst.',
      },
      {
        question: 'Was ist Local SEO und brauche ich das?',
        answer:
          'Local SEO optimiert Ihre Online-Präsenz für standortbezogene Suchanfragen wie „Webdesign Stuttgart" oder „Restaurant in der Nähe". Wenn Sie Kunden in Ihrer Region ansprechen, ist Local SEO unverzichtbar — es umfasst Google Maps, lokale Verzeichnisse und standortbezogene Inhalte.',
      },
      {
        question: 'Garantiert ihr mir Platz 1 bei Google?',
        answer:
          'Nein, seriöse SEO-Agenturen geben keine Ranking-Garantien. Google hat über 200 Ranking-Faktoren, die sich ständig ändern. Was wir garantieren: eine datengetriebene Strategie, transparente Arbeit und messbare Verbesserungen Ihrer Sichtbarkeit.',
      },
      {
        question: 'Was unterscheidet euch von anderen SEO-Agenturen?',
        answer:
          'Wir kombinieren technisches SEO-Know-how mit echter Webentwicklungs-Kompetenz. Während andere Agenturen nur beraten, setzen wir technische Optimierungen direkt um. Zudem arbeiten wir mit programmatischem SEO — ein Ansatz, der hunderte optimierte Seiten skalierbar erstellt.',
      },
      {
        question: 'Kann ich SEO auch einmalig beauftragen?',
        answer:
          'Ja, wir bieten einmalige SEO-Audits und Optimierungspakete an. Allerdings empfehlen wir eine laufende Betreuung, da SEO ein kontinuierlicher Prozess ist. Google-Algorithmen ändern sich ständig, und auch Ihre Wettbewerber optimieren laufend.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Logo & Brand Design
  // ---------------------------------------------------------------------------
  {
    slug: 'branding',
    name: 'Logo & Brand Design',
    titleTemplate: 'Logo & Brand Design in {city}',
    h1: 'Logo & Brand Design — Ihre Marke, unverwechselbar',
    description:
      'Wir entwickeln Markenidentitäten, die im Gedächtnis bleiben. Von der Logo-Gestaltung über Corporate Design bis zum vollständigen Brand Book — wir geben Ihrem Unternehmen ein Gesicht.',
    metaDescription:
      'Logo-Design & Branding-Agentur in der Region Stuttgart. Corporate Design, Markenidentität und Brand Books für Unternehmen. Kostenlose Erstberatung.',
    keywords: [
      'Logo Design',
      'Branding',
      'Corporate Design',
      'Markenidentität',
      'Brand Design',
      'Logogestaltung',
      'CI-Entwicklung',
      'Brand Book',
    ],
    icon: 'Palette',
    features: [
      {
        title: 'Logo-Design',
        description:
          'Wir gestalten einprägsame Logos, die Ihre Markenwerte visuell transportieren. Jedes Logo wird in verschiedenen Varianten für Print, Web und Social Media geliefert.',
      },
      {
        title: 'Corporate Design System',
        description:
          'Farben, Schriften, Bildsprache und Gestaltungsraster — wir entwickeln ein konsistentes Design-System, das Ihre Marke über alle Kanäle hinweg einheitlich erscheinen lässt.',
      },
      {
        title: 'Brand Book & Guidelines',
        description:
          'In einem umfassenden Brand Book dokumentieren wir alle Gestaltungsrichtlinien. So stellen Sie sicher, dass Ihre Marke auch von externen Partnern korrekt eingesetzt wird.',
      },
      {
        title: 'Geschäftsausstattung',
        description:
          'Visitenkarten, Briefpapier, E-Mail-Signaturen und Präsentationsvorlagen — wir gestalten Ihre gesamte Geschäftsausstattung im neuen Corporate Design.',
      },
      {
        title: 'Brand Strategy & Positionierung',
        description:
          'Bevor wir gestalten, erarbeiten wir gemeinsam Ihre Markenpositionierung. Wer ist Ihre Zielgruppe? Was macht Sie einzigartig? Was soll Ihre Marke vermitteln?',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Brand Discovery Workshop',
        description:
          'In einem gemeinsamen Workshop erarbeiten wir Ihre Markenwerte, Positionierung und Zielgruppe. Wir analysieren Wettbewerber und definieren, was Ihre Marke einzigartig macht.',
      },
      {
        step: 2,
        title: 'Moodboard & Konzeption',
        description:
          'Wir erstellen Moodboards mit Stilrichtungen und präsentieren erste Konzeptansätze. Sie wählen die Richtung, die am besten zu Ihrer Marke passt.',
      },
      {
        step: 3,
        title: 'Logo-Entwicklung',
        description:
          'Auf Basis des gewählten Konzepts entwickeln wir 2-3 Logo-Entwürfe. Nach Ihrer Auswahl verfeinern wir den Favoriten in mehreren Iterationsrunden.',
      },
      {
        step: 4,
        title: 'Corporate Design Ausarbeitung',
        description:
          'Wir leiten aus dem Logo das vollständige Corporate Design ab: Farbpalette, Typografie, Bildstil, Icons und Gestaltungsraster.',
      },
      {
        step: 5,
        title: 'Übergabe & Brand Book',
        description:
          'Sie erhalten alle Dateien in sämtlichen Formaten (SVG, PNG, PDF) sowie ein detailliertes Brand Book mit Anwendungsbeispielen und Richtlinien.',
      },
    ],
    pricing: [
      {
        tier: 'Starter',
        price: 'ab 1.200 €',
        includes: [
          'Logo-Design (3 Entwürfe)',
          '2 Korrekturschleifen',
          'Farbpalette & Schriftwahl',
          'Alle Dateiformate',
          'Nutzungsrechte vollumfänglich',
        ],
      },
      {
        tier: 'Professional',
        price: 'ab 3.500 €',
        includes: [
          'Brand Discovery Workshop',
          'Logo-Design (5 Entwürfe)',
          'Corporate Design System',
          'Geschäftsausstattung',
          'Social-Media-Templates',
          'Brand Book (digital)',
          '3 Korrekturschleifen',
        ],
      },
      {
        tier: 'Enterprise',
        price: 'ab 8.000 €',
        includes: [
          'Vollständige Markenentwicklung',
          'Brand Strategy & Positionierung',
          'Wettbewerbsanalyse',
          'Logo + Corporate Design',
          'Brand Book (Print & Digital)',
          'Geschäftsausstattung komplett',
          'Fahrzeugbeschriftung',
          'Verpackungsdesign',
          'Unbegrenzte Korrekturrunden',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wie viele Logo-Entwürfe bekomme ich?',
        answer:
          'Im Starter-Paket erhalten Sie 3 verschiedene Logo-Entwürfe, im Professional-Paket 5. Jeder Entwurf verfolgt einen eigenständigen gestalterischen Ansatz. Den Favoriten verfeinern wir dann in 2-3 Korrekturschleifen bis zur Perfektion.',
      },
      {
        question: 'Erhalte ich die vollen Nutzungsrechte?',
        answer:
          'Ja, nach Projektabschluss und vollständiger Bezahlung gehen alle Nutzungsrechte an Sie über. Sie können das Logo und die Gestaltungselemente uneingeschränkt für alle geschäftlichen Zwecke verwenden.',
      },
      {
        question: 'Was ist ein Brand Book und brauche ich das?',
        answer:
          'Ein Brand Book ist ein Handbuch, das alle Regeln für den Einsatz Ihrer Marke dokumentiert — von Logo-Platzierung über Farben bis zur Bildsprache. Es ist besonders wichtig, wenn mehrere Personen oder externe Partner mit Ihrer Marke arbeiten.',
      },
      {
        question: 'Wie lange dauert ein Branding-Projekt?',
        answer:
          'Ein reines Logo-Design ist in 2-3 Wochen fertig. Ein vollständiges Branding-Projekt mit Workshop, Corporate Design und Brand Book dauert 4-8 Wochen. Die Timeline hängt auch von der Geschwindigkeit Ihres Feedbacks ab.',
      },
      {
        question: 'Könnt ihr auch ein bestehendes Logo modernisieren?',
        answer:
          'Ja, ein Logo-Redesign oder eine Modernisierung bestehender Marken gehört zu unseren häufigsten Aufträgen. Wir bewahren den Wiedererkennungswert und bringen gleichzeitig die Gestaltung auf ein zeitgemäßes Niveau.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. Social Media Marketing
  // ---------------------------------------------------------------------------
  {
    slug: 'social-media',
    name: 'Social Media Marketing',
    titleTemplate: 'Social Media Marketing in {city}',
    h1: 'Social Media Marketing — Reichweite, die zählt',
    description:
      'Wir entwickeln Social-Media-Strategien, die Ihre Zielgruppe erreichen und begeistern. Von Content-Erstellung über Community Management bis zu Paid Advertising — wir machen Ihre Marke auf Instagram, TikTok und Facebook sichtbar.',
    metaDescription:
      'Social Media Agentur in der Region Stuttgart. Instagram, TikTok & Facebook Marketing für Unternehmen. Content-Erstellung, Ads & Strategie. Jetzt beraten lassen.',
    keywords: [
      'Social Media Marketing',
      'Instagram Marketing',
      'TikTok Marketing',
      'Facebook Werbung',
      'Social Media Agentur',
      'Content Creation',
      'Social Ads',
      'Community Management',
    ],
    icon: 'Share2',
    features: [
      {
        title: 'Content-Erstellung',
        description:
          'Wir produzieren hochwertigen Content für Ihre Social-Media-Kanäle: Bilder, Videos, Reels und Stories, die Ihre Zielgruppe ansprechen und Engagement erzeugen.',
      },
      {
        title: 'Social Media Strategie',
        description:
          'Welche Plattformen sind für Ihr Unternehmen relevant? Welche Inhalte funktionieren? Wir entwickeln eine datengestützte Strategie mit klarem Posting-Plan und Zielsetzung.',
      },
      {
        title: 'Paid Social Advertising',
        description:
          'Mit gezielten Werbeanzeigen auf Instagram, Facebook und TikTok erreichen wir exakt Ihre Wunschzielgruppe. Wir optimieren Kampagnen laufend für maximalen ROAS.',
      },
      {
        title: 'Community Management',
        description:
          'Wir beantworten Kommentare und Nachrichten in Ihrem Namen, moderieren Diskussionen und bauen eine aktive Community rund um Ihre Marke auf.',
      },
      {
        title: 'Influencer Kooperationen',
        description:
          'Wir identifizieren passende Influencer in Ihrer Region oder Branche und koordinieren Kooperationen, die authentisch zu Ihrer Marke passen.',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Analyse & Zieldefinition',
        description:
          'Wir analysieren Ihre aktuelle Social-Media-Präsenz, die Ihrer Wettbewerber und definieren messbare Ziele: Reichweite, Engagement, Leads oder Umsatz.',
      },
      {
        step: 2,
        title: 'Strategieentwicklung',
        description:
          'Wir erstellen eine maßgeschneiderte Social-Media-Strategie mit Plattform-Auswahl, Content-Pillars, Posting-Frequenz und Tone of Voice.',
      },
      {
        step: 3,
        title: 'Content-Produktion',
        description:
          'Unser Kreativteam produziert den Content: Fotoshootings, Videodrehs, Grafiken und Texte. Alles abgestimmt auf Ihre Marke und die jeweilige Plattform.',
      },
      {
        step: 4,
        title: 'Publishing & Ads',
        description:
          'Wir veröffentlichen die Inhalte nach Redaktionsplan und schalten gezielte Werbekampagnen. A/B-Tests sorgen für die optimale Ansprache.',
      },
      {
        step: 5,
        title: 'Reporting & Optimierung',
        description:
          'Monatliche Reports zeigen die Entwicklung Ihrer KPIs. Auf Basis der Daten optimieren wir Strategie und Content kontinuierlich.',
      },
    ],
    pricing: [
      {
        tier: 'Starter',
        price: 'ab 590 €/Monat',
        includes: [
          '1 Plattform (Instagram oder Facebook)',
          '8 Posts pro Monat',
          'Content-Erstellung (Grafiken)',
          'Basis-Community-Management',
          'Monatlicher Report',
        ],
      },
      {
        tier: 'Professional',
        price: 'ab 1.490 €/Monat',
        includes: [
          '2-3 Plattformen',
          '16 Posts + 8 Stories pro Monat',
          'Video-Content (Reels/TikTok)',
          'Community Management',
          'Paid Social Budget-Management',
          'Influencer-Recherche',
          'Bi-weekly Strategy Calls',
        ],
      },
      {
        tier: 'Enterprise',
        price: 'ab 3.500 €/Monat',
        includes: [
          'Alle relevanten Plattformen',
          'Täglicher Content',
          'Professionelle Video-Produktion',
          'Vollständiges Community Management',
          'Paid Social Campaigns',
          'Influencer Management',
          'Echtzeit-Reporting Dashboard',
          'Dedizierter Social Media Manager',
        ],
      },
    ],
    faqs: [
      {
        question: 'Welche Social-Media-Plattformen sind für mein Unternehmen relevant?',
        answer:
          'Das hängt von Ihrer Zielgruppe ab. Instagram eignet sich für visuelle Branchen wie Gastronomie, Mode und Lifestyle. LinkedIn ist ideal für B2B-Unternehmen. TikTok erreicht eine junge Zielgruppe. Facebook bleibt relevant für lokale Unternehmen und Events. Wir beraten Sie im Erstgespräch individuell.',
      },
      {
        question: 'Wie oft sollte ich auf Social Media posten?',
        answer:
          'Qualität schlägt Quantität, aber Regelmäßigkeit ist wichtig. Für Instagram empfehlen wir 3-4 Feed-Posts und tägliche Stories pro Woche. Auf TikTok sind 3-5 Videos pro Woche ideal. Entscheidend ist, dass Sie einen realistischen Rhythmus finden und diesen konsequent einhalten.',
      },
      {
        question: 'Erstellt ihr auch Videos und Reels?',
        answer:
          'Ja, Video-Content ist unser Schwerpunkt. Wir produzieren Instagram Reels, TikTok-Videos, Stories und auch längere Formate. Je nach Paket kommen wir zu Ihnen für Drehs oder arbeiten mit vorhandenem Bildmaterial.',
      },
      {
        question: 'Was kostet Social Media Werbung zusätzlich?',
        answer:
          'Das Werbebudget für Paid Social kommt zum Agentur-Honorar hinzu. Für lokale Unternehmen empfehlen wir mindestens 300-500 € monatliches Ad-Budget als Startpunkt. Wir optimieren jeden Euro für maximale Ergebnisse und beraten Sie transparent zur Budget-Verteilung.',
      },
      {
        question: 'Kann ich die Inhalte vor der Veröffentlichung freigeben?',
        answer:
          'Selbstverständlich. Sie erhalten einen Redaktionsplan vorab und können jeden Post vor der Veröffentlichung prüfen und freigeben. Wir nutzen dafür ein einfaches Freigabe-Tool, damit der Prozess reibungslos funktioniert.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. Online Marketing
  // ---------------------------------------------------------------------------
  {
    slug: 'marketing',
    name: 'Online Marketing',
    titleTemplate: 'Online Marketing Agentur in {city}',
    h1: 'Online Marketing — Mehr Kunden, mehr Umsatz',
    description:
      'Ganzheitliches Online Marketing für Unternehmen in der Region Stuttgart. Von Google Ads über Content Marketing bis zur Conversion-Optimierung — wir entwickeln Strategien, die messbar mehr Kunden bringen.',
    metaDescription:
      'Online Marketing Agentur in der Region Stuttgart. Google Ads, Content Marketing & Conversion-Optimierung für mehr Kunden und Umsatz. Jetzt Strategie-Gespräch buchen.',
    keywords: [
      'Online Marketing',
      'Google Ads',
      'Content Marketing',
      'Performance Marketing',
      'Marketing Agentur',
      'Conversion Optimierung',
      'Marketing Strategie',
      'Digital Marketing',
    ],
    icon: 'TrendingUp',
    features: [
      {
        title: 'Google Ads & SEA',
        description:
          'Wir erstellen und optimieren Google Ads-Kampagnen, die Ihre Zielgruppe genau im richtigen Moment erreichen. Suchnetzwerk, Display und Shopping — wir beherrschen alle Formate.',
      },
      {
        title: 'Content Marketing',
        description:
          'Mit strategischem Content Marketing positionieren wir Sie als Experte in Ihrer Branche. Blog-Artikel, Whitepapers und Guides, die Vertrauen aufbauen und Leads generieren.',
      },
      {
        title: 'E-Mail-Marketing',
        description:
          'Wir setzen automatisierte E-Mail-Kampagnen auf, die Leads zu Kunden konvertieren. Von der Newsletter-Strategie bis zur Marketing-Automation — wir nutzen das volle Potenzial.',
      },
      {
        title: 'Conversion-Rate-Optimierung',
        description:
          'Mehr Besucher zu Kunden machen — das ist CRO. Wir analysieren Ihre Website mit Heatmaps und A/B-Tests und optimieren systematisch für höhere Conversion-Raten.',
      },
      {
        title: 'Marketing Analytics & Tracking',
        description:
          'Wir richten ein lückenloses Tracking ein und erstellen Dashboards, die Ihnen zeigen, welche Kanäle wirklich Umsatz bringen. Datenbasierte Entscheidungen statt Bauchgefühl.',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Marketing-Audit',
        description:
          'Wir analysieren Ihre aktuellen Marketing-Aktivitäten, den Wettbewerb und Ihre Zielgruppe. Wo liegen die größten Potenziale? Wo wird Budget verschwendet?',
      },
      {
        step: 2,
        title: 'Strategie & Kanal-Mix',
        description:
          'Auf Basis des Audits entwickeln wir eine Marketing-Strategie mit optimalem Kanal-Mix und klarer Budget-Allokation. Jeder Kanal bekommt messbare Ziele.',
      },
      {
        step: 3,
        title: 'Setup & Kampagnen',
        description:
          'Wir richten alle Kanäle ein, erstellen Kampagnen, Landing Pages und Tracking. Google Ads, Content-Pipeline und E-Mail-Automation werden aufgesetzt.',
      },
      {
        step: 4,
        title: 'Launch & Testing',
        description:
          'Kampagnen werden live geschaltet und systematisch getestet. A/B-Tests bei Ads, Landing Pages und E-Mails sorgen für kontinuierliche Verbesserung.',
      },
      {
        step: 5,
        title: 'Skalierung & Optimierung',
        description:
          'Was funktioniert, wird skaliert. Was nicht funktioniert, wird angepasst. Monatliche Strategy-Calls und detaillierte Reports stellen sicher, dass Ihr Budget maximal effizient eingesetzt wird.',
      },
    ],
    pricing: [
      {
        tier: 'Starter',
        price: 'ab 790 €/Monat',
        includes: [
          'Google Ads Management',
          'Bis zu 3 Kampagnen',
          'Keyword-Recherche',
          'Monatliches Reporting',
          'Conversion-Tracking Setup',
        ],
      },
      {
        tier: 'Professional',
        price: 'ab 1.900 €/Monat',
        includes: [
          'Google Ads + Content Marketing',
          'Landing Page Erstellung',
          'E-Mail-Marketing Setup',
          'A/B-Testing',
          'Marketing-Automation',
          'Bi-weekly Strategy Calls',
          'Detailliertes Dashboard',
        ],
      },
      {
        tier: 'Enterprise',
        price: 'ab 4.500 €/Monat',
        includes: [
          'Vollumfängliches Online Marketing',
          'Multi-Channel-Strategie',
          'Content-Produktion',
          'Marketing-Automation (komplex)',
          'CRO-Programm',
          'Dedizierter Marketing Manager',
          'Echtzeit-Dashboards',
          'Wöchentliche Strategy-Calls',
        ],
      },
    ],
    faqs: [
      {
        question: 'Was bringt mehr — SEO oder Google Ads?',
        answer:
          'Beide Kanäle ergänzen sich optimal. Google Ads bringt sofortige Sichtbarkeit und eignet sich hervorragend, um schnell Ergebnisse zu erzielen. SEO ist eine langfristige Investition, die nachhaltigen Traffic ohne laufende Klickkosten liefert. Wir empfehlen eine Kombination beider Ansätze.',
      },
      {
        question: 'Wie viel Budget brauche ich für Google Ads?',
        answer:
          'Für lokale Unternehmen empfehlen wir ein monatliches Ad-Budget ab 500 €, für regionale Kampagnen ab 1.500 €. Das optimale Budget hängt von Ihrer Branche, den Klickpreisen und Ihren Zielen ab. Wir beraten Sie transparent und sorgen dafür, dass jeder Euro effizient eingesetzt wird.',
      },
      {
        question: 'Wie schnell sehe ich Ergebnisse bei Google Ads?',
        answer:
          'Bei Google Ads sehen Sie in der Regel innerhalb der ersten Woche erste Klicks und Anfragen. Die Optimierungsphase dauert 2-4 Wochen, bis die Kampagnen ihre volle Leistung entfalten. Ab dem zweiten Monat arbeiten wir bereits mit stabilen Daten für die Skalierung.',
      },
      {
        question: 'Was ist Marketing-Automation?',
        answer:
          'Marketing-Automation bedeutet, wiederkehrende Marketing-Aufgaben zu automatisieren. Beispiel: Ein Website-Besucher lädt einen Ratgeber herunter und erhält automatisch eine E-Mail-Serie, die ihn zum Kauf führt. Das spart Zeit und steigert die Conversion-Rate erheblich.',
      },
      {
        question: 'Brauche ich eine neue Website für Online Marketing?',
        answer:
          'Nicht unbedingt, aber Ihre Website muss die Grundlagen erfüllen: schnelle Ladezeiten, mobile Optimierung und die Möglichkeit, Landing Pages zu erstellen. Wir analysieren Ihre aktuelle Website im Marketing-Audit und beraten ehrlich, ob Anpassungen nötig sind.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 6. KI-Lösungen & Automatisierung
  // ---------------------------------------------------------------------------
  {
    slug: 'ki-loesungen',
    name: 'KI-Lösungen & Automatisierung',
    titleTemplate: 'KI-Lösungen & Automatisierung in {city}',
    h1: 'KI-Lösungen & Automatisierung — Intelligenter arbeiten',
    description:
      'Wir integrieren Künstliche Intelligenz in Ihre Geschäftsprozesse. Von KI-Chatbots über automatisierte Workflows bis zur intelligenten Datenauswertung — wir machen Ihr Unternehmen fit für die Zukunft.',
    metaDescription:
      'KI-Lösungen & Automatisierung für Unternehmen in der Region Stuttgart. Chatbots, Workflow-Automation und KI-Integration. Kostenlose Erstberatung buchen.',
    keywords: [
      'KI-Lösungen',
      'Künstliche Intelligenz',
      'Automatisierung',
      'Chatbot',
      'AI',
      'Workflow Automation',
      'KI-Integration',
      'Prozessoptimierung',
    ],
    icon: 'Bot',
    features: [
      {
        title: 'KI-Chatbots & Assistenten',
        description:
          'Wir entwickeln intelligente Chatbots, die Kundenanfragen rund um die Uhr beantworten, Termine vereinbaren und Bestellungen aufnehmen. Trainiert auf Ihre Inhalte und in Ihrem Tonfall.',
      },
      {
        title: 'Workflow-Automatisierung',
        description:
          'Wiederkehrende Aufgaben kosten Zeit und Geld. Wir automatisieren Prozesse wie Rechnungsstellung, E-Mail-Sortierung, Dateneingabe und Reporting mit modernen Automation-Tools.',
      },
      {
        title: 'KI-gestützte Content-Erstellung',
        description:
          'Wir richten KI-basierte Workflows ein, die Ihnen bei der Erstellung von Texten, Social-Media-Posts und Produktbeschreibungen helfen — qualitätsgesichert und markenkonform.',
      },
      {
        title: 'Datenanalyse & Business Intelligence',
        description:
          'KI kann Muster in Ihren Geschäftsdaten erkennen, die Menschen übersehen. Wir setzen intelligente Dashboards und Analysesysteme auf, die Ihnen bessere Entscheidungen ermöglichen.',
      },
      {
        title: 'API-Integrationen',
        description:
          'Wir verbinden Ihre bestehenden Systeme miteinander — CRM, Buchhaltung, Website und Social Media. Durch intelligente API-Integrationen fließen Daten automatisch dorthin, wo sie gebraucht werden.',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Prozessanalyse',
        description:
          'Wir analysieren Ihre aktuellen Geschäftsprozesse und identifizieren Automatisierungspotenziale. Wo wird Zeit verschwendet? Wo können KI-Lösungen den größten Mehrwert liefern?',
      },
      {
        step: 2,
        title: 'Lösungsdesign',
        description:
          'Wir designen maßgeschneiderte KI-Lösungen und Automations-Workflows. Sie erhalten einen klaren Plan mit erwarteter Zeitersparnis und ROI-Berechnung.',
      },
      {
        step: 3,
        title: 'Entwicklung & Training',
        description:
          'Wir entwickeln die Lösungen, trainieren KI-Modelle mit Ihren Daten und integrieren alles in Ihre bestehende Systemlandschaft.',
      },
      {
        step: 4,
        title: 'Testing & Feintuning',
        description:
          'Umfassende Tests stellen sicher, dass alles zuverlässig funktioniert. KI-Chatbots werden mit realen Szenarien getestet und iterativ verbessert.',
      },
      {
        step: 5,
        title: 'Launch & Schulung',
        description:
          'Nach dem Go-Live schulen wir Ihr Team im Umgang mit den neuen Tools. Laufendes Monitoring stellt die Qualität sicher, und wir optimieren die Systeme kontinuierlich.',
      },
    ],
    pricing: [
      {
        tier: 'Starter',
        price: 'ab 1.500 €',
        includes: [
          'KI-Chatbot (Website)',
          'Trainiert auf Ihre Inhalte',
          'Basis-Workflow-Automation',
          'Setup & Einrichtung',
          'Nutzerdokumentation',
        ],
      },
      {
        tier: 'Professional',
        price: 'ab 4.500 €',
        includes: [
          'Erweiterter KI-Chatbot',
          'Multi-Channel (Website + WhatsApp)',
          'Workflow-Automation (bis 5 Prozesse)',
          'API-Integrationen (bis 3 Systeme)',
          'KI-Content-Pipeline',
          '3 Monate Support & Optimierung',
        ],
      },
      {
        tier: 'Enterprise',
        price: 'ab 12.000 €',
        includes: [
          'Maßgeschneiderte KI-Lösung',
          'Komplexe Automation-Workflows',
          'Business Intelligence Dashboard',
          'Individuelle KI-Modelle',
          'Vollständige Systemintegration',
          'Laufende Betreuung & Optimierung',
          'Dedizierter Ansprechpartner',
          'Mitarbeiter-Schulungen',
        ],
      },
    ],
    faqs: [
      {
        question: 'Was kann ein KI-Chatbot für mein Unternehmen tun?',
        answer:
          'Ein KI-Chatbot kann Kundenanfragen automatisch beantworten, Termine vereinbaren, Bestellungen aufnehmen und häufige Fragen klären — rund um die Uhr, 365 Tage im Jahr. Für Restaurants kann er Reservierungen entgegennehmen, für Dienstleister Erstgespräche buchen und für Shops Produktberatungen geben.',
      },
      {
        question: 'Ist KI-Automatisierung auch für kleine Unternehmen sinnvoll?',
        answer:
          'Absolut. Gerade kleine Unternehmen profitieren enorm, weil sie oft keine Kapazität für repetitive Aufgaben haben. Schon einfache Automationen wie automatische Terminbestätigungen, E-Mail-Antworten oder Social-Media-Planung können Stunden pro Woche einsparen.',
      },
      {
        question: 'Welche Daten braucht ihr für einen KI-Chatbot?',
        answer:
          'Für den Start reichen Ihre Website-Inhalte, FAQ-Listen und Produktinformationen. Je mehr relevante Daten wir haben, desto besser wird der Chatbot. Wir können auch Speisekarten, Preislisten und Unternehmensinfos eintrainieren. Ihre Daten bleiben natürlich vertraulich und DSGVO-konform.',
      },
      {
        question: 'Wie sicher sind KI-Lösungen bezüglich Datenschutz?',
        answer:
          'Datenschutz hat für uns höchste Priorität. Wir setzen auf europäische Hosting-Lösungen, DSGVO-konforme Verarbeitung und transparente Datenrichtlinien. Kundendaten werden verschlüsselt übertragen und gespeichert. Auf Wunsch hosten wir KI-Modelle komplett auf Ihrer eigenen Infrastruktur.',
      },
      {
        question: 'Wie schnell amortisiert sich eine KI-Lösung?',
        answer:
          'Die meisten unserer Kunden sehen einen ROI innerhalb von 3-6 Monaten. Ein Chatbot, der 50 Anfragen pro Woche automatisch bearbeitet, spart schnell mehrere Arbeitsstunden. Workflow-Automatisierungen rechnen sich oft noch schneller, da sie direkte Personalkosten einsparen.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 7. Digitalagentur für Gastronomie
  // ---------------------------------------------------------------------------
  {
    slug: 'gastronomie',
    name: 'Digitalagentur für Gastronomie',
    titleTemplate: 'Digitalagentur für Gastronomie in {city}',
    h1: 'Digitalagentur für Gastronomie — Mehr Gäste, weniger Stress',
    description:
      'Wir sind die Digitalagentur für Restaurants, Cafés und Bars in der Region Stuttgart. Von der digitalen Speisekarte über Online-Reservierung bis zum Social-Media-Auftritt — wir digitalisieren Ihre Gastronomie.',
    metaDescription:
      'Digitalagentur spezialisiert auf Gastronomie in der Region Stuttgart. Websites, Speisekarten, Bestellsysteme & Social Media für Restaurants und Cafés.',
    keywords: [
      'Gastronomie Marketing',
      'Restaurant Website',
      'Digitale Speisekarte',
      'Online Bestellsystem',
      'Restaurant SEO',
      'Gastronomie Agentur',
      'Café Website',
      'Food Marketing',
    ],
    icon: 'UtensilsCrossed',
    features: [
      {
        title: 'Restaurant-Website',
        description:
          'Ansprechende Websites für Restaurants, Cafés und Bars — mit digitaler Speisekarte, Online-Reservierung, Öffnungszeiten und Galerie. Optimiert für Google und Mobilgeräte.',
      },
      {
        title: 'Digitale Speisekarte',
        description:
          'QR-Code-basierte Speisekarten, die Sie in Echtzeit aktualisieren können. Mit Allergenhinweisen, Bildern und mehrsprachiger Unterstützung — modern und hygienisch.',
      },
      {
        title: 'Online-Reservierung & Bestellung',
        description:
          'Wir integrieren Reservierungssysteme und Online-Bestellmöglichkeiten direkt in Ihre Website. Weniger Telefonaufwand, mehr Buchungen und ein reibungsloser Ablauf für Ihre Gäste.',
      },
      {
        title: 'Google Maps & Local SEO',
        description:
          'Wir optimieren Ihren Google-Eintrag mit professionellen Fotos, aktuellen Infos und einer Bewertungsstrategie. So werden Sie gefunden, wenn Gäste „Restaurant in der Nähe" suchen.',
      },
      {
        title: 'Social Media für Gastronomie',
        description:
          'Food-Fotografie, Story-Highlights mit Tagesgerichten und Reel-Formate, die Appetit machen — wir erstellen Social-Media-Content, der Gäste in Ihr Lokal bringt.',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Kennenlernen & Vor-Ort-Besuch',
        description:
          'Wir besuchen Ihr Restaurant, lernen Ihr Konzept und Ihre Zielgruppe kennen. Vor Ort machen wir professionelle Fotos von Speisen, Ambiente und Team.',
      },
      {
        step: 2,
        title: 'Digitalstrategie',
        description:
          'Wir erstellen eine maßgeschneiderte Digitalstrategie: Welche Tools brauchen Sie? Website, Speisekarte, Reservierung, Social Media — priorisiert nach Ihrem Budget.',
      },
      {
        step: 3,
        title: 'Umsetzung',
        description:
          'Wir setzen die Website um, richten die digitale Speisekarte ein, integrieren Reservierungssysteme und erstellen den ersten Content für Ihre Social-Media-Kanäle.',
      },
      {
        step: 4,
        title: 'Launch & Google-Optimierung',
        description:
          'Nach dem Go-Live optimieren wir Ihren Google-Eintrag, richten Bewertungsmanagement ein und sorgen dafür, dass Gäste Sie online finden.',
      },
      {
        step: 5,
        title: 'Laufende Betreuung',
        description:
          'Auf Wunsch betreuen wir Ihre Online-Präsenz laufend — Social-Media-Posts, Speisekarten-Updates, saisonale Aktionen und Bewertungsmanagement.',
      },
    ],
    pricing: [
      {
        tier: 'Starter',
        price: 'ab 1.900 €',
        includes: [
          'Restaurant-Website (bis 5 Seiten)',
          'Digitale Speisekarte (QR-Code)',
          'Google Unternehmensprofil',
          'Responsive Design',
          'Kontaktformular & Karte',
        ],
      },
      {
        tier: 'Professional',
        price: 'ab 4.200 €',
        includes: [
          'Individuelle Restaurant-Website',
          'Online-Reservierungssystem',
          'Digitale Speisekarte (aktualisierbar)',
          'Food-Fotoshooting (halber Tag)',
          'Local SEO Optimierung',
          'Social Media Setup & erste Inhalte',
          '3 Monate Social Media Betreuung',
        ],
      },
      {
        tier: 'Enterprise',
        price: 'ab 8.500 €',
        includes: [
          'Premium Restaurant-Website',
          'Online-Bestell- & Reservierungssystem',
          'KI-Chatbot für Reservierungen',
          'Professionelles Fotoshooting (ganzer Tag)',
          'Video-Content (Kücheneinblicke)',
          'Laufende Social Media Betreuung',
          'Bewertungsmanagement',
          'Google Ads für Gastronomie',
          'Monatliches Reporting',
        ],
      },
    ],
    faqs: [
      {
        question: 'Braucht mein Restaurant wirklich eine eigene Website?',
        answer:
          'Unbedingt. Über 80 % der Gäste informieren sich online, bevor sie ein Restaurant besuchen. Eine eigene Website gibt Ihnen die Kontrolle über Ihre Darstellung, rankt bei Google und macht Sie unabhängig von Plattformen wie Lieferando, die hohe Provisionen verlangen.',
      },
      {
        question: 'Was kostet eine digitale Speisekarte?',
        answer:
          'Eine QR-Code-basierte digitale Speisekarte ist ab 490 € verfügbar. Sie können Gerichte, Preise und Allergenhinweise selbst aktualisieren. In unseren Website-Paketen ist die digitale Speisekarte bereits enthalten.',
      },
      {
        question: 'Macht ihr auch Food-Fotografie?',
        answer:
          'Ja, professionelle Food-Fotografie ist ein zentraler Bestandteil unserer Gastro-Pakete. Appetitliche Bilder sind der wichtigste Faktor für den Online-Erfolg von Restaurants. Wir fotografieren Gerichte, Ambiente, Team und Details — direkt bei Ihnen vor Ort.',
      },
      {
        question: 'Wie bekomme ich mehr Google-Bewertungen?',
        answer:
          'Wir richten ein systematisches Bewertungsmanagement ein: QR-Codes am Tisch, automatische E-Mail-Nachfragen und ein Workflow für professionelle Antworten auf alle Bewertungen. Zufriedene Gäste bewerten gerne — man muss sie nur im richtigen Moment darum bitten.',
      },
      {
        question: 'Könnt ihr auch ein Online-Bestellsystem einrichten?',
        answer:
          'Ja, wir integrieren Online-Bestellsysteme direkt in Ihre Website — ohne die hohen Provisionen von Drittanbietern. Ihre Gäste bestellen direkt bei Ihnen, und Sie behalten die volle Kontrolle über Kundendaten und Margen.',
      },
      {
        question: 'Habt ihr Erfahrung mit Gastronomie-Marketing?',
        answer:
          'Gastronomie ist einer unserer Schwerpunkte. Wir kennen die Herausforderungen der Branche — von saisonalen Schwankungen über knappe Zeitbudgets bis zur Bedeutung von Google Maps-Bewertungen. Unsere Lösungen sind speziell auf die Bedürfnisse von Restaurants und Cafés zugeschnitten.',
      },
    ],
  },
];

// =============================================================================
// Helper: Service nach Slug finden
// =============================================================================

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

// =============================================================================
// Helper: Alle Service-Slugs
// =============================================================================

export function getAllServiceSlugs(): string[] {
  return services.map((service) => service.slug);
}
