import test from 'node:test';
import assert from 'node:assert/strict';
import { getInitialLanguage, buildPassportUrl } from '../src/lib/locale.js';

test('Only supported language codes are accepted from URL parameters', () => {
  for (const language of ['en', 'vi', 'de']) {
    assert.equal(getInitialLanguage(`?lang=${language}`), language);
  }
  for (const search of [
    '',
    '?lang=',
    '?lang=fr',
    '?lang=constructor',
    '?lang=__proto__',
    '?lang=toString',
  ]) {
    assert.equal(getInitialLanguage(search), 'en', search);
  }
});

test('Passport links retain the deployment path and query while removing section anchors', () => {
  const url = new URL(buildPassportUrl('https://example.com/?lang=en&campaign=launch#brand', 'de'));
  assert.equal(url.origin, 'https://example.com');
  assert.equal(url.hash, '');
  assert.equal(url.searchParams.get('lang'), 'de');
  assert.equal(url.searchParams.get('campaign'), 'launch');
  assert.equal(url.searchParams.get('passport'), 'sample');
  assert.equal(
    new URL(buildPassportUrl('https://example.com/subpage', 'constructor')).pathname,
    '/subpage',
  );
  assert.equal(
    new URL(buildPassportUrl('https://example.com', 'constructor')).searchParams.get('lang'),
    'en',
  );
});
