import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { copy, lineNames } from '../src/content.js';

test('The full page renders all customer journeys in EN, VI and DE', async (context) => {
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    logLevel: 'error',
  });
  const previousLocation = globalThis.location;
  context.after(async () => {
    await server.close();
    if (previousLocation === undefined) delete globalThis.location;
    else globalThis.location = previousLocation;
  });
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  for (const language of ['en', 'vi', 'de']) {
    globalThis.location = new URL(`https://example.com/?lang=${language}&line=work`);
    const html = renderToString(createElement(App));
    for (const id of [
      'collections',
      'studio',
      'collective',
      'workshops',
      'story',
      'passport',
      'brand',
      'uniform',
      'merchandise',
    ])
      assert.ok(html.includes(`id="${id}"`), `${language}: ${id}`);
    for (const name of lineNames) assert.ok(html.includes(name), name);
    assert.ok(html.includes(copy[language].hero[0]));
    assert.ok(html.includes('/images/gaea/workshop-gaea.jpg'));
    assert.ok(html.includes('/images/gaea/uniform-gaea.jpg'));
    assert.ok(html.includes('/images/gaea/merchandise-gaea.jpg'));
    const storyImages = html.slice(
      html.indexOf('class="story-images"'),
      html.indexOf('class="story-copy"'),
    );
    const images = [...storyImages.matchAll(/<img\b[^>]+>/g)];
    assert.equal(images.length, 3);
    for (const [image] of images) assert.match(image, /loading="eager"/);
    assert.ok(html.includes('https://www.facebook.com/hiflexrecycle/'));
    assert.doesNotMatch(html, /gaea-hero\.png|RE:FORM/);
  }
});
