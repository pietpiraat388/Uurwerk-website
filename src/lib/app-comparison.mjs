// Every competitor fact below was read on the app's own website or its App Store page on CHECKED.
// Change a fact only after reading its source again, and move CHECKED with it.
// No ratings, scores or rankings: the list order is Uurwerk first (this site's own app), then alphabetical.

export const CHECKED = '2026-12-21';
export const CHECKED_LABEL = '21 december 2026';

/**
 * @typedef {{ label: string, url: string }} Source
 * @typedef {{
 *   id: string, name: string, url: string, kind: string,
 *   platform: string, free: string, price: string, invoicing: string, teams: string, dutch: string,
 *   summary: string, strengths: string[], watch: string[], fitsWhen: string, sources: Source[],
 * }} ComparedApp
 */

/** @type {ComparedApp[]} */
export const COMPARED_APPS = [
  {
    id: 'uurwerk',
    name: 'Uurwerk',
    url: 'https://urenregistreren.com/',
    kind: 'Urenregistratie-app voor iPhone en iPad',
    platform: 'iPhone en iPad',
    free: 'Ja: uren, klanten, projecten en conceptfacturen',
    price: 'Pro € 6,99 per maand of € 59,99 per jaar',
    invoicing: 'Ja; versturen vanuit de app met Pro',
    teams: 'Nee, één gebruiker',
    dutch: 'Ja',
    summary:
      'Uurwerk is de app van deze website. Je registreert uren met een timer of handmatig, koppelt ze aan klanten en projecten met een eigen tarief en zet openstaande uren om in een factuur met btw.',
    strengths: [
      'Gratis voor urenregistratie, klanten, projecten en conceptfacturen, zonder proefperiode.',
      'Nederlandstalig en gemaakt voor zelfstandigen die per uur factureren.',
      'Uren synchroniseren tussen je eigen iPhone en iPad via iCloud.',
    ],
    watch: [
      'Alleen voor iPhone en iPad: er is geen Android-app en geen webversie in de browser.',
      'Geen teams: geen medewerkersaccounts en geen goedkeuring van uren.',
      'Geen boekhouding: geen bankkoppeling en geen btw-aangifte.',
      'Facturen versturen vanuit de app kan alleen met Pro.',
    ],
    fitsWhen: 'Je werkt alleen, hebt een iPhone of iPad en wilt van je uren een factuur maken.',
    sources: [
      { label: 'Uurwerk in de App Store', url: 'https://apps.apple.com/nl/app/uurwerk-uren-registratie/id6781654951' },
      { label: 'Wat gratis is en wat Pro kost', url: '/urenregistratie-app-gratis/' },
    ],
  },
  {
    id: 'atwork',
    name: 'atWork',
    url: 'https://apps.apple.com/nl/app/atwork-urenregistratie/id857189697',
    kind: 'Urenregistratie-app voor Apple-apparaten',
    platform: 'iPhone, iPad, Mac en Apple Watch',
    free: 'Gratis download met in-app aankopen',
    price: 'atWork Plus € 14,99 eenmalig',
    invoicing: 'Niet vermeld; urenstaten als PDF, Excel of CSV',
    teams: 'Niet vermeld',
    dutch: 'Ja',
    summary:
      'atWork is een app voor urenregistratie en urenstaten op Apple-apparaten. De maker kiest voor eenmalige aankopen in plaats van een abonnement.',
    strengths: [
      'Eenmalige aankopen, zoals atWork Plus voor € 14,99, in plaats van een abonnement.',
      'Werkt op iPhone, iPad, Mac en Apple Watch.',
      'Urenstaten exporteren als PDF, Excel of CSV.',
    ],
    watch: [
      'De App Store-pagina noemt geen facturen maken en geen teamfuncties.',
      'Er staat geen Android- of webversie bij; wij vonden geen Android-app van deze maker.',
      'De App Store-pagina zegt niet welke functies zonder aankoop werken.',
    ],
    fitsWhen: 'Je wilt alleen uren en urenstaten bijhouden op Apple-apparaten en liever eenmalig betalen.',
    sources: [
      { label: 'atWork in de App Store', url: 'https://apps.apple.com/nl/app/atwork-urenregistratie/id857189697' },
    ],
  },
  {
    id: 'clockify',
    name: 'Clockify',
    url: 'https://clockify.me/',
    kind: 'Tijdregistratie voor freelancers en teams',
    platform: 'Browser, iPhone, Android, Windows, Mac en Linux',
    free: 'Ja, tot 5 gebruikers, zonder facturen',
    price: 'Standard $ 5,49 per gebruiker per maand bij jaarbetaling',
    invoicing: 'Vanaf Standard',
    teams: 'Ja; goedkeuring van uren vanaf Standard',
    dutch: 'Nee',
    summary:
      'Clockify is een tijdregistratiedienst met een timer in de browser, op de computer en op de telefoon. Facturen en goedkeuring van uren zitten in het betaalde Standard-abonnement.',
    strengths: [
      'Gratis plan voor maximaal 5 gebruikers met timer, urenstaat en rapporten.',
      'Werkt op veel apparaten, ook in de browser en op Android, Windows, Mac en Linux.',
      'Facturen van uren en onkosten als PDF vanaf Standard ($ 6,99 bij maandbetaling).',
    ],
    watch: [
      'De website en de app zijn er niet in het Nederlands.',
      'Prijzen staan op de prijspagina in dollars per gebruiker; de pagina past de valuta aan je regio aan.',
    ],
    fitsWhen: 'Je werkt met een klein team of op Android en Windows en Engels is geen bezwaar.',
    sources: [
      { label: 'Clockify prijzen', url: 'https://clockify.me/pricing' },
      { label: 'Clockify apps', url: 'https://clockify.me/apps' },
    ],
  },
  {
    id: 'gekko',
    name: 'Gekko',
    url: 'https://getgekko.com/nl/',
    kind: 'Administratie, facturen en uren',
    platform: 'Browser, iPhone en Android',
    free: 'Ja: Basic met facturen en uren, 1 gebruiker',
    price: 'Premium € 12 per maand',
    invoicing: 'Ja, ook in Basic',
    teams: 'Met Premium, € 6 per extra gebruiker',
    dutch: 'Ja',
    summary:
      'Gekko is een Nederlands administratieprogramma met facturen, onkosten, ritten en uren. Het gratis Basic-account blijft gratis; Premium voegt extra functies en meer gebruikers toe.',
    strengths: [
      'Gratis Basic-account met onbeperkt facturen versturen en uren bijhouden, ook in de mobiele app.',
      'Timer of handmatige invoer, en uren toevoegen aan een factuur.',
      'Aparte apps voor uren, bonnen, ritten en facturen.',
    ],
    watch: [
      'Basic is voor 1 gebruiker; meer gebruikers kan met Premium voor € 6 per extra gebruiker.',
      'Urenrapportages aan facturen toevoegen en koppeling met je agenda zitten alleen in Premium.',
      'De prijspagina vermeldt niet of de € 12 inclusief of exclusief btw is.',
    ],
    fitsWhen: 'Je wilt gratis uren én facturen in één Nederlands programma, ook op Android of in de browser.',
    sources: [
      { label: 'Gekko prijzen', url: 'https://getgekko.com/nl/prijzen/' },
      { label: 'Gekko urenregistratie', url: 'https://getgekko.com/nl/urenregistratie/' },
      { label: 'Gekko Uren-app', url: 'https://getgekko.com/nl/tijdregistratie-app/' },
    ],
  },
  {
    id: 'jortt',
    name: 'Jortt',
    url: 'https://www.jortt.nl/',
    kind: 'Facturen, uren en boekhouding',
    platform: 'Browser, iPhone, iPad en Android',
    free: 'Ja: Starter met uren, projecten en facturen',
    price: 'ZZP € 21,95 per maand excl. btw',
    invoicing: 'Ja, ook in Starter',
    teams: 'Ja, medewerkers schrijven uren op projecten',
    dutch: 'Ja',
    summary:
      'Jortt is een Nederlands boekhoudprogramma. Het gratis Starter-pakket bevat uren, projecten, facturen en offertes; boekhouding zit in de betaalde pakketten.',
    strengths: [
      'Starter is gratis, zonder proefperiode en zonder tijdslimiet, met onbeperkt uren en projecten.',
      'Declarabele uren komen als regels op een factuur, met het uurtarief van het project.',
      'Werkt in de browser en als app op iPhone, iPad en Android, met een timer in de app.',
    ],
    watch: [
      'Starter heeft geen boekhouding: bonnen, bank, btw-aangifte en rapporten komen erbij vanaf jortt ZZP.',
      'jortt ZZP kost € 21,95 per maand excl. btw, of € 19,95 per maand bij een jaarabonnement.',
      'De timer loopt op je telefoon en is niet zichtbaar in de browser zolang hij loopt.',
    ],
    fitsWhen: 'Je wilt gratis uren en facturen, en later misschien je boekhouding in hetzelfde pakket.',
    sources: [
      { label: 'Jortt prijzen', url: 'https://www.jortt.nl/prijs/' },
      { label: 'Jortt urenregistratie', url: 'https://www.jortt.nl/urenregistratie/' },
      { label: 'Jortt app', url: 'https://www.jortt.nl/boekhoud-app/' },
    ],
  },
  {
    id: 'moneybird',
    name: 'Moneybird',
    url: 'https://www.moneybird.nl/',
    kind: 'Boekhouding met urenregistratie',
    platform: 'Computer, iPhone en Android',
    free: 'Nee, 60 dagen gratis proberen',
    price: 'Start € 15 per maand',
    invoicing: 'Ja, uren naar factuur',
    teams: 'Vanaf Groei (€ 29, 5 gebruikers)',
    dutch: 'Ja',
    summary:
      'Moneybird is een Nederlands boekhoudprogramma waarin urenregistratie zonder extra kosten zit. Je zet gewerkte uren met één knop om naar een factuur.',
    strengths: [
      'Urenregistratie zit in alle pakketten; vanaf Start registreer je onbeperkt uren.',
      'Uren gaan met één knop naar een factuur; declarabele en niet-declarabele uren blijven gescheiden.',
      'Boekhouding en btw-aangifte in hetzelfde pakket, met een app en timer voor iPhone en Android.',
    ],
    watch: [
      'Geen gratis pakket: na 60 dagen proefperiode betaal je.',
      'Compact (€ 3 per maand) heeft maximaal 20 urenregels en 1 verkoopfactuur per maand.',
      'Start en Compact zijn voor 1 gebruiker; Groei heeft 5 gebruikers.',
      'De prijspagina vermeldt niet of de prijzen inclusief of exclusief btw zijn.',
    ],
    fitsWhen: 'Je wilt uren, facturen en je volledige boekhouding in één Nederlands pakket.',
    sources: [
      { label: 'Moneybird prijzen', url: 'https://www.moneybird.nl/prijzen/' },
      { label: 'Moneybird urenregistratie', url: 'https://www.moneybird.nl/urenregistratie/' },
      { label: 'Moneybird app', url: 'https://www.moneybird.nl/functies/mobiele-app/' },
    ],
  },
  {
    id: 'toggl-track',
    name: 'Toggl Track',
    url: 'https://toggl.com/track/',
    kind: 'Tijdregistratie voor freelancers en teams',
    platform: 'Browser, iPhone, iPad, Android, Windows en Mac',
    free: 'Ja, tot 3 gebruikers',
    price: 'Starter $ 9 per gebruiker per maand bij jaarbetaling',
    invoicing: 'PDF-factuur van uren',
    teams: 'Ja',
    dutch: 'Nee',
    summary:
      'Toggl Track is een tijdregistratiedienst met timers op de computer, in de browser en op de telefoon. De prijspagina heet inmiddels Toggl en combineert tijdregistratie met planning.',
    strengths: [
      'Gratis plan voor maximaal 3 gebruikers.',
      'Maakt een PDF-factuur van geregistreerde uren; vanaf Starter rekent Toggl het bedrag uit met je tarieven.',
      'Apps voor Windows, Mac, iPhone, iPad en Android, plus een webapp en browserextensies.',
    ],
    watch: [
      'De app is niet in het Nederlands; de App Store noemt geen Nederlandse taal.',
      'In het gratis plan vul je het factuurbedrag zelf in.',
      'Prijzen staan in dollars per gebruiker; bij maandbetaling is het duurder dan bij jaarbetaling.',
    ],
    fitsWhen: 'Je wilt een uitgebreide timer op al je apparaten en werkt in het Engels, alleen of met een team.',
    sources: [
      { label: 'Toggl prijzen', url: 'https://toggl.com/track/pricing/' },
      { label: 'Toggl in de App Store', url: 'https://apps.apple.com/nl/app/id6746402581' },
    ],
  },
];

/** ItemList for the compared apps; names and links only, no ratings or rank claims. */
export function comparisonItemListSchema(pageUrl, apps = COMPARED_APPS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${pageUrl}#vergelijking`,
    name: `${apps.length} urenregistratie-apps voor zzp’ers vergeleken`,
    itemListOrder: 'https://schema.org/ItemListUnordered',
    numberOfItems: apps.length,
    itemListElement: apps.map((app, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: app.name,
      url: `${pageUrl}#${app.id}`,
    })),
  };
}
