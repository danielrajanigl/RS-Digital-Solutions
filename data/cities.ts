// =============================================================================
// Programmatic SEO — Stadtdaten (15 Städte im Großraum Stuttgart)
// =============================================================================

import type { City } from './types';

export const cities: City[] = [
  // ---------------------------------------------------------------------------
  // 1. Stuttgart — Landeshauptstadt
  // ---------------------------------------------------------------------------
  {
    slug: 'stuttgart',
    name: 'Stuttgart',
    population: 635000,
    distanceKm: 0,
    region: 'sued',
    description:
      'Stuttgart ist die Landeshauptstadt Baden-Württembergs und das wirtschaftliche Herz der Region. Mit über 635.000 Einwohnern vereint die Stadt Weltkonzerne wie Porsche und Bosch mit einer lebendigen Startup-Szene rund um den Kessel. Die Kulturmeile, zahlreiche Museen und die Weinberge am Stadtrand machen Stuttgart zu einem einzigartigen Standort zwischen Tradition und Innovation.',
    industries: [
      'Automobilindustrie',
      'Maschinenbau',
      'IT & Software',
      'Finanzdienstleistungen',
      'Verlagswesen',
      'Kreativwirtschaft',
    ],
    gastroHighlight:
      'Von Sterne-Restaurants über die historische Markthalle bis hin zu den Besenwirtschaften in den Stuttgarter Weinbergen — die Landeshauptstadt bietet eine Gastro-Szene, die schwäbische Tradition mit internationaler Küche verbindet.',
    neighbors: [
      'esslingen',
      'ludwigsburg',
      'sindelfingen',
      'boeblingen',
      'fellbach',
      'leonberg',
      'filderstadt',
      'leinfelden-echterdingen',
    ],
    coordinates: { lat: 48.7758, lng: 9.1829 },
  },

  // ---------------------------------------------------------------------------
  // 2. Esslingen — Historische Altstadt & Gastronomie-Hotspot
  // ---------------------------------------------------------------------------
  {
    slug: 'esslingen',
    name: 'Esslingen am Neckar',
    population: 95000,
    distanceKm: 10,
    region: 'ost',
    description:
      'Esslingen am Neckar besticht durch eine der besterhaltenen mittelalterlichen Altstädte Deutschlands. Die Fachwerkhäuser entlang der Inneren Brücke und der berühmte Mittelalter- und Weihnachtsmarkt ziehen jährlich Hunderttausende Besucher an. Gleichzeitig ist Esslingen ein starker Wirtschaftsstandort mit Unternehmen wie Festo und Eberspächer.',
    industries: [
      'Maschinenbau',
      'Automobilzulieferer',
      'Automatisierungstechnik',
      'Gastronomie & Tourismus',
      'Einzelhandel',
    ],
    gastroHighlight:
      'Esslingen ist ein wahres Gastronomie-Paradies: Historische Weinstuben in Fachwerkhäusern, preisgekrönte Restaurants am Neckarufer und der Mittelaltermarkt mit Met und Flammkuchen prägen das kulinarische Bild der Stadt.',
    neighbors: [
      'stuttgart',
      'fellbach',
      'filderstadt',
      'nuertingen',
      'kirchheim-unter-teck',
    ],
    coordinates: { lat: 48.7433, lng: 9.3048 },
  },

  // ---------------------------------------------------------------------------
  // 3. Ludwigsburg — Barockstadt
  // ---------------------------------------------------------------------------
  {
    slug: 'ludwigsburg',
    name: 'Ludwigsburg',
    population: 93000,
    distanceKm: 12,
    region: 'nord',
    description:
      'Ludwigsburg ist die Barockstadt nördlich von Stuttgart, bekannt für das prächtige Residenzschloss und die Blühende Barock-Gartenanlage. Die Stadt verbindet höfische Eleganz mit modernem Einzelhandel und einer wachsenden Kreativszene. Mit der Filmakademie Baden-Württemberg hat Ludwigsburg zudem einen wichtigen Ausbildungsstandort für Medienberufe.',
    industries: [
      'Einzelhandel',
      'Medien & Film',
      'Kreativwirtschaft',
      'Dienstleistungen',
      'Tourismus',
      'Handwerk',
    ],
    gastroHighlight:
      'Rund um den Marktplatz und die Wilhelmstraße reihen sich Cafés, Bistros und gehobene Restaurants aneinander. Die Kürbisausstellung im Blühenden Barock bringt jährlich saisonale Gastronomie-Events hervor, die überregional bekannt sind.',
    neighbors: ['stuttgart', 'waiblingen', 'leonberg', 'backnang'],
    coordinates: { lat: 48.8975, lng: 9.1922 },
  },

  // ---------------------------------------------------------------------------
  // 4. Sindelfingen — Industrie & Mercedes-Benz
  // ---------------------------------------------------------------------------
  {
    slug: 'sindelfingen',
    name: 'Sindelfingen',
    population: 64000,
    distanceKm: 15,
    region: 'west',
    description:
      'Sindelfingen ist untrennbar mit Mercedes-Benz verbunden — das dortige Werk ist eines der größten Automobilwerke weltweit. Neben der Automobilindustrie hat sich die Stadt zu einem vielseitigen Dienstleistungsstandort entwickelt. Die Altstadt mit dem Alten Rathaus und der Martinskirche bietet historischen Charme abseits der Industrie.',
    industries: [
      'Automobilindustrie',
      'Automobilzulieferer',
      'Dienstleistungen',
      'Logistik',
      'Handwerk',
    ],
    gastroHighlight:
      'Die Gastro-Szene in Sindelfingen lebt von bodenständiger schwäbischer Küche. Traditionelle Gasthäuser servieren Maultaschen und Zwiebelrostbraten, während neue Konzepte rund um das Breuningerland moderne Food-Court-Erlebnisse bieten.',
    neighbors: ['stuttgart', 'boeblingen', 'leonberg'],
    coordinates: { lat: 48.7132, lng: 9.0028 },
  },

  // ---------------------------------------------------------------------------
  // 5. Böblingen — IT-Cluster & Mittelstand
  // ---------------------------------------------------------------------------
  {
    slug: 'boeblingen',
    name: 'Böblingen',
    population: 51000,
    distanceKm: 15,
    region: 'west',
    description:
      'Böblingen gilt als eines der IT-Zentren der Region Stuttgart. Große Technologieunternehmen wie IBM und HP haben hier Entwicklungsstandorte, was einen lebhaften Mittelstand an IT-Dienstleistern hervorgebracht hat. Der Obere See und der Untere See im Stadtzentrum verleihen Böblingen eine grüne Oase inmitten der Technologie.',
    industries: [
      'IT & Software',
      'Technologie',
      'Beratung',
      'Mittelstand',
      'Einzelhandel',
    ],
    gastroHighlight:
      'Am Oberen und Unteren See finden sich gemütliche Restaurants mit Seeterrasse. Böblingens Gastronomie profitiert von der internationalen Belegschaft der IT-Firmen — neben schwäbischer Küche gibt es eine bunte Vielfalt an asiatischen und mediterranen Restaurants.',
    neighbors: ['stuttgart', 'sindelfingen', 'leonberg', 'filderstadt'],
    coordinates: { lat: 48.6863, lng: 9.0146 },
  },

  // ---------------------------------------------------------------------------
  // 6. Waiblingen — Kreisstadt Rems-Murr
  // ---------------------------------------------------------------------------
  {
    slug: 'waiblingen',
    name: 'Waiblingen',
    population: 57000,
    distanceKm: 11,
    region: 'ost',
    description:
      'Waiblingen ist die Kreisstadt des Rems-Murr-Kreises und beeindruckt mit einer der schönsten Fachwerk-Altstädte der Region. Der historische Marktplatz, die Stadtmauer und die Galerie Stihl Waiblingen ziehen Besucher aus der ganzen Region an. Die Nähe zur S-Bahn macht Waiblingen zu einem attraktiven Wohn- und Geschäftsstandort.',
    industries: [
      'Einzelhandel',
      'Handwerk',
      'Gesundheitswesen',
      'Dienstleistungen',
      'Kulturwirtschaft',
    ],
    gastroHighlight:
      'In der Waiblinger Altstadt laden Weinstuben und Gasthöfe zum Verweilen ein. Besonders die Lokale am Marktplatz und entlang der Rems bieten regionale schwäbische Küche in historischem Ambiente mit Blick auf die Fachwerkhäuser.',
    neighbors: ['stuttgart', 'fellbach', 'schorndorf', 'ludwigsburg', 'backnang'],
    coordinates: { lat: 48.8304, lng: 9.3169 },
  },

  // ---------------------------------------------------------------------------
  // 7. Leonberg — Wachstumsstadt im Westen
  // ---------------------------------------------------------------------------
  {
    slug: 'leonberg',
    name: 'Leonberg',
    population: 49000,
    distanceKm: 15,
    region: 'west',
    description:
      'Leonberg liegt westlich von Stuttgart und wächst stetig. Die Stadt ist bekannt für den Pomeranzengarten — einen der letzten erhaltenen Renaissance-Gärten Deutschlands — und das jährliche Leonberger Pferdemarkt-Fest. Die Lage an der A8 und A81 macht Leonberg zu einem gefragten Gewerbestandort.',
    industries: [
      'Gewerbe & Handel',
      'Logistik',
      'Dienstleistungen',
      'Handwerk',
      'Gastronomie',
    ],
    gastroHighlight:
      'Leonbergs Altstadt bietet charmante Restaurants und Cafés rund um den Marktplatz. Der Pomeranzengarten ist Kulisse für Sommerevents mit kulinarischem Programm. In der Umgebung finden sich traditionelle Besenwirtschaften.',
    neighbors: ['stuttgart', 'sindelfingen', 'boeblingen', 'ludwigsburg'],
    coordinates: { lat: 48.8001, lng: 9.0166 },
  },

  // ---------------------------------------------------------------------------
  // 8. Fellbach — Weinstadt an der Messe
  // ---------------------------------------------------------------------------
  {
    slug: 'fellbach',
    name: 'Fellbach',
    population: 46000,
    distanceKm: 6,
    region: 'ost',
    description:
      'Fellbach ist die Weinstadt vor den Toren Stuttgarts und liegt nur wenige Minuten vom Stuttgarter Zentrum entfernt. Die Fellbacher Weine genießen überregionalen Ruf, und die Schwabenlandhalle ist ein bedeutender Veranstaltungsort. Die direkte Messe-Nähe macht Fellbach zusätzlich zu einem interessanten Business-Standort.',
    industries: [
      'Weinbau',
      'Gastronomie',
      'Veranstaltungswirtschaft',
      'Dienstleistungen',
      'Handel',
    ],
    gastroHighlight:
      'Fellbach ist eine Hochburg der Weingastronomie. Die Besenwirtschaften in den Weinbergen, das Weingut Aldinger und zahlreiche gehobene Restaurants machen die Stadt zu einem kulinarischen Ziel für Genießer aus der ganzen Region.',
    neighbors: ['stuttgart', 'waiblingen', 'esslingen'],
    coordinates: { lat: 48.8107, lng: 9.2764 },
  },

  // ---------------------------------------------------------------------------
  // 9. Filderstadt — Flughafen-Nähe
  // ---------------------------------------------------------------------------
  {
    slug: 'filderstadt',
    name: 'Filderstadt',
    population: 46000,
    distanceKm: 12,
    region: 'sued',
    description:
      'Filderstadt liegt auf den Fildern südlich von Stuttgart und profitiert von der direkten Nähe zum Flughafen Stuttgart. Die fünf Stadtteile bieten eine Mischung aus ländlichem Charme und modernen Gewerbegebieten. Die Filderebene ist bekannt für den Anbau des Filderkrauts, das sogar eine eigene geschützte Herkunftsbezeichnung trägt.',
    industries: [
      'Logistik',
      'Flughafendienstleistungen',
      'Gewerbe',
      'Landwirtschaft',
      'Einzelhandel',
    ],
    gastroHighlight:
      'Auf den Fildern dreht sich vieles um das berühmte Filderkraut. Beim jährlichen Filderkrautfest wird das traditionelle Gemüse in allen Variationen zelebriert. Dazu bieten Hofläden und Gaststätten regionale Küche mit frischen Produkten direkt vom Feld.',
    neighbors: [
      'stuttgart',
      'esslingen',
      'leinfelden-echterdingen',
      'boeblingen',
    ],
    coordinates: { lat: 48.6573, lng: 9.2206 },
  },

  // ---------------------------------------------------------------------------
  // 10. Leinfelden-Echterdingen — Messe & Business
  // ---------------------------------------------------------------------------
  {
    slug: 'leinfelden-echterdingen',
    name: 'Leinfelden-Echterdingen',
    population: 40000,
    distanceKm: 10,
    region: 'sued',
    description:
      'Leinfelden-Echterdingen ist der Business-Standort auf den Fildern. Die Messe Stuttgart, der Flughafen und zahlreiche internationale Unternehmen wie Lenovo und Lapp prägen die Stadt. Trotz der wirtschaftlichen Dynamik bewahren die Ortsteile ihren dörflichen Charakter mit Fachwerkhäusern und Streuobstwiesen.',
    industries: [
      'Messe & Events',
      'IT & Technologie',
      'Flughafenservices',
      'Beratung',
      'Internationaler Handel',
    ],
    gastroHighlight:
      'Durch die Messe Stuttgart und den Flughafen hat sich eine Business-Gastronomie mit internationalem Flair entwickelt. Hotels und Restaurants bedienen Geschäftsreisende auf hohem Niveau, während in den Ortskernen schwäbische Wirtshäuser Tradition pflegen.',
    neighbors: ['stuttgart', 'filderstadt', 'esslingen', 'sindelfingen'],
    coordinates: { lat: 48.6942, lng: 9.1678 },
  },

  // ---------------------------------------------------------------------------
  // 11. Nürtingen — Alb-Vorland
  // ---------------------------------------------------------------------------
  {
    slug: 'nuertingen',
    name: 'Nürtingen',
    population: 42000,
    distanceKm: 25,
    region: 'sued',
    description:
      'Nürtingen liegt am Neckar im Vorland der Schwäbischen Alb und bietet Unternehmen ein Umfeld mit deutlich weniger Wettbewerb als in der Stuttgarter Innenstadt. Die Hochschule für Wirtschaft und Umwelt bringt junge Fachkräfte in die Stadt. Die historische Altstadt mit Blick auf die Alb verleiht Nürtingen besonderen Charme.',
    industries: [
      'Bildung & Forschung',
      'Handwerk',
      'Mittelstand',
      'Einzelhandel',
      'Gesundheitswesen',
    ],
    gastroHighlight:
      'Nürtingen überrascht mit einer vielfältigen Gastro-Szene für seine Größe. Am Neckarufer laden Biergärten zum Verweilen ein, und die Altstadt beherbergt gemütliche Cafés und Restaurants, die von der Studentenschaft der Hochschule profitieren.',
    neighbors: ['esslingen', 'kirchheim-unter-teck', 'filderstadt'],
    coordinates: { lat: 48.6256, lng: 9.3417 },
  },

  // ---------------------------------------------------------------------------
  // 12. Kirchheim unter Teck — Fachwerkstadt am Albtrauf
  // ---------------------------------------------------------------------------
  {
    slug: 'kirchheim-unter-teck',
    name: 'Kirchheim unter Teck',
    population: 41000,
    distanceKm: 28,
    region: 'ost',
    description:
      'Kirchheim unter Teck liegt malerisch am Fuße der Schwäbischen Alb und begeistert mit einer vollständig erhaltenen Fachwerkaltstadt. Die historische Marktstraße gehört zu den schönsten Einkaufsstraßen der Region. Die Stadt ist Ausgangspunkt für Wanderungen auf die Schwäbische Alb und verbindet Natur mit urbanem Leben.',
    industries: [
      'Einzelhandel',
      'Tourismus',
      'Handwerk',
      'Gesundheitswesen',
      'Landwirtschaft',
    ],
    gastroHighlight:
      'Die Marktstraße in Kirchheim ist gesäumt von Cafés, Eisdielen und Restaurants in historischen Gebäuden. Am Albtrauf bieten Ausflugslokale regionale Spezialitäten mit Panoramablick. Das traditionelle Wollmarktfest ist ein kulinarisches Highlight.',
    neighbors: ['esslingen', 'nuertingen', 'goeppingen'],
    coordinates: { lat: 48.6469, lng: 9.4528 },
  },

  // ---------------------------------------------------------------------------
  // 13. Schorndorf — Geburtsstadt Daimlers
  // ---------------------------------------------------------------------------
  {
    slug: 'schorndorf',
    name: 'Schorndorf',
    population: 40000,
    distanceKm: 26,
    region: 'ost',
    description:
      'Schorndorf ist die Geburtsstadt von Gottlieb Daimler und trägt dieses Erbe mit Stolz. Die liebevoll sanierte Altstadt mit dem Daimler-Geburtshaus und den Manufakturen zieht Besucher an. Schorndorf hat sich als Manufakturstadt einen Namen gemacht — kleine Betriebe fertigen hier hochwertige Produkte von Hand.',
    industries: [
      'Manufaktur & Handwerk',
      'Automobilzulieferer',
      'Einzelhandel',
      'Kulturwirtschaft',
      'Dienstleistungen',
    ],
    gastroHighlight:
      'Die Schorndorfer Manufaktur-Philosophie spiegelt sich auch in der Gastronomie wider. Handwerklich gebrautes Bier, hausgemachte Pasta und kleine Feinkostläden prägen das Bild. Der Wochenmarkt am Marktplatz ist einer der beliebtesten im Rems-Murr-Kreis.',
    neighbors: ['waiblingen', 'backnang', 'goeppingen'],
    coordinates: { lat: 48.8053, lng: 9.5272 },
  },

  // ---------------------------------------------------------------------------
  // 14. Backnang — Lederindustrie & neue Startups
  // ---------------------------------------------------------------------------
  {
    slug: 'backnang',
    name: 'Backnang',
    population: 37000,
    distanceKm: 28,
    region: 'nord',
    description:
      'Backnang blickt auf eine lange Geschichte in der Lederindustrie zurück, die heute einer vielfältigen Wirtschaftsstruktur gewichen ist. In den ehemaligen Fabrikgebäuden haben sich Startups, Coworking-Spaces und kreative Unternehmen angesiedelt. Die Stadt im Murrtal verbindet industrielles Erbe mit Aufbruchstimmung.',
    industries: [
      'Startups & Gründer',
      'Kreativwirtschaft',
      'Technologie',
      'Handwerk',
      'Dienstleistungen',
    ],
    gastroHighlight:
      'In den umgebauten Fabrikhallen der ehemaligen Lederindustrie entstehen neue gastronomische Konzepte. Backnang überrascht mit hippen Cafés und Pop-up-Restaurants neben traditionellen schwäbischen Gasthäusern im historischen Stadtkern.',
    neighbors: ['ludwigsburg', 'waiblingen', 'schorndorf'],
    coordinates: { lat: 48.9474, lng: 9.4319 },
  },

  // ---------------------------------------------------------------------------
  // 15. Göppingen — Stauferstadt & Maschinenbau
  // ---------------------------------------------------------------------------
  {
    slug: 'goeppingen',
    name: 'Göppingen',
    population: 58000,
    distanceKm: 38,
    region: 'ost',
    description:
      'Göppingen ist die Kreisstadt des Landkreises Göppingen und trägt den Beinamen Stauferstadt, da die Staufer-Dynastie hier ihre Wurzeln hat. Die Stadt ist ein bedeutender Maschinenbau-Standort mit Unternehmen wie Schuler und TeamViewer. Der Hohenstaufen, einer der drei Kaiserberge, thront über der Stadt und ist Wahrzeichen der Region.',
    industries: [
      'Maschinenbau',
      'Technologie',
      'Automobilzulieferer',
      'Gesundheitswesen',
      'Logistik',
    ],
    gastroHighlight:
      'Göppingen verbindet staufische Tradition mit moderner Gastronomie. In der Fußgängerzone und am Schlossplatz finden sich zahlreiche Restaurants und Cafés. Die Ausflugsgastronomie auf dem Hohenstaufen bietet schwäbische Gerichte mit einem der schönsten Panoramablicke der Region.',
    neighbors: ['kirchheim-unter-teck', 'schorndorf'],
    coordinates: { lat: 48.7025, lng: 9.6528 },
  },
];

// =============================================================================
// Helper: Stadt nach Slug finden
// =============================================================================

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug);
}

// =============================================================================
// Helper: Alle Stadt-Slugs
// =============================================================================

export function getAllCitySlugs(): string[] {
  return cities.map((city) => city.slug);
}
