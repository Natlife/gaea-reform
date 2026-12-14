import test from 'node:test';
import assert from 'node:assert/strict';
import { copy } from '../src/content.js';
import { createProjectBrief } from '../src/lib/projectBrief.js';

test('A project brief uses the chosen language and project without promising a price', () => {
  const text = createProjectBrief(
    { project: 2, quantity: '12', timing: '  June 2027  ', material: 'Canvas\nFabric offcuts' },
    copy.en,
  );
  assert.match(text, /Project: Workshop/);
  assert.match(text, /group size: 12/);
  assert.match(text, /timing: June 2027/);
  assert.ok(text.includes('Canvas\nFabric offcuts'));
  assert.ok(text.includes(copy.en.briefHint));
  const vietnamese = createProjectBrief(
    { project: 0, quantity: 100, timing: '', material: '' },
    copy.vi,
  );
  assert.ok(vietnamese.includes('Quà tặng doanh nghiệp'));
});
test('Brief exports reject invalid quantities and project choices, and bound free text', () => {
  const base = { project: 0, quantity: 25, timing: '', material: '' };
  for (const quantity of ['', 0, -1, 1.5, '3e2', '<script>', 100001])
    assert.throws(() => createProjectBrief({ ...base, quantity }, copy.en), RangeError);
  for (const project of [-1, 3, 'constructor'])
    assert.throws(() => createProjectBrief({ ...base, project }, copy.en), RangeError);
  const text = createProjectBrief(
    { ...base, timing: 'x'.repeat(200), material: 'y'.repeat(2000) },
    copy.en,
  );
  assert.ok(!text.includes('x'.repeat(121)));
  assert.ok(!text.includes('y'.repeat(1501)));
});
