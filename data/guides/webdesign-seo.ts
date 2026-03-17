import type { Guide } from '@/data/types';

export const webdesignSeoGuides: Guide[] = [
  // ===========================================================================
  // GUIDE 8 — Was kostet eine professionelle Website?
  // ===========================================================================
  {
    slug: 'was-kostet-webdesign',
    title: 'Was kostet eine professionelle Website?',
    metaDescription:
      'Was kostet Webdesign wirklich? Preisvergleich Baukasten vs. Freelancer vs. Agentur mit konkreten Zahlen, laufenden Kosten und versteckten Ausgaben.',
    category: 'webdesign',
    keywords: [
      'was kostet webdesign',
      'website kosten',
      'webdesign preise',
      'homepage erstellen kosten',
      'professionelle website kosten',
      'webdesign agentur preise',
    ],
    relatedServices: ['webdesign', 'webentwicklung', 'responsive-design'],
    sections: [
      {
        h2: 'Preisübersicht: Was kostet Webdesign je nach Anbieter?',
        content:
          'Die Kosten für eine professionelle Website hängen stark davon ab, ob Sie einen Baukasten nutzen, einen Freelancer beauftragen oder eine Agentur engagieren. Ein einfacher Website-Baukasten wie Wix oder Jimdo kostet zwischen 0 und 50 Euro pro Monat, bietet aber nur begrenzte Anpassungsmöglichkeiten. Freelancer erstellen individuelle Websites ab ca. 2.000 Euro, während Agenturen zwischen 5.000 und 25.000 Euro für ein maßgeschneidertes Projekt verlangen. Enterprise-Lösungen mit komplexen Funktionen, Schnittstellen und Mehrsprachigkeit beginnen bei 25.000 Euro und können je nach Umfang sechsstellig werden. Die richtige Wahl hängt von Ihren Anforderungen, Ihrem Budget und Ihren langfristigen Zielen ab.',
        table: {
          headers: ['Anbieter', 'Kosten', 'Geeignet für'],
          rows: [
            ['Baukasten (Wix, Jimdo)', '0–50 €/Monat', 'Hobby, Blog, Visitenkarten-Seite'],
            ['Freelancer', '2.000–8.000 €', 'KMU, Startups, individuelle Designs'],
            ['Agentur', '5.000–25.000 €', 'Firmenwebsites, Shops, komplexe Projekte'],
            ['Enterprise', '25.000 €+', 'Konzerne, Portale, Sonderentwicklungen'],
          ],
        },
      },
      {
        h2: 'Welche Faktoren bestimmen den Preis?',
        content:
          'Der Preis einer Website setzt sich aus mehreren Bausteinen zusammen, die Sie kennen sollten, bevor Sie Angebote vergleichen. Das Design ist oft der größte Kostenfaktor: Ein individuelles Layout vom Designer kostet deutlich mehr als ein angepasstes Template. Funktionen wie Kontaktformulare, Buchungssysteme oder Shop-Module erhöhen den Aufwand erheblich. Die Wahl des CMS spielt ebenfalls eine Rolle — WordPress ist günstiger als eine Headless-Lösung mit Next.js, bietet aber weniger Performance. Responsive Design, also die Optimierung für Smartphones und Tablets, ist heute Pflicht und sollte im Angebot enthalten sein. Achten Sie außerdem auf den Umfang der Seitenanzahl: Jede zusätzliche Unterseite bedeutet mehr Design-, Text- und Programmieraufwand.',
        list: [
          'Individuelles Design vs. Template-Anpassung',
          'Anzahl der Unterseiten und Inhaltsumfang',
          'Funktionen: Shop, Buchung, Mehrsprachigkeit',
          'CMS-Wahl: WordPress, Headless, Eigenentwicklung',
          'Responsive Design und Performance-Optimierung',
          'SEO-Grundoptimierung und Barrierefreiheit',
        ],
      },
      {
        h2: 'Laufende Kosten: Was fällt nach dem Launch an?',
        content:
          'Nach dem Launch ist vor den laufenden Kosten — und die werden häufig unterschätzt. Hosting kostet je nach Anbieter und Leistung zwischen 5 und 100 Euro pro Monat. Eine .de-Domain schlägt mit ca. 10–15 Euro pro Jahr zu Buche, internationale Domains wie .com mit 10–20 Euro. Ein SSL-Zertifikat ist bei vielen Hostern kostenlos enthalten (Let\'s Encrypt), Premium-Zertifikate kosten 50–200 Euro jährlich. Die wichtigste laufende Ausgabe ist jedoch die Wartung: Regelmäßige Updates von CMS, Plugins und PHP-Versionen sind essentiell für Sicherheit und Performance. Wartungsverträge bei Agenturen liegen typischerweise zwischen 50 und 300 Euro pro Monat, je nach Umfang und Reaktionszeit.',
        list: [
          'Hosting: 5–100 €/Monat (Shared bis Dedicated Server)',
          'Domain: 10–20 €/Jahr je TLD',
          'SSL-Zertifikat: oft kostenlos, Premium ab 50 €/Jahr',
          'Wartung & Updates: 50–300 €/Monat',
          'E-Mail-Hosting: 1–5 €/Postfach/Monat',
        ],
      },
      {
        h2: 'Versteckte Kosten, die kaum jemand einplant',
        content:
          'Die größte Kostenfalle bei Websites sind die Ausgaben, die im Angebot nicht auftauchen. Sicherheits-Updates und Backups werden oft vergessen — ein gehackter WordPress-Blog kann schnell 500–2.000 Euro Bereinigungskosten verursachen. Content-Pflege ist ein weiterer unterschätzter Faktor: Texte aktualisieren, neue Bilder einpflegen und Blogbeiträge schreiben kostet Zeit oder Geld. Professionelle Fotos und Stockbilder summieren sich auf 200–1.000 Euro, wenn Sie hochwertigen Content wollen. Auch rechtliche Anpassungen wie Cookie-Consent-Tools (50–500 Euro/Jahr) und Datenschutz-Updates kommen regelmäßig vor. Plugin-Lizenzen für WordPress erneuern sich jährlich — beliebte Premium-Plugins kosten 50–200 Euro pro Jahr und Stück.',
        list: [
          'Sicherheits-Updates und Malware-Bereinigung',
          'Content-Erstellung und -Pflege',
          'Professionelle Fotos und Stockbilder',
          'Cookie-Consent-Tool und DSGVO-Anpassungen',
          'Plugin-Lizenzen und Theme-Updates',
          'Performance-Monitoring und Optimierung',
        ],
      },
      {
        h2: 'Wann lohnt sich welche Option?',
        content:
          'Die Frage ist nicht, was am billigsten ist, sondern was den besten Return on Investment liefert. Ein Baukasten lohnt sich, wenn Sie ein knappes Budget haben und Ihre Website primär als digitale Visitenkarte dient — zum Beispiel für einen Blog oder ein Hobby-Projekt. Ein Freelancer ist die richtige Wahl für kleine Unternehmen, die eine individuelle Website brauchen, aber kein riesiges Budget haben. Sobald Ihre Website ein zentrales Vertriebs- oder Marketing-Tool ist, lohnt sich die Investition in eine Agentur: Strategische Beratung, professionelle UX und langfristige Betreuung rechnen sich durch mehr Kundenanfragen und höhere Conversion-Raten. Entscheidend ist, dass Sie die Website als Investition betrachten — eine Firmenwebsite, die monatlich 5 Neukunden bringt, hat sich schnell amortisiert.',
      },
    ],
    faqs: [
      {
        question: 'Was kostet eine einfache Website für ein kleines Unternehmen?',
        answer:
          'Eine professionelle Website für ein kleines Unternehmen kostet bei einem Freelancer zwischen 2.000 und 5.000 Euro, bei einer Agentur zwischen 5.000 und 10.000 Euro. Dazu kommen laufende Kosten von ca. 50–150 Euro pro Monat für Hosting, Domain und Wartung. Ein Baukasten ist günstiger (20–50 Euro/Monat), bietet aber weniger Individualität und Performance.',
      },
      {
        question: 'Warum sind die Preisunterschiede bei Webdesign so groß?',
        answer:
          'Die Preisunterschiede erklären sich durch den Umfang der Leistungen. Ein günstiges Angebot nutzt meist ein vorgefertigtes Template mit minimalen Anpassungen. Teurere Projekte beinhalten individuelle Designs, UX-Konzepte, SEO-Optimierung, professionelle Texte und strategische Beratung. Auch die Erfahrung des Anbieters und die Nachbetreuung beeinflussen den Preis.',
      },
      {
        question: 'Kann ich bei meiner Website Kosten sparen?',
        answer:
          'Ja, es gibt mehrere Möglichkeiten: Nutzen Sie ein hochwertiges Template statt einem komplett individuellen Design. Liefern Sie Texte und Bilder selbst zu. Starten Sie mit einer kleineren Website und erweitern Sie später. Wählen Sie ein bewährtes CMS wie WordPress statt einer Sonderlösung. Sparen Sie aber nicht an Hosting, Sicherheit und responsivem Design — das rächt sich langfristig.',
      },
      {
        question: 'Lohnt sich eine teure Website für mein Unternehmen?',
        answer:
          'Das hängt davon ab, wie wichtig Ihre Website für die Kundengewinnung ist. Wenn Sie über Ihre Website Anfragen oder Verkäufe generieren, rechnet sich die Investition schnell. Eine professionelle Website mit guter SEO kann monatlich 5–20 qualifizierte Anfragen bringen. Bei einem durchschnittlichen Kundenwert von 500 Euro hat sich eine 10.000-Euro-Website bereits nach wenigen Monaten amortisiert.',
      },
    ],
  },

  // ===========================================================================
  // GUIDE 9 — Website selber machen oder machen lassen?
  // ===========================================================================
  {
    slug: 'website-selber-machen-oder-machen-lassen',
    title: 'Website selber machen oder machen lassen?',
    metaDescription:
      'Website selber erstellen oder Profi beauftragen? Ehrlicher Vergleich mit Baukasten-Übersicht, Kosten, Zeitaufwand und klarer Entscheidungshilfe.',
    category: 'webdesign',
    keywords: [
      'website selber machen',
      'website erstellen lassen',
      'homepage selber bauen',
      'webdesign agentur beauftragen',
      'wix oder wordpress',
      'baukasten vergleich',
    ],
    relatedServices: ['webdesign', 'webentwicklung', 'beratung'],
    sections: [
      {
        h2: 'Selber machen vs. machen lassen: Der ehrliche Vergleich',
        content:
          'Die Antwort hängt von drei Faktoren ab: Ihrem Budget, Ihrer verfügbaren Zeit und Ihren Ansprüchen an Qualität und Individualität. Eine selbst erstellte Website mit einem Baukasten kostet wenig Geld, dafür investieren Sie viele Stunden Ihrer Arbeitszeit. Eine Agentur nimmt Ihnen alles ab und liefert professionelle Ergebnisse, kostet aber entsprechend mehr. Beide Wege haben ihre Berechtigung — entscheidend ist, dass Sie ehrlich bewerten, was Ihre Zeit wert ist. Wenn Sie als Unternehmer 80 Euro pro Stunde verdienen und 40 Stunden an Ihrer Website basteln, haben Sie 3.200 Euro an Opportunitätskosten. Für das gleiche Geld hätten Sie eine professionelle Website vom Freelancer bekommen.',
        table: {
          headers: ['Kriterium', 'Selber machen', 'Agentur beauftragen'],
          rows: [
            ['Kosten', '0–50 €/Monat', '5.000–25.000 € einmalig'],
            ['Zeitaufwand', '30–80 Stunden', '2–5 Stunden (Briefing + Feedback)'],
            ['Qualität Design', 'Template-basiert', 'Individuell und professionell'],
            ['Flexibilität', 'Eingeschränkt', 'Unbegrenzt'],
            ['SEO-Optimierung', 'Basis (wenn überhaupt)', 'Professionell integriert'],
            ['Wartung', 'Selbst verantwortlich', 'Wartungsvertrag möglich'],
          ],
        },
      },
      {
        h2: 'Wann Sie Ihre Website selber machen können',
        content:
          'Eine selbst erstellte Website ist eine gute Option, wenn Ihr Projekt überschaubar ist und kein Geld einbringen muss. Für einen persönlichen Blog, ein Portfolio als Hobby-Fotograf oder eine Vereinswebsite reicht ein Baukasten völlig aus. Auch für Freelancer, die gerade erst starten und ein sehr knappes Budget haben, kann eine DIY-Website der richtige erste Schritt sein. Voraussetzung ist, dass Sie Spaß daran haben, sich in Tools einzuarbeiten, und bereit sind, Kompromisse bei Design und Funktionalität einzugehen. Planen Sie mindestens 30–40 Stunden für die Einrichtung ein, plus laufende Zeit für Pflege und Updates. Wichtig: Auch bei einer selbst gebauten Website müssen Impressum und Datenschutzerklärung professionell und rechtskonform sein.',
        list: [
          'Persönliche Blogs und Hobby-Projekte',
          'Portfolio-Seiten mit wenigen Unterseiten',
          'Vereinswebsites mit Basis-Informationen',
          'Testprojekte und Prototypen',
          'Sehr knappes Budget unter 1.000 Euro',
        ],
      },
      {
        h2: 'Wann Sie eine Agentur beauftragen sollten',
        content:
          'Sobald Ihre Website ein geschäftliches Ziel verfolgt, sollten Sie in professionelle Hilfe investieren. Eine Firmenwebsite ist oft der erste Kontaktpunkt mit potenziellen Kunden — und der erste Eindruck zählt. Studien zeigen, dass 75 Prozent der Nutzer die Glaubwürdigkeit eines Unternehmens anhand des Webdesigns beurteilen. Für Online-Shops, Buchungsplattformen und Websites mit Spezialanforderungen wie Mehrsprachigkeit oder Schnittstellen ist eine Agentur der richtige Partner. Auch wenn SEO für Ihre Kundengewinnung wichtig ist, lohnt sich die professionelle Umsetzung — denn nachträgliche SEO-Optimierung einer schlecht gebauten Website kostet oft mehr als der Neubau. Eine gute Agentur liefert nicht nur Design und Code, sondern auch strategische Beratung zu Nutzerführung, Conversion-Optimierung und Content.',
        list: [
          'Firmenwebsites und Unternehmensauftritte',
          'Online-Shops und E-Commerce-Projekte',
          'Websites mit Buchungs- oder Reservierungssystemen',
          'Mehrsprachige Websites mit internationaler Ausrichtung',
          'Projekte, bei denen SEO-Traffic geschäftskritisch ist',
          'Branchen mit hohen Qualitätsansprüchen (Medizin, Recht, Finanzen)',
        ],
      },
      {
        h2: 'Baukasten-Vergleich: Welcher ist der richtige?',
        content:
          'Falls Sie sich für den DIY-Weg entscheiden, ist die Wahl des richtigen Baukastens entscheidend. Wix bietet den einfachsten Einstieg mit Drag-and-Drop-Editor und hunderten Templates, ist aber bei SEO und Performance limitiert. Squarespace überzeugt mit besonders ästhetischen Designs und eignet sich hervorragend für kreative Berufe. WordPress.com (nicht zu verwechseln mit der selbst gehosteten Version) bietet mehr Flexibilität, erfordert aber eine steilere Lernkurve. Jimdo ist der deutsche Anbieter im Bund und punktet mit einfacher DSGVO-Konformität. Alle Baukästen haben gemeinsam, dass Sie bei Funktionalität, Performance und individueller Gestaltung Kompromisse eingehen müssen. Für Unternehmen ist das oft ein versteckter Nachteil, der sich erst bemerkbar macht, wenn die Anforderungen wachsen.',
        table: {
          headers: ['Baukasten', 'Preis/Monat', 'Stärken', 'Schwächen'],
          rows: [
            ['Wix', '17–45 €', 'Einfachste Bedienung, App-Markt', 'SEO-Limitierungen, langsame Ladezeiten'],
            ['Squarespace', '16–42 €', 'Schönstes Design, gute E-Commerce-Basis', 'Weniger Flexibilität, keine Plugins'],
            ['WordPress.com', '4–45 €', 'Größte Flexibilität, riesiges Ökosystem', 'Steilere Lernkurve, Plugin-Abhängigkeit'],
            ['Jimdo', '11–39 €', 'Deutscher Anbieter, DSGVO-konform, KI-Baukasten', 'Weniger Designs, begrenzte Funktionen'],
          ],
        },
      },
      {
        h2: 'Entscheidungshilfe: 5 Fragen, die Ihnen die Antwort geben',
        content:
          'Beantworten Sie diese fünf Fragen ehrlich, und Sie wissen, welcher Weg für Sie der richtige ist. Erstens: Generiert Ihre Website direkt oder indirekt Umsatz? Wenn ja, lohnt sich professionelle Hilfe fast immer. Zweitens: Wie viel ist Ihre Arbeitszeit pro Stunde wert? Rechnen Sie realistisch, ob Selbermachen tatsächlich günstiger ist. Drittens: Brauchen Sie individuelle Funktionen wie einen Shop, Buchungssystem oder Kundenportal? Dann kommen Sie um einen Entwickler kaum herum. Viertens: Wie wichtig ist Ihnen Sichtbarkeit bei Google? Professionelle SEO-Optimierung macht ab dem ersten Tag einen Unterschied. Fünftens: Haben Sie Zeit und Lust, sich regelmäßig um Technik, Updates und Sicherheit zu kümmern? Wenn nicht, ist ein Wartungsvertrag die bessere Lösung.',
        list: [
          'Generiert die Website Umsatz? → Ja = Profi beauftragen',
          'Was ist Ihre Stunde wert? → Opportunitätskosten berechnen',
          'Brauchen Sie Spezialfunktionen? → Ja = Entwickler nötig',
          'Wie wichtig ist Google-Sichtbarkeit? → Sehr wichtig = SEO-Profi',
          'Können Sie Wartung selbst übernehmen? → Nein = Wartungsvertrag',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kann ich mit einem Baukasten eine professionell aussehende Website erstellen?',
        answer:
          'Ja, moderne Baukästen bieten hochwertige Templates, mit denen Sie ein ansprechendes Ergebnis erzielen können. Allerdings sehen erfahrene Nutzer den Unterschied zu einer individuell gestalteten Website. Für einen professionellen Eindruck kommt es vor allem auf gute Fotos, klare Texte und eine durchdachte Struktur an — das können Sie auch mit einem Baukasten umsetzen, wenn Sie Zeit investieren.',
      },
      {
        question: 'Wie lange dauert es, eine Website selber zu erstellen?',
        answer:
          'Planen Sie für eine einfache Website mit 5–7 Seiten mindestens 30–50 Stunden ein. Das umfasst die Einarbeitung in den Baukasten, Texterstellung, Bildauswahl, Design-Anpassungen und das Einrichten von Impressum und Datenschutz. Viele unterschätzen den Zeitaufwand für gute Texte — allein die Startseite kann mehrere Stunden Arbeit bedeuten.',
      },
      {
        question: 'Kann ich erst selbst starten und später eine Agentur beauftragen?',
        answer:
          'Ja, das ist grundsätzlich möglich. Beachten Sie aber, dass eine Agentur in den meisten Fällen von Grund auf neu aufbaut, statt Ihre bestehende Baukasten-Website zu übernehmen. Ihre Inhalte (Texte, Bilder) können Sie natürlich mitnehmen. Der Vorteil: Sie haben durch die Selbstbau-Phase gelernt, was Sie brauchen und was nicht — das macht das Briefing für die Agentur präziser.',
      },
      {
        question: 'Was passiert, wenn meine selbst erstellte Website gehackt wird?',
        answer:
          'Bei Baukästen wie Wix oder Squarespace kümmert sich der Anbieter um die Sicherheit. Bei einer selbst gehosteten WordPress-Seite sind Sie selbst verantwortlich. Ohne regelmäßige Updates und Sicherheitsmaßnahmen ist WordPress ein beliebtes Angriffsziel. Die Bereinigung einer gehackten Website kostet 500–2.000 Euro beim Spezialisten. Ein Wartungsvertrag für 50–100 Euro pro Monat ist die deutlich günstigere Versicherung.',
      },
    ],
  },

  // ===========================================================================
  // GUIDE 10 — Woran erkennt man eine gute Webdesign-Agentur?
  // ===========================================================================
  {
    slug: 'gute-webdesign-agentur-finden',
    title: 'Woran erkennt man eine gute Webdesign-Agentur?',
    metaDescription:
      'Woran erkennt man eine gute Webdesign-Agentur? 7 Qualitätsmerkmale, Red Flags und 10 Fragen, die Sie vor der Beauftragung stellen sollten.',
    category: 'webdesign',
    keywords: [
      'gute webdesign agentur',
      'webdesign agentur finden',
      'webdesign agentur vergleich',
      'webdesigner finden',
      'webdesign agentur auswählen',
      'agentur qualität erkennen',
    ],
    relatedServices: ['webdesign', 'beratung', 'branding'],
    sections: [
      {
        h2: '7 Qualitätsmerkmale einer guten Webdesign-Agentur',
        content:
          'Eine gute Webdesign-Agentur erkennen Sie an messbaren Kriterien, nicht an Werbeversprechen. Das wichtigste Merkmal ist ein überzeugendes Portfolio mit aktuellen Projekten, die Ihren Vorstellungen ähneln. Echte Referenzen mit Kundenstimmen und konkreten Ergebnissen zeigen, dass die Agentur Resultate liefert. Ein transparenter Projektprozess mit klaren Meilensteinen gibt Ihnen Sicherheit über den Ablauf. Gute Kommunikation bedeutet, dass Sie einen festen Ansprechpartner haben und zeitnah Antworten erhalten. Die eingesetzte Technologie sollte modern und zukunftssicher sein — fragen Sie nach CMS, Hosting und Performance-Optimierung. Preistransparenz ohne versteckte Kosten ist ein Zeichen von Seriosität. Und schließlich bietet eine gute Agentur auch nach dem Launch Nachbetreuung und Wartung an.',
        list: [
          'Aktuelles Portfolio mit vergleichbaren Projekten',
          'Verifizierbare Referenzen und Kundenstimmen',
          'Transparenter Projektprozess mit Meilensteinen',
          'Fester Ansprechpartner und schnelle Kommunikation',
          'Moderne, zukunftssichere Technologie',
          'Klare Preisstruktur ohne versteckte Kosten',
          'Nachbetreuung, Wartung und Support nach dem Launch',
        ],
      },
      {
        h2: 'Red Flags: Wann Sie besser weitersuchen sollten',
        content:
          'Es gibt klare Warnsignale, bei denen Sie eine Agentur von Ihrer Liste streichen sollten. Keine oder nur sehr wenige Referenzen sind das offensichtlichste Alarmzeichen — jede seriöse Agentur zeigt stolz ihre Arbeit. Extrem niedrige Preise unter dem Marktdurchschnitt deuten auf Qualitätsmängel, Offshore-Entwicklung ohne Qualitätskontrolle oder ein Geschäftsmodell hin, das auf versteckte Folgekosten setzt. Wenn die Agentur keinen schriftlichen Vertrag anbietet oder die Vertragsbedingungen unklar sind, fehlt es an Professionalität. Weitere Warnsignale: Die eigene Website der Agentur ist veraltet oder nicht responsiv, es gibt keinen festen Ansprechpartner, Anfragen werden nur langsam beantwortet, oder die Agentur verspricht unrealistische Ergebnisse wie „Seite 1 bei Google in 2 Wochen".',
        list: [
          'Keine Referenzen oder kein öffentliches Portfolio',
          'Preise deutlich unter Marktdurchschnitt',
          'Kein schriftlicher Vertrag oder unklare Bedingungen',
          'Veraltete oder schlecht gemachte eigene Website',
          'Kein fester Ansprechpartner',
          'Unrealistische Versprechen und Garantien',
          'Keine Erklärung des Arbeitsprozesses',
        ],
      },
      {
        h2: '10 Fragen, die Sie vor der Beauftragung stellen sollten',
        content:
          'Mit den richtigen Fragen trennen Sie professionelle Agenturen von unseriösen Anbietern. Fragen Sie nach konkreten Referenzprojekten in Ihrer Branche und ob Sie mit den Kunden sprechen dürfen. Erkundigen Sie sich nach dem genauen Projektablauf — wer macht was, bis wann, und was passiert bei Verzögerungen? Klären Sie die Technologie: Welches CMS wird eingesetzt, wer hostet die Website, und wem gehören nach Projektende die Dateien und der Code? Sprechen Sie über Kosten: Was ist im Angebot enthalten, was kostet extra, und wie werden Änderungswünsche abgerechnet? Fragen Sie nach dem Thema SEO — wird die Website suchmaschinenoptimiert oder ist das ein Zusatzservice? Und besonders wichtig: Was passiert nach dem Launch? Gibt es Wartung, Support und Schulungen?',
        list: [
          'Können Sie mir Referenzprojekte in meiner Branche zeigen?',
          'Wie sieht Ihr Projektprozess konkret aus?',
          'Welche Technologie und welches CMS setzen Sie ein?',
          'Wem gehören die Dateien und der Code nach Projektende?',
          'Was genau ist im Angebot enthalten, was kostet extra?',
          'Wie werden Änderungswünsche während des Projekts abgerechnet?',
          'Ist SEO-Grundoptimierung im Preis enthalten?',
          'Wie sieht die Nachbetreuung und Wartung aus?',
          'Wer ist mein fester Ansprechpartner?',
          'Was passiert, wenn ich mit dem Ergebnis nicht zufrieden bin?',
        ],
      },
      {
        h2: 'Portfolio richtig bewerten: Worauf es wirklich ankommt',
        content:
          'Ein Portfolio sagt mehr als jedes Verkaufsgespräch — wenn Sie wissen, worauf Sie achten müssen. Schauen Sie nicht nur auf die Optik, sondern testen Sie die Websites im Portfolio aktiv: Laden sie schnell? Funktionieren sie auf dem Smartphone? Ist die Navigation intuitiv? Prüfen Sie die Websites mit Google PageSpeed Insights — wenn die eigenen Referenzprojekte schlecht performen, wird es bei Ihrem Projekt nicht besser. Achten Sie auf Vielfalt: Kann die Agentur verschiedene Branchen und Stile bedienen, oder sehen alle Projekte gleich aus? Besonders wertvoll sind Case Studies, die nicht nur das fertige Design zeigen, sondern auch die Herausforderung, die Lösung und messbare Ergebnisse beschreiben. Fragen Sie nach dem Alter der Projekte — ein Portfolio voller Websites von 2019 zeigt, dass es an aktuellen Aufträgen mangelt.',
      },
      {
        h2: 'Preis-Leistung richtig einschätzen',
        content:
          'Der günstigste Anbieter ist selten der beste — aber teuer bedeutet auch nicht automatisch gut. Vergleichen Sie Angebote nicht nur nach dem Endpreis, sondern nach dem Leistungsumfang. Ein Angebot über 8.000 Euro, das Konzept, Design, Entwicklung, SEO-Optimierung, Texterstellung und drei Monate Nachbetreuung enthält, ist oft günstiger als ein 4.000-Euro-Angebot, bei dem Texte, Bilder und SEO extra kosten. Holen Sie mindestens drei Angebote ein und erstellen Sie eine Vergleichstabelle mit allen enthaltenen Leistungen. Achten Sie besonders auf Punkte wie Responsive Design, Browser-Kompatibilität, SSL-Einrichtung und CMS-Schulung — das sollte im Jahr 2025 Standard sein und nicht als Zusatzleistung berechnet werden. Ein transparentes Angebot listet alle Positionen einzeln auf und macht den Stundenaufwand nachvollziehbar.',
      },
    ],
    faqs: [
      {
        question: 'Wie viele Angebote sollte ich einholen, bevor ich mich entscheide?',
        answer:
          'Holen Sie mindestens drei Angebote von unterschiedlichen Agenturen ein. Das gibt Ihnen ein realistisches Bild der Marktpreise und Leistungsunterschiede. Führen Sie mit jeder Agentur ein Erstgespräch — so bekommen Sie ein Gefühl für die Chemie und Arbeitsweise. Mehr als fünf Angebote machen den Vergleich unübersichtlich und kosten unnötig Zeit.',
      },
      {
        question: 'Sollte ich eine lokale Agentur oder einen Remote-Anbieter wählen?',
        answer:
          'Beides hat Vor- und Nachteile. Eine lokale Agentur ermöglicht persönliche Treffen und kennt den regionalen Markt — ideal für lokale Unternehmen. Remote-Agenturen bieten oft ein besseres Preis-Leistungs-Verhältnis und einen größeren Talentpool. Die Zusammenarbeit funktioniert dank Videocalls und Projektmanagement-Tools heute problemlos. Entscheidend ist die Qualität der Kommunikation, nicht der Standort.',
      },
      {
        question: 'Wie lange dauert ein typisches Webdesign-Projekt?',
        answer:
          'Eine einfache Firmenwebsite mit 5–10 Seiten dauert typischerweise 6–12 Wochen von der Konzeption bis zum Launch. Komplexere Projekte mit Shop, individuellen Funktionen oder Mehrsprachigkeit können 3–6 Monate in Anspruch nehmen. Die häufigste Verzögerungsursache sind fehlende Inhalte (Texte, Bilder) vom Kunden. Klären Sie vorab einen realistischen Zeitplan und halten Sie Ihre Deadlines für Feedback und Content-Zulieferung ein.',
      },
    ],
  },

  // ===========================================================================
  // GUIDE 11 — Was muss eine gute Firmenwebsite haben?
  // ===========================================================================
  {
    slug: 'firmenwebsite-erstellen',
    title: 'Was muss eine gute Firmenwebsite haben?',
    metaDescription:
      'Was muss eine gute Firmenwebsite haben? Must-haves, Content-Essentials, SEO-Basics und rechtliche Pflichten — die komplette Checkliste.',
    category: 'webdesign',
    keywords: [
      'firmenwebsite erstellen',
      'was muss auf eine firmenwebsite',
      'unternehmenswebsite pflicht',
      'business website erstellen',
      'professionelle firmenwebsite',
      'website für unternehmen',
    ],
    relatedServices: ['webdesign', 'seo', 'branding', 'content-marketing'],
    sections: [
      {
        h2: 'Must-haves: Ohne diese Elemente geht es nicht',
        content:
          'Eine gute Firmenwebsite braucht sechs technische Grundlagen, die nicht verhandelbar sind. Responsive Design ist Pflicht — über 60 Prozent aller Website-Besuche kommen heute von Mobilgeräten, und Google bewertet die mobile Version zuerst (Mobile-First-Indexing). Ein SSL-Zertifikat (erkennbar am https://) verschlüsselt die Datenübertragung und ist ein Google-Ranking-Signal. Impressum und Datenschutzerklärung sind gesetzlich vorgeschrieben und müssen von jeder Seite aus mit maximal zwei Klicks erreichbar sein. Ihre Kontaktdaten — Telefonnummer, E-Mail, Adresse — gehören in den Header oder Footer, nicht versteckt auf einer Unterseite. Die Ladezeit sollte unter drei Sekunden liegen — laut Google verlassen 53 Prozent der mobilen Nutzer eine Seite, die länger als drei Sekunden zum Laden braucht.',
        list: [
          'Responsive Design für alle Bildschirmgrößen',
          'SSL-Zertifikat (https://) für sichere Datenübertragung',
          'Rechtsgültiges Impressum und Datenschutzerklärung',
          'Kontaktdaten prominent platziert',
          'Ladezeit unter 3 Sekunden',
          'Klare Navigation mit maximal 7 Hauptpunkten',
        ],
      },
      {
        h2: 'Content-Essentials: Diese Seiten braucht jede Firmenwebsite',
        content:
          'Der Inhalt entscheidet, ob Besucher zu Kunden werden oder die Seite verlassen. Die Startseite ist Ihr Schaufenster — sie muss in fünf Sekunden kommunizieren, was Sie anbieten und warum man Sie wählen sollte. Die Über-uns-Seite ist eine der meistbesuchten Unterseiten und schafft Vertrauen durch Gesichter, Geschichte und Werte. Ihre Leistungsseiten sollten jeweils ein konkretes Angebot beschreiben, den Nutzen für den Kunden betonen und einen klaren Call-to-Action enthalten. Eine Referenzen- oder Fallstudien-Seite liefert den sozialen Beweis, dass Sie halten, was Sie versprechen. Ein Blog oder Ratgeber-Bereich bringt langfristig organischen Traffic über Google und positioniert Sie als Experte in Ihrer Branche.',
        list: [
          'Startseite mit klarer Positionierung und Nutzenversprechen',
          'Über uns: Team, Geschichte, Werte und Philosophie',
          'Leistungsseiten: Je eine Seite pro Angebot mit CTA',
          'Referenzen und Fallstudien mit konkreten Ergebnissen',
          'Blog oder Ratgeber für organischen Traffic',
          'Kontaktseite mit Formular, Karte und Erreichbarkeit',
        ],
      },
      {
        h2: 'SEO-Basics: Damit Ihre Firmenwebsite gefunden wird',
        content:
          'Eine schöne Website bringt nichts, wenn sie bei Google unsichtbar ist. SEO-Optimierung beginnt bei der Seitenstruktur: Jede Seite braucht einen einzigartigen Title-Tag (50–60 Zeichen) und eine Meta-Description (150–160 Zeichen), die zum Klicken animiert. Verwenden Sie auf jeder Seite eine klare Heading-Hierarchie — ein H1 pro Seite, gefolgt von H2 und H3 für die Abschnitte. Integrieren Sie relevante Keywords natürlich in Ihre Texte, ohne zu übertreiben. Bilder brauchen beschreibende Alt-Texte für Barrierefreiheit und SEO. Erstellen Sie eine XML-Sitemap und reichen Sie sie bei Google Search Console ein. Interne Verlinkungen zwischen Ihren Seiten helfen Google, die Struktur Ihrer Website zu verstehen, und halten Besucher länger auf der Seite.',
        list: [
          'Einzigartige Title-Tags und Meta-Descriptions pro Seite',
          'Klare Heading-Struktur (H1 → H2 → H3)',
          'Natürliche Keyword-Integration in allen Texten',
          'Beschreibende Alt-Texte für alle Bilder',
          'XML-Sitemap bei Google Search Console einreichen',
          'Sinnvolle interne Verlinkung zwischen Seiten',
          'Google Business Profile einrichten und pflegen',
        ],
      },
      {
        h2: 'Rechtliche Pflichten: DSGVO, Cookie-Consent und mehr',
        content:
          'In Deutschland und Österreich gelten strenge Regeln für Firmenwebsites, deren Missachtung teure Abmahnungen nach sich ziehen kann. Die DSGVO verlangt eine umfassende Datenschutzerklärung, die alle Datenverarbeitungsvorgänge auf Ihrer Website transparent beschreibt — von Kontaktformularen über Analyse-Tools bis zu eingebundenen Schriftarten. Ein Cookie-Consent-Banner muss vor dem Setzen nicht-essentieller Cookies die ausdrückliche Zustimmung des Nutzers einholen. Das Impressum muss nach §5 TMG (Deutschland) bzw. §5 ECG (Österreich) vollständige Angaben zu Firmenname, Adresse, Kontaktdaten, Registernummer und Umsatzsteuer-ID enthalten. Bei Kontaktformularen müssen Sie auf die Datenverarbeitung hinweisen und eine Einwilligungscheckbox verwenden. Auch die Nutzung von Google Fonts über externe Server ist datenschutzrechtlich problematisch — hosten Sie Schriften lokal.',
        list: [
          'DSGVO-konforme Datenschutzerklärung (regelmäßig aktualisieren)',
          'Cookie-Consent-Banner mit Opt-in für nicht-essentielle Cookies',
          'Vollständiges Impressum nach TMG/ECG',
          'Einwilligungscheckbox bei Kontaktformularen',
          'Google Fonts lokal einbinden statt über Google-Server',
          'Auftragsverarbeitungsverträge mit allen Dienstleistern',
          'SSL-Verschlüsselung für alle Formulare',
        ],
      },
      {
        h2: 'Beispiele: Was gute Firmenwebsites auszeichnet',
        content:
          'Die besten Firmenwebsites haben drei Dinge gemeinsam: Sie kommunizieren sofort, was das Unternehmen bietet, sie schaffen Vertrauen durch Professionalität, und sie machen es dem Besucher leicht, den nächsten Schritt zu tun. Ein Handwerksbetrieb zeigt auf der Startseite nicht sein Logo in Übergröße, sondern ein Projekt-Foto und die Kernaussage „Wir renovieren Ihr Bad in 5 Tagen". Ein Steuerberater stellt nicht seinen Lebenslauf in den Vordergrund, sondern die Probleme, die er für seine Mandanten löst. Eine Restaurant-Website zeigt die Speisekarte, Öffnungszeiten und einen Reservierungs-Button — nicht eine Flash-Animation. Gute Firmenwebsites denken vom Kunden her: Was will der Besucher wissen, und wie findet er es schnell? Jede Seite hat einen klaren Call-to-Action — „Jetzt anfragen", „Termin buchen", „Angebot anfordern" — der sichtbar platziert ist.',
      },
    ],
    faqs: [
      {
        question: 'Wie viele Seiten braucht eine Firmenwebsite mindestens?',
        answer:
          'Eine solide Firmenwebsite umfasst mindestens 5–7 Seiten: Startseite, Über uns, Leistungen (bei mehreren Angeboten je eine Seite), Referenzen, Kontakt, Impressum und Datenschutzerklärung. Je nach Branche kommen FAQ, Blog, Team-Seite und Stellenangebote dazu. Mehr Seiten bedeuten mehr Einstiegspunkte über Google — achten Sie aber darauf, dass jede Seite einen echten Mehrwert bietet.',
      },
      {
        question: 'Braucht meine Firmenwebsite einen Blog?',
        answer:
          'Ein Blog ist kein Muss, aber ein starkes Marketing-Tool. Regelmäßige Fachbeiträge verbessern Ihr Google-Ranking, positionieren Sie als Experte und liefern Content für Social Media und Newsletter. Wenn Sie die Ressourcen haben, alle 2–4 Wochen einen qualitativ hochwertigen Artikel zu veröffentlichen, lohnt sich ein Blog definitiv. Lieber kein Blog als einen mit drei veralteten Artikeln von 2022.',
      },
      {
        question: 'Was kostet eine rechtssichere Firmenwebsite?',
        answer:
          'Die rechtlichen Pflichtseiten (Impressum, Datenschutzerklärung) können Sie mit Generatoren wie eRecht24 oder IT-Recht Kanzlei erstellen — Kosten ca. 0–15 Euro pro Monat. Ein Cookie-Consent-Tool wie Cookiebot oder Borlabs Cookie kostet 10–40 Euro monatlich. Für eine individuelle Rechtsberatung zur DSGVO-Konformität Ihrer Website rechnen Sie mit 500–1.500 Euro beim Fachanwalt. Die sicherste Lösung ist eine Kombination aus Generator-Tools und anwaltlicher Prüfung.',
      },
      {
        question: 'Wie oft sollte ich meine Firmenwebsite aktualisieren?',
        answer:
          'Technische Updates (CMS, Plugins, Sicherheit) sollten monatlich erfolgen. Inhaltlich empfehlen sich vierteljährliche Reviews: Sind alle Informationen noch aktuell? Funktionieren alle Links? Stimmen Öffnungszeiten und Kontaktdaten? Die Datenschutzerklärung sollte Sie jährlich oder bei Änderungen an Ihren Tools und Diensten überprüfen. Ein Blog lebt von Regelmäßigkeit — planen Sie mindestens 1–2 Beiträge pro Monat.',
      },
    ],
  },

  // ===========================================================================
  // GUIDE 12 — Wie komme ich bei Google auf Seite 1?
  // ===========================================================================
  {
    slug: 'google-ranking-verbessern',
    title: 'Wie komme ich bei Google auf Seite 1?',
    metaDescription:
      'Google Ranking verbessern: Die 10 wichtigsten Ranking-Faktoren, On-Page SEO, Technical SEO, Local SEO und eine realistische Content-Strategie.',
    category: 'seo',
    keywords: [
      'google ranking verbessern',
      'seo ranking faktoren',
      'google seite 1',
      'suchmaschinenoptimierung tipps',
      'google platzierung verbessern',
      'bei google gefunden werden',
    ],
    relatedServices: ['seo', 'content-marketing', 'local-seo'],
    sections: [
      {
        h2: 'Die 10 wichtigsten Ranking-Faktoren bei Google',
        content:
          'Google bewertet über 200 Faktoren, aber einige sind deutlich wichtiger als andere. Die entscheidenden Ranking-Signale lassen sich auf zehn Kernbereiche zusammenfassen, die Sie kennen und optimieren sollten. Hochwertiger, relevanter Content steht an erster Stelle — Google will Nutzern die beste Antwort auf ihre Frage liefern. Backlinks von vertrauenswürdigen Websites sind das zweitwichtigste Signal und zeigen Google, dass Ihre Inhalte als Referenz dienen. Die Suchintention zu treffen ist entscheidend: Wenn jemand „Zahnarzt München" sucht, will er keine Wikipedia-Definition, sondern eine Praxis in der Nähe. Mobile-Freundlichkeit, Ladegeschwindigkeit und eine sichere HTTPS-Verbindung sind technische Grundlagen, die stimmen müssen.',
        list: [
          'Hochwertiger, relevanter Content (Helpful Content)',
          'Backlinks von vertrauenswürdigen Websites',
          'Treffen der Suchintention (informational, transactional, navigational)',
          'Mobile-Freundlichkeit (Mobile-First-Indexing)',
          'Seitengeschwindigkeit und Core Web Vitals',
          'Nutzererfahrung (Verweildauer, Bounce-Rate)',
          'On-Page-Optimierung (Title, Meta, Headings)',
          'HTTPS-Verschlüsselung',
          'Interne Verlinkungsstruktur',
          'Domain-Autorität und Vertrauenswürdigkeit (E-E-A-T)',
        ],
      },
      {
        h2: 'On-Page SEO: Title, Meta, Headings und Content richtig optimieren',
        content:
          'On-Page SEO ist der Bereich, den Sie am direktesten kontrollieren können, und oft der schnellste Hebel für bessere Rankings. Der Title-Tag ist das wichtigste On-Page-Signal — er sollte Ihr Haupt-Keyword enthalten, 50–60 Zeichen lang sein und zum Klicken animieren. Die Meta-Description beeinflusst zwar nicht direkt das Ranking, aber die Klickrate in den Suchergebnissen — schreiben Sie sie wie eine Anzeige mit klarem Nutzenversprechen. Verwenden Sie eine klare Heading-Struktur: ein H1 pro Seite mit dem Hauptkeyword, H2 für die Hauptabschnitte und H3 für Unterpunkte. Ihr Content sollte die Suchintention vollständig erfüllen — schauen Sie sich an, was die Top-10-Ergebnisse bieten, und machen Sie es besser und umfassender. Natürliche Keyword-Integration im Text, in Bildalt-Texten und in der URL-Struktur runden die On-Page-Optimierung ab.',
      },
      {
        h2: 'Technical SEO: Ladezeit, Mobile und Core Web Vitals',
        content:
          'Technisches SEO stellt sicher, dass Google Ihre Website problemlos crawlen, indexieren und bewerten kann. Die drei Core Web Vitals von Google messen die Nutzererfahrung: Largest Contentful Paint (LCP) sollte unter 2,5 Sekunden liegen und misst die Ladezeit des größten sichtbaren Elements. Interaction to Next Paint (INP) misst die Reaktionsgeschwindigkeit auf Nutzereingaben und sollte unter 200 Millisekunden bleiben. Cumulative Layout Shift (CLS) misst visuelle Stabilität — Seitenelemente sollten beim Laden nicht springen (Wert unter 0,1). Prüfen Sie Ihre Werte mit Google PageSpeed Insights und der Search Console. Weitere technische Basics: Eine saubere URL-Struktur, eine XML-Sitemap, eine robots.txt, kanonische URLs bei Duplicate Content und strukturierte Daten (Schema.org) für Rich Snippets in den Suchergebnissen.',
        list: [
          'LCP (Largest Contentful Paint) < 2,5 Sekunden',
          'INP (Interaction to Next Paint) < 200 Millisekunden',
          'CLS (Cumulative Layout Shift) < 0,1',
          'XML-Sitemap erstellen und einreichen',
          'Saubere URL-Struktur ohne Parameter',
          'Strukturierte Daten (Schema.org) implementieren',
          'Broken Links finden und beheben',
        ],
      },
      {
        h2: 'Local SEO für lokale Unternehmen',
        content:
          'Wenn Sie ein lokales Geschäft betreiben, ist Local SEO Ihr wichtigster Hebel. 46 Prozent aller Google-Suchen haben eine lokale Absicht, und das Local Pack (die Karte mit drei Ergebnissen) erscheint bei fast jeder lokalen Suche ganz oben. Der erste Schritt ist ein vollständig ausgefülltes Google Business Profile mit korrekten Öffnungszeiten, Fotos, Leistungsbeschreibung und der richtigen Kategorie. Sammeln Sie aktiv Google-Bewertungen — Unternehmen mit mehr und besseren Bewertungen ranken höher und werden häufiger angeklickt. Sorgen Sie für NAP-Konsistenz: Ihr Firmenname, Ihre Adresse und Telefonnummer müssen überall im Internet exakt gleich geschrieben sein. Tragen Sie sich in relevante Branchenverzeichnisse und lokale Portale ein — diese lokalen Citations stärken Ihre lokale Autorität.',
      },
      {
        h2: 'Content-Strategie: Keyword-Recherche und Helpful Content',
        content:
          'Ohne eine durchdachte Content-Strategie werden Sie bei umkämpften Keywords nicht auf Seite 1 kommen. Beginnen Sie mit einer Keyword-Recherche: Tools wie Google Keyword Planner, Ubersuggest oder Ahrefs zeigen Ihnen, wonach Ihre Zielgruppe sucht und wie stark der Wettbewerb ist. Starten Sie mit Long-Tail-Keywords (z.B. „Zahnarzt Angstpatienten München") statt mit generischen Begriffen — dort ist der Wettbewerb geringer und die Conversion-Rate höher. Googles Helpful-Content-System belohnt Inhalte, die echten Mehrwert bieten und von Menschen für Menschen geschrieben wurden. Schreiben Sie nicht für Google, sondern für Ihre Leser — beantworten Sie deren Fragen umfassend, praktisch und verständlich. Erstellen Sie einen Content-Kalender und veröffentlichen Sie regelmäßig neue Inhalte.',
      },
      {
        h2: 'Backlinks aufbauen: Qualität vor Quantität',
        content:
          'Backlinks sind nach wie vor einer der stärksten Ranking-Faktoren, aber die Qualität zählt mehr als die Menge. Ein Link von einer vertrauenswürdigen, themenrelevanten Website ist mehr wert als hundert Links von unbekannten Verzeichnissen. Der beste Weg zu natürlichen Backlinks ist herausragender Content, den andere freiwillig verlinken — Studien, Infografiken, umfassende Ratgeber oder Tools. Gastbeiträge auf Fachportalen und Branchenblogs sind eine bewährte Strategie, um gezielt hochwertige Links aufzubauen und gleichzeitig Ihre Expertise zu zeigen. Lokale Unternehmen profitieren von Links auf Stadtportalen, in Branchenverzeichnissen und von Partnern, Lieferanten oder lokalen Medien. Vermeiden Sie gekaufte Links und Link-Netzwerke — Google erkennt diese Muster und bestraft sie mit Ranking-Verlusten. Bauen Sie Backlinks langsam und kontinuierlich auf.',
      },
      {
        h2: 'Wie lange dauert es, bis SEO wirkt?',
        content:
          'SEO ist keine Sprint-, sondern eine Marathon-Disziplin. Erste Verbesserungen bei wenig umkämpften Keywords können nach 4–8 Wochen sichtbar sein. Für kompetitive Keywords sollten Sie mit 6–12 Monaten rechnen, bis signifikante Ergebnisse eintreten. Eine neue Website ohne bestehende Autorität braucht in der Regel 12–18 Monate, um für relevante Keywords stabil auf Seite 1 zu ranken. Die gute Nachricht: SEO-Ergebnisse sind nachhaltig und kumulativ — anders als bei Google Ads verschwinden Ihre Rankings nicht, wenn Sie aufhören zu zahlen. Die Timeline hängt von Faktoren wie Branche, Wettbewerb, Budget und der Qualität Ihrer bestehenden Website ab. Wichtig ist Konsistenz: Regelmäßig hochwertigen Content veröffentlichen, technische Probleme beheben und Backlinks aufbauen bringt mit der Zeit exponentielles Wachstum.',
      },
    ],
    faqs: [
      {
        question: 'Kann ich mein Google-Ranking selbst verbessern?',
        answer:
          'Ja, viele On-Page-Optimierungen können Sie selbst umsetzen: Title-Tags und Meta-Descriptions optimieren, bessere Texte schreiben, Bilder komprimieren und Google Business Profile pflegen. Für technisches SEO, Backlink-Aufbau und eine umfassende Strategie empfiehlt sich jedoch professionelle Unterstützung. Die Kombination aus eigenen Content-Maßnahmen und professioneller SEO-Beratung liefert die besten Ergebnisse.',
      },
      {
        question: 'Warum rankt meine Konkurrenz besser als ich?',
        answer:
          'Die häufigsten Gründe: Ihre Konkurrenz hat eine ältere Domain mit mehr Autorität, mehr und bessere Backlinks, umfangreicheren Content und eine technisch besser optimierte Website. Analysieren Sie die Top-Ergebnisse für Ihre Keywords mit Tools wie Ahrefs oder Semrush. Oft fehlt es an Content-Tiefe — Ihre Konkurrenz hat womöglich ausführliche Ratgeber, während Sie nur kurze Leistungsbeschreibungen haben.',
      },
      {
        question: 'Sind Google-Rankings garantiert?',
        answer:
          'Nein, seriöse SEO-Anbieter geben keine Ranking-Garantien. Google ändert seinen Algorithmus regelmäßig, und niemand kann vorhersagen, wie sich die Suchergebnisse entwickeln. Vorsicht vor Agenturen, die „Platz 1 bei Google" versprechen — das ist unseriös. Was ein guter SEO-Dienstleister garantieren kann, sind messbare Maßnahmen und transparente Berichterstattung über die Entwicklung Ihrer Sichtbarkeit.',
      },
      {
        question: 'Schadet es meinem Ranking, wenn ich meine Website neu gestalte?',
        answer:
          'Ein Relaunch kann kurzfristig zu Ranking-Schwankungen führen, wenn er nicht korrekt umgesetzt wird. Entscheidend sind saubere 301-Weiterleitungen von alten auf neue URLs, der Erhalt der optimierten Title-Tags und Meta-Daten sowie die Beibehaltung der Content-Qualität. Mit professioneller Planung kann ein Relaunch Ihre Rankings sogar verbessern — durch bessere Performance, moderneres Design und frischen Content.',
      },
    ],
  },

  // ===========================================================================
  // GUIDE 13 — Local SEO — So finden Kunden Ihr Geschäft
  // ===========================================================================
  {
    slug: 'local-seo',
    title: 'Local SEO — So finden Kunden Ihr Geschäft',
    metaDescription:
      'Local SEO Ratgeber: Google Business Profile optimieren, lokale Keywords einsetzen, Bewertungen nutzen und in der lokalen Suche ganz oben stehen.',
    category: 'seo',
    keywords: [
      'local seo',
      'lokale suchmaschinenoptimierung',
      'google business profile',
      'google maps ranking',
      'lokale sichtbarkeit',
      'regional gefunden werden',
    ],
    relatedServices: ['local-seo', 'seo', 'google-business-profile'],
    sections: [
      {
        h2: 'Was ist Local SEO und warum ist es unverzichtbar?',
        content:
          'Local SEO optimiert Ihre Online-Präsenz, damit Sie bei lokalen Suchanfragen in Ihrer Region gefunden werden. Die Zahlen sprechen für sich: 46 Prozent aller Google-Suchen haben eine lokale Absicht, 76 Prozent der Menschen, die auf dem Smartphone nach etwas in der Nähe suchen, besuchen innerhalb von 24 Stunden ein Geschäft, und 28 Prozent dieser Suchen führen zu einem Kauf. Für lokale Unternehmen — ob Restaurant, Handwerker, Arztpraxis oder Einzelhändler — ist Local SEO damit der effektivste Marketing-Kanal überhaupt. Das Besondere: Im lokalen Bereich konkurrieren Sie nicht mit der ganzen Welt, sondern nur mit Unternehmen in Ihrer Region. Das macht Local SEO auch für kleine Betriebe leistbar und äußerst effektiv.',
        list: [
          '46 % aller Google-Suchen haben lokale Absicht',
          '76 % der lokalen Sucher besuchen ein Geschäft innerhalb von 24 Stunden',
          '28 % der lokalen Suchen führen direkt zu einem Kauf',
          '88 % der lokalen Smartphone-Suchen führen zu Anruf oder Besuch innerhalb einer Woche',
          'Lokale Ergebnisse (Map Pack) erscheinen vor den organischen Ergebnissen',
        ],
      },
      {
        h2: 'Google Business Profile einrichten und optimieren',
        content:
          'Ihr Google Business Profile (ehemals Google My Business) ist das Fundament Ihrer lokalen Sichtbarkeit. Wenn Nutzer nach Ihrem Unternehmen oder Ihrer Branche suchen, erscheint das Profil rechts in den Suchergebnissen und im Maps-Ergebnis. Richten Sie es vollständig ein: Wählen Sie die passendste Hauptkategorie und bis zu neun Nebenkategorien. Laden Sie mindestens 10 hochwertige Fotos hoch — Profile mit Fotos erhalten 42 Prozent mehr Anfragen nach Wegbeschreibungen und 35 Prozent mehr Website-Klicks. Verfassen Sie eine Unternehmensbeschreibung mit 750 Zeichen, die Ihre wichtigsten Keywords und Leistungen enthält. Pflegen Sie Ihre Öffnungszeiten akribisch, auch für Feiertage und Sonderzeiten. Nutzen Sie Google Posts, um regelmäßig Neuigkeiten, Angebote und Events zu teilen — das signalisiert Aktivität und hält Ihr Profil frisch.',
        list: [
          'Hauptkategorie und Nebenkategorien sorgfältig wählen',
          'Mindestens 10 professionelle Fotos hochladen',
          'Unternehmensbeschreibung mit Keywords verfassen (750 Zeichen)',
          'Öffnungszeiten vollständig pflegen inkl. Feiertage',
          'Regelmäßig Google Posts veröffentlichen',
          'Leistungen und Produkte einzeln anlegen',
          'FAQ-Bereich im Profil aktiv nutzen',
        ],
      },
      {
        h2: 'NAP-Konsistenz: Name, Adresse, Telefon überall gleich',
        content:
          'NAP steht für Name, Address, Phone — und diese Daten müssen auf jeder Plattform im Internet exakt identisch sein. Klingt einfach, wird aber erstaunlich oft falsch gemacht. Schon kleine Abweichungen wie „Str." vs. „Straße", eine alte Telefonnummer oder ein fehlender Firmenzusatz verwirren Google und schwächen Ihre lokale Autorität. Erstellen Sie eine Referenz-Version Ihrer NAP-Daten und gleichen Sie diese systematisch auf allen Plattformen ab: Google Business Profile, Facebook, Instagram, Branchenverzeichnisse, Gelbe Seiten, Yelp, Bing Places und Ihre eigene Website. Besonders wichtig ist die Übereinstimmung zwischen Google Business Profile und Ihrer Website — dort sollten die Kontaktdaten im Footer und auf der Kontaktseite exakt übereinstimmen, idealerweise mit strukturierten Daten (Schema.org LocalBusiness) ausgezeichnet.',
        list: [
          'Einheitliche Schreibweise des Firmennamens überall',
          'Identische Adresse mit gleicher Formatierung',
          'Gleiche Telefonnummer (Vorwahl + Nummer) auf allen Plattformen',
          'Website-URL konsistent verwenden (mit/ohne www)',
          'Strukturierte Daten (Schema.org) auf der eigenen Website',
          'Regelmäßiger Audit aller Einträge (mind. halbjährlich)',
        ],
      },
      {
        h2: 'Lokale Keywords richtig einsetzen',
        content:
          'Lokale Keywords verbinden Ihr Angebot mit Ihrem Standort und signalisieren Google, für welche regionalen Suchen Sie relevant sind. Die wichtigsten Keyword-Muster sind: „[Leistung] + [Stadt]" (z.B. „Webdesign Innsbruck"), „[Leistung] + in der Nähe" und „bester [Leistung] + [Region]". Integrieren Sie diese Keywords in Ihre Title-Tags, H1-Überschriften, Meta-Descriptions, Seitentexte und Bild-Alt-Texte. Erstellen Sie für jeden Standort oder jedes Einzugsgebiet eine eigene Landingpage mit individuellem Content — keine kopierten Seiten mit ausgetauschtem Städtenamen. Nutzen Sie Google Keyword Planner und Google Suggest, um herauszufinden, welche lokalen Suchbegriffe in Ihrer Region tatsächlich verwendet werden. Lokale Bezüge im Content (Stadtteile, Sehenswürdigkeiten, regionale Besonderheiten) stärken zusätzlich die lokale Relevanz.',
      },
      {
        h2: 'Bewertungen als stärkster Ranking-Faktor',
        content:
          'Google-Bewertungen sind für Local SEO so wichtig wie Backlinks für organisches SEO. Unternehmen im Local Pack haben im Durchschnitt 47 Bewertungen. Mehr und bessere Bewertungen verbessern Ihr Ranking und erhöhen gleichzeitig die Klickrate — 87 Prozent der Verbraucher lesen Online-Bewertungen, bevor sie ein lokales Unternehmen besuchen. Bitten Sie zufriedene Kunden aktiv um eine Bewertung — am besten unmittelbar nach einer positiven Erfahrung. Erstellen Sie einen direkten Link zu Ihrem Bewertungsformular und teilen Sie ihn per E-Mail, SMS oder QR-Code im Geschäft. Antworten Sie auf jede Bewertung — positive wie negative. Bei negativen Bewertungen zeigen Sie Professionalität durch sachliche, lösungsorientierte Antworten. Google wertet die Antwortrate und die Aktualität Ihrer Bewertungen als positive Signale.',
        list: [
          'Zufriedene Kunden aktiv um Bewertung bitten',
          'Direkten Bewertungslink erstellen und teilen',
          'QR-Code zur Bewertung im Geschäft aufstellen',
          'Auf alle Bewertungen zeitnah antworten',
          'Negative Bewertungen sachlich und lösungsorientiert beantworten',
          'Niemals gefälschte Bewertungen kaufen (Google-Richtlinienverstoß)',
        ],
      },
      {
        h2: 'Lokale Backlinks und Verzeichnisse',
        content:
          'Lokale Backlinks und Verzeichniseinträge stärken Ihre regionale Autorität bei Google. Beginnen Sie mit den wichtigsten allgemeinen Verzeichnissen: Google Business Profile, Bing Places, Apple Maps, Gelbe Seiten, Das Örtliche, Yelp und Cylex. Ergänzen Sie branchenspezifische Verzeichnisse — ein Restaurant gehört auf TripAdvisor und Lieferando, ein Handwerker auf MyHammer und Houzz. Lokale Backlinks von Stadtportalen, regionalen Zeitungen, der IHK, Handwerkskammer und lokalen Vereinen sind besonders wertvoll. Sponsoring lokaler Veranstaltungen, Sportvereine oder Schulfeste bringt oft natürliche Backlinks von deren Websites. Kooperationen mit anderen lokalen Unternehmen (gegenseitige Empfehlungen auf der Website) stärken ebenfalls Ihre lokale Vernetzung. Achten Sie auch hier auf NAP-Konsistenz bei jedem einzelnen Eintrag.',
        list: [
          'Allgemeine Verzeichnisse: Google, Bing, Apple, Gelbe Seiten, Yelp',
          'Branchenspezifische Verzeichnisse (TripAdvisor, MyHammer, etc.)',
          'IHK, Handwerkskammer und Berufsverbände',
          'Lokale Zeitungen und Stadtportale',
          'Sponsoring und lokale Partnerschaften',
          'Kooperationen mit komplementären lokalen Unternehmen',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wie schnell wirkt Local SEO?',
        answer:
          'Erste Verbesserungen bei Google Business Profile (mehr Aufrufe, mehr Anrufe) können Sie bereits nach 2–4 Wochen sehen. Für das Local Pack (die Top 3 in der Kartenansicht) sollten Sie 3–6 Monate einplanen, abhängig vom Wettbewerb in Ihrer Region und Branche. Bewertungen und Google-Posts zeigen relativ schnell Wirkung, während der Aufbau lokaler Backlinks mehr Zeit braucht.',
      },
      {
        question: 'Brauche ich Local SEO, wenn ich ein reines Online-Business habe?',
        answer:
          'Wenn Sie kein physisches Geschäft haben und keine Kunden vor Ort bedienen, ist klassisches Local SEO weniger relevant. Sie können aber trotzdem ein Google Business Profile als Service-Area-Business einrichten, wenn Sie Dienstleistungen in bestimmten Regionen anbieten (z.B. als Webdesigner oder Berater). Für reine E-Commerce-Shops ohne lokalen Bezug ist organisches SEO der bessere Fokus.',
      },
      {
        question: 'Wie gehe ich mit negativen Google-Bewertungen um?',
        answer:
          'Reagieren Sie sachlich, zeitnah und lösungsorientiert. Bedanken Sie sich für das Feedback, zeigen Sie Verständnis und bieten Sie eine Lösung an — idealerweise im persönlichen Gespräch. Antworten Sie nie emotional oder aggressiv. Gefälschte oder beleidigende Bewertungen können Sie bei Google zur Löschung melden, allerdings ist der Prüfprozess streng. Langfristig wirken negative Bewertungen weniger schädlich, wenn Sie insgesamt viele positive Bewertungen haben.',
      },
      {
        question: 'Kann ich mehrere Google Business Profile für verschiedene Standorte haben?',
        answer:
          'Ja, für jeden physischen Standort Ihres Unternehmens können und sollten Sie ein eigenes Google Business Profile erstellen. Jedes Profil braucht eine eigene Adresse und sollte individuell optimiert werden — mit standortspezifischen Fotos, Beschreibungen und Bewertungen. Bei mehr als 10 Standorten können Sie die Bulk-Verwaltung in Google Business nutzen. Erstellen Sie kein Profil für Standorte ohne echte physische Präsenz, das verstößt gegen Googles Richtlinien.',
      },
    ],
  },

  // ===========================================================================
  // GUIDE 14 — Was kostet SEO im Monat?
  // ===========================================================================
  {
    slug: 'seo-kosten',
    title: 'Was kostet SEO im Monat?',
    metaDescription:
      'Was kostet SEO? Preisvergleich DIY vs. Freelancer vs. Agentur, ROI-Berechnung und worauf Sie bei Vertragslaufzeiten achten sollten.',
    category: 'seo',
    keywords: [
      'seo kosten',
      'seo preise',
      'was kostet seo',
      'seo monatlich kosten',
      'seo agentur kosten',
      'suchmaschinenoptimierung preis',
    ],
    relatedServices: ['seo', 'local-seo', 'content-marketing'],
    sections: [
      {
        h2: 'Preisübersicht: Was kostet SEO je nach Anbieter?',
        content:
          'SEO-Kosten variieren stark je nach Anbieter, Umfang und Ihren Zielen. Wenn Sie SEO selbst machen (DIY), kostet es kein Geld, aber viel Zeit — rechnen Sie mit 10–20 Stunden pro Monat, die Sie in Keyword-Recherche, Content-Erstellung und technische Optimierungen investieren müssen. Freelancer bieten SEO ab ca. 500 Euro pro Monat an und eignen sich für kleine Unternehmen mit überschaubarem Wettbewerb. Agenturen starten typischerweise bei 1.000 Euro monatlich und bieten eine umfassendere Betreuung mit Team-Expertise in den Bereichen Technik, Content und Linkaufbau. Enterprise-SEO für große Websites, internationale Märkte oder hochkompetitive Branchen beginnt bei 5.000 Euro monatlich. Die Preise gelten für den DACH-Raum — in anderen Märkten können sie abweichen.',
        table: {
          headers: ['Anbieter', 'Monatliche Kosten', 'Umfang'],
          rows: [
            ['DIY (Eigenleistung)', '0 € (+ 10–20 h Arbeitszeit)', 'Basics, begrenzt durch Expertise'],
            ['Freelancer', '500–1.500 €/Monat', 'On-Page, Content, grundlegendes Linkbuilding'],
            ['SEO-Agentur', '1.000–5.000 €/Monat', 'Komplettstrategie, Technik, Content, Linkaufbau'],
            ['Enterprise', '5.000 €+/Monat', 'Großprojekte, internationale SEO, datengetrieben'],
          ],
        },
      },
      {
        h2: 'Was beeinflusst den Preis für SEO?',
        content:
          'Die Kosten für SEO sind kein Pauschalpreis, sondern hängen von mehreren Variablen ab, die Ihr Projekt individuell machen. Die Branche und der Wettbewerb sind der größte Einflussfaktor: SEO für einen lokalen Friseur in einer Kleinstadt kostet deutlich weniger als für einen Online-Shop im Bereich Versicherungen oder Finanzen. Der aktuelle Zustand Ihrer Website spielt eine Rolle — eine technisch solide Website braucht weniger Grundlagenarbeit als eine mit hunderten von Fehlern. Ihre Ziele bestimmen den Aufwand: Rankings für 5 lokale Keywords sind schneller erreichbar als Top-Positionen für 50 bundesweite Keywords. Die Anzahl der zu optimierenden Seiten, die Content-Menge und der Backlink-Bedarf beeinflussen die monatlichen Stunden. Eine seriöse Agentur erstellt ein individuelles Angebot nach einer Website-Analyse.',
        list: [
          'Branche und Wettbewerbsintensität',
          'Aktueller technischer Zustand der Website',
          'Anzahl der Ziel-Keywords und deren Schwierigkeit',
          'Lokale vs. nationale vs. internationale Ausrichtung',
          'Content-Bedarf (Texterstellung, Blog, Ratgeber)',
          'Backlink-Profil und Linkaufbau-Bedarf',
          'Umfang der monatlichen Berichterstattung',
        ],
      },
      {
        h2: 'DIY vs. professionelle SEO: Was ist besser?',
        content:
          'DIY-SEO kann für Einsteiger mit geringem Budget der richtige Einstieg sein — wenn Sie die nötige Zeit und Lernbereitschaft mitbringen. Mit kostenlosen Tools wie Google Search Console, Google Analytics und Ubersuggest können Sie Basis-Optimierungen vornehmen: Title-Tags verbessern, Texte mit Keywords anreichern und technische Fehler beheben. Professionelle SEO lohnt sich, sobald Ihre Website ein geschäftskritischer Kanal ist. Der Vorteil einer Agentur liegt in der Erfahrung: Ein SEO-Experte hat hunderte Projekte betreut und weiß, welche Maßnahmen in Ihrer Branche funktionieren. Fehler bei DIY-SEO (z.B. überoptimierte Texte, schlechte Backlinks, technische Fehlkonfigurationen) können Rankings langfristig schaden und sind teurer zu beheben als eine professionelle Betreuung von Anfang an. Die beste Strategie für KMU ist oft ein Hybrid-Modell: Die Agentur übernimmt Strategie, Technik und Linkaufbau, während Sie intern Content nach deren Briefing erstellen.',
      },
      {
        h2: 'ROI von SEO berechnen: Lohnt sich die Investition?',
        content:
          'Der Return on Investment von SEO lässt sich mit einer einfachen Formel berechnen: Monatlicher organischer Traffic multipliziert mit der Conversion-Rate multipliziert mit dem durchschnittlichen Kundenwert. Ein Beispiel: Ihre Website erhält durch SEO 1.000 zusätzliche Besucher pro Monat. Bei einer Conversion-Rate von 2 Prozent sind das 20 Anfragen. Wenn jeder Kunde im Durchschnitt 500 Euro wert ist, generiert SEO einen monatlichen Umsatz von 10.000 Euro. Bei SEO-Kosten von 2.000 Euro pro Monat ist der ROI fünffach. Noch attraktiver wird die Rechnung langfristig: SEO-Rankings bauen sich kumulativ auf, der Traffic wächst über Monate und Jahre, während die Kosten relativ stabil bleiben. Nach 12–18 Monaten ist der Traffic-Wert oft ein Vielfaches der monatlichen Investition. Im Vergleich dazu stoppt Google-Ads-Traffic sofort, wenn Sie aufhören zu zahlen.',
      },
      {
        h2: 'Vertragslaufzeiten und Kündigungsfristen',
        content:
          'Seriöse SEO-Agenturen arbeiten typischerweise mit Vertragslaufzeiten von 6–12 Monaten, und das hat einen guten Grund: SEO braucht Zeit, um Ergebnisse zu zeigen. Monatlich kündbare Verträge klingen verlockend, führen aber dazu, dass Agenturen kurzfristig denken und keine nachhaltigen Strategien entwickeln. Achten Sie auf eine faire Kündigungsfrist von maximal drei Monaten zum Vertragsende. Im Vertrag sollte klar definiert sein, welche Leistungen monatlich erbracht werden: Anzahl optimierter Seiten, Content-Stücke, Backlinks und Reporting-Umfang. Bestehen Sie auf monatliche Berichte mit konkreten KPIs — Rankings, Traffic, Conversions, durchgeführte Maßnahmen. Alle erstellten Inhalte und Optimierungen an Ihrer Website sollten auch nach Vertragsende in Ihrem Besitz bleiben. Vorsicht bei Agenturen mit Laufzeiten über 24 Monate oder automatischer Verlängerung um ein Jahr — das ist unüblich und bindet Sie unnötig lang.',
        list: [
          'Empfohlene Mindestlaufzeit: 6–12 Monate',
          'Faire Kündigungsfrist: 1–3 Monate zum Vertragsende',
          'Klare Leistungsdefinition im Vertrag',
          'Monatliche Reports mit messbaren KPIs',
          'Content und Optimierungen bleiben Ihr Eigentum',
          'Keine automatische Verlängerung über 12 Monate',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kann ich SEO auch einmalig statt monatlich machen lassen?',
        answer:
          'Ein einmaliger SEO-Audit (500–2.000 Euro) zeigt Ihnen den Status quo und die wichtigsten Optimierungspotenziale. Die Umsetzung der Empfehlungen können Sie dann selbst oder über Einzelaufträge abarbeiten. Für nachhaltige Ergebnisse ist laufende SEO-Betreuung aber deutlich effektiver, da sich Suchmaschinen-Algorithmen ständig ändern, Wettbewerber aktiv optimieren und Content regelmäßig erstellt werden muss.',
      },
      {
        question: 'Ab welchem Budget lohnt sich professionelle SEO?',
        answer:
          'Für lokale Unternehmen lohnt sich SEO bereits ab ca. 500–800 Euro pro Monat, wenn der Kundenwert hoch genug ist. Als Faustregel: Wenn ein Neukunde mindestens 200 Euro Umsatz bringt und SEO monatlich 2–3 neue Kunden generiert, rechnet sich die Investition. Für nationale oder E-Commerce-Projekte sollten Sie mindestens 1.500–2.000 Euro monatlich einplanen, um merkbare Ergebnisse zu erzielen.',
      },
      {
        question: 'Warum ist günstiges SEO oft teurer?',
        answer:
          'Billig-SEO-Anbieter (unter 300 Euro/Monat) arbeiten oft mit veralteten Methoden: automatisierter Linkaufbau in Spam-Verzeichnissen, maschinell erstellte Texte oder Black-Hat-Techniken. Diese Maßnahmen können kurzfristig wirken, führen aber häufig zu Google-Abstrafungen, die Ihre Rankings auf Monate zerstören. Die Bereinigung nach schlechter SEO kostet oft mehr als eine seriöse Betreuung von Anfang an.',
      },
      {
        question: 'Welche SEO-Tools brauche ich, wenn ich es selbst mache?',
        answer:
          'Kostenlos starten können Sie mit Google Search Console, Google Analytics 4, Google Keyword Planner und der Chrome-Extension von Lighthouse. Für umfassendere Analysen sind Ubersuggest (ab 29 Euro/Monat), Sistrix (ab 100 Euro/Monat) oder Ahrefs (ab 99 Euro/Monat) empfehlenswert. Für die technische Analyse ist Screaming Frog (kostenlos bis 500 URLs) ein Standard-Tool. Die Tool-Kosten summieren sich schnell auf 100–300 Euro pro Monat.',
      },
    ],
  },

  // ===========================================================================
  // GUIDE 15 — SEO oder Google Ads — Was lohnt sich mehr?
  // ===========================================================================
  {
    slug: 'seo-oder-google-ads',
    title: 'SEO oder Google Ads — Was lohnt sich mehr?',
    metaDescription:
      'SEO oder Google Ads? Ehrlicher Vergleich zu Kosten, Zeitrahmen, Nachhaltigkeit und Kontrolle — plus die perfekte Kombinationsstrategie für KMU.',
    category: 'seo',
    keywords: [
      'seo oder google ads',
      'seo vs sea',
      'google ads oder seo',
      'suchmaschinenmarketing',
      'seo google ads vergleich',
      'was lohnt sich mehr seo oder ads',
    ],
    relatedServices: ['seo', 'google-ads', 'online-marketing'],
    sections: [
      {
        h2: 'SEO vs. Google Ads: Der direkte Vergleich',
        content:
          'Beide Strategien bringen Sie auf Seite 1 bei Google, aber auf grundlegend verschiedene Weise. SEO (Search Engine Optimization) optimiert Ihre Website, um in den organischen Suchergebnissen zu ranken — das dauert Monate, ist dann aber nachhaltig und „kostenlos" (abgesehen von den Optimierungskosten). Google Ads platziert Ihre Anzeige sofort über den organischen Ergebnissen — Sie zahlen pro Klick (CPC), und der Traffic stoppt, sobald Sie aufhören zu zahlen. Die Klickkosten bei Google Ads liegen je nach Branche zwischen 0,30 und 15 Euro pro Klick, in umkämpften Bereichen wie Recht, Finanzen oder Versicherungen auch deutlich höher. Organische Ergebnisse erhalten insgesamt 70–80 Prozent aller Klicks, Anzeigen nur 20–30 Prozent — dafür erscheinen sie ganz oben.',
        table: {
          headers: ['Kriterium', 'SEO', 'Google Ads'],
          rows: [
            ['Kosten', '1.000–5.000 €/Monat (Agentur)', 'Ab 500 €/Monat + Klickkosten'],
            ['Zeitrahmen bis Ergebnis', '3–12 Monate', 'Sofort (innerhalb von Stunden)'],
            ['Nachhaltigkeit', 'Hoch — Rankings bleiben', 'Keine — stoppt mit dem Budget'],
            ['Kontrolle', 'Begrenzt (Google-Algorithmus)', 'Hoch (Budget, Keywords, Anzeigen)'],
            ['Klickrate (CTR)', '25–35 % (Position 1)', '3–5 % (Anzeige)'],
            ['Vertrauen der Nutzer', 'Höher (organisch = glaubwürdig)', 'Niedriger (als Werbung erkannt)'],
            ['Skalierbarkeit', 'Langsam, aber kumulativ', 'Sofort skalierbar über Budget'],
          ],
        },
      },
      {
        h2: 'Wann SEO die bessere Wahl ist',
        content:
          'SEO ist die bessere Langzeitstrategie, wenn Sie nachhaltig und kosteneffizient Traffic aufbauen wollen. Für Unternehmen mit begrenztem Werbebudget ist SEO langfristig deutlich günstiger: Die Investition in Content und Optimierung zahlt sich über Jahre aus, während Google Ads wie eine Miete funktioniert — sobald Sie nicht mehr zahlen, sind Sie unsichtbar. SEO ist ideal für informationelle Suchanfragen, bei denen Nutzer recherchieren und vergleichen, bevor sie kaufen. Branchen mit hohen Klickpreisen bei Google Ads profitieren besonders von SEO — wenn ein Klick 10 Euro kostet, sparen Sie bei 500 organischen Besuchern pro Monat 5.000 Euro an Ads-Kosten. SEO eignet sich außerdem hervorragend für Unternehmen, die eine Autorität in ihrer Nische aufbauen wollen — regelmäßiger, hochwertiger Content macht Sie zur Anlaufstelle für Ihr Thema.',
        list: [
          'Langfristige Strategie mit nachhaltigem ROI',
          'Begrenztes Werbebudget optimal einsetzen',
          'Branchen mit hohen Google-Ads-Klickpreisen',
          'Informationelle Keywords (Ratgeber, Vergleiche, Anleitungen)',
          'Aufbau von Markenautorität und Vertrauen',
          'Content-Marketing als zentraler Vertriebskanal',
        ],
      },
      {
        h2: 'Wann Google Ads sinnvoller sind',
        content:
          'Google Ads ist die richtige Wahl, wenn Sie schnelle Ergebnisse brauchen und keine Zeit haben, auf organische Rankings zu warten. Für die Markteinführung eines neuen Produkts oder einer neuen Dienstleistung liefern Ads sofortige Sichtbarkeit und erste Daten über die Nachfrage. Saisonale Angebote, zeitlich begrenzte Aktionen und Events profitieren von der sofortigen Skalierbarkeit — Sie schalten die Kampagne hoch, wenn Nachfrage da ist, und pausieren sie danach. Für transaktionale Keywords mit klarer Kaufabsicht (z.B. „iPhone 16 kaufen" oder „Schlüsseldienst Berlin sofort") bieten Ads die präziseste Zielgruppenansprache. Auch zum Testen neuer Keywords eignen sich Ads hervorragend: Bevor Sie monatelang in SEO-Content investieren, zeigen Ihnen Ads innerhalb weniger Tage, welche Keywords tatsächlich konvertieren.',
        list: [
          'Sofortige Sichtbarkeit bei Neustart oder Launch',
          'Saisonale oder zeitlich begrenzte Kampagnen',
          'Transaktionale Keywords mit hoher Kaufabsicht',
          'Keyword-Testing vor SEO-Investition',
          'Gezielte Ansprache nach Standort, Tageszeit, Gerät',
          'Remarketing: Besucher erneut ansprechen',
        ],
      },
      {
        h2: 'Die perfekte Kombination: SEO und Google Ads zusammen nutzen',
        content:
          'Die besten Ergebnisse erzielen Unternehmen, die SEO und Google Ads strategisch kombinieren. Starten Sie mit Google Ads, um sofort Traffic und Anfragen zu generieren, während Ihre SEO-Strategie parallel aufgebaut wird. Nutzen Sie die Daten aus Google Ads, um herauszufinden, welche Keywords die höchste Conversion-Rate haben — diese Keywords priorisieren Sie dann in Ihrer SEO-Strategie. Sobald Ihre organischen Rankings für ein Keyword stark genug sind, können Sie das Ads-Budget für dieses Keyword reduzieren und in andere Keywords umschichten. Studien zeigen, dass die Kombination aus organischem Ergebnis und Anzeige die Gesamtklickrate um bis zu 25 Prozent steigert — der sogenannte Brand-Effekt. Langfristig reduzieren Sie so Ihre Ads-Kosten Schritt für Schritt, während Ihr organischer Traffic wächst. Behalten Sie Google Ads für hochkompetitive und saisonale Keywords bei, bei denen organisches Ranking allein nicht ausreicht.',
      },
      {
        h2: 'Budget-Empfehlungen für KMU',
        content:
          'Für kleine und mittelständische Unternehmen empfehlen wir eine strategische Budget-Aufteilung, die sich über die Zeit verschiebt. Im ersten halben Jahr investieren Sie 60–70 Prozent in Google Ads und 30–40 Prozent in SEO, um sofort Sichtbarkeit zu haben, während die SEO-Grundlagen gelegt werden. Ab Monat 7–12, wenn erste SEO-Rankings greifen, verschieben Sie auf 50/50. Nach 12–18 Monaten sollte das Verhältnis bei 30 Prozent Ads und 70 Prozent SEO liegen, da organischer Traffic zunehmend übernimmt. Konkrete Zahlen: Ein lokales Unternehmen kann mit einem Marketing-Gesamtbudget von 1.500–2.500 Euro pro Monat eine effektive Kombination aus SEO und Ads fahren. Für nationale oder E-Commerce-Projekte empfehlen wir mindestens 3.000–5.000 Euro Gesamtbudget, um in beiden Kanälen spürbare Ergebnisse zu erzielen. Messen Sie monatlich die Kosten pro Anfrage aus beiden Kanälen und optimieren Sie die Budget-Verteilung datenbasiert.',
        list: [
          'Monat 1–6: 60–70 % Google Ads, 30–40 % SEO',
          'Monat 7–12: 50 % Google Ads, 50 % SEO',
          'Ab Monat 13: 30 % Google Ads, 70 % SEO',
          'Lokales KMU: 1.500–2.500 €/Monat Gesamtbudget',
          'Nationale Projekte: 3.000–5.000 €/Monat Gesamtbudget',
          'Monatliches Tracking: Kosten pro Anfrage je Kanal vergleichen',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kann ich mit SEO Google Ads komplett ersetzen?',
        answer:
          'In vielen Fällen ja, aber es dauert. Nach 12–18 Monaten erfolgreicher SEO-Arbeit können viele Unternehmen ihre Ads-Budgets deutlich reduzieren oder für bestimmte Keywords ganz abschalten. Für hochkompetitive, transaktionale Keywords und saisonale Kampagnen bleiben Ads aber oft sinnvoll als Ergänzung. Die Kombination beider Kanäle liefert in der Regel die besten Gesamtergebnisse.',
      },
      {
        question: 'Wie viel sollte ich mindestens für Google Ads ausgeben?',
        answer:
          'Für einen sinnvollen Test empfehlen wir mindestens 500–1.000 Euro Werbebudget pro Monat (zusätzlich zu den Agenturkosten für die Kampagnenverwaltung von ca. 300–500 Euro). Bei weniger Budget sind die Daten zu dünn, um aussagekräftige Optimierungen vorzunehmen. Für lokale Kampagnen reichen oft 500–800 Euro Klickbudget, für nationale Kampagnen sollten es mindestens 1.500 Euro sein.',
      },
      {
        question: 'Warum zeigt Google manchmal keine Anzeigen für mein Keyword?',
        answer:
          'Google zeigt Anzeigen nur, wenn es genug Werbetreibende gibt und die Suchintention kommerziell ist. Bei informationellen Suchanfragen wie „Was ist SEO?" erscheinen oft weniger oder keine Anzeigen. Auch wenn Ihr Budget erschöpft ist, Ihre Anzeige nicht relevant genug ist (niedriger Qualitätsfaktor) oder Ihre Gebote zu niedrig sind, werden Ihre Ads nicht ausgespielt. Prüfen Sie den Qualitätsfaktor Ihrer Keywords — ein Wert unter 5 deutet auf Optimierungsbedarf hin.',
      },
    ],
  },
];
