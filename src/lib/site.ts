export const SITE = {
  name: 'Uurwerk',
  fullName: 'Uurwerk - Uren Registratie',
  url: 'https://urenregistreren.com',
  appStoreUrl: 'https://apps.apple.com/app/id6781654951',
  developer: 'Patrick van der Ploeg',
  publisher: 'Parivee',
  supportEmail: 'info@vejoapps.com',
  developerUrl: 'https://www.vejoapps.com',
  privacyUrl: 'https://urenregistreren.com/privacy/',
  termsUrl: 'https://urenregistreren.com/voorwaarden/',
  appleEulaUrl: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
  legalUpdated: '12 november 2026',
  minimumIOS: '18.6',
  factsChecked: '2026-12-21',
  locale: 'nl_NL',
  description:
    "Uurwerk is een eenvoudige urenregistratie app voor zzp'ers, freelancers en kleine ondernemers. Registreer uren met timer of handmatig, beheer klanten en projecten en maak facturen van je uren.",
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Urenregistratie', href: '/urenregistratie/' },
  { label: 'Functies', href: '/#functies' },
  { label: 'Urenstaat', href: '/urenstaat-maken/' },
  { label: 'Uren berekenen', href: '/uren-berekenen/' },
  { label: 'Gidsen', href: '/#gidsen' },
  { label: 'Gratis & Pro', href: '/urenregistratie-app-gratis/' },
];

export interface Guide {
  slug: string;
  title: string;
  navTitle: string;
  description: string;
  hook: string;
}

