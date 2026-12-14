import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const base = new URL(process.argv[2] || 'http://127.0.0.1:4173');
assert.ok(
  ['127.0.0.1', 'localhost'].includes(base.hostname),
  'This check is intended for the local build preview.',
);
const files = [];
async function collect(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) await collect(file);
    else files.push(file);
  }
}
await collect('dist');
for (const file of files) {
  const path = '/' + relative('dist', file).split(sep).join('/');
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  const actual = Buffer.from(await response.arrayBuffer());
  const expected = await readFile(file);
  assert.ok(actual.equals(expected), `Incorrect response bytes for ${path}`);
  assert.ok((await stat(file)).size > 0, `Empty file: ${path}`);
}
for (const query of ['/?lang=vi', '/?lang=de', '/?passport=sample&lang=en&line=work']) {
  const response = await fetch(new URL(query, base));
  assert.equal(response.status, 200, query);
  assert.match(await response.text(), /id="root"/, query);
}
console.log(
  `PASS: ${files.length} build files returned exact bytes over HTTP; language and passport query URLs returned 200.`,
);
console.log(
  'This verifies deployment files and HTTP delivery, not browser rendering or UI interactions.',
);
