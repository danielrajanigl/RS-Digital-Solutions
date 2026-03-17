// =============================================================================
// Programmatic SEO — Stadt × Leistung Content-Generator
// Erzeugt einzigartige H1s, Intros und lokale FAQs für jede Kombination
// =============================================================================

import type { City, CityServiceContent, FAQ } from './types';
import { getCityBySlug } from './cities';

// =============================================================================
// Lokale Attribute pro Stadt (für differenzierte Inhalte)
// =============================================================================

interface CityFlavor {
  adjective: string; // z.B. "historisch", "innovativ"
  businessContext: string; // Wirtschaftskontext in einem Satz
  localRef: string; // Lokaler Bezugspunkt
  gastroContext: string; // Gastro-Bezug kurz
  competitionLevel: 'hoch' | 'mittel' | 'niedrig';
  nearbyBigCity: string; // Referenz zur nächsten Großstadt
}

const cityFlavors: Record<string, CityFlavor> = {
  stuttgart: {
    adjective: 'dynamisch',
    businessContext:
      'Als Landeshauptstadt und Sitz von Weltkonzernen wie Porsche und Bosch ist der Wettbewerb um Online-Sichtbarkeit in Stuttgart besonders intensiv',
    localRef: 'im Stuttgarter Kessel',
    gastroContext:
      'von der Markthalle bis zu den Besenwirtschaften in den Weinbergen',
    competitionLevel: 'hoch',
    nearbyBigCity: 'im Herzen der Metropolregion',
  },
  esslingen: {
    adjective: 'traditionsreich',
    businessContext:
      'Esslingens mittelalterliche Altstadt und die Nähe zu Festo und Eberspächer schaffen ein Umfeld, in dem Tradition und Innovation aufeinandertreffen',
    localRef: 'zwischen Fachwerkhäusern und Neckarufer',
    gastroContext:
      'mit historischen Weinstuben und dem legendären Mittelaltermarkt',
    competitionLevel: 'mittel',
    nearbyBigCity: 'nur 10 km von Stuttgart entfernt',
  },
  ludwigsburg: {
    adjective: 'elegant',
    businessContext:
      'Die Barockstadt Ludwigsburg verbindet kulturelles Erbe mit der Kreativszene rund um die Filmakademie und einem lebendigen Einzelhandel',
    localRef: 'im Schatten des Residenzschlosses',
    gastroContext:
      'mit Cafés am Marktplatz und saisonalen Kulinarik-Events im Blühenden Barock',
    competitionLevel: 'mittel',
    nearbyBigCity: 'nördlich von Stuttgart gelegen',
  },
  sindelfingen: {
    adjective: 'industriestark',
    businessContext:
      'Als Standort eines der größten Mercedes-Benz-Werke der Welt ist Sindelfingen von Automobilindustrie und Zulieferern geprägt',
    localRef: 'im Herzen der Automobilregion',
    gastroContext:
      'mit bodenständiger schwäbischer Küche und modernen Food-Konzepten rund um das Breuningerland',
    competitionLevel: 'mittel',
    nearbyBigCity: 'westlich von Stuttgart gelegen',
  },
  boeblingen: {
    adjective: 'technologiegetrieben',
    businessContext:
      'Böblingen ist eines der IT-Zentren der Region — IBM, HP und zahlreiche Tech-Startups schaffen ein innovatives Geschäftsumfeld',
    localRef: 'im Böblinger IT-Cluster',
    gastroContext:
      'mit internationaler Küche am Oberen See und schwäbischen Traditionslokalen',
    competitionLevel: 'mittel',
    nearbyBigCity: 'im Süd-Westen Stuttgarts',
  },
  waiblingen: {
    adjective: 'charmant',
    businessContext:
      'Waiblingen ist die Kreisstadt des Rems-Murr-Kreises mit einer der schönsten Fachwerk-Altstädte und einem starken lokalen Gewerbe',
    localRef: 'in der Fachwerk-Altstadt an der Rems',
    gastroContext:
      'mit Weinstuben am Marktplatz und Gasthöfen im historischen Ambiente',
    competitionLevel: 'niedrig',
    nearbyBigCity: 'östlich von Stuttgart gelegen',
  },
  leonberg: {
    adjective: 'wachstumsstark',
    businessContext:
      'Leonberg wächst stetig und profitiert von der Lage an der A8/A81 — ein gefragter Gewerbestandort mit zunehmend urbanem Charakter',
    localRef: 'nahe dem historischen Pomeranzengarten',
    gastroContext:
      'mit charmanten Restaurants rund um den Marktplatz und Besenwirtschaften im Umland',
    competitionLevel: 'niedrig',
    nearbyBigCity: 'westlich von Stuttgart gelegen',
  },
  fellbach: {
    adjective: 'genussorientiert',
    businessContext:
      'Fellbach ist als Weinstadt bekannt und profitiert von der direkten Messe-Nähe — ein Standort, an dem Genuss und Business zusammenkommen',
    localRef: 'in der Weinstadt vor den Toren Stuttgarts',
    gastroContext:
      'mit Besenwirtschaften in den Weinbergen und gehobener Küche',
    competitionLevel: 'niedrig',
    nearbyBigCity: 'nur 6 km vom Stuttgarter Zentrum',
  },
  filderstadt: {
    adjective: 'verkehrsgünstig',
    businessContext:
      'Filderstadt liegt direkt am Flughafen Stuttgart und verbindet internationale Erreichbarkeit mit dem Charme der Filderebene',
    localRef: 'auf den Fildern am Flughafen Stuttgart',
    gastroContext:
      'mit dem traditionellen Filderkrautfest und regionalen Hofläden',
    competitionLevel: 'niedrig',
    nearbyBigCity: 'südlich von Stuttgart gelegen',
  },
  'leinfelden-echterdingen': {
    adjective: 'international',
    businessContext:
      'Mit der Messe Stuttgart, dem Flughafen und internationalen Firmen wie Lenovo ist Leinfelden-Echterdingen ein Business-Hotspot',
    localRef: 'am Messe- und Flughafen-Standort',
    gastroContext:
      'mit internationaler Business-Gastronomie und schwäbischen Wirtshäusern in den Ortskernen',
    competitionLevel: 'niedrig',
    nearbyBigCity: 'im Süden Stuttgarts',
  },
  nuertingen: {
    adjective: 'aufstrebend',
    businessContext:
      'Nürtingen bietet Unternehmen ein Umfeld mit weniger Wettbewerb als in Stuttgart — die Hochschule sorgt für junge Fachkräfte und frische Impulse',
    localRef: 'am Neckar im Vorland der Schwäbischen Alb',
    gastroContext:
      'mit Biergärten am Neckarufer und einer studentisch geprägten Café-Szene',
    competitionLevel: 'niedrig',
    nearbyBigCity: '25 km südlich von Stuttgart',
  },
  'kirchheim-unter-teck': {
    adjective: 'malerisch',
    businessContext:
      'Kirchheim unter Teck besticht durch seine Fachwerkaltstadt und die Marktstraße als eine der schönsten Einkaufsstraßen der Region',
    localRef: 'am Fuße der Schwäbischen Alb',
    gastroContext:
      'mit Cafés in der Marktstraße und Ausflugsrestaurants am Albtrauf',
    competitionLevel: 'niedrig',
    nearbyBigCity: '28 km südöstlich von Stuttgart',
  },
  schorndorf: {
    adjective: 'kreativ',
    businessContext:
      'Die Geburtsstadt Gottlieb Daimlers hat sich als Manufakturstadt neu erfunden — handwerkliche Qualität und Kreativität prägen den Standort',
    localRef: 'in der Daimler-Geburtsstadt',
    gastroContext:
      'mit handwerklich gebrauten Bieren, Feinkostläden und dem beliebten Wochenmarkt',
    competitionLevel: 'niedrig',
    nearbyBigCity: '26 km östlich von Stuttgart',
  },
  backnang: {
    adjective: 'im Wandel',
    businessContext:
      'Backnang transformiert sich vom Lederindustrie-Standort zur Gründerstadt — in ehemaligen Fabrikhallen entstehen Startups und Coworking-Spaces',
    localRef: 'im Murrtal',
    gastroContext:
      'mit hippen Cafés in umgebauten Fabrikhallen und traditionellen Gasthäusern',
    competitionLevel: 'niedrig',
    nearbyBigCity: '28 km nördlich von Stuttgart',
  },
  goeppingen: {
    adjective: 'traditionsreich',
    businessContext:
      'Die Stauferstadt Göppingen ist ein bedeutender Maschinenbau-Standort mit Unternehmen wie Schuler und TeamViewer',
    localRef: 'im Schatten der Kaiserberge',
    gastroContext:
      'mit Panorama-Gastronomie am Hohenstaufen und Restaurants in der Fußgängerzone',
    competitionLevel: 'niedrig',
    nearbyBigCity: '38 km östlich von Stuttgart',
  },
};

