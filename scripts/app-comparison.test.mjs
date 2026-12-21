// Intent: the /urenregistratie-app/ comparison names exactly the seven apps asked for, cites each
// competitor's own page, and publishes no ratings or rank in its ItemList schema.
import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPARED_APPS, CHECKED, comparisonItemListSchema } from '../src/lib/app-comparison.mjs';

const PAGE = 'https://urenregistreren.com/urenregistratie-app/';
const ASKED = ['Uurwerk', 'Jortt', 'Moneybird', 'Gekko', 'Toggl Track', 'Clockify', 'atWork'];

// Official domains per app: a competitor fact may only come from the maker's own site or its App Store page.
const OFFICIAL_HOSTS = {
  Uurwerk: ['apps.apple.com', 'urenregistreren.com'],
  Jortt: ['www.jortt.nl'],
  Moneybird: ['www.moneybird.nl'],
  Gekko: ['getgekko.com'],
  'Toggl Track': ['toggl.com', 'apps.apple.com'],
  Clockify: ['clockify.me'],
  atWork: ['apps.apple.com'],
};

test('the comparison covers exactly the seven apps asked for', () => {
  assert.deepEqual([...COMPARED_APPS.map((app) => app.name)].sort(), [...ASKED].sort());
});

test('every source link points to the app maker’s own page', () => {
  for (const app of COMPARED_APPS) {
    assert.ok(app.sources.length > 0, `${app.name} has no source`);
    for (const source of app.sources) {
      const host = new URL(source.url, 'https://urenregistreren.com').host;
      assert.ok(OFFICIAL_HOSTS[app.name].includes(host), `${app.name} cites ${host}`);
    }
  }
});

test('the check date is a real calendar date', () => {
  assert.match(CHECKED, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(`${CHECKED}T00:00:00Z`).toISOString().slice(0, 10), CHECKED);
});

test('ItemList lists the same apps in page order, linked to their sections, without ratings', () => {
  const schema = comparisonItemListSchema(PAGE);
  assert.equal(schema['@type'], 'ItemList');
  assert.equal(schema.itemListOrder, 'https://schema.org/ItemListUnordered');
  assert.equal(schema.numberOfItems, 7);
  assert.deepEqual(
    schema.itemListElement.map((item) => [item.position, item.name, item.url]),
    COMPARED_APPS.map((app, index) => [index + 1, app.name, `${PAGE}#${app.id}`]),
  );
  const json = JSON.stringify(schema);
  for (const banned of ['aggregateRating', 'reviewRating', '"review"', 'ratingValue', 'bestRating']) {
    assert.ok(!json.includes(banned), `schema contains ${banned}`);
  }
});
