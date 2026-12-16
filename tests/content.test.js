import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { copy, palette, sources, media, lineNames } from '../src/content.js';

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
    ['#2CACBF', '#F7F6F2', '#123234', '#CFE5D9', '#EEA477'],
  );
  for (const source of sources) assert.equal(new URL(source.url).protocol, 'https:');
  for (const file of [
    'public/brand/gaea-logo.svg',
    'public/brand/gaea-symbol.svg',
    'public/brand/gaea-machine.svg',
    'public/brand-book.html',
    'public/research.html',
    'public/media-credits.json',
  ])
    assert.ok(existsSync(file), file);
  for (const photo of Object.values(media)) {
    assert.ok(existsSync(`public${photo.src}`), photo.src);
    assert.equal(new URL(photo.url).protocol, 'https:');
    assert.ok(photo.credit.length > 0);
  }
  const credits = JSON.parse(readFileSync('public/media-credits.json', 'utf8'));
  assert.deepEqual(
    readdirSync('public/images', { recursive: true })
      .filter((file) => /\.(jpe?g|png|webp|avif|gif)$/i.test(file))
      .map((file) => `/images/${file.replaceAll('\\', '/')}`)
      .sort(),
    credits.photos.map((photo) => photo.file).sort(),
    'Only photos from the supplied GAEA collection should ship in the build',
  );
  for (const photo of Object.values(media))
    assert.ok(
      credits.photos.some((item) => item.file === photo.src && item.page === photo.url),
      photo.src,
    );
  assert.deepEqual(lineNames, ['GAEA Everyday', 'GAEA Work', 'GAEA Collective']);
  for (const language of Object.values(copy)) assert.equal(language.lines.length, 3);
});

test('Primary interface colors retain readable normal-text contrast', () => {
  const css = readFileSync('src/styles.css', 'utf8');
  const ink = css.match(/--ink:\s*(#[0-9a-f]{6})/i)?.[1];
  assert.equal(ink?.toUpperCase(), palette.find((color) => color.name === 'Deep Teal').hex);
  const luminance = (hex) => {
    const rgb = hex
      .slice(1)
      .match(/../g)
      .map((value) => parseInt(value, 16) / 255)
      .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
    return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
  };
  for (const background of ['#2CACBF', '#F7F6F2', '#CFE5D9', '#EEA477']) {
    const values = [luminance(background), luminance(ink)].sort((a, b) => b - a);
    assert.ok((values[0] + 0.05) / (values[1] + 0.05) >= 4.5, background);
  }
});