export const GUIDES: Guide[] = [
  {
    slug: 'urenregistratie',
    title: 'Urenregistratie: wat het is en welke aanpak bij je past',
    navTitle: 'Urenregistratie',
    description: 'Wat is urenregistratie en welke aanpak past bij jou? Een korte keuzehulp met per situatie één gids.',
    hook: 'Begin hier: kies je werkwijze en vind de juiste gids.',
  },
  {
    slug: 'urenregistratie-software',
    title: 'Urenregistratie software kiezen: functies en kosten',
    navTitle: 'Urenregistratie software',
    description: 'Vergelijk een spreadsheet, urenapp en uitgebreider softwarepakket op invoer, facturen, teamgebruik en kosten.',
    hook: 'Vergelijk functies en kosten voor zelfstandig werk of een team.',
  },
  {
    slug: 'uren-bijhouden',
    title: 'Uren bijhouden: stappenplan en voorbeeld urenregistratie',
    navTitle: 'Uren bijhouden',
    description: 'Houd je gewerkte uren dagelijks bij met een timer of handmatig. Met een voorbeeld urenregistratie en uitleg over pauzes, overuren en uren per project.',
    hook: 'Een vaste routine voor je werkuren, pauzes, overuren en weekcontrole.',
  },
  {
    slug: 'urenregistratie-excel',
    title: 'Urenregistratie in Excel: zelf maken met formules',
    navTitle: 'Urenregistratie Excel',
    description: 'Bouw je eigen urenregistratie in Excel: kolommen, formules voor werkuren, pauzes, overuren en totalen per klant, met een ingevulde voorbeeldweek en gratis template.',
    hook: 'Download een template, bouw je eigen urenlijst en controleer de formules.',
  },
  {
    slug: 'urenregistratie-personeel',
    title: 'Urenregistratie werknemers: werkwijze en eisen',
    navTitle: 'Urenregistratie personeel',
    description: 'Richt urenregistratie voor werknemers in: werk- en rusttijden, controle en tijdregistratie voor personeel. Met voorbeeld en officiële bronnen.',
    hook: 'Wat je voor werknemers vastlegt en welke teamfuncties je nodig hebt.',
  },
  {
    slug: 'tijdregistratie',
    title: 'Tijdregistratie per taak en project: voorbeeld en nacalculatie',
    navTitle: 'Tijdregistratie',
    description: 'Ontdek waar je werktijd naartoe gaat. Met een voorbeeld van projectnacalculatie en het vergelijken van begrote en bestede tijd.',
    hook: 'Gebruik je geregistreerde tijd om projecten beter te begroten.',
  },
  {
    slug: 'tijdschrijven',
    title: 'Tijdschrijven: wat het is en hoe je uren schrijft',
    navTitle: 'Tijdschrijven',
    description: 'Tijdschrijven uitgelegd: uren schrijven per klant en project, declarabele uren, declarabiliteit berekenen en afronden. Met een voorbeeld van een werkdag.',
    hook: 'Uren schrijven per klant, declarabiliteit berekenen en afronden per eenheid.',
  },
  {
    slug: 'uren-factureren',
    title: 'Uren factureren: voorbeeldfactuur en stappenplan',
    navTitle: 'Uren factureren',
    description: 'Maak van gewerkte uren een factuur. Met een voorbeeld van een urenfactuur, rekenvoorbeeld, controlelijst en de stappen in Uurwerk voor iPhone.',
    hook: 'Bekijk een voorbeeldfactuur met uren en loop de controle stap voor stap door.',
  },
  {
    slug: 'urenregistratie-app',
    title: 'Beste urenregistratie-apps voor zzp’ers in 2027: 7 vergeleken',
    navTitle: 'Urenregistratie-apps vergeleken',
    description:
      'Uurwerk, Jortt, Moneybird, Gekko, Toggl Track, Clockify en atWork vergeleken op platform, gratis plan, prijs, facturen, teams en Nederlands, met bron en controledatum per app.',
    hook: 'Zeven apps naast elkaar: platform, gratis plan, prijs, facturen en teams.',
  },
  {
    slug: 'urenregistratie-zzp',
    title: 'Urenregistratie voor zzp’ers: voorbeeld, regels en aanpak',
    navTitle: 'Urenregistratie zzp',
    description:
      'Hoe houd je als zzp’er je uren bij? Met een voorbeeldweek, uitleg over verplichting en urenverantwoording richting opdrachtgever en Belastingdienst, en de keuze tussen app, Excel en software.',
    hook: 'Voorbeeldweek, regels en de keuze tussen app en Excel voor zelfstandigen.',
  },
  {
    slug: 'urencriterium',
    title: 'Urencriterium zzp: 1.225 uur en je onderbouwing',
    navTitle: 'Urencriterium zzp',
    description:
      'Welke uren tellen mee voor het urencriterium van 1.225 uur en hoe toon je ze aan? Uitleg met verwijzing naar de Belastingdienst.',
    hook: 'Welke uren tellen mee voor de 1.225 uur en hoe toon je dat aan?',
  },
  {
    slug: 'urenregistratie-belastingdienst',
    title: 'Urenregistratie voor de Belastingdienst',
    navTitle: 'Urenregistratie Belastingdienst',
    description:
      'Wat verwacht de Belastingdienst van je urenregistratie als ondernemer? Wat leg je vast, hoe lang bewaar je het en hoe pak je het praktisch aan?',
    hook: 'Wat leg je vast en hoe lang bewaar je je administratie?',
  },
  {
    slug: 'urenregistratie-bouw',
    title: 'Urenregistratie in de bouw',
    navTitle: 'Urenregistratie bouw',
    description:
      'Uren bijhouden als zzp’er in de bouw: per klus, per opdrachtgever en klaar voor facturatie. Praktische tips voor op de bouwplaats.',
    hook: 'Uren per klus en opdrachtgever bijhouden, direct vanaf de bouwplaats.',
  },
  {
    slug: 'online-urenregistratie',
    title: 'Online urenregistratie: zo werkt online tijdschrijven',
    navTitle: 'Online urenregistratie',
    description:
      'Wat is online urenregistratie en hoe werkt online tijdschrijven? Uitleg over digitale urenregistratie, online tijdregistratie en digitale urenbriefjes.',
    hook: 'Digitale urenregistratie en online tijdschrijven tegenover papier en Excel.',
  },
  {
    slug: 'urenstaat-maken',
    title: 'Urenstaat: gratis sjabloon in Excel en PDF + voorbeeld',
    navTitle: 'Urenstaat maken',
    description:
      'Maak een urenstaat met een ingevuld voorbeeld en gratis Excel- en PDF-sjablonen. Ook te gebruiken als urenlijst, urenbriefje of weekstaat.',
    hook: 'Download een gratis urenstaat of urenlijst in Excel of PDF en bekijk het voorbeeld.',
  },
  {
    slug: 'urenregistratie-app-gratis',
    title: 'Gratis urenregistratie app voor zzp’ers: wat is echt gratis?',
    navTitle: 'Gratis urenregistratie app',
    description:
      'Welke gratis urenregistratie is echt gratis? Vergelijk een app, Excel-template en proefperiode. In Uurwerk zijn uren, klanten, projecten en conceptfacturen gratis.',
    hook: 'Wat gratis echt betekent, en wat je in Uurwerk zonder betalen gebruikt.',
  },
];

