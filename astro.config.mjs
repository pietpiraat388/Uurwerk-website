// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { downloadFiles } from './scripts/download-files.mjs';
import { llmsFull, pageLastmod } from './scripts/seo-build.mjs';

const SITE_URL = 'https://urenregistreren.com';

// Oude URL's die doorverwijzen; ze horen niet in de sitemap.
const REDIRECTED = ['/urencriterium-zzp/', '/uren-bijhouden-zonder-excel/'];

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !REDIRECTED.some((path) => page.endsWith(path)),
      serialize: (item) => {
        const lastmod = pageLastmod(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    llmsFull({
      siteUrl: SITE_URL,
      title: 'Uurwerk - Uren Registratie: volledige inhoud van urenregistreren.com',
      intro:
        'Volledige tekst van de pagina’s op urenregistreren.com, de officiële website van Uurwerk (urenregistratie-app voor iPhone en iPad). Een korte index staat in ' +
        `${SITE_URL}/llms.txt. Voorbeelden bevatten fictieve gegevens; fiscale uitleg is geen advies.`,
      order: [
        '/',
        '/urenregistratie/',
        '/urenregistratie-zzp/',
        '/urenregistratie-app/',
        '/urenregistratie-app-gratis/',
        '/online-urenregistratie/',
        '/urenstaat-maken/',
        '/uren-berekenen/',
        '/tijd-optellen/',
        '/uren-naar-decimalen/',
        '/uurtarief-berekenen/',
        '/werkdagen-2027/',
        '/urencriterium/',
      ],
      exclude: ['/404/', ...REDIRECTED],
    }),
  ],
  redirects: {
    '/urencriterium-zzp/': '/urencriterium/',
    '/uren-bijhouden-zonder-excel/': '/urenregistratie-excel/',
  },
  vite: { plugins: [downloadFiles()] },
  build: {
    inlineStylesheets: 'always',
  },
});
