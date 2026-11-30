// Ronde 1 design-sync (issue #2): hero-eyebrow en icoon-chips uit het origineel,
// plus het theme.css-contract (glow, chips, hover-lifts, focus-states) — geen client-side JS.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { toPublicDto } from '../src/allowlist.mjs';
import { assertNoInternalLeak } from '../src/guard.mjs';
import { renderPage } from '../src/render.mjs';

const realSource = JSON.parse(readFileSync(new URL('../../basis-0/content/pages.json', import.meta.url), 'utf8'));

test('hero rendert de eyebrow-regel zoals het origineel (BBsS Ben Builds Solutions boven de kop)', () => {
  const html = renderPage({ source: realSource, slug: '/', noindex: true, debug: false });
  assert.ok(html.includes('<p class="eyebrow">BBsS Ben Builds Solutions</p>'), 'eyebrow-regel ontbreekt in de hero');
  assert.ok(html.indexOf('class="eyebrow"') < html.indexOf('<h1>'), 'eyebrow staat boven de h1');
  assert.doesNotThrow(() => assertNoInternalLeak(html, realSource));
});

test('highlights-items renderen een icoon-chip per dienst (aria-hidden, vijf chips)', () => {
  const html = renderPage({ source: realSource, slug: '/', noindex: true, debug: false });
  const chips = html.match(/<span class="chip" aria-hidden="true">[^<]*<\/span>/g) ?? [];
  const items = realSource.pages[0].sections.find((s) => s.type === 'highlights').items;
  assert.equal(chips.length, items.length, 'elk highlights-item hoort één chip te renderen');
  for (const item of items)
    assert.ok(html.includes(`>${item.icon}</span>`), `chip met icoon "${item.icon}" ontbreekt`);
  assert.ok(!html.includes('<script'), 'geen client-side JS toegestaan in Variant A');
});

test('allowlist laat eyebrow en icon door als publieke velden; onbekende velden blijven gefilterd', () => {
  const dto = toPublicDto(realSource);
  const hero = dto.pages[0].sections.find((s) => s.type === 'hero');
  assert.equal(hero.eyebrow, 'BBsS Ben Builds Solutions', 'eyebrow hoort in de publieke DTO te zitten');
  const hl = dto.pages[0].sections.find((s) => s.type === 'highlights');
  for (const item of hl.items) assert.ok(item.icon, 'icon hoort in de publieke DTO te zitten');

  const poisoned = structuredClone(realSource);
  poisoned.pages[0].sections[0].geheimVeld = 'LEK-EYEBROW-123';
  poisoned.pages[0].sections[1].items[0].extra = 'LEK-ICON-456';
  const json = JSON.stringify(toPublicDto(poisoned));
  assert.ok(!json.includes('LEK-EYEBROW-123'), 'onbekend hero-veld lekt');
  assert.ok(!json.includes('LEK-ICON-456'), 'onbekend item-veld lekt');
});

test('theme.css-contract Ronde 1: chips, glow, hover-lift, action-hover en focus-states — uitsluitend op tokens', () => {
  const theme = readFileSync(new URL('../src/theme.css', import.meta.url), 'utf8');
  for (const needle of [
    '.eyebrow',
    '.chip',
    'radial-gradient',
    'color-mix(in srgb, var(--color-primary)',
    'var(--color-action-hover)',
    'translateY(-2px)',
    'a:focus-visible',
    'prefers-reduced-motion',
  ])
    assert.ok(theme.includes(needle), `theme.css mist Ronde 1-element: ${needle}`);
  // geen hardcoded kleuren: alle kleurwaarden komen uit tokens of color-mix op tokens
  assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(theme), 'theme.css bevat hardcoded kleuren (alleen tokens toegestaan)');
});
