# Uurwerk - marketing website

Nederlandstalige SEO- en GEO-geoptimaliseerde website voor de iOS-app **Uurwerk - Uren Registratie**.
Domein: [urenregistreren.com](https://urenregistreren.com).
App Store: <https://apps.apple.com/app/id6781654951>.

## Stack

- [Astro](https://astro.build) (statische output, kleine scripts voor het mobiele menu, de rekenhulpen en conversie-events)
- Ingebouwde beeldoptimalisatie via `astro:assets` (WebP, responsive `srcset`)
- `@astrojs/sitemap` voor `sitemap-index.xml`
- Geen frameworks, geen webfonts (systeemfontstack), CSS wordt inline gebouwd

## Commando's

| Commando | Actie |
| --- | --- |
| `npm install` | Dependencies installeren |
| `npm run dev -- --background` | Dev-server op `http://localhost:4321` in de achtergrond |
| `npm run astro -- dev status` | Status van de achtergrondserver |
| `npm run astro -- dev logs` | Logs van de achtergrondserver |
| `npm run astro -- dev stop` | Achtergrondserver stoppen |
| `npm test` | Rekenregels van de urencalculator, urencriteriumcalculator en rekentools (decimalen, uurtarief, werkdagen en feestdagen), sitemap-lastmod, llms-full.txt en de bronnen en het ItemList-schema van de app-vergelijking controleren |
| `npm run build` | Productie-build naar `./dist/` |
| `npm run preview` | Build lokaal bekijken |

## Structuur

```text
src/
  assets/            App-icoon en App Store-screenshots (bron, hoge resolutie)
  components/        Navigatie, CTA's, FAQ, prijstabel, factuurstappen, rekenhulpen
  layouts/           Base.astro (SEO/head), Guide.astro (gidspagina's), Tool.astro (rekentoolpagina's)
  lib/site.ts        Sitegegevens, navigatie, gidsenlijst en rekentools
  lib/*.mjs          Rekenregels: work-hours (urencalculator), hours (urencriterium), rekentools (decimalen, uurtarief, werkdagen)
  lib/schema.ts      JSON-LD helpers (SoftwareApplication, Article, FAQPage, BreadcrumbList)
  pages/             index + 16 gidsen + 5 rekentools + over/contact/privacy/voorwaarden + 404 + llms.txt
  styles/global.css  Design tokens en basisstijlen
public/              favicons, og-default.png, robots.txt en downloads
scripts/             Downloads genereren, rekenregels testen, sitemap-lastmod en llms-full.txt (seo-build.mjs)
docs/                SEO-plan, bronnen, meetplan en distributievoorbereiding
app.md               App Store-analyse (bron voor alle feitelijke claims)
```

## Inhoud en claims

- Alle feitelijke uitspraken over de app komen uit `app.md` (App Store-vermelding).
- De app-vergelijking op `/urenregistratie-app/` staat in `src/lib/app-comparison.mjs`. Elk feit over een andere app komt van de officiële website of App Store-pagina van die app, met controledatum; geen cijfers, sterren of ranglijst.
- Geen verzonnen reviews, aantallen, prijzen of functies.
- Belastinginformatie is uitleg, geen advies, en verwijst naar Belastingdienst/KVK.
- Kilometerregistratie wordt bewust niet genoemd (app ondersteunt dit niet).

## Downloads en meting

De Excel- en PDF-bestanden zijn statische bestanden in `public/downloads/`. Generatie en controle staan in [docs/downloads.md](docs/downloads.md).

De site verstuurt lokale DOM-events voor App Store-klikken, downloadklikken en afgeronde berekeningen. Er is nog geen analyticsdienst aangesloten: deze events worden dus niet duurzaam gemeten. Zie [docs/seo-meting-en-uitvoering.md](docs/seo-meting-en-uitvoering.md) voor aansluiting, nulmeting en controles na publicatie.

## Deploy

Statische site: de map `dist/` kan naar elke host (Vercel, Netlify, Cloudflare Pages).
Het domein `urenregistreren.com` staat geconfigureerd in `astro.config.mjs` (`site`) en `src/lib/site.ts` (`SITE.url`) en wordt gebruikt voor canonicals, Open Graph, JSON-LD, sitemap en robots.txt.

## SEO-uitbreiding september 2026

Zoekwoorddata, nulmeting en paginakeuzes staan in [het onderzoek van 19 september](docs/seo-geo-2026-09-19.md). `/urenregistratie/` is het centrale gidsenoverzicht. `/urencriterium/` blijft canoniek; `/urencriterium-zzp/` verwijst daarheen. Vercel handelt de permanente HTTP-redirect af via `vercel.json`; op andere statische hosts moet die redirect apart worden ingericht (Astro bouwt een noindex meta-refresh als fallback).

Pro-prijzen staan centraal in `src/lib/site.ts`, bevestigd door de maker. Houd zichtbare antwoorden en JSON-LD gelijk bij prijswijzigingen.

## Technische SEO

- Vercel stuurt URL's zonder slash met een 308 door naar de versie met slash (`trailingSlash` in `vercel.json`); bestanden met een extensie houden hun URL.
- De sitemap krijgt per pagina een `lastmod` uit de `dateModified` in de paginabron. Pagina's zonder zo'n datum staan in `UNDATED_PAGES` in `scripts/seo-build.mjs`; pas die datum aan als zo'n pagina inhoudelijk verandert.
- Na de build schrijft `scripts/seo-build.mjs` `/llms-full.txt` met de volledige tekst van alle pagina's; `/llms.txt` blijft de korte index. In `astro dev` bestaat `/llms-full.txt` niet.
- De 404-pagina heeft geen canonical en staat op noindex.