export const RELATED_GUIDES: Record<string, string[]> = {
  'urenregistratie': ['urenregistratie-zzp', 'urenregistratie-app', 'online-urenregistratie', 'urenregistratie-excel', 'urencriterium'],
  'urenregistratie-software': ['urenregistratie-app', 'urenregistratie-app-gratis', 'online-urenregistratie', 'urenregistratie-personeel'],
  'uren-bijhouden': ['urenregistratie-zzp', 'online-urenregistratie', 'urenregistratie-excel', 'tijdschrijven'],
  'urenregistratie-excel': ['urenstaat-maken', 'uren-bijhouden', 'online-urenregistratie', 'urenregistratie-app'],
  'urenregistratie-personeel': ['online-urenregistratie', 'urenregistratie-software', 'tijdregistratie', 'urenregistratie-bouw'],
  'tijdregistratie': ['tijdschrijven', 'online-urenregistratie', 'uren-bijhouden', 'urenregistratie-software'],
  'tijdschrijven': ['tijdregistratie', 'online-urenregistratie', 'uren-factureren', 'urenregistratie-app'],
  'urenstaat-maken': ['uren-factureren', 'urenregistratie-excel', 'uren-bijhouden', 'urenregistratie-zzp'],
  'uren-factureren': ['urenstaat-maken', 'tijdschrijven', 'urenregistratie-app-gratis', 'urenregistratie-app'],
  'urenregistratie-app': ['urenregistratie-app-gratis', 'online-urenregistratie', 'uren-factureren', 'urenregistratie-software'],
  'urenregistratie-app-gratis': ['urenregistratie-app', 'uren-factureren', 'urenregistratie-excel'],
  'urenregistratie-zzp': ['urencriterium', 'urenstaat-maken', 'uren-factureren', 'urenregistratie-bouw'],
  'urencriterium': ['urenregistratie-belastingdienst', 'urenregistratie-zzp', 'urenstaat-maken'],
  'urenregistratie-belastingdienst': ['urencriterium', 'urenregistratie-zzp', 'urenstaat-maken'],
  'urenregistratie-bouw': ['urenstaat-maken', 'uren-factureren', 'urenregistratie-zzp'],
  'online-urenregistratie': ['tijdschrijven', 'urenregistratie-app-gratis', 'urenregistratie-software', 'tijdregistratie'],
};

/** De gratis rekentools: één pagina per rekenvraag. Volgorde = volgorde in menu's. */
export const CALCULATORS = [
  { label: 'Uren berekenen', href: '/uren-berekenen/' },
  { label: 'Tijd optellen', href: '/tijd-optellen/' },
  { label: 'Uren naar decimalen', href: '/uren-naar-decimalen/' },
  { label: 'Uurtarief berekenen', href: '/uurtarief-berekenen/' },
  { label: 'Werkdagen 2027', href: '/werkdagen-2027/' },
] as const;

export const TOOLS = [
  {
    title: 'Uren berekenen: gratis urencalculator',
    href: '/uren-berekenen/',
    description: 'Bereken gewerkte uren met begin- en eindtijd en pauze, tel een week op (ook nachtdiensten) en zie uren:minuten, decimalen, overuren en bruto bedrag. Ook tijd optellen en aftrekken.',
  },
  {
    title: 'Tijd optellen: uren en minuten bij elkaar optellen',
    href: '/tijd-optellen/',
    description: 'Tel uren en minuten bij elkaar op of trek ze af, met het totaal in uren:minuten, decimale uren en minuten.',
  },
  {
    title: 'Uren naar decimalen omrekenen',
    href: '/uren-naar-decimalen/',
    description: 'Reken uren en minuten om naar decimale uren en terug, met een omrekentabel van minuten naar decimalen.',
  },
  {
    title: 'Uurtarief berekenen voor zzp’ers',
    href: '/uurtarief-berekenen/',
    description: 'Bereken je minimale uurtarief uit gewenst inkomen, kosten en declarabele uren, en zie of je werkweek boven 1.225 uur uitkomt.',
  },
  {
    title: 'Werkdagen 2027: per maand en per jaar',
    href: '/werkdagen-2027/',
    description: 'Hoeveel werkdagen en werkuren heeft 2027 per maand en per jaar, en hoeveel declarabele uren houd je als zzp’er over?',
  },
  {
    title: 'Urencriterium berekenen',
    href: '/urencriterium/#rekenhulp',
    description: 'Bereken hoeveel uur per week je nog nodig hebt om op 1.225 uur uit te komen.',
  },
  {
    title: 'Gratis urenstaat in Excel en PDF',
    href: '/urenstaat-maken/#downloads',
    description: 'Leeg sjabloon, ingevuld voorbeeld en een printbare urenlijst, zonder account.',
  },
] as const;

export const PRODUCT_FEATURES = [
  { label: 'Timer en handmatige ureninvoer', free: true },
  { label: 'Klanten, projecten en tarieven', free: true },
  { label: 'Urenoverzichten per periode', free: true },
  { label: 'Conceptfacturen maken', free: true },
  { label: 'Facturen versturen vanuit de app', free: false },
] as const;

// Prijzen en betaalperioden bevestigd door de maker op 19 september 2026.
export const PRO_PRICING = {
  monthly: 6.99,
  yearly: 59.99,
  monthlyLabel: '€ 6,99',
  yearlyLabel: '€ 59,99',
  yearlyMonthlyLabel: '€ 5',
  yearlySavingPercent: 28,
  checked: '2026-09-19',
} as const;

export const PRO_PRICE_ANSWER = `Uurwerk Pro kost ${PRO_PRICING.monthlyLabel} per maand of ${PRO_PRICING.yearlyLabel} per jaar. Het jaarabonnement komt neer op ongeveer ${PRO_PRICING.yearlyMonthlyLabel} per maand en is ${PRO_PRICING.yearlySavingPercent}% goedkoper dan twaalf maandbetalingen. Je betaalt het jaarbedrag in één keer. Urenregistratie, klanten, projecten en conceptfacturen zijn gratis; Pro is nodig om facturen te versturen.`;

export function guideUrl(slug: string): string {
  return `/${slug}/`;
}
