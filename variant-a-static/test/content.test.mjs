// Fase 2 content-integratie (klantkopie grokbot-inrichting-4layers): nieuwe sectietypes
// steps en faq (union-patroon), letterlijke overname uit grokbot-testsite-1, geen client-side JS.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { toPublicDto } from '../src/allowlist.mjs';
import { assertNoInternalLeak } from '../src/guard.mjs';
import { renderPage } from '../src/render.mjs';

const realSource = JSON.parse(readFileSync(new URL('../../basis-0/content/pages.json', import.meta.url), 'utf8'));

test('steps-sectie rendert als genummerde <ol> met alle items letterlijk (geen client-side JS)', () => {
  const html = renderPage({ source: realSource, slug: '/werkwijze', noindex: true, debug: false });
  assert.ok(html.includes('<section class="steps">'), 'steps-sectie ontbreekt');
  assert.ok(html.includes('<ol>'), 'genummerde ol ontbreekt');
  for (const item of realSource.pages[1].sections[1].items) {
    assert.ok(html.includes(`<h3>${item.title}</h3>`), `stap "${item.title}" ontbreekt`);
    assert.ok(html.includes(`<p>${item.body}</p>`), `staptekst "${item.body}" ontbreekt`);
  }
  assert.ok(!html.includes('<script'), 'geen client-side JS toegestaan in Variant A');
  assert.doesNotThrow(() => assertNoInternalLeak(html, realSource));
});

test('faq-sectie rendert als native <details>/<summary> zonder client-side JS', () => {
  const html = renderPage({ source: realSource, slug: '/voor-wie', noindex: true, debug: false });
  assert.ok(html.includes('<section class="faq">'), 'faq-sectie ontbreekt');
  for (const item of realSource.pages[2].sections[1].items) {
    assert.ok(html.includes(`<summary>${item.title}</summary>`), `vraag "${item.title}" ontbreekt`);
    assert.ok(html.includes(`<p>${item.body}</p>`), `antwoord "${item.body}" ontbreekt`);
  }
  assert.ok(!html.includes('<script'), 'geen client-side JS toegestaan in Variant A');
  assert.doesNotThrow(() => assertNoInternalLeak(html, realSource));
});

test('allowlist laat bij steps/faq alléén de whitelist-velden door', () => {
  const poisoned = structuredClone(realSource);
  poisoned.pages[1].sections[1].geheimVeld = 'LEK-STEPS-123';
  poisoned.pages[1].sections[1].items[0].extra = 'LEK-ITEM-456';
  const dto = toPublicDto(poisoned);
  const json = JSON.stringify(dto);
  assert.ok(!json.includes('LEK-STEPS-123'), 'onbekend steps-veld lekt');
  assert.ok(!json.includes('LEK-ITEM-456'), 'onbekend item-veld lekt');
  const steps = dto.pages[1].sections.find((s) => s.type === 'steps');
  assert.deepEqual(Object.keys(steps).sort(), ['heading', 'items', 'type']);
});

test('onbekend sectietype blijft fail-fast (union-patroon: alleen de schema-enum)', () => {
  const broken = structuredClone(realSource);
  broken.pages[1].sections[1].type = 'marquee';
  assert.throws(() => renderPage({ source: broken, slug: '/werkwijze' }), /onbekend sectietype "marquee"/);
});

test('contact-content is letterlijk overgenomen, inclusief het opgegeven mailadres', () => {
  const html = renderPage({ source: realSource, slug: '/contact', noindex: true, debug: false });
  const body = realSource.pages[3].sections[0].body;
  assert.ok(html.includes(body.replace(/&/g, '&amp;')), 'contact-tekst ontbreekt');
  assert.ok(body.includes('bensmit2027@bbss.pro'), 'mailadres ontbreekt in de contentbron');
});

test('interne merknaam staat als substring in de publieke titels (guard-substringfix actief op de echte bron)', () => {
  const html = renderPage({ source: realSource, slug: '/', noindex: true, debug: false });
  assert.ok(html.includes('BBsS Ben Builds Solutions'), 'merknaam hoort in de publieke titel');
  assert.doesNotThrow(() => assertNoInternalLeak(html, realSource));
});
