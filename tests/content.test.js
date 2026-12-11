import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { copy, palette, sources } from '../src/content.js';

test('All languages have the same complete content structure', () => {
  const check = (base, value, path) => {
    assert.equal(typeof value, typeof base, path);
    if (Array.isArray(base)) {
      assert.equal(value.length, base.length, path);
      base.forEach((x, i) => check(x, value[i], `${path}.${i}`));
    } else if (typeof base === 'object') {
      assert.deepEqual(Object.keys(value).sort(), Object.keys(base).sort(), path);
      for (const k in base) check(base[k], value[k], `${path}.${k}`);
    } else assert.ok(value.trim().length, path);
  };
  for (const lang of ['vi', 'de']) check(copy.en, copy[lang], lang);
});
test('Brand colors follow the brief, references use HTTPS, and assets exist', () => {
  assert.deepEqual(
    palette.map((x) => x.hex),
    ['#29483E', '#EDE9DF', '#C1CBB9', '#292B29', '#B77B60'],
  );
  for (const source of sources) assert.equal(new URL(source.url).protocol, 'https:');
  for (const file of [
    'public/brand/gaea-logo.svg',
    'public/brand/gaea-symbol.svg',
    'public/brand-book.html',
    'public/research.html',
    'public/images/gaea-hero.png',
  ])
    assert.ok(existsSync(file), file);
});
