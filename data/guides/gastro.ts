import type { Guide } from '@/data/types';

export const gastroGuides: Guide[] = [
  // =========================================================================
  // Guide 1: Restaurant-Website erstellen
  // =========================================================================
  {
    slug: 'restaurant-website-erstellen',
    title: 'Wie erstelle ich eine Website für mein Restaurant?',
    metaDescription:
      'Restaurant-Website erstellen: Kosten, Features & Schritt-für-Schritt-Anleitung. Von der Speisekarte bis zur Online-Reservierung — alles, was Gastronomen wissen müssen.',
    category: 'gastro',
    keywords: [
      'restaurant website erstellen',
      'gastronomie website',
      'homepage restaurant',
      'restaurant homepage kosten',
      'speisekarte online',
      'restaurant webdesign',
    ],
    relatedServices: ['webdesign', 'seo', 'google-business'],
    sections: [
      {
        h2: 'Was braucht eine gute Restaurant-Website?',
        content:
          'Eine gute Restaurant-Website braucht fünf Kernelemente: eine aktuelle Speisekarte, Öffnungszeiten, ansprechende Fotos, eine Reservierungsmöglichkeit und klare Kontaktdaten. Studien zeigen, dass 77 % der Gäste vor dem Restaurantbesuch die Website prüfen. Dabei entscheiden sie innerhalb von drei Sekunden, ob das Restaurant für sie infrage kommt. Die Speisekarte ist das meistbesuchte Element — sie sollte als Text eingebunden werden (nicht als PDF), damit Google sie indexieren kann. Hochwertige Food-Fotos steigern die Verweildauer um bis zu 40 %. Eine prominente Telefonnummer und ein Google-Maps-Einbettung erleichtern die Anfahrt. Besonders wichtig: Die Seite muss auf dem Smartphone einwandfrei funktionieren, denn über 70 % der Zugriffe kommen mobil.',
        list: [
          'Aktuelle Speisekarte als HTML (nicht nur PDF)',
          'Öffnungszeiten mit Hinweis auf Ruhetage und Feiertage',
          'Professionelle Food-Fotos und Raumbilder',
          'Online-Reservierung oder Telefonnummer gut sichtbar',
          'Adresse mit Google-Maps-Integration',
          'Impressum und Datenschutzerklärung (DSGVO-Pflicht)',
        ],
      },
      {
        h2: 'Selber machen vs. Agentur beauftragen',
        content:
          'Ob Sie Ihre Restaurant-Website selbst erstellen oder eine Agentur beauftragen sollten, hängt von Ihrem Budget, Ihrer Zeit und Ihren Ansprüchen ab. Baukastensysteme wie Wix oder Squarespace sind für Einsteiger geeignet und kosten zwischen 0 und 30 Euro monatlich. Die Einrichtung dauert ein bis zwei Wochenenden, allerdings sind die Gestaltungsmöglichkeiten begrenzt und die SEO-Optionen eingeschränkt. Ein Freelancer erstellt eine individuellere Seite für 1.500 bis 4.000 Euro, bringt aber kein umfassendes Marketingkonzept mit. Eine spezialisierte Agentur liefert ein durchdachtes Gesamtpaket inklusive Branding, SEO-Optimierung und laufender Betreuung. Die Investition liegt typisch zwischen 3.000 und 8.000 Euro, rechnet sich aber langfristig durch mehr Gäste und bessere Sichtbarkeit.',
        table: {
          headers: ['Kriterium', 'Baukasten', 'Freelancer', 'Agentur'],
          rows: [
            ['Kosten', '0–30 €/Monat', '1.500–4.000 €', '3.000–8.000 €'],
            ['Zeitaufwand', 'Hoch (selbst)', 'Mittel', 'Gering'],
            ['Individualität', 'Gering', 'Mittel', 'Hoch'],
            ['SEO-Optimierung', 'Basis', 'Optional', 'Inklusive'],
            ['Wartung & Support', 'Selbst', 'Nach Vereinbarung', 'Inklusive'],
            ['Erweiterbarkeit', 'Begrenzt', 'Gut', 'Sehr gut'],
          ],
        },
      },
      {
        h2: 'Was kostet eine Restaurant-Website?',
        content:
          'Eine Restaurant-Website kostet je nach Umfang zwischen 0 und 8.000 Euro in der Erstellung, zuzüglich laufender Kosten für Hosting und Domain. Die günstigste Variante ist ein Baukasten wie Wix oder Jimdo — kostenlos in der Grundversion, mit Premium-Funktionen ab 10 bis 30 Euro monatlich. Für ein professionelles Ergebnis empfehlen wir ein Budget ab 2.500 Euro, da hier individuelle Gestaltung, saubere Programmierung und Suchmaschinenoptimierung möglich sind. Laufende Kosten für Hosting, Domain und SSL-Zertifikat liegen zwischen 10 und 50 Euro monatlich. Zusatzkosten entstehen durch professionelle Fotografie (300–800 Euro), Texterstellung und eventuelle Integrationen wie ein Reservierungssystem. Planen Sie außerdem ein jährliches Budget für Wartung und Updates ein — empfohlen sind 500 bis 1.500 Euro pro Jahr.',
        table: {
          headers: ['Leistung', 'Preisspanne', 'Bemerkung'],
          rows: [
            ['Baukasten (DIY)', '0–30 €/Monat', 'Wix, Squarespace, Jimdo'],
            ['Freelancer', '1.500–4.000 €', 'WordPress oder custom'],
            ['Agentur', '3.000–8.000 €', 'Inkl. Konzept & SEO'],
            ['Profi-Fotos', '300–800 €', 'Food- & Raum-Fotografie'],
            ['Hosting & Domain', '10–50 €/Monat', 'Jährlich günstiger'],
            ['Wartung pro Jahr', '500–1.500 €', 'Updates & Sicherheit'],
          ],
        },
      },
      {
        h2: 'Wichtige Features für Ihre Restaurant-Website',
        content:
          'Moderne Restaurant-Websites gehen über eine einfache Visitenkarte hinaus und bieten Funktionen, die direkt Umsatz generieren. Eine digitale Speisekarte mit QR-Code ermöglicht es Gästen, die Karte am Tisch auf dem eigenen Smartphone zu lesen — das spart Druckkosten und erlaubt spontane Änderungen. Ein integriertes Online-Bestellsystem für Abholung oder Lieferung kann den Umsatz um 20 bis 30 Prozent steigern, ohne Provision an Lieferando zahlen zu müssen. Google Maps als eingebettete Karte hilft Gästen bei der Anfahrt und verbessert gleichzeitig Ihr Local SEO. Ein Online-Reservierungssystem wie Quandoo oder OpenTable reduziert den Telefonaufwand erheblich. Auch ein Blog mit saisonalen Beiträgen oder Rezepten stärkt Ihre Sichtbarkeit bei Google nachhaltig.',
        list: [
          'QR-Code-Speisekarte mit einfacher Aktualisierung',
          'Online-Bestellsystem ohne Provisionen an Dritte',
          'Google Maps Einbettung für bessere Auffindbarkeit',
          'Online-Tischreservierung mit Bestätigungs-E-Mail',
          'Social-Media-Integration (Instagram-Feed)',
          'Mehrsprachigkeit für touristische Standorte',
          'Schnelle Ladezeiten unter 3 Sekunden',
        ],
      },
      {
        h2: 'In 5 Schritten zur Restaurant-Website',
        content:
          'Eine professionelle Restaurant-Website lässt sich in fünf strukturierten Schritten umsetzen. Schritt 1: Inhalte sammeln — Speisekarte als Text, Öffnungszeiten, professionelle Fotos (mindestens 15 bis 20 Bilder), Beschreibung Ihres Konzepts und Ihre Geschichte. Schritt 2: Domain und Hosting wählen — Ihre Domain sollte den Restaurantnamen enthalten und auf .de enden. Schritt 3: Design und Struktur festlegen — Wählen Sie ein Layout mit maximal fünf Hauptseiten (Startseite, Speisekarte, Über uns, Reservierung, Kontakt). Schritt 4: Inhalte einpflegen und SEO optimieren — Jede Seite braucht einen einzigartigen Title-Tag und eine Meta-Description mit Ihrem Standort. Schritt 5: Testen und live schalten — Prüfen Sie die Seite auf verschiedenen Geräten, kontrollieren Sie alle Links und melden Sie die Seite bei Google Search Console an.',
        list: [
          'Schritt 1: Inhalte und Fotos vorbereiten',
          'Schritt 2: Domain registrieren und Hosting buchen',
          'Schritt 3: Design und Seitenstruktur festlegen',
          'Schritt 4: Inhalte einpflegen und SEO optimieren',
          'Schritt 5: Testen, live schalten und bei Google anmelden',
        ],
      },
      {
        h2: 'Häufige Fehler bei Restaurant-Websites',
        content:
          'Der häufigste Fehler bei Restaurant-Websites ist eine Speisekarte, die nur als PDF-Datei hochgeladen wird — Google kann diese Inhalte kaum lesen, und auf Smartphones ist das Zoomen mühsam. Ebenso problematisch sind veraltete Öffnungszeiten, die Gäste vor verschlossenen Türen stehen lassen und zu negativen Bewertungen führen. Viele Restaurants unterschätzen die mobile Optimierung, obwohl über 70 Prozent der Zugriffe vom Smartphone kommen. Flash-Animationen und automatisch startende Musik sind absolute No-Gos. Auch fehlende Ladegeschwindigkeit schreckt Besucher ab — jede zusätzliche Sekunde Ladezeit reduziert die Conversion-Rate um 7 Prozent. Schließlich fehlt oft ein klares DSGVO-konformes Impressum, was zu teuren Abmahnungen führen kann.',
        list: [
          'Speisekarte nur als PDF statt als HTML-Text',
          'Veraltete Öffnungszeiten und Preise',
          'Keine mobile Optimierung (Responsive Design)',
          'Fehlende oder falsche Kontaktdaten',
          'Zu langsame Ladezeiten durch große Bilder',
          'Kein SSL-Zertifikat (https)',
          'Fehlendes Impressum und Datenschutzerklärung',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wie lange dauert es, eine Restaurant-Website zu erstellen?',
        answer:
          'Mit einem Baukastensystem können Sie eine einfache Website an einem Wochenende erstellen. Ein Freelancer braucht typischerweise 2 bis 4 Wochen, eine Agentur 4 bis 8 Wochen für ein professionelles Ergebnis inklusive Konzept, Design und SEO-Optimierung.',
      },
      {
        question: 'Brauche ich als Restaurant wirklich eine eigene Website?',
        answer:
          'Ja, unbedingt. 77 % der Gäste recherchieren online, bevor sie ein Restaurant besuchen. Ohne eigene Website sind Sie komplett von Plattformen wie Google, TripAdvisor oder Instagram abhängig und haben keine Kontrolle über Ihre Darstellung. Zudem ist eine eigene Website die Grundlage für Local SEO.',
      },
      {
        question: 'Welches System eignet sich am besten für Restaurant-Websites?',
        answer:
          'WordPress mit einem Gastro-Theme bietet die beste Balance aus Flexibilität und Benutzerfreundlichkeit. Für einfache Seiten reicht auch Squarespace oder Wix. Next.js oder individuelle Lösungen empfehlen sich für Restaurants mit besonderen Anforderungen wie Mehrsprachigkeit oder komplexen Bestellsystemen.',
      },
      {
        question: 'Wie bringe ich mein Restaurant bei Google nach oben?',
        answer:
          'Erstellen Sie ein vollständiges Google Business Profile, optimieren Sie Ihre Website für lokale Suchbegriffe (z. B. „Italiener in München"), sammeln Sie aktiv Google-Bewertungen und sorgen Sie für konsistente NAP-Daten (Name, Adresse, Telefon) auf allen Plattformen. Regelmäßige Beiträge und aktuelle Fotos helfen zusätzlich.',
      },
    ],
  },

  // =========================================================================
  // Guide 2: Restaurant gründen Checkliste
  // =========================================================================
  {
    slug: 'restaurant-gruenden-checkliste',
    title: 'Restaurant gründen — Die komplette Checkliste',
    metaDescription:
      'Restaurant gründen Checkliste 2026: Von Businessplan über Genehmigungen bis Marketing. Alle Schritte, Kosten und Tipps für Ihre erfolgreiche Gastronomie-Gründung.',
    category: 'gastro',
    keywords: [
      'restaurant gründen',
      'restaurant eröffnen checkliste',
      'gastronomie gründen',
      'restaurant eröffnen kosten',
      'gaststättenerlaubnis',
      'restaurant businessplan',
    ],
    relatedServices: ['webdesign', 'branding', 'google-business'],
    sections: [
      {
        h2: 'Businessplan erstellen — Das Fundament Ihrer Gründung',
        content:
          'Ein solider Businessplan ist die Grundvoraussetzung für jede Restaurant-Gründung und wird von Banken sowie Investoren zwingend verlangt. Der Plan sollte Ihre Geschäftsidee klar beschreiben: Welche Küche bieten Sie an? Wer ist Ihre Zielgruppe? Was unterscheidet Sie von der Konkurrenz? Der Finanzteil umfasst eine Investitionsplanung (Umbau, Einrichtung, Erstausstattung), eine Umsatzprognose für die ersten drei Jahre und eine Liquiditätsplanung. Rechnen Sie realistisch: Die meisten Restaurants erreichen den Break-even erst nach 12 bis 18 Monaten. Ein durchschnittlicher Wareneinsatz liegt bei 25 bis 35 Prozent, Personalkosten bei 30 bis 40 Prozent. Holen Sie sich Unterstützung durch die IHK-Gründungsberatung — diese ist kostenlos und hilft, typische Fehler zu vermeiden.',
        list: [
          'Executive Summary mit Konzeptbeschreibung',
          'Markt- und Wettbewerbsanalyse im Einzugsgebiet',
          'Zielgruppendefinition und Positionierung',
          'Investitionsplan und Finanzierungskonzept',
          'Umsatz- und Gewinnprognose (3 Jahre)',
          'Liquiditätsplanung mit Reservepuffer',
          'Marketing- und Vertriebsstrategie',
        ],
      },
      {
        h2: 'Standort finden und Mietvertrag verhandeln',
        content:
          'Der Standort entscheidet maßgeblich über Erfolg oder Misserfolg eines Restaurants — wählen Sie ihn daher mit äußerster Sorgfalt. Analysieren Sie Laufkundschaft, Parkmöglichkeiten, Sichtbarkeit und die Konkurrenzdichte in der Umgebung. Eine Frequenzzählung an verschiedenen Wochentagen und Uhrzeiten gibt Ihnen belastbare Daten. Prüfen Sie, ob der Mietvertrag eine Gastronomie-Nutzung erlaubt und ob bestehende Konzessionen übernommen werden können. Verhandeln Sie einen mietfreien Zeitraum für den Umbau (üblich sind 2 bis 3 Monate) und eine Staffelmiete für die Anlaufphase. Die Mietkosten sollten maximal 8 bis 12 Prozent Ihres geplanten Umsatzes betragen. Achten Sie auf Nebenkosten wie Müllentsorgung und Fettabscheider-Wartung, die in der Gastronomie deutlich höher ausfallen als bei normalen Gewerbemietern.',
        list: [
          'Frequenzzählung an verschiedenen Tagen durchführen',
          'Konkurrenzdichte im 500-Meter-Umkreis analysieren',
          'Gastronomie-Nutzung im Mietvertrag sicherstellen',
          'Mietfreien Umbau-Zeitraum verhandeln',
          'Nebenkosten realistisch kalkulieren',
          'Belüftungs- und Abluftanlage prüfen',
        ],
      },
      {
        h2: 'Genehmigungen und Vorschriften — Was Sie brauchen',
        content:
          'Für die Eröffnung eines Restaurants benötigen Sie in Deutschland mehrere behördliche Genehmigungen. Die wichtigste ist die Gaststättenerlaubnis (Konzession), die Sie beim Ordnungsamt beantragen — Bearbeitungszeit circa 4 bis 8 Wochen. Voraussetzung ist eine Gaststättenunterrichtung bei der IHK (Kosten circa 80 Euro, dauert einen Tag). Das Gesundheitsamt verlangt eine Erstbelehrung nach dem Infektionsschutzgesetz (§43) für alle Mitarbeiter mit Lebensmittelkontakt, Kosten circa 25 Euro pro Person. Zusätzlich benötigen Sie eine Gewerbeanmeldung beim Gewerbeamt (circa 30 Euro) und eine steuerliche Erfassung beim Finanzamt. Bei Außengastronomie ist eine Sondernutzungserlaubnis erforderlich. Prüfen Sie die Brandschutzauflagen und beauftragen Sie rechtzeitig den Schornsteinfeger für die Abnahme der Küchenabluft. Planen Sie für alle Genehmigungen insgesamt 3 bis 6 Monate Vorlauf ein.',
        list: [
          'Gaststättenerlaubnis (Ordnungsamt)',
          'Gaststättenunterrichtung (IHK)',
          'Gesundheitszeugnis (Gesundheitsamt, §43 IfSG)',
          'Gewerbeanmeldung (Gewerbeamt)',
          'Steuerliche Erfassung (Finanzamt)',
          'Sondernutzungserlaubnis für Außengastronomie',
          'Brandschutzabnahme und Schornsteinfeger',
          'GEMA-Anmeldung bei Musikwiedergabe',
        ],
      },
      {
        h2: 'Einrichtung und Ausstattung planen',
        content:
          'Die Einrichtung und Ausstattung eines Restaurants verschlingt den größten Teil des Investitionsbudgets — rechnen Sie mit 1.000 bis 2.500 Euro pro Sitzplatz als Faustregel. Die Küche ist das Herzstück: Professionelle Gastrogeräte von Herstellern wie Rational, Electrolux oder MKN sind teuer, aber langlebig und energieeffizient. Gebrauchte Geräte über Händler wie GastroHero können bis zu 50 Prozent sparen. Beim Mobiliar gilt: Qualität zahlt sich aus, denn günstige Stühle und Tische sind in der Gastronomie nach zwei Jahren verschlissen. Vergessen Sie nicht die Kosten für Geschirr, Besteck und Gläser — kalkulieren Sie den dreifachen Bedarf, da Bruch unvermeidlich ist. Ein professionelles Kassensystem (POS) ist seit 2020 mit TSE-Modul Pflicht und kostet zwischen 1.000 und 3.000 Euro. Planen Sie außerdem Budget für die Erstausstattung an Lebensmitteln und Getränken ein.',
        list: [
          'Profi-Küchengeräte (neu oder gebraucht)',
          'Mobiliar für Gastraum und Außenbereich',
          'Geschirr, Besteck und Gläser (3-facher Bedarf)',
          'Kassensystem mit TSE-Modul (gesetzlich vorgeschrieben)',
          'Belüftungs- und Abluftanlage',
          'Kühlräume und Lagerflächen',
          'Dekor und Lichtkonzept',
        ],
      },
      {
        h2: 'Personal finden und einstellen',
        content:
          'Der Fachkräftemangel in der Gastronomie ist akut — 2025 fehlten in Deutschland rund 65.000 Fachkräfte in Küche und Service. Starten Sie die Personalsuche mindestens 3 Monate vor der Eröffnung. Neben klassischen Stellenportalen funktionieren in der Gastronomie Instagram-Postings und persönliche Netzwerke besonders gut. Bieten Sie attraktive Konditionen: faire Bezahlung über Mindestlohn, geregelte Arbeitszeiten, kostenlose Verpflegung und Trinkgeld-Transparenz sind heute entscheidend. Pro 30 bis 40 Sitzplätze benötigen Sie etwa 1 Koch und 2 Servicekräfte (Vollzeitäquivalent). Vergessen Sie nicht die Anmeldung bei der Berufsgenossenschaft Nahrungsmittel und Gastgewerbe (BGN) — das ist Pflicht. Investieren Sie in gründliche Einarbeitung und erstellen Sie ein Handbuch mit Standards für Hygiene, Service und Arbeitsabläufe.',
        list: [
          'Stellenanzeigen auf Gastro-Portalen und Instagram',
          'Faire Bezahlung und transparente Trinkgeld-Regelung',
          'Berufsgenossenschaft BGN anmelden (Pflicht)',
          'Gesundheitszeugnisse für alle Mitarbeiter',
          'Einarbeitungsplan und Betriebshandbuch erstellen',
          'Dienstplanregelung und Arbeitszeitgesetz beachten',
        ],
      },
      {
        h2: 'Marketing und Online-Präsenz aufbauen',
        content:
          'Beginnen Sie mit dem Marketing bereits 4 bis 6 Wochen vor der Eröffnung, um Spannung aufzubauen und erste Gäste zu gewinnen. Der wichtigste Schritt ist ein vollständiges Google Business Profile mit Fotos, Öffnungszeiten und Speisekarte — das allein kann schon im ersten Monat 50 bis 100 Anrufe generieren. Erstellen Sie parallel eine professionelle Website mit Online-Reservierung und bauen Sie eine Instagram-Präsenz auf: Zeigen Sie den Umbau, stellen Sie das Team vor und teilen Sie erste Gerichte. Zur Eröffnung empfiehlt sich ein Soft Opening für Freunde und Familie, gefolgt von einem Grand Opening mit lokaler Presse. Vernetzen Sie sich mit lokalen Food-Bloggern und laden Sie diese zum kostenlosen Probeessen ein. Ein Flyer-Verteilung im 500-Meter-Umkreis ergänzt die Online-Maßnahmen. Langfristig sind Google-Bewertungen der stärkste Hebel für Neukundengewinnung.',
        list: [
          'Google Business Profile anlegen und optimieren',
          'Professionelle Website mit Reservierungsfunktion',
          'Instagram-Account aufbauen (Umbau dokumentieren)',
          'Soft Opening und Grand Opening planen',
          'Lokale Presse und Food-Blogger einladen',
          'Flyer und Plakate im Einzugsgebiet verteilen',
          'Google-Bewertungen ab Tag 1 aktiv sammeln',
        ],
      },
      {
        h2: 'Kosten-Übersicht: Was kostet eine Restaurant-Gründung?',
        content:
          'Die Gesamtkosten für eine Restaurant-Gründung liegen typischerweise zwischen 80.000 und 300.000 Euro, abhängig von Standort, Größe und Konzept. Die größten Posten sind Umbau und Einrichtung (40–60 % des Budgets), gefolgt von Küchenausstattung und der Erstbestückung mit Waren. Unterschätzen Sie nicht die Anlaufkosten: Die ersten 6 Monate sollten Sie eine Liquiditätsreserve von mindestens 3 Monatsmieten plus Fixkosten einplanen, da der Umsatz anfangs unter dem Plan liegen wird. Finanzierungsquellen sind Eigenkapital (mindestens 20–30 % empfohlen), Bankkredit (KfW-Gründerkredit bis 125.000 Euro), Bürgschaftsbank und eventuell Gründungszuschuss der Agentur für Arbeit. Holen Sie immer mindestens drei Angebote für jeden größeren Posten ein.',
        table: {
          headers: ['Kostenposition', 'Spanne', 'Anteil am Budget'],
          rows: [
            ['Umbau & Renovierung', '30.000–120.000 €', '35–40 %'],
            ['Küchenausstattung', '20.000–80.000 €', '25–30 %'],
            ['Mobiliar & Einrichtung', '10.000–40.000 €', '10–15 %'],
            ['Genehmigungen & Beratung', '2.000–5.000 €', '2–3 %'],
            ['Marketing & Website', '3.000–10.000 €', '3–5 %'],
            ['Warenerstausstattung', '5.000–15.000 €', '5–7 %'],
            ['Liquiditätsreserve', '15.000–50.000 €', '15–20 %'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Wie viel Eigenkapital brauche ich für eine Restaurant-Gründung?',
        answer:
          'Banken erwarten in der Regel 20 bis 30 Prozent Eigenkapital. Bei einer Gründung mit 150.000 Euro Gesamtkosten sollten Sie also mindestens 30.000 bis 45.000 Euro mitbringen. Der KfW-Gründerkredit ERP kann bis zu 125.000 Euro finanzieren, und Bürgschaftsbanken können fehlende Sicherheiten ersetzen.',
      },
      {
        question: 'Brauche ich eine Ausbildung, um ein Restaurant zu eröffnen?',
        answer:
          'Nein, eine gastronomische Ausbildung ist keine gesetzliche Pflicht. Sie benötigen jedoch die Gaststättenunterrichtung der IHK und eine Belehrung nach dem Infektionsschutzgesetz. Branchenerfahrung ist dennoch dringend empfohlen — viele Gründungen scheitern an fehlender Praxiserfahrung in Kalkulation und Personalführung.',
      },
      {
        question: 'Wie lange dauert es, ein Restaurant zu eröffnen?',
        answer:
          'Vom Konzept bis zur Eröffnung vergehen typischerweise 6 bis 12 Monate. Die Genehmigungen allein benötigen 3 bis 6 Monate, der Umbau 2 bis 4 Monate. Beginnen Sie mit dem Businessplan und der Standortsuche parallel, um Zeit zu sparen. Planen Sie immer einen Zeitpuffer von mindestens 4 Wochen ein.',
      },
      {
        question: 'Welche laufenden Kosten hat ein Restaurant?',
        answer:
          'Die größten laufenden Kosten sind Personal (30–40 % des Umsatzes), Wareneinsatz (25–35 %), Miete (8–12 %) und Energiekosten (5–8 %). Dazu kommen Versicherungen, GEMA-Gebühren, Steuerberater, Marketing und Instandhaltung. Ein Restaurant mit 60 Sitzplätzen hat typische Fixkosten von 15.000 bis 25.000 Euro monatlich.',
      },
    ],
  },

  // =========================================================================
  // Guide 3: Digitale Speisekarte mit QR-Code
  // =========================================================================
  {
    slug: 'digitale-speisekarte-qr-code',
    title: 'Digitale Speisekarte mit QR-Code erstellen',
    metaDescription:
      'Digitale Speisekarte mit QR-Code erstellen: Anbieter-Vergleich, Kosten und Schritt-für-Schritt-Anleitung für Restaurants, Cafés und Bars.',
    category: 'gastro',
    keywords: [
      'digitale speisekarte',
      'qr code speisekarte',
      'speisekarte qr code erstellen',
      'digitale menükarte restaurant',
      'online speisekarte',
      'speisekarte app',
    ],
    relatedServices: ['webdesign', 'branding'],
    sections: [
      {
        h2: 'Warum eine digitale Speisekarte statt Papier?',
        content:
          'Eine digitale Speisekarte spart Druckkosten, lässt sich in Sekunden aktualisieren und bietet Gästen ein modernes Erlebnis. Seit der Corona-Pandemie haben sich QR-Code-Speisekarten in der Gastronomie etabliert — laut einer DEHOGA-Umfrage nutzen über 40 Prozent der Restaurants inzwischen digitale Karten. Der größte Vorteil: Sie können Preise, Tagesgerichte und Allergenkennzeichnungen sofort ändern, ohne Hunderte Karten neu drucken zu müssen. Für Restaurants mit saisonaler Küche oder häufig wechselnden Angeboten ist das ein enormer Zeitvorteil. Auch die Hygiene verbessert sich, da weniger Kontaktflächen entstehen. Mehrsprachige Speisekarten sind digital mit wenigen Klicks umsetzbar — ideal für Standorte mit internationalem Publikum. Dazu kommt die Möglichkeit, Fotos der Gerichte einzubinden, was nachweislich die Bestellfrequenz hochwertiger Gerichte steigert.',
        list: [
          'Sofortige Aktualisierung von Preisen und Gerichten',
          'Keine Druckkosten — auch bei häufigen Änderungen',
          'Mehrsprachigkeit mit wenigen Klicks',
          'Allergenkennzeichnung einfach einpflegen',
          'Fotos steigern den Durchschnittsbonwert',
          'Hygienischer als Speisekarten aus Papier',
          'Umweltfreundlich und nachhaltig',
        ],
      },
      {
        h2: 'Anbieter im Vergleich — Die besten Lösungen',
        content:
          'Der Markt für digitale Speisekarten bietet Lösungen von kostenlos bis Premium. Für kleine Restaurants reicht oft ein einfacher One-Page-Link, der über einen QR-Code erreichbar ist. Professionellere Lösungen bieten eigene Apps, Bestellfunktionen und Analysedaten. Die wichtigsten Kriterien bei der Wahl sind: Benutzerfreundlichkeit der Verwaltung, Design-Anpassungen an Ihr Branding, Ladegeschwindigkeit auf dem Smartphone und die Möglichkeit, Bilder einzubinden. Achten Sie darauf, ob der Anbieter eine eigene Domain ermöglicht oder Ihre Speisekarte auf einer Subdomain hostet — Letzteres wirkt weniger professionell. Prüfen Sie auch, ob die Lösung DSGVO-konform ist, da Gästedaten wie IP-Adressen verarbeitet werden können.',
        table: {
          headers: ['Anbieter', 'Kosten/Monat', 'Besonderheiten'],
          rows: [
            ['Eigene Website', '0 € (bei bestehender Site)', 'Volle Kontrolle, bestes SEO'],
            ['Speisekarte.de', '0–29 €', 'Einfach, deutsch, DSGVO-konform'],
            ['MenuTech', '19–49 €', 'Allergenmanagement, mehrsprachig'],
            ['Gastronovi', '29–79 €', 'All-in-One mit Kassensystem'],
            ['Canva/PDF', '0 €', 'Einfach, aber nicht interaktiv'],
            ['Eigene App', 'Ab 200 €', 'Maximale Individualisierung'],
          ],
        },
      },
      {
        h2: 'Schritt-für-Schritt: Digitale Speisekarte erstellen',
        content:
          'In vier einfachen Schritten erstellen Sie Ihre digitale Speisekarte. Zuerst sammeln Sie alle Inhalte: Gerichtnamen, Beschreibungen, Preise, Allergene und idealerweise Fotos. Strukturieren Sie die Karte in Kategorien (Vorspeisen, Hauptgerichte, Desserts, Getränke) und kennzeichnen Sie vegetarische, vegane und glutenfreie Optionen deutlich. Im zweiten Schritt wählen Sie die Plattform: Für die beste Kontrolle empfehlen wir eine eigene Unterseite auf Ihrer Website. Alternativ nutzen Sie einen spezialisierten Anbieter. Schritt drei ist das Design: Halten Sie es übersichtlich, nutzen Sie gut lesbare Schriftgrößen (mindestens 16 px auf mobil) und setzen Sie Fotos gezielt bei Ihren margenstärksten Gerichten ein. Schritt vier: Testen Sie die Karte auf verschiedenen Smartphones und bei unterschiedlichen Lichtverhältnissen — im Restaurant ist es oft dunkler als am Schreibtisch.',
        list: [
          'Alle Inhalte in einer Tabelle sammeln (inkl. Allergene)',
          'Plattform wählen (eigene Website oder Anbieter)',
          'Design anpassen (Farben, Logo, Fotos)',
          'Auf verschiedenen Geräten und bei wenig Licht testen',
        ],
      },
      {
        h2: 'QR-Code generieren und richtig platzieren',
        content:
          'Einen QR-Code für Ihre Speisekarte erstellen Sie kostenlos mit Tools wie qr-code-generator.de oder direkt in Canva. Wichtig: Verwenden Sie einen dynamischen QR-Code statt eines statischen. Bei einem dynamischen Code können Sie die Ziel-URL nachträglich ändern, ohne den gedruckten Code austauschen zu müssen. Der QR-Code sollte mindestens 3 x 3 cm groß sein und einen hellen Hintergrund mit dunklem Code aufweisen. Platzieren Sie ihn auf Tischaufstellern, in der Speisekarte selbst (als Ergänzung zur Papierkarte), an der Eingangstür und auf der Theke. Fügen Sie immer einen kurzen Erklärtext hinzu wie „Scannen Sie den Code für unsere aktuelle Speisekarte". Testen Sie den Code mit mindestens drei verschiedenen Smartphones, bevor Sie ihn drucken lassen. Achten Sie darauf, dass der Code auch bei Tageslicht und Kerzenschein gut scanbar ist.',
        list: [
          'Dynamischen QR-Code erstellen (URL nachträglich änderbar)',
          'Mindestgröße 3 x 3 cm einhalten',
          'Auf Tischaufstellern, Türen und Theke platzieren',
          'Erklärtext für weniger technikaffine Gäste hinzufügen',
          'Mit verschiedenen Smartphones testen',
          'Druckqualität mindestens 300 dpi',
        ],
      },
      {
        h2: 'Design-Tipps für Ihre digitale Speisekarte',
        content:
          'Das Design Ihrer digitalen Speisekarte beeinflusst direkt den Umsatz — gut gestaltete Karten erhöhen den Durchschnittsbonwert um bis zu 15 Prozent. Halten Sie die Navigation einfach: Kategorien oben als Tabs, damit Gäste mit einem Klick zwischen Vorspeisen, Hauptgerichten und Getränken wechseln können. Verwenden Sie Ihre Markenfarben und Ihr Logo für einen professionellen Eindruck. Die Schriftgröße sollte auf dem Smartphone mindestens 16 Pixel betragen — viele Gäste sind über 50 und schätzen gute Lesbarkeit. Setzen Sie Fotos sparsam, aber strategisch ein: Bei Ihren drei bis fünf margenstärksten Gerichten. Zu viele Bilder wirken wie ein Fast-Food-Katalog. Kennzeichnen Sie Allergene mit einheitlichen Symbolen und bieten Sie eine Filterfunktion für Ernährungsvorlieben an. Die Ladezeit sollte unter zwei Sekunden liegen.',
        list: [
          'Klare Kategorien mit Tab-Navigation',
          'Markenfarben und Logo konsistent verwenden',
          'Mindestens 16 px Schriftgröße für Mobile',
          'Fotos nur bei margenstarken Gerichten einsetzen',
          'Allergene mit standardisierten Symbolen kennzeichnen',
          'Ladezeit unter 2 Sekunden halten',
        ],
      },
      {
        h2: 'Kosten-Übersicht für digitale Speisekarten',
        content:
          'Die Kosten für eine digitale Speisekarte reichen von kostenlos bis zu mehreren Hundert Euro monatlich, je nach Funktionsumfang und Anpassungsmöglichkeiten. Die günstigste Variante ist eine einfache PDF-Datei auf Ihrer bestehenden Website — Kosten: praktisch null. Ein spezialisierter Anbieter kostet zwischen 10 und 50 Euro monatlich und bietet dafür komfortable Verwaltung, Mehrsprachigkeit und Analysen. Für ein individuell programmiertes System mit Bestellfunktion und Kassensystem-Integration zahlen Sie einmalig 2.000 bis 5.000 Euro plus laufende Wartung. Zusätzliche Kosten entstehen für den Druck der QR-Code-Aufsteller (circa 2 bis 5 Euro pro Stück) und eventuell für Food-Fotografie (300 bis 600 Euro für ein Shooting). Der Return on Investment ist in der Regel nach wenigen Monaten erreicht, allein durch eingesparte Druckkosten bei regelmäßigen Änderungen.',
        table: {
          headers: ['Lösung', 'Einmalig', 'Monatlich', 'Für wen?'],
          rows: [
            ['PDF auf Website', '0 €', '0 €', 'Kleinste Lösung'],
            ['Speisekarte-Anbieter', '0–100 €', '10–50 €', 'Kleine bis mittlere Betriebe'],
            ['Eigene Unterseite', '500–2.000 €', '0 €', 'Beste SEO-Lösung'],
            ['App mit Bestellfunktion', '2.000–5.000 €', '50–100 €', 'Restaurants mit Lieferservice'],
            ['QR-Aufsteller (10 Stk.)', '20–50 €', '—', 'Jeder Betrieb'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Ersetzen digitale Speisekarten die Papierkarte komplett?',
        answer:
          'Nein, die meisten Restaurants fahren eine Doppelstrategie: QR-Code als primäre Option, aber immer einige Papierkarten für ältere Gäste oder bei technischen Problemen vorrätig. Etwa 20 Prozent der Gäste bevorzugen weiterhin Papier.',
      },
      {
        question: 'Welches Format eignet sich am besten für eine digitale Speisekarte?',
        answer:
          'Eine responsive Webseite (HTML) ist dem PDF klar überlegen: Sie passt sich dem Bildschirm an, lädt schneller und wird von Google indexiert. PDFs erfordern oft Zoomen und Scrollen auf dem Smartphone. Ideal ist eine eigene Unterseite Ihrer Website unter einer URL wie restaurant.de/speisekarte.',
      },
      {
        question: 'Sind digitale Speisekarten DSGVO-konform?',
        answer:
          'Ja, solange Sie die üblichen Regeln einhalten: Datenschutzerklärung auf der Seite verlinken, keine unnötigen Tracking-Cookies einsetzen und bei externen Anbietern einen Auftragsverarbeitungsvertrag abschließen. Eigene Lösungen auf Ihrer Website sind in der Regel unproblematisch.',
      },
    ],
  },

  // =========================================================================
  // Guide 4: Google-Bewertungen für Restaurants
  // =========================================================================
  {
    slug: 'google-bewertungen-restaurant',
    title: 'Mehr Google-Bewertungen für Ihr Restaurant bekommen',
    metaDescription:
      'Mehr Google-Bewertungen für Restaurants: 5 bewährte Methoden, professionell auf Bewertungen antworten und mit negativem Feedback umgehen.',
    category: 'gastro',
    keywords: [
      'google bewertungen restaurant',
      'mehr google bewertungen bekommen',
      'restaurant bewertungen',
      'google rezensionen',
      'negative bewertung antworten',
      'google my business restaurant',
    ],
    relatedServices: ['google-business', 'seo', 'social-media'],
    sections: [
      {
        h2: 'Warum Google-Bewertungen für Restaurants so wichtig sind',
        content:
          'Google-Bewertungen sind der wichtigste Faktor bei der Restaurant-Wahl — 93 Prozent der Verbraucher lesen Online-Bewertungen, bevor sie ein neues Restaurant besuchen. Restaurants mit mindestens 4,0 Sternen und über 50 Bewertungen erhalten durchschnittlich 35 Prozent mehr Anfragen als die Konkurrenz. Google zeigt Bewertungen prominent in den Suchergebnissen und auf Google Maps an, wodurch sie direkten Einfluss auf Ihre Sichtbarkeit haben. Der Google-Algorithmus berücksichtigt drei Bewertungsfaktoren für das Local-Ranking: die durchschnittliche Sternezahl, die Anzahl der Bewertungen und die Aktualität der Rezensionen. Ein Restaurant mit 200 Bewertungen bei 4,3 Sternen rankt in der Regel höher als eines mit 20 Bewertungen bei 4,8 Sternen. Jede neue positive Bewertung verbessert Ihre Position auf Google Maps und im Local Pack.',
        list: [
          '93 % der Verbraucher lesen Bewertungen vor dem Restaurantbesuch',
          '35 % mehr Anfragen bei Restaurants mit 4,0+ Sternen',
          'Bewertungen beeinflussen direkt das Google-Maps-Ranking',
          'Aktualität zählt — regelmäßig neue Bewertungen sammeln',
          'Bewertungen mit Keywords verbessern lokale Sichtbarkeit',
        ],
      },
      {
        h2: '5 bewährte Methoden, um Kunden um Bewertungen zu bitten',
        content:
          'Die effektivste Methode, um Google-Bewertungen zu erhalten, ist die persönliche Bitte zum richtigen Zeitpunkt — direkt nach einem positiven Erlebnis. Methode 1: Schulen Sie Ihr Servicepersonal, zufriedene Gäste beim Bezahlen freundlich um eine Bewertung zu bitten. Ein einfaches „Wenn es Ihnen geschmeckt hat, würden wir uns über eine Google-Bewertung freuen" wirkt authentisch. Methode 2: Platzieren Sie einen QR-Code direkt zum Google-Bewertungsformular auf dem Tisch, der Rechnung oder dem Kassenbon. Methode 3: Senden Sie eine Follow-up-E-Mail oder WhatsApp-Nachricht mit dem Bewertungslink an Reservierungsgäste. Methode 4: Bieten Sie einen kleinen Anreiz wie ein Gratis-Dessert beim nächsten Besuch (aber niemals gegen eine positive Bewertung — das verstößt gegen Googles Richtlinien). Methode 5: Reagieren Sie auf jede Bewertung — das motiviert andere Gäste, ebenfalls zu schreiben.',
        list: [
          'Persönliche Bitte durch das Servicepersonal beim Bezahlen',
          'QR-Code zum Bewertungsformular auf Tisch und Rechnung',
          'Follow-up E-Mail oder WhatsApp nach Reservierung',
          'Kleiner Anreiz für den nächsten Besuch (kein Tausch gegen Bewertung)',
          'Auf jede Bewertung antworten — das motiviert weitere Gäste',
        ],
      },
      {
        h2: 'Auf Bewertungen professionell antworten',
        content:
          'Professionelle Antworten auf Google-Bewertungen zeigen Wertschätzung und stärken das Vertrauen potenzieller Gäste. Antworten Sie auf jede Bewertung — positiv wie negativ — innerhalb von 24 bis 48 Stunden. Bei positiven Bewertungen bedanken Sie sich persönlich, nennen Sie den Gast beim Namen und greifen Sie ein spezifisches Detail auf: „Vielen Dank, Frau Müller! Es freut uns, dass Ihnen unser neues Risotto geschmeckt hat." Vermeiden Sie Copy-Paste-Antworten, da diese unecht wirken und von Google potenziell als Spam gewertet werden. Bei konstruktiver Kritik zeigen Sie Verständnis, erklären Sie kurz die Maßnahme und laden Sie zum erneuten Besuch ein. Nutzen Sie Ihre Antworten als SEO-Chance: Erwähnen Sie natürlich Ihren Restaurantnamen und Standort. Jede Antwort ist auch an zukünftige Gäste gerichtet, die Ihre Bewertungen lesen.',
        list: [
          'Innerhalb von 24–48 Stunden antworten',
          'Gäste beim Namen nennen und Details aufgreifen',
          'Keine Copy-Paste-Antworten verwenden',
          'Restaurantname und Standort natürlich erwähnen (SEO)',
          'Zum erneuten Besuch einladen',
        ],
      },
      {
        h2: 'Mit negativen Bewertungen richtig umgehen',
        content:
          'Negative Bewertungen sind unvermeidbar — selbst die besten Restaurants erhalten sie. Entscheidend ist Ihre Reaktion, denn 45 Prozent der Verbraucher geben an, eher ein Restaurant zu besuchen, das professionell auf Kritik reagiert. Regel 1: Atmen Sie durch und antworten Sie nicht emotional. Warten Sie mindestens eine Stunde, bevor Sie reagieren. Regel 2: Bedanken Sie sich für das Feedback und entschuldigen Sie sich aufrichtig, wenn ein Fehler vorlag. Regel 3: Bieten Sie eine Lösung an und verlagern Sie das Gespräch offline: „Wir würden das gerne persönlich klären — rufen Sie uns gerne an." Regel 4: Lernen Sie aus berechtigter Kritik und passen Sie Ihre Prozesse an. Regel 5: Melden Sie Bewertungen nur bei klarem Verstoß gegen Google-Richtlinien (falsche Identität, Spam, irrelevanter Inhalt). Versuchen Sie niemals, echte negative Bewertungen löschen zu lassen — das fällt auf und schadet Ihrer Glaubwürdigkeit.',
        list: [
          'Nie emotional oder defensiv antworten',
          'Für Feedback bedanken und aufrichtig entschuldigen',
          'Konkrete Lösung anbieten und offline weiterführen',
          'Aus berechtigter Kritik lernen und Prozesse verbessern',
          'Nur bei echtem Richtlinienverstoß melden',
        ],
      },
      {
        h2: 'Google Business Profile für Restaurants optimieren',
        content:
          'Ein vollständig optimiertes Google Business Profile ist die Grundlage für mehr Bewertungen und bessere Sichtbarkeit. Füllen Sie jedes Feld aus: Exakte Kategorie (z. B. „Italienisches Restaurant" statt nur „Restaurant"), vollständige Öffnungszeiten inklusive Feiertage, Preisspanne und Ausstattungsmerkmale wie WLAN, Parkplätze oder Barrierefreiheit. Laden Sie mindestens 20 hochwertige Fotos hoch — Restaurants mit mehr als 100 Fotos erhalten 520 Prozent mehr Anrufe als solche ohne Bilder. Veröffentlichen Sie wöchentlich einen Google-Beitrag mit Tagesgerichten, Events oder saisonalen Angeboten. Aktivieren Sie die Nachrichtenfunktion und die Reservierung über Google. Halten Sie Ihre Speisekarte im Profil aktuell und fügen Sie Preise hinzu. Antworten Sie im Q&A-Bereich schnell auf Fragen und stellen Sie selbst häufige Fragen mit Antworten ein, um Ihren Gästen und Google relevante Informationen zu liefern.',
        list: [
          'Präzise Kategorie und alle Attribute ausfüllen',
          'Mindestens 20 professionelle Fotos hochladen',
          'Wöchentliche Google-Beiträge veröffentlichen',
          'Speisekarte mit Preisen aktuell halten',
          'Q&A-Bereich proaktiv bespielen',
          'Nachrichtenfunktion und Reservierung aktivieren',
          'Öffnungszeiten inklusive Feiertage pflegen',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kann ich negative Google-Bewertungen löschen lassen?',
        answer:
          'Sie können Bewertungen bei Google melden, wenn sie gegen die Richtlinien verstoßen (z. B. Spam, Hassrede, falsche Identität). Echte negative Erfahrungsberichte werden von Google in der Regel nicht entfernt. Die beste Strategie ist, professionell zu antworten und durch viele positive Bewertungen den Durchschnitt zu verbessern.',
      },
      {
        question: 'Wie viele Bewertungen braucht ein Restaurant?',
        answer:
          'Ab 50 Bewertungen wird Ihr Restaurant von Google als „vertrauenswürdig" eingestuft und erhält bessere Rankings. Top-Restaurants in Großstädten haben oft 500 bis 2.000 Bewertungen. Wichtiger als die reine Anzahl ist die Regelmäßigkeit — streben Sie 5 bis 10 neue Bewertungen pro Monat an.',
      },
      {
        question: 'Darf ich Kunden für Google-Bewertungen bezahlen?',
        answer:
          'Nein, das Kaufen oder Tauschen von Bewertungen verstößt gegen Googles Richtlinien und kann zur Löschung aller Bewertungen oder zur Sperrung Ihres Profils führen. Erlaubt sind allgemeine Anreize wie ein Gratis-Dessert für eine Bewertung — aber nicht explizit für eine positive Bewertung.',
      },
      {
        question: 'Was tun bei Fake-Bewertungen von der Konkurrenz?',
        answer:
          'Melden Sie die Bewertung über Ihr Google Business Profile mit der Begründung „Interessenkonflikt". Dokumentieren Sie verdächtige Muster (z. B. mehrere 1-Stern-Bewertungen ohne Text am gleichen Tag). Wenn Google nicht reagiert, können Sie über den Google-Support eine manuelle Prüfung anfordern.',
      },
    ],
  },

  // =========================================================================
  // Guide 5: Instagram Marketing für Restaurants
  // =========================================================================
  {
    slug: 'instagram-marketing-restaurant',
    title: 'Instagram Marketing für Restaurants — Der komplette Guide',
    metaDescription:
      'Instagram Marketing für Restaurants: Content-Ideen, Posting-Zeiten, Hashtag-Strategie und lokales Targeting. So gewinnen Sie Gäste über Instagram.',
    category: 'gastro',
    keywords: [
      'instagram marketing restaurant',
      'restaurant instagram',
      'food fotografie instagram',
      'gastronomie social media',
      'restaurant social media marketing',
      'instagram reels restaurant',
    ],
    relatedServices: ['social-media', 'branding', 'webdesign'],
    sections: [
      {
        h2: 'Warum Instagram für Restaurants so gut funktioniert',
        content:
          'Instagram ist die wichtigste Social-Media-Plattform für Restaurants, weil Essen visuell ist — und Instagram eine visuelle Plattform. 69 Prozent der Millennials fotografieren ihr Essen, bevor sie es probieren, und 30 Prozent der Gäste meiden Restaurants mit schwacher Instagram-Präsenz. Für Gastronomen bietet Instagram drei entscheidende Vorteile: Erstens, organische Reichweite über den Explore-Feed und Reels, die ohne Werbebudget Tausende potenzielle Gäste erreichen kann. Zweitens, User-Generated Content — Gäste fotografieren ihre Gerichte und taggen das Restaurant, was als authentische Empfehlung wirkt. Drittens, die lokale Entdeckungsfunktion: Nutzer suchen aktiv nach „Restaurants in der Nähe" und lassen sich von ansprechenden Food-Fotos inspirieren. Ein gut geführter Instagram-Account kann 10 bis 20 Prozent der Neukunden generieren, besonders bei der Zielgruppe 18 bis 40 Jahre.',
        list: [
          '69 % der Millennials fotografieren ihr Essen',
          '30 % meiden Restaurants ohne Instagram-Präsenz',
          'Organische Reichweite ohne Werbebudget möglich',
          'User-Generated Content als kostenlose Werbung',
          'Lokale Entdeckungsfunktion erreicht Neukunden',
        ],
      },
      {
        h2: 'Content-Ideen: Was posten Restaurants auf Instagram?',
        content:
          'Erfolgreiche Restaurant-Accounts folgen der 70-20-10-Regel: 70 Prozent Food-Content, 20 Prozent Behind-the-Scenes und 10 Prozent Promotion. Für Food-Fotos gilt: Natürliches Licht ist König — fotografieren Sie am Fensterplatz oder im Außenbereich, niemals mit Blitz. Zeigen Sie den Anrichtevorgang in Zeitraffer als Reel — solche Videos erzielen durchschnittlich 3-mal mehr Reichweite als Fotos. Behind-the-Scenes-Content zeigt die menschliche Seite: das Küchenteam bei der Vorbereitung, die Ankunft frischer Zutaten vom Markt oder das Eindecken der Tische. Stories eignen sich perfekt für tägliche Specials, Umfragen zum neuen Gericht oder das Tagesgericht-Voting. Nutzen Sie Karussell-Posts für Ihre Speisekarte oder „3 Gründe, warum unser Tiramisu besonders ist". Teilen Sie auch Gäste-Fotos (mit Erlaubnis) als Repost — das zeigt Wertschätzung und motiviert andere Gäste zum Posten.',
        list: [
          'Food-Fotos bei natürlichem Licht (nie Blitz)',
          'Koch-Reels mit Anrichtevorgang in Zeitraffer',
          'Behind-the-Scenes: Küchenteam, Marktbesuch, Vorbereitung',
          'Stories: Tagesgericht, Umfragen, Countdown für Events',
          'Karussell-Posts: Speisekarte, Top-3-Gerichte',
          'Gäste-Fotos reposten (User-Generated Content)',
          'Saisonale Themen: Weihnachtsmenü, Spargelzeit, Grillsaison',
        ],
      },
      {
        h2: 'Posting-Frequenz und die besten Zeiten',
        content:
          'Für Restaurants empfehlen wir drei bis fünf Feed-Posts pro Woche und tägliche Stories — Konsistenz ist wichtiger als Quantität. Die besten Posting-Zeiten für Gastronomie-Accounts in Deutschland sind dienstags bis freitags zwischen 11:00 und 13:00 Uhr (Mittagshunger) sowie zwischen 17:00 und 19:00 Uhr (Abendplanung). Am Wochenende funktionieren Posts zwischen 10:00 und 12:00 Uhr gut, wenn Menschen ihren Tag planen. Reels sollten Sie mindestens zweimal pro Woche veröffentlichen, da der Instagram-Algorithmus Reels-Ersteller belohnt und die Reichweite um den Faktor 3 bis 5 höher liegt als bei normalen Posts. Nutzen Sie die Instagram-Insights, um die Aktivitätszeiten Ihrer konkreten Follower zu analysieren und Ihre Posting-Zeiten entsprechend anzupassen. Planen Sie Ihren Content eine Woche im Voraus mit Tools wie Later oder Meta Business Suite.',
        list: [
          '3–5 Feed-Posts pro Woche (Konsistenz!)',
          'Tägliche Stories für Engagement',
          'Mindestens 2 Reels pro Woche',
          'Beste Zeiten: 11–13 Uhr und 17–19 Uhr (Di–Fr)',
          'Wochenende: 10–12 Uhr',
          'Content eine Woche vorausplanen',
        ],
      },
      {
        h2: 'Hashtag-Strategie für lokale Reichweite',
        content:
          'Die richtige Hashtag-Strategie bringt Ihr Restaurant vor die Augen lokaler Nutzer, die aktiv nach Essens-Inspiration suchen. Verwenden Sie pro Post 15 bis 20 Hashtags und kombinieren Sie drei Ebenen: lokale Hashtags (z. B. #MünchenEssen, #RestaurantKöln, #FoodBerlin), Nischen-Hashtags (z. B. #ItalienischEssen, #HandmadePasta, #SteakLovers) und allgemeine Food-Hashtags (z. B. #Foodporn, #InstaFood, #FoodPhotography). Lokale Hashtags sind der Schlüssel: Sie haben weniger Konkurrenz und erreichen genau die Nutzer in Ihrer Stadt. Erstellen Sie einen eigenen Branded-Hashtag (z. B. #BeiMario) und drucken Sie ihn auf Speisekarten und Tischaufsteller, damit Gäste ihn beim Posten verwenden. Recherchieren Sie regelmäßig neue lokale Hashtags und prüfen Sie in den Insights, welche Hashtags die meiste Reichweite bringen. Speichern Sie drei bis vier Hashtag-Sets als Vorlagen, die Sie rotierend einsetzen.',
        list: [
          '15–20 Hashtags pro Post verwenden',
          'Lokale Hashtags: #StadtEssen, #RestaurantStadt',
          'Nischen-Hashtags: #KüchenstilName, #SpezialitätLovers',
          'Eigenen Branded-Hashtag erstellen und bewerben',
          'Hashtag-Sets rotierend einsetzen',
          'In Insights prüfen, welche Hashtags funktionieren',
        ],
      },
      {
        h2: 'Lokales Targeting und Geo-Tags richtig nutzen',
        content:
          'Geo-Tags sind für Restaurant-Accounts unverzichtbar — Posts mit Standort-Tag erhalten 79 Prozent mehr Engagement als solche ohne. Taggen Sie bei jedem Post und jeder Story Ihren Restaurantstandort. Erstellen Sie einen eigenen Standort auf Instagram, falls Ihr Restaurant noch keinen hat — das funktioniert über Facebook Places. Zusätzlich zum organischen Posting können Sie mit Instagram Ads gezielt Nutzer in einem Radius von 1 bis 10 Kilometern um Ihr Restaurant ansprechen. Ein bewährter Ansatz: Bewerben Sie Ihren besten Reel mit einem Budget von 5 bis 10 Euro pro Tag auf Ihre lokale Zielgruppe. Nutzen Sie auch die „In der Nähe"-Funktion von Instagram, bei der Nutzer lokale Inhalte entdecken. Kooperieren Sie mit anderen lokalen Businesses — ein Cross-Posting mit der Weinhandlung um die Ecke erreicht deren Follower und umgekehrt.',
        list: [
          'Jeden Post und jede Story mit Geo-Tag versehen',
          'Eigenen Instagram-Standort erstellen (via Facebook Places)',
          'Lokale Ads mit 1–10 km Radius schalten',
          'Best-performing Reels mit kleinem Budget bewerben',
          'Cross-Posting mit lokalen Businesses',
          '„In der Nähe"-Funktion durch regelmäßige Geo-Tags nutzen',
        ],
      },
      {
        h2: 'Erfolg messen: Die wichtigsten Instagram-Kennzahlen',
        content:
          'Messen Sie den Erfolg Ihres Instagram-Marketings anhand von vier Kernkennzahlen. Die Reichweite zeigt, wie viele einzelne Nutzer Ihren Content sehen — eine wachsende Reichweite bedeutet mehr potenzielle Gäste. Die Engagement-Rate (Likes + Kommentare + Saves + Shares geteilt durch Reichweite) sollte für Restaurant-Accounts bei 3 bis 6 Prozent liegen. Profile Visits und Website-Klicks sind die direkten Vorstufen zum Restaurantbesuch — verlinken Sie in Ihrer Bio immer auf Ihre Reservierungsseite und tracken Sie die Klicks. Die wichtigste Metrik sind „Saved Posts" — wenn Nutzer einen Beitrag speichern, planen sie einen Besuch. Prüfen Sie Ihre Insights wöchentlich, identifizieren Sie die drei erfolgreichsten Posts des Monats und produzieren Sie mehr Content in diesem Stil. Setzen Sie sich realistische Ziele: 100 neue Follower pro Monat und eine Engagement-Rate über 3 Prozent sind für lokale Restaurants gute Richtwerte.',
        list: [
          'Reichweite: Wie viele Nutzer sehen Ihren Content?',
          'Engagement-Rate: Ziel 3–6 % für Restaurants',
          'Website-Klicks: Tracken Sie Klicks auf Ihre Reservierung',
          'Saved Posts: Stärkster Indikator für Besuchsabsicht',
          'Follower-Wachstum: 100+ pro Monat als Richtwert',
          'Insights wöchentlich prüfen und Content anpassen',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wie oft sollte ein Restaurant auf Instagram posten?',
        answer:
          'Ideal sind 3 bis 5 Feed-Posts und tägliche Stories. Wichtiger als die Frequenz ist die Konsistenz: Lieber regelmäßig 3 gute Posts pro Woche als 7 mittelmäßige. Reels sollten mindestens 2-mal pro Woche erscheinen, da sie die höchste organische Reichweite erzielen.',
      },
      {
        question: 'Brauche ich professionelle Fotos für Instagram?',
        answer:
          'Nicht unbedingt — ein modernes Smartphone reicht für gute Food-Fotos aus. Entscheidend ist natürliches Licht, ein aufgeräumter Hintergrund und eine ansprechende Anrichtung. Investieren Sie in ein kurzes Fotografie-Training für Ihr Team statt in teure Shootings, die schnell veralten.',
      },
      {
        question: 'Lohnt sich Instagram-Werbung für Restaurants?',
        answer:
          'Ja, besonders für lokale Restaurants. Mit einem Budget von 150 bis 300 Euro monatlich erreichen Sie durch gezieltes lokales Targeting 10.000 bis 30.000 potenzielle Gäste in Ihrer Umgebung. Bewerben Sie vor allem Reels und saisonale Angebote. Der ROI ist messbar über Reservierungen und Website-Klicks.',
      },
    ],
  },

  // =========================================================================
  // Guide 6: Online-Bestellsystem für Restaurants
  // =========================================================================
  {
    slug: 'online-bestellsystem-restaurant',
    title: 'Online-Bestellsystem für Restaurants einrichten',
    metaDescription:
      'Online-Bestellsystem für Restaurants: Eigenes System vs. Lieferando, Anbieter-Vergleich, Kosten und Integration in Ihre Website.',
    category: 'gastro',
    keywords: [
      'online bestellsystem restaurant',
      'bestellsystem gastronomie',
      'restaurant bestellsystem',
      'lieferando alternative',
      'eigenes bestellsystem',
      'online bestellen restaurant',
    ],
    relatedServices: ['webdesign', 'seo', 'google-business'],
    sections: [
      {
        h2: 'Eigenes Bestellsystem vs. Lieferando — Der ehrliche Vergleich',
        content:
          'Die zentrale Frage für Restaurantbesitzer ist: Eigenes Bestellsystem oder Lieferando? Lieferando verlangt 13 bis 30 Prozent Provision auf jede Bestellung — bei einem durchschnittlichen Bestellwert von 25 Euro sind das 3,25 bis 7,50 Euro pro Bestellung. Bei 50 Bestellungen täglich summiert sich das auf 4.875 bis 11.250 Euro monatlich. Ein eigenes Bestellsystem kostet dagegen 50 bis 200 Euro monatlich bei null Provision. Der Nachteil: Lieferando bringt Neukunden, die Ihr Restaurant ohne die Plattform nie gefunden hätten. Die ideale Strategie für die meisten Restaurants ist ein Hybrid-Ansatz: Lieferando für die Neukundenakquise nutzen, aber Bestandskunden aktiv auf das eigene System umleiten. Viele Restaurants drucken Flyer mit 10-Prozent-Rabatt für Direktbestellungen in die Lieferando-Tüten — eine bewährte Taktik, die den Wechsel beschleunigt.',
        table: {
          headers: ['Kriterium', 'Eigenes System', 'Lieferando'],
          rows: [
            ['Provision', '0 %', '13–30 %'],
            ['Monatliche Kosten', '50–200 €', '0 € (nur Provision)'],
            ['Neukundenreichweite', 'Gering (eigene Website)', 'Hoch (Millionen Nutzer)'],
            ['Kundendaten', 'Gehören Ihnen', 'Gehören Lieferando'],
            ['Branding', 'Eigenes Design', 'Lieferando-Layout'],
            ['Flexibilität', 'Voll anpassbar', 'Eingeschränkt'],
            ['Lieferlogistik', 'Selbst organisieren', 'Optional über Lieferando'],
          ],
        },
      },
      {
        h2: 'Die besten Anbieter für Restaurant-Bestellsysteme',
        content:
          'Der Markt für Restaurant-Bestellsysteme ist groß — wir stellen die relevantesten Anbieter für den deutschen Markt vor. Orderbird und Gastronovi bieten vollintegrierte Lösungen mit Kassensystem, Bestellfunktion und Tischreservierung aus einer Hand. Für Restaurants, die nur ein Bestellsystem brauchen, sind Liefersoft und SIDES (ehemals Flipdish) hervorragende Optionen mit fairen Preisen und guter deutscher Lokalisierung. WooCommerce mit dem Restaurant-Plugin ist die günstigste DIY-Lösung für WordPress-Nutzer. Für Restaurants mit eigenem Next.js- oder individuellen Webauftritt lässt sich ein Bestellsystem auch custom entwickeln — einmalig teurer, aber langfristig flexibler und ohne laufende Lizenzkosten. Bei der Auswahl achten Sie auf: Integration mit Ihrem bestehenden Kassensystem, mobile Benutzerfreundlichkeit, Zahlungsmethoden (PayPal, Kreditkarte, Apple Pay) und den deutschsprachigen Kundensupport.',
        table: {
          headers: ['Anbieter', 'Kosten/Monat', 'Stärken'],
          rows: [
            ['Orderbird', '49–149 €', 'All-in-One mit Kasse, deutscher Support'],
            ['SIDES (Flipdish)', '99–199 €', 'Marketing-Tools, eigene App möglich'],
            ['Liefersoft', '49–99 €', 'Fair, provisionslos, einfach'],
            ['Gastronovi', '79–199 €', 'Komplettlösung inkl. Warenwirtschaft'],
            ['WooCommerce', '0–30 €', 'Günstig, WordPress-basiert, flexibel'],
            ['Custom-Lösung', 'Einmalig ab 3.000 €', 'Maximale Flexibilität, keine Lizenz'],
          ],
        },
      },
      {
        h2: 'Kosten realistisch kalkulieren',
        content:
          'Die Gesamtkosten eines eigenen Bestellsystems setzen sich aus mehreren Posten zusammen. Die monatliche Lizenzgebühr des Anbieters liegt zwischen 50 und 200 Euro. Dazu kommen Zahlungsabwicklungsgebühren von 1,5 bis 3 Prozent pro Transaktion (Stripe, PayPal, Klarna). Einmalige Setup-Kosten für die Integration in Ihre bestehende Website betragen 500 bis 2.000 Euro, wenn ein Entwickler benötigt wird. Optional fallen Kosten für Thermodrucker (150 bis 300 Euro), ein Tablet für die Küche (200 bis 400 Euro) und Verpackungsmaterial an. Vergleichen Sie diese Kosten mit den Lieferando-Provisionen: Bei 1.000 Bestellungen monatlich mit einem Durchschnittswert von 25 Euro zahlen Sie bei Lieferando (30 %) stolze 7.500 Euro Provision. Ein eigenes System mit 150 Euro monatlicher Lizenz plus 2 Prozent Zahlungsgebühren kostet nur 650 Euro — eine Ersparnis von 6.850 Euro monatlich.',
        table: {
          headers: ['Kostenposition', 'Eigenes System', 'Lieferando (30 %)'],
          rows: [
            ['Monatliche Lizenz', '50–200 €', '0 €'],
            ['Provision (1.000 Bestellungen à 25 €)', '0 €', '7.500 €'],
            ['Zahlungsgebühren (2 %)', '500 €', 'In Provision enthalten'],
            ['Setup einmalig', '500–2.000 €', '0 €'],
            ['Gesamtkosten/Monat', 'ca. 650 €', 'ca. 7.500 €'],
            ['Ersparnis/Monat', '—', '—'],
            ['Ersparnis/Jahr', 'ca. 82.000 €', '—'],
          ],
        },
      },
      {
        h2: 'Integration in Ihre bestehende Website',
        content:
          'Die Integration eines Bestellsystems in Ihre bestehende Restaurant-Website ist einfacher als viele denken. Die meisten Anbieter wie SIDES, Liefersoft oder Orderbird bieten ein Widget oder iFrame, das Sie mit wenigen Zeilen Code auf Ihrer Website einbinden. Für WordPress gibt es dedizierte Plugins, die die Integration in unter einer Stunde ermöglichen. Bei individuellen Websites (Next.js, React) nutzen Sie die API des Anbieters für eine nahtlose Integration, die wie ein natürlicher Teil Ihrer Website aussieht — nicht wie ein Fremdkörper. Achten Sie auf drei kritische Punkte: Die Ladezeit darf sich durch das Bestellsystem nicht spürbar verlängern, die Bestellung muss auf dem Smartphone einwandfrei funktionieren (60 Prozent der Online-Bestellungen kommen mobil), und der Bezahlvorgang sollte maximal drei Klicks erfordern. Testen Sie den gesamten Bestellprozess regelmäßig selbst — von der Menüauswahl bis zur Bestätigungs-E-Mail.',
        list: [
          'Widget/iFrame für einfache Einbindung verfügbar',
          'WordPress-Plugins für Installation unter 1 Stunde',
          'API-Integration für individuelle Websites (Next.js, React)',
          'Ladezeit darf sich nicht verschlechtern',
          'Mobile Optimierung ist Pflicht (60 % mobile Bestellungen)',
          'Maximal 3 Klicks bis zur Bestellung',
          'Regelmäßige Tests des gesamten Bestellprozesses',
        ],
      },
      {
        h2: 'Vorteile eines eigenen Bestellsystems',
        content:
          'Ein eigenes Online-Bestellsystem bietet Restaurantbesitzern Vorteile, die weit über die Provisionsersparnis hinausgehen. Der wichtigste: Sie besitzen die Kundendaten. Bei Lieferando gehören die Daten der Plattform — Sie können Ihre Kunden nicht direkt kontaktieren. Mit einem eigenen System bauen Sie eine E-Mail-Liste auf und können Stammkunden mit Angeboten, Geburtstagsgutscheinen oder saisonalen Aktionen ansprechen. Das Branding bleibt konsistent: Ihre Website, Ihre Farben, Ihr Logo — statt im einheitlichen Lieferando-Orange unterzugehen. Sie haben volle Kontrolle über die Darstellung Ihrer Gerichte, können Fotos einbinden und Upselling-Strategien implementieren (z. B. Dessert-Vorschlag beim Checkout). Eigene Treueprogramme wie „Jede 10. Bestellung gratis" steigern die Wiederkaufrate um durchschnittlich 25 Prozent. Schließlich sind Sie unabhängig von Algorithmus-Änderungen und Provisionserhöhungen der Plattformen.',
        list: [
          'Kundendaten gehören Ihnen (E-Mail, Bestellhistorie)',
          'Direktmarketing per E-Mail und Newsletter möglich',
          'Konsistentes Branding statt Plattform-Einheitslook',
          'Volle Kontrolle über Darstellung und Upselling',
          'Eigene Treueprogramme (+25 % Wiederkaufrate)',
          'Unabhängigkeit von Plattform-Provisionen',
          'Kein Algorithmus-Risiko bei Sichtbarkeit',
        ],
      },
    ],
    faqs: [
      {
        question: 'Sollte ich Lieferando komplett kündigen?',
        answer:
          'Nicht sofort. Nutzen Sie einen Hybrid-Ansatz: Bleiben Sie auf Lieferando für Neukunden, aber leiten Sie Bestandskunden aktiv auf Ihr eigenes System um — z. B. durch Rabattflyer in den Lieferando-Tüten. Erst wenn 70–80 % Ihrer Bestellungen direkt eingehen, können Sie Lieferando pausieren oder kündigen.',
      },
      {
        question: 'Wie leite ich Kunden von Lieferando auf mein eigenes System um?',
        answer:
          'Legen Sie einen Flyer mit 10–15 % Rabattcode für die erste Direktbestellung in jede Lieferando-Lieferung. Bewerben Sie Ihr System prominent auf Ihrer Website, Instagram und Google Business. Bieten Sie Vorteile wie ein Treueprogramm oder exklusive Gerichte, die nur direkt verfügbar sind.',
      },
      {
        question: 'Brauche ich eigene Lieferfahrer für ein eigenes Bestellsystem?',
        answer:
          'Nicht unbedingt. Sie können Ihr eigenes System ausschließlich für Abholbestellungen nutzen oder externe Lieferdienste wie Wolt Drive oder Stuart einbinden. Diese berechnen 3–5 Euro pro Lieferung — immer noch günstiger als die prozentuale Provision der großen Plattformen.',
      },
      {
        question: 'Wie lange dauert die Einrichtung eines eigenen Bestellsystems?',
        answer:
          'Mit einem SaaS-Anbieter wie SIDES oder Liefersoft ist das System in 1–3 Tagen eingerichtet und auf Ihrer Website integriert. Eine individuelle Entwicklung dauert 4–8 Wochen. Die größte Arbeit ist das Einpflegen der Speisekarte mit Beschreibungen, Preisen, Fotos und Optionen (Extras, Größen, Allergene).',
      },
    ],
  },

  // =========================================================================
  // Guide 7: Restaurant bei Google Maps
  // =========================================================================
  {
    slug: 'restaurant-google-maps',
    title: 'Restaurant bei Google Maps eintragen und optimieren',
    metaDescription:
      'Restaurant bei Google Maps eintragen: Schritt-für-Schritt-Anleitung, Profil optimieren, Bewertungen managen und Local SEO für mehr Gäste.',
    category: 'gastro',
    keywords: [
      'restaurant google maps eintragen',
      'google maps restaurant',
      'google business profile restaurant',
      'local seo restaurant',
      'google maps eintrag optimieren',
      'restaurant bei google anmelden',
    ],
    relatedServices: ['google-business', 'seo', 'webdesign'],
    sections: [
      {
        h2: 'Google Business Profile anlegen — Schritt-für-Schritt',
        content:
          'Um Ihr Restaurant bei Google Maps sichtbar zu machen, benötigen Sie ein Google Business Profile (früher Google My Business). Die Einrichtung dauert etwa 30 Minuten plus eine Verifizierung, die bis zu 14 Tage dauern kann. Gehen Sie auf business.google.com und melden Sie sich mit Ihrem Google-Konto an. Klicken Sie auf „Unternehmen hinzufügen" und geben Sie Ihren Restaurantnamen exakt so ein, wie er auf dem Schild über der Tür steht — Konsistenz ist entscheidend für das Ranking. Wählen Sie als primäre Kategorie eine möglichst spezifische Angabe (z. B. „Griechisches Restaurant" statt „Restaurant"). Geben Sie Ihre Adresse ein und platzieren Sie den Pin exakt auf Ihrem Gebäude. Fügen Sie Ihre Telefonnummer und Website-URL hinzu. Zur Verifizierung schickt Google in der Regel eine Postkarte mit einem Code an Ihre Geschäftsadresse — bei einigen Branchen ist auch eine Verifizierung per Telefon oder E-Mail möglich. Erst nach der Verifizierung haben Sie vollen Zugriff auf alle Funktionen.',
        list: [
          'Auf business.google.com mit Google-Konto anmelden',
          'Restaurantnamen exakt wie auf dem Schild eingeben',
          'Spezifische Kategorie wählen (z. B. „Thailändisches Restaurant")',
          'Adresse eingeben und Pin korrekt platzieren',
          'Telefonnummer und Website-URL hinzufügen',
          'Verifizierung per Postkarte (5–14 Tage) abwarten',
          'Nach Verifizierung alle weiteren Felder ausfüllen',
        ],
      },
      {
        h2: 'Profil optimieren — Fotos, Kategorien und Beschreibung',
        content:
          'Ein vollständig optimiertes Google Business Profile erhält bis zu 7-mal mehr Klicks als ein unvollständiges. Beginnen Sie mit den Fotos: Laden Sie mindestens 20 hochwertige Bilder hoch — Außenansicht (damit Gäste den Eingang finden), Innenraum, Gerichte, Getränke und das Team. Restaurants mit über 100 Fotos erhalten 520 Prozent mehr Anrufe. Aktualisieren Sie Fotos monatlich mit saisonalen Gerichten und neuen Kreationen. Bei den Kategorien wählen Sie eine primäre und bis zu neun sekundäre Kategorien: Die primäre sollte Ihre Hauptküche beschreiben, sekundäre können „Bar", „Catering-Service" oder „Veranstaltungsort" sein. Die Unternehmensbeschreibung hat 750 Zeichen — nutzen Sie sie voll aus mit Ihrem Konzept, Spezialitäten, Standortbezug und Alleinstellungsmerkmalen. Pflegen Sie die Öffnungszeiten akribisch inklusive Feiertags-Sonderzeiten und aktivieren Sie alle relevanten Attribute wie „Sitzplätze im Freien", „WLAN", „Rollstuhlgerecht" und „Lieferung".',
        list: [
          'Mindestens 20 Fotos hochladen (Außen, Innen, Gerichte, Team)',
          'Fotos monatlich mit neuen Gerichten aktualisieren',
          'Primäre + bis zu 9 sekundäre Kategorien setzen',
          'Beschreibung: 750 Zeichen mit Keywords und Standort',
          'Öffnungszeiten inkl. Feiertags-Sonderzeiten pflegen',
          'Attribute aktivieren (Außenbereich, WLAN, barrierefrei)',
          'Speisekarte mit Preisen einpflegen',
          'Reservierungslink hinterlegen',
        ],
      },
      {
        h2: 'Bewertungen aktiv managen',
        content:
          'Bewertungen sind der zweitwichtigste Ranking-Faktor für Google Maps nach der Relevanz Ihres Profils. Setzen Sie ein systematisches Bewertungsmanagement auf: Erstellen Sie einen direkten Link zu Ihrem Google-Bewertungsformular (über den „Bewertung schreiben"-Button in Ihrem Profil) und teilen Sie ihn über QR-Codes auf Tischen, auf der Rechnung und per E-Mail an Reservierungsgäste. Antworten Sie auf jede Bewertung innerhalb von 48 Stunden — auf positive wie negative. Googles Algorithmus registriert die Antwortrate und belohnt aktives Engagement. Bei negativen Bewertungen: Bleiben Sie professionell, zeigen Sie Verständnis, bieten Sie eine Lösung an und verlagern Sie die weitere Kommunikation auf einen privaten Kanal. Monitoren Sie Ihre Bewertungen täglich — nutzen Sie die Google Business App für Push-Benachrichtigungen bei neuen Rezensionen. Ein realistisches Ziel sind 5 bis 10 neue Bewertungen pro Monat. Die Durchschnittsnote sollte langfristig über 4,2 Sternen liegen.',
        list: [
          'Direkten Bewertungslink erstellen und verbreiten',
          'QR-Code zum Bewertungsformular auf Tischen platzieren',
          'Auf jede Bewertung innerhalb von 48 Stunden antworten',
          'Google Business App für Echtzeit-Benachrichtigungen nutzen',
          '5–10 neue Bewertungen pro Monat als Ziel setzen',
          'Durchschnittsnote über 4,2 Sterne halten',
        ],
      },
      {
        h2: 'Local SEO Basics für Restaurants',
        content:
          'Local SEO sorgt dafür, dass Ihr Restaurant bei lokalen Google-Suchen wie „Restaurant in der Nähe" oder „Italiener München" ganz oben erscheint. Die drei wichtigsten Ranking-Faktoren sind Relevanz (passt Ihr Profil zur Suchanfrage?), Entfernung (wie nah ist der Suchende?) und Bekanntheit (Bewertungen, Links, Erwähnungen). Für die Relevanz optimieren Sie Ihr Google-Profil mit den richtigen Kategorien und Keywords in der Beschreibung. Die Entfernung können Sie nicht beeinflussen, aber die Bekanntheit sehr wohl: Sorgen Sie für konsistente NAP-Daten (Name, Adresse, Telefon) auf allen Plattformen — Ihre Website, Yelp, TripAdvisor, Gelbe Seiten und Branchenverzeichnisse müssen identische Angaben enthalten. Inkonsistenzen verwirren Google und kosten Ranking. Bauen Sie lokale Backlinks auf: Lassen Sie sich in lokalen Gastro-Blogs, Stadtmagazinen und Veranstaltungskalendern eintragen. Erstellen Sie auf Ihrer Website lokale Inhalte mit Bezug zu Ihrem Stadtviertel, lokalen Events oder saisonalen Spezialitäten.',
        list: [
          'NAP-Daten überall identisch halten (Name, Adresse, Telefon)',
          'In lokale Branchenverzeichnisse eintragen (Yelp, TripAdvisor, Gelbe Seiten)',
          'Lokale Backlinks aufbauen (Gastro-Blogs, Stadtmagazine)',
          'Website mit lokalen Keywords optimieren',
          'Lokale Inhalte erstellen (Events, Stadtteil-Bezug)',
          'Schema-Markup für Restaurants auf der Website einbauen',
          'Google Posts wöchentlich veröffentlichen',
        ],
      },
      {
        h2: 'Häufige Fehler bei Google Maps vermeiden',
        content:
          'Der häufigste und folgenschwerste Fehler ist eine falsche oder ungenaue Adresse auf Google Maps. Wenn der Pin nicht exakt auf Ihrem Restaurant sitzt, finden Gäste Sie nicht und die Navigation führt sie in die Irre. Prüfen Sie die Pin-Position in der Satellitenansicht und korrigieren Sie sie bei Bedarf. Zweiter häufiger Fehler: Veraltete Öffnungszeiten, besonders an Feiertagen. Google bestraft Restaurants, deren Angaben nicht stimmen, indem es die Sichtbarkeit reduziert und den Hinweis „Öffnungszeiten könnten abweichen" anzeigt. Dritter Fehler: Keine Antworten auf Bewertungen — das signalisiert Google und potenziellen Gästen Desinteresse. Vierter Fehler: Doppelte Profile. Wenn Ihr Restaurant mehrfach auf Google Maps erscheint, verwirrt das den Algorithmus. Melden Sie Duplikate über die „Problem melden"-Funktion. Fünfter Fehler: Fehlende oder schlechte Fotos — Profile ohne Bilder erhalten 42 Prozent weniger Wegbeschreibungsanfragen.',
        list: [
          'Pin-Position in Satellitenansicht prüfen und korrigieren',
          'Öffnungszeiten immer aktuell halten (auch Feiertage!)',
          'Auf jede Bewertung antworten — Engagement zeigen',
          'Doppelte Profile melden und zusammenführen',
          'Professionelle Fotos hochladen (mind. 20 Stück)',
          'Alle Profilfelder vollständig ausfüllen',
          'Regelmäßig Google Posts veröffentlichen',
          'Spam-Bewertungen und falsche Informationen melden',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wie lange dauert es, bis mein Restaurant auf Google Maps erscheint?',
        answer:
          'Nach der Erstellung Ihres Google Business Profiles dauert die Verifizierung per Postkarte 5 bis 14 Tage. Nach der Verifizierung erscheint Ihr Restaurant innerhalb weniger Stunden auf Google Maps. Bis Sie in den lokalen Suchergebnissen gut ranken, vergehen jedoch 3 bis 6 Monate konsequenter Optimierung.',
      },
      {
        question: 'Ist Google Business Profile wirklich kostenlos?',
        answer:
          'Ja, das Google Business Profile ist vollständig kostenlos — sowohl die Erstellung als auch die Verwaltung. Google verdient sein Geld mit den optionalen Google Ads. Alle Basisfunktionen wie Fotos, Bewertungen, Beiträge und Statistiken stehen kostenlos zur Verfügung.',
      },
      {
        question: 'Kann ich mehrere Standorte mit einem Google-Konto verwalten?',
        answer:
          'Ja, über ein einziges Google-Konto können Sie beliebig viele Standorte verwalten. Für Restaurant-Ketten mit mehr als 10 Standorten empfiehlt sich die Verifizierung per Massenverifizierung, die den Prozess deutlich beschleunigt. Jeder Standort hat sein eigenes Profil mit individuellen Fotos und Bewertungen.',
      },
    ],
  },
];
