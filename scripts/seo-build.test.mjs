// Intent: the sitemap carries each page's own last-changed date, and /llms-full.txt carries the
// readable page text (SEO plan, december 2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { mainToText, pageLastmod } from './seo-build.mjs';

function pagesDir(files) {
  const dir = mkdtempSync(join(tmpdir(), 'pages-'));
  for (const [name, source] of Object.entries(files)) writeFileSync(join(dir, name), source);
  return dir;
}

test('lastmod comes from the dateModified a guide passes to its layout', () => {
  const dir = pagesDir({
    'urenstaat-maken.astro': '<Guide\n  slug="urenstaat-maken"\n  dateModified="2026-12-21"\n  answer="..."\n>',
  });
  assert.equal(pageLastmod('/urenstaat-maken/', dir), '2026-12-21');
});

test('lastmod also reads a dateModified constant in the page frontmatter', () => {
  const dir = pagesDir({ 'uren-berekenen.astro': "---\nconst dateModified = '2026-12-05';\n---" });
  assert.equal(pageLastmod('/uren-berekenen/', dir), '2026-12-05');
});

test('a page without a date and without a listed date gets no lastmod', () => {
  const dir = pagesDir({ 'nieuw.astro': '<Page title="Nieuw" />' });
  assert.equal(pageLastmod('/nieuw/', dir), undefined);
  assert.equal(pageLastmod('/bestaat-niet/', dir), undefined);
});

test('page text keeps headings, table rows and absolute links, and drops calculators', () => {
  const html = `<html><body><header>menu</header><main>
    <h1>Urenstaat maken</h1>
    <section class="calc" data-calculator><section><p>0:00 uur</p></section><p>Totaal gewerkt</p></section>
    <p>Lees <a href="/urenregistratie-zzp/#urenverantwoording">urenverantwoording</a> &amp; meer.</p>
    <table><tr><th>Datum</th><th>Uren</th></tr><tr><td>17 juni</td><td>1,50</td></tr></table>
  </main><footer>voet</footer></body></html>`;
  const text = mainToText(html, 'https://urenregistreren.com');
  assert.match(text, /^## Urenstaat maken/);
  assert.match(text, /\[urenverantwoording\]\(https:\/\/urenregistreren\.com\/urenregistratie-zzp\/#urenverantwoording\) & meer\./);
  assert.match(text, /\|Datum \|Uren \|\n\|17 juni \|1,50 \|/);
  assert.doesNotMatch(text, /0:00|Totaal gewerkt|menu|voet/);
});