// =============================================================================
// Service-spezifische Templates
// =============================================================================

interface ServiceTemplate {
  h1Pattern: (city: string) => string;
  introBuilder: (city: City, flavor: CityFlavor) => string;
  faqBuilder: (city: City, flavor: CityFlavor) => FAQ[];
}

const serviceTemplates: Record<string, ServiceTemplate> = {
  // ---------------------------------------------------------------------------
  // Webdesign
  // ---------------------------------------------------------------------------
  webdesign: {
    h1Pattern: (city) => `Webdesign in ${city} — Modern, schnell & SEO-optimiert`,

    introBuilder: (city, flavor) =>
      `Sie suchen eine professionelle Webdesign-Agentur in ${city.name}? ` +
      `${flavor.businessContext}. ` +
      `Wir entwickeln maßgeschneiderte Websites mit Next.js und React, die nicht nur optisch überzeugen, sondern auch bei Google gefunden werden. ` +
      `Ob Handwerksbetrieb, Dienstleister oder Gastronomiebetrieb ${flavor.localRef} — ` +
      `unsere Websites sind auf die Bedürfnisse von Unternehmen in ${city.name} zugeschnitten und heben Sie von der Konkurrenz ab. ` +
      `Mit ${city.population.toLocaleString('de-DE')} Einwohnern bietet ${city.name} einen ${
        flavor.competitionLevel === 'hoch'
          ? 'hart umkämpften Markt, in dem eine professionelle Website unverzichtbar ist'
          : flavor.competitionLevel === 'mittel'
            ? 'wachsenden Markt mit steigender Online-Konkurrenz'
            : 'Markt mit Potenzial — wer jetzt digital durchstartet, sichert sich einen Vorsprung'
      }.`,

    faqBuilder: (city, flavor) => [
      {
        question: `Was kostet eine professionelle Website in ${city.name}?`,
        answer:
          `Die Kosten für Webdesign in ${city.name} hängen vom Umfang ab. ` +
          `Einfache Unternehmenswebsites starten bei uns ab 2.900 €, ` +
          `umfangreichere Projekte mit CMS und individuellen Funktionen liegen bei 5.900 € bis 12.000 €. ` +
          `${
            flavor.competitionLevel === 'hoch'
              ? 'In einer wettbewerbsintensiven Stadt wie ' + city.name + ' empfehlen wir, in ein professionelles Design zu investieren, das Sie von der Masse abhebt.'
              : 'Für Unternehmen in ' + city.name + ' bieten wir faire Konditionen, die sich schnell durch neue Kunden amortisieren.'
          } Im kostenlosen Erstgespräch erstellen wir ein individuelles Angebot.`,
      },
      {
        question: `Warum brauche ich als Unternehmen in ${city.name} eine neue Website?`,
        answer:
          `${flavor.businessContext}. ` +
          `Ihre Website ist oft der erste Kontaktpunkt für potenzielle Kunden in ${city.name} und Umgebung. ` +
          `Eine veraltete oder langsame Website kostet Sie täglich Kunden — denn über 70 % der Nutzer verlassen eine Seite, die länger als 3 Sekunden lädt. ` +
          `Mit einer modernen, SEO-optimierten Website ${flavor.localRef} stellen Sie sicher, dass Kunden Sie finden und kontaktieren.`,
      },
      {
        question: `Betreut ihr auch Kunden aus ${city.name} vor Ort?`,
        answer:
          `Ja, wir betreuen Kunden in ${city.name} persönlich. ` +
          `${city.distanceKm === 0 ? 'Als Stuttgarter Agentur sind wir direkt vor Ort' : city.name + ' ist nur ' + city.distanceKm + ' km von unserem Standort entfernt'} — ` +
          `für Erstgespräche, Fotoshootings und Workshops kommen wir gerne zu Ihnen. Die laufende Zusammenarbeit funktioniert effizient per Videocall und Online-Tools.`,
      },
      {
        question: `Wie finde ich die beste Webdesign-Agentur in ${city.name}?`,
        answer:
          `Achten Sie auf ein Portfolio mit echten Referenzen, technisches Know-how (nicht nur WordPress-Templates) und transparente Preise. ` +
          `In ${city.name} gibt es ${
            flavor.competitionLevel === 'hoch'
              ? 'zahlreiche Agenturen — umso wichtiger ist es, eine zu wählen, die moderne Technologien wie Next.js einsetzt und messbare Ergebnisse liefert'
              : 'wenige spezialisierte Webdesign-Agenturen — wir bringen als regionale Agentur sowohl Nähe als auch technische Expertise mit'
          }. Ein kostenloses Erstgespräch hilft, die richtige Agentur für Ihre Anforderungen zu finden.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // SEO
  // ---------------------------------------------------------------------------
  seo: {
    h1Pattern: (city) => `SEO & Suchmaschinenoptimierung in ${city}`,

    introBuilder: (city, flavor) =>
      `Werden Sie bei Google in ${city.name} gefunden? ` +
      `${flavor.businessContext}. ` +
      `Mit professioneller Suchmaschinenoptimierung bringen wir Ihr Unternehmen auf die vorderen Plätze bei Google — ` +
      `genau dann, wenn potenzielle Kunden ${flavor.localRef} nach Ihren Leistungen suchen. ` +
      `Unser Ansatz kombiniert Local SEO für ${city.name}, technische Optimierung und strategischen Content. ` +
      `${
        flavor.competitionLevel === 'hoch'
          ? 'In ' + city.name + ' ist der Wettbewerb um Top-Rankings besonders intensiv — ohne professionelle SEO-Strategie gehen Sie in der Masse unter.'
          : 'In ' + city.name + ' stehen die Chancen gut: Mit gezielter Optimierung können Sie schnell Top-Positionen erobern, bevor der Wettbewerb aufholt.'
      }`,

    faqBuilder: (city, flavor) => [
      {
        question: `Wie lange dauert SEO in ${city.name}, bis ich Ergebnisse sehe?`,
        answer:
          `${
            flavor.competitionLevel === 'hoch'
              ? 'In einer wettbewerbsintensiven Stadt wie ' + city.name + ' dauern signifikante Ranking-Verbesserungen in der Regel 3-6 Monate.'
              : 'In ' + city.name + ' sehen wir oft schon nach 4-8 Wochen erste Verbesserungen, da der lokale Wettbewerb überschaubar ist.'
          } ` +
          `Local SEO-Maßnahmen wie die Optimierung Ihres Google Unternehmensprofils wirken am schnellsten. ` +
          `Für nachhaltige Top-Rankings bei umkämpften Suchbegriffen planen wir 6-12 Monate ein.`,
      },
      {
        question: `Was kostet SEO für ein Unternehmen in ${city.name}?`,
        answer:
          `Unsere SEO-Pakete für Unternehmen in ${city.name} starten bei 490 € monatlich für grundlegende Optimierung und Local SEO. ` +
          `Für umfassende Betreuung mit Content-Erstellung und Backlink-Aufbau empfehlen wir das Professional-Paket ab 990 € monatlich. ` +
          `Die Investition rechnet sich schnell: Ein neuer Kunde über Google ist oft mehr wert als Monate an SEO-Budget.`,
      },
      {
        question: `Brauche ich Local SEO in ${city.name}?`,
        answer:
          `Wenn Sie Kunden in ${city.name} und der Region ansprechen, ist Local SEO unverzichtbar. ` +
          `Suchanfragen wie „[Ihre Branche] ${city.name}" oder „[Ihre Branche] in der Nähe" haben in den letzten Jahren um über 200 % zugenommen. ` +
          `Wir optimieren Ihr Google Unternehmensprofil, bauen lokale Einträge auf und erstellen standortbezogene Inhalte für ${city.name}.`,
      },
      {
        question: `Welche Keywords sind für ${city.name} am wichtigsten?`,
        answer:
          `Das hängt von Ihrer Branche ab. Typische lokale Suchbegriffe enthalten den Stadtnamen — etwa „Webdesign ${city.name}" oder „Restaurant ${city.name}". ` +
          `${
            city.industries.length > 0
              ? 'In ' + city.name + ' sind besonders Keywords rund um ' + city.industries.slice(0, 3).join(', ') + ' relevant.'
              : ''
          } ` +
          `Wir führen eine umfassende Keyword-Recherche durch und identifizieren die profitabelsten Suchbegriffe für Ihr Unternehmen.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Branding
  // ---------------------------------------------------------------------------
  branding: {
    h1Pattern: (city) => `Logo & Brand Design in ${city}`,

    introBuilder: (city, flavor) =>
      `Eine starke Marke beginnt mit einem unverwechselbaren Erscheinungsbild — auch in ${city.name}. ` +
      `${flavor.businessContext}. ` +
      `Wir entwickeln Logos und Corporate Designs, die Ihre Unternehmenswerte visuell transportieren und ${flavor.localRef} einen bleibenden Eindruck hinterlassen. ` +
      `Ob Neugründung oder Rebranding — mit einem durchdachten Markenauftritt heben Sie sich in ${city.name} von Ihren Mitbewerbern ab ` +
      `und schaffen Vertrauen bei Ihren Kunden.`,

    faqBuilder: (city, flavor) => [
      {
        question: `Was kostet ein Logo-Design in ${city.name}?`,
        answer:
          `Ein professionelles Logo-Design für Unternehmen in ${city.name} beginnt bei uns ab 1.200 €. ` +
          `Für ein vollständiges Branding mit Corporate Design und Brand Book rechnen Sie mit 3.500 € bis 8.000 €. ` +
          `Die Investition lohnt sich: Eine professionelle Markenidentität stärkt das Vertrauen Ihrer Kunden und macht Ihr Marketing langfristig effizienter.`,
      },
      {
        question: `Warum ist Branding für Unternehmen in ${city.name} wichtig?`,
        answer:
          `${flavor.businessContext}. ` +
          `Ein starkes Branding hilft Ihnen, in diesem Umfeld aufzufallen und wiedererkannt zu werden. ` +
          `Kunden in ${city.name} entscheiden sich eher für Unternehmen mit einem professionellen Erscheinungsbild — es signalisiert Kompetenz und Verlässlichkeit.`,
      },
      {
        question: `Kommt ihr für einen Brand-Workshop auch nach ${city.name}?`,
        answer:
          `Selbstverständlich. Unsere Brand Discovery Workshops führen wir bevorzugt vor Ort durch — ` +
          `so lernen wir Ihr Unternehmen ${flavor.localRef} am besten kennen. ` +
          `${city.distanceKm === 0 ? 'Als Stuttgarter Agentur sind wir direkt bei Ihnen.' : city.name + ' ist nur ' + city.distanceKm + ' km entfernt — wir sind schnell bei Ihnen.'}`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Social Media
  // ---------------------------------------------------------------------------
  'social-media': {
    h1Pattern: (city) => `Social Media Marketing in ${city}`,

    introBuilder: (city, flavor) =>
      `Social Media ist heute einer der wichtigsten Kanäle, um Kunden in ${city.name} zu erreichen. ` +
      `${flavor.businessContext}. ` +
      `Wir entwickeln Social-Media-Strategien, die Ihre Zielgruppe ${flavor.localRef} ansprechen — ` +
      `mit Content, der begeistert, und Ads, die konvertieren. ` +
      `Von Instagram über TikTok bis Facebook: Wir wissen, welche Plattformen für Unternehmen in ${city.name} am besten funktionieren ` +
      `und wie Sie dort sichtbar werden.`,

    faqBuilder: (city, flavor) => [
      {
        question: `Welche Social-Media-Plattform ist für Unternehmen in ${city.name} am wichtigsten?`,
        answer:
          `Das hängt von Ihrer Branche und Zielgruppe ab. ` +
          `Für lokale Unternehmen in ${city.name} ist Instagram oft die beste Wahl — ` +
          `visuelle Inhalte ${flavor.gastroContext} funktionieren hervorragend. ` +
          `B2B-Unternehmen profitieren von LinkedIn, während TikTok eine jüngere Zielgruppe anspricht. ` +
          `Wir beraten Sie individuell.`,
      },
      {
        question: `Wie viel kostet Social Media Marketing in ${city.name}?`,
        answer:
          `Unsere Social-Media-Pakete für Unternehmen in ${city.name} beginnen bei 590 € monatlich für eine Plattform mit 8 Posts. ` +
          `Für eine umfassende Betreuung mehrerer Kanäle mit Video-Content und Ads empfehlen wir das Professional-Paket ab 1.490 €. ` +
          `Dazu kommt ein optionales Werbebudget ab 300 € monatlich.`,
      },
      {
        question: `Macht ihr auch lokalen Content für ${city.name}?`,
        answer:
          `Ja, lokaler Bezug ist ein wichtiger Erfolgsfaktor im Social Media Marketing. ` +
          `Wir erstellen Content, der ${city.name} und die Region einbezieht — ` +
          `von Vor-Ort-Drehs ${flavor.localRef} bis zu Posts über lokale Events und Kooperationen. ` +
          `Authentischer Content mit regionalem Bezug erzeugt deutlich mehr Engagement als generische Inhalte.`,
      },
      {
        question: `Könnt ihr auch Influencer in ${city.name} vermitteln?`,
        answer:
          `Ja, wir haben Kontakte zu Micro-Influencern in der Region Stuttgart und ${city.name}. ` +
          `Lokale Influencer mit 1.000 bis 20.000 Followern erzielen für regionale Unternehmen oft bessere Ergebnisse als große Accounts, ` +
          `weil ihre Community einen echten Bezug zur Region hat. Wir identifizieren passende Partner und koordinieren die Zusammenarbeit.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Online Marketing
  // ---------------------------------------------------------------------------
  marketing: {
    h1Pattern: (city) => `Online Marketing Agentur in ${city}`,

    introBuilder: (city, flavor) =>
      `Sie wollen mehr Kunden in ${city.name} gewinnen? ` +
      `${flavor.businessContext}. ` +
      `Unser ganzheitlicher Online-Marketing-Ansatz kombiniert Google Ads, Content Marketing und Conversion-Optimierung — ` +
      `abgestimmt auf die Besonderheiten des Marktes ${flavor.localRef}. ` +
      `Wir sorgen dafür, dass Ihr Marketing-Budget in ${city.name} messbare Ergebnisse liefert: mehr Anfragen, mehr Kunden, mehr Umsatz. ` +
      `${
        flavor.competitionLevel === 'hoch'
          ? 'In einem wettbewerbsstarken Markt wie ' + city.name + ' zählt jeder Euro — deshalb optimieren wir datengetrieben und transparent.'
          : 'In ' + city.name + ' bieten sich hervorragende Chancen, mit gezieltem Online Marketing schnell an Sichtbarkeit zu gewinnen.'
      }`,

    faqBuilder: (city, flavor) => [
      {
        question: `Was kostet Online Marketing in ${city.name}?`,
        answer:
          `Unser Google Ads Management für Unternehmen in ${city.name} startet bei 790 € monatlich (plus Ad-Budget). ` +
          `Für ganzheitliches Online Marketing mit Content und E-Mail-Marketing empfehlen wir Budgets ab 1.900 € monatlich. ` +
          `Als Ad-Budget empfehlen wir für lokale Kampagnen in ${city.name} mindestens 500 € monatlich.`,
      },
      {
        question: `Wie effektiv sind Google Ads für lokale Unternehmen in ${city.name}?`,
        answer:
          `Google Ads sind besonders effektiv für lokale Unternehmen, weil Sie Ihre Anzeigen gezielt auf ${city.name} und Umgebung ausrichten können. ` +
          `${
            flavor.competitionLevel === 'hoch'
              ? 'In ' + city.name + ' sind die Klickpreise teilweise höher als im Umland, aber die Kaufbereitschaft der Suchenden ist ebenfalls höher.'
              : 'In ' + city.name + ' sind die Klickpreise oft günstiger als in Stuttgart, was Ihnen einen Kosten-Vorteil verschafft.'
          } ` +
          `Wir optimieren Ihre Kampagnen laufend für den besten Return on Ad Spend.`,
      },
      {
        question: `Brauche ich als Unternehmen in ${city.name} überhaupt Online Marketing?`,
        answer:
          `${flavor.businessContext}. ` +
          `Über 90 % der Kaufentscheidungen beginnen heute mit einer Google-Suche. ` +
          `Wenn Sie in ${city.name} nicht online sichtbar sind, verlieren Sie täglich potenzielle Kunden an Ihre Wettbewerber. ` +
          `Online Marketing ist keine Option mehr, sondern Grundvoraussetzung für nachhaltiges Wachstum.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // KI-Lösungen
  // ---------------------------------------------------------------------------
  'ki-loesungen': {
    h1Pattern: (city) => `KI-Lösungen & Automatisierung in ${city}`,

    introBuilder: (city, flavor) =>
      `Künstliche Intelligenz verändert die Art, wie Unternehmen in ${city.name} arbeiten. ` +
      `${flavor.businessContext}. ` +
      `Wir helfen Ihnen, KI-Technologien und Automatisierung gewinnbringend einzusetzen — ` +
      `von intelligenten Chatbots über automatisierte Workflows bis zur datengestützten Entscheidungsfindung. ` +
      `Egal ob Sie wiederkehrende Prozesse ${flavor.localRef} automatisieren oder Ihren Kunden einen 24/7-Service bieten möchten — ` +
      `wir entwickeln die passende KI-Lösung für Ihr Unternehmen in ${city.name}.`,

    faqBuilder: (city, flavor) => [
      {
        question: `Welche KI-Lösungen eignen sich für Unternehmen in ${city.name}?`,
        answer:
          `Das hängt von Ihrer Branche ab. ` +
          `${
            city.industries.length > 0
              ? 'Für die in ' + city.name + ' starken Branchen wie ' + city.industries.slice(0, 2).join(' und ') + ' eignen sich besonders KI-Chatbots für Kundenservice, automatisierte Angebotserstellung und intelligente Datenauswertung.'
              : ''
          } ` +
          `Für Gastronomiebetriebe ${flavor.gastroContext} bieten sich automatische Reservierungssysteme und digitale Bestellassistenten an. ` +
          `Wir beraten Sie individuell, welche KI-Lösung den größten Mehrwert für Ihr Unternehmen bringt.`,
      },
      {
        question: `Was kostet ein KI-Chatbot für mein Unternehmen in ${city.name}?`,
        answer:
          `Ein KI-Chatbot für Unternehmen in ${city.name} startet bei uns ab 1.500 €. ` +
          `Der Preis hängt davon ab, wie komplex der Chatbot sein soll — ` +
          `ein einfacher FAQ-Bot ist günstiger als ein vollständiger Reservierungs- und Bestellassistent. ` +
          `Die laufenden Kosten für Hosting und KI-API liegen je nach Nutzungsvolumen bei 50-200 € monatlich.`,
      },
      {
        question: `Ist KI auch für kleine Unternehmen in ${city.name} sinnvoll?`,
        answer:
          `Absolut. Gerade kleine Unternehmen in ${city.name} profitieren von KI-Automatisierung, ` +
          `weil sie oft nicht die Kapazität haben, jede Anfrage manuell zu bearbeiten. ` +
          `Ein KI-Chatbot auf Ihrer Website kann Kundenfragen beantworten, während Sie sich auf Ihr Kerngeschäft konzentrieren. ` +
          `Einfache Automationen amortisieren sich oft schon innerhalb weniger Wochen.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Gastronomie
  // ---------------------------------------------------------------------------
  gastronomie: {
    h1Pattern: (city) => `Digitalagentur für Gastronomie in ${city}`,

    introBuilder: (city, flavor) =>
      `Die Gastronomie in ${city.name} ist vielfältig — ${flavor.gastroContext}. ` +
      `Doch viele Restaurants, Cafés und Bars schöpfen ihr digitales Potenzial noch nicht aus. ` +
      `Wir sind die Digitalagentur, die Gastronomen ${flavor.localRef} dabei hilft, ` +
      `online sichtbar zu werden, Gäste zu gewinnen und den Betriebsalltag zu digitalisieren. ` +
      `Von der Website über die digitale Speisekarte bis zum Social-Media-Auftritt — ` +
      `wir kennen die Herausforderungen der Gastro-Branche in ${city.name} und liefern Lösungen, die funktionieren.`,

    faqBuilder: (city, flavor) => [
      {
        question: `Was kostet eine Restaurant-Website in ${city.name}?`,
        answer:
          `Eine professionelle Restaurant-Website für Gastronomen in ${city.name} beginnt bei uns ab 1.900 €. ` +
          `Im Paket enthalten sind eine digitale Speisekarte, Reservierungsmöglichkeit und Google-Optimierung. ` +
          `Für Restaurants ${flavor.gastroContext} empfehlen wir das Professional-Paket ab 4.200 €, ` +
          `das auch ein Food-Fotoshooting und Social Media Betreuung umfasst.`,
      },
      {
        question: `Wie bekomme ich als Restaurant in ${city.name} mehr Gäste über Google?`,
        answer:
          `Der wichtigste Schritt ist ein optimiertes Google Unternehmensprofil mit professionellen Fotos, aktuellen Öffnungszeiten und aktiven Bewertungsmanagement. ` +
          `Suchanfragen wie „Restaurant ${city.name}" oder „essen gehen ${city.name}" haben enormes Volumen. ` +
          `Wir optimieren Ihren Google-Eintrag und Ihre Website so, dass hungrige Gäste in ${city.name} direkt bei Ihnen landen.`,
      },
      {
        question: `Bietet ihr auch Lösungen für Besenwirtschaften und Weinstuben in ${city.name}?`,
        answer:
          `Ja, gerade für traditionelle Gastrobetriebe ${flavor.gastroContext} bieten wir maßgeschneiderte Lösungen. ` +
          `Eine ansprechende Website mit Öffnungszeiten-Kalender, eine digitale Weinkarte und ` +
          `Social Media Auftritte, die das besondere Flair Ihres Betriebs transportieren. ` +
          `Tradition und Digitalisierung schließen sich nicht aus — im Gegenteil, sie ergänzen sich perfekt.`,
      },
      {
        question: `Macht ihr auch Food-Fotografie in ${city.name}?`,
        answer:
          `Ja, professionelle Food-Fotografie ist ein zentraler Bestandteil unserer Gastro-Pakete. ` +
          `Wir kommen direkt zu Ihnen nach ${city.name} und fotografieren Ihre Gerichte, das Ambiente und Ihr Team. ` +
          `Appetitliche Bilder sind der wichtigste Faktor für den Online-Erfolg von Restaurants — ` +
          `sie entscheiden, ob ein hungriger Gast bei Ihnen reserviert oder beim Wettbewerber.`,
      },
    ],
  },
};

// =============================================================================
// Hauptfunktion: Content für Stadt × Leistung generieren
// =============================================================================

export function getCityServiceContent(
  citySlug: string,
  serviceSlug: string
): CityServiceContent {
  const city = getCityBySlug(citySlug);
  const template = serviceTemplates[serviceSlug];

  if (!city || !template) {
    return {
      h1: `Unsere Leistungen in Ihrer Stadt`,
      intro: 'Kontaktieren Sie uns für ein individuelles Angebot.',
      localFaqs: [],
    };
  }

  const flavor = cityFlavors[citySlug] ?? {
    adjective: 'vielseitig',
    businessContext: `${city.name} bietet ein interessantes Geschäftsumfeld für Unternehmen aller Größen`,
    localRef: `in ${city.name}`,
    gastroContext: `mit einer vielfältigen Gastro-Szene`,
    competitionLevel: 'niedrig' as const,
    nearbyBigCity: `in der Region Stuttgart`,
  };

  return {
    h1: template.h1Pattern(city.name),
    intro: template.introBuilder(city, flavor),
    localFaqs: template.faqBuilder(city, flavor),
  };
}

// =============================================================================
// Helper: Alle Stadt-Service-Kombinationen generieren
// =============================================================================

export function getAllCityServiceCombinations(): {
  citySlug: string;
  serviceSlug: string;
}[] {
  const citySlugs = [
    'stuttgart',
    'esslingen',
    'ludwigsburg',
    'sindelfingen',
    'boeblingen',
    'waiblingen',
    'leonberg',
    'fellbach',
    'filderstadt',
    'leinfelden-echterdingen',
    'nuertingen',
    'kirchheim-unter-teck',
    'schorndorf',
    'backnang',
    'goeppingen',
  ];

  const serviceSlugs = [
    'webdesign',
    'seo',
    'branding',
    'social-media',
    'marketing',
    'ki-loesungen',
    'gastronomie',
  ];

  return citySlugs.flatMap((citySlug) =>
    serviceSlugs.map((serviceSlug) => ({ citySlug, serviceSlug }))
  );
}
