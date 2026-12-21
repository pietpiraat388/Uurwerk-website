// Build-time SEO helpers: sitemap lastmod per page and /llms-full.txt from the built HTML.
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const SRC_PAGES = fileURLToPath(new URL('../src/pages/', import.meta.url));

// Pages without a dateModified in their source (no visible "Bijgewerkt op" date).
// Update the date here when such a page changes in content.
const UNDATED_PAGES = {
  '/': '2026-12-21',
  '/over-uurwerk/': '2026-09-19',
  '/contact/': '2026-11-12',
  '/privacy/': '2026-11-12',
  '/voorwaarden/': '2026-11-12',
};

const DATE_IN_SOURCE = /dateModified\s*=\s*\{?\s*["'](\d{4}-\d{2}-\d{2})["']/;

/** The date a page's content last changed, as YYYY-MM-DD, or undefined when unknown. */
export function pageLastmod(pathname, pagesDir = SRC_PAGES) {
  if (UNDATED_PAGES[pathname]) return UNDATED_PAGES[pathname];
  const slug = pathname.replace(/^\/|\/$/g, '');
  const file = join(pagesDir, `${slug || 'index'}.astro`);
  if (!existsSync(file)) return undefined;
  return readFileSync(file, 'utf8').match(DATE_IN_SOURCE)?.[1];
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', middot: '·', euro: '€', eacute: 'é', hellip: '…', ndash: '–', mdash: '—' };

function decode(text) {
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => ENTITIES[name] ?? match);
}

// Interactive calculators render empty results (0:00) in static HTML; their text is noise for a reader.
function withoutCalculators(html) {
  const open = /<section\b[^>]*\bdata-calculator\b[^>]*>/;
  let rest = html;
  let match;
  while ((match = open.exec(rest))) {
    const tags = /<(\/?)section\b[^>]*>/g;
    tags.lastIndex = match.index;
    let depth = 0;
    let end = rest.length;
    for (let tag; (tag = tags.exec(rest)); ) {
      depth += tag[1] ? -1 : 1;
      if (depth === 0) {
        end = tags.lastIndex;
        break;
      }
    }
    rest = rest.slice(0, match.index) + rest.slice(end);
  }
  return rest;
}

/** Plain-text (Markdown-like) version of a page's <main>, for language models. */
export function mainToText(html, siteUrl) {
  const main = withoutCalculators(html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '');
  let text = main
    .replace(/<(script|style|svg|noscript|template|form|nav|aside|button)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, label) => {
      const inner = label.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (!inner) return '';
      const url = href.startsWith('/') ? siteUrl + href : href;
      return href.startsWith('#') ? inner : `[${inner}](${url})`;
    })
    .replace(/<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/g, (_, level, inner) => `\n\n${'#'.repeat(Number(level) + 1)} ${inner.replace(/<[^>]+>/g, ' ')}\n\n`)
    .replace(/<li\b[^>]*>/g, '\n- ')
    .replace(/<tr\b[^>]*>/g, '\n|')
    .replace(/<\/t[dh]>/g, ' |')
    .replace(/<\/span>/g, ' ')
    .replace(/<(br|hr)\b[^>]*>/g, '\n')
    .replace(/<\/(p|div|section|table|ul|ol|figure|figcaption|details|summary|caption|header|article)>/g, '\n\n')
    .replace(/<[^>]+>/g, '');
  text = decode(text)
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n');
  return text.trim();
}

/** Astro integration that writes /llms-full.txt after the build. */
export function llmsFull({ siteUrl, title, intro, order, exclude }) {
  return {
    name: 'uurwerk-llms-full',
    hooks: {
      'astro:build:done': ({ dir, pages, logger }) => {
        const outDir = fileURLToPath(dir);
        const built = pages.map((page) => `/${page.pathname}`.replace(/\/?$/, '/').replace(/^\/\/$/, '/'));
        const paths = [...order.filter((path) => built.includes(path)), ...built.filter((path) => !order.includes(path))]
          .filter((path) => !exclude.includes(path));
        const sections = paths.flatMap((path) => {
          const file = join(outDir, path, 'index.html');
          if (!existsSync(file)) return [];
          const html = readFileSync(file, 'utf8');
          const pageTitle = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? path);
          return [`---\n\n# ${pageTitle}\n\nURL: ${siteUrl}${path}\n\n${mainToText(html, siteUrl)}`];
        });
        writeFileSync(join(outDir, 'llms-full.txt'), `# ${title}\n\n${intro}\n\n${sections.join('\n\n')}\n`);
        logger.info(`llms-full.txt written with ${sections.length} pages`);
      },
    },
  };
}
