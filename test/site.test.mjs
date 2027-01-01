import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { series, types } from '../src/taxonomy.mjs';
import { fold, matches, waLink } from '../src/site.js';

const root = join(import.meta.dirname, '..');
const raw = readFileSync(join(root, 'data/products.json'), 'utf8'), products = JSON.parse(raw);

test('chaque pièce est complète et unique', () => {
  assert.equal(new Set(products.map((p) => p.ref)).size, products.length);
  for (const p of products) {
    assert.ok(series.some((s) => s.name === p.series) && types.some((t) => t.id === p.type), p.ref);
    assert.ok(p.name.cat && p.name.fr && p.name.ar && p.oem.length, p.ref);
    assert.ok([null, 'L', 'R'].includes(p.side), p.ref);
    for (const o of p.oem) assert.match(o, /^[A-Z]?\d{7,11}$/, `${p.ref} ${o}`);
  }
});

test('seuls les champs publics sont présents (ni constructeur, ni prix d\'achat)', () => {
  for (const p of products) assert.deepEqual(Object.keys(p), ['ref', 'series', 'type', 'side', 'name', 'oem'], p.ref);
});

test('recherche par référence et par nom', () => {
  const words = fold('VO fh/fm version 4 fh4 HEAD LAMP BLACK Phare noir الفوانيس الأمامية'), codes = 'gbp09v023 21608660';
  for (const q of ['21608660', '21 608 660', '21608-660', '608660', 'GBP09-V-023', 'gbp09 v 023', 'phares noir', 'head lamp', 'الفوانيس', '٢١٦٠٨٦٦٠', 'phare 21608660', 'vo', 'VO fh4', 'FH4', 'fh/fm version 4']) assert.ok(matches(q, words, codes), q);
  for (const q of ['21608661', 'porte', 'phare blanc', 'mb', 'ar']) assert.ok(!matches(q, words, codes), q);
});

test('lien WhatsApp', () => {
  assert.equal(waLink(null, 'a b'), 'https://wa.me/?text=a%20b');
  assert.equal(waLink('212', 'é'), 'https://wa.me/212?text=%C3%A9');
});

test('tous les liens internes existent', () => {
  const dist = join(root, 'dist');
  for (const f of readdirSync(dist, { recursive: true }).filter((x) => x.endsWith('.html'))) {
    for (const [, u] of readFileSync(join(dist, f), 'utf8').matchAll(/(?:href|src|action)="([^"#?]+)/g)) {
      if (!/^https?:/.test(u)) assert.ok(existsSync(resolve(dist, dirname(f), u)), `${f} -> ${u}`);
    }
  }
});
