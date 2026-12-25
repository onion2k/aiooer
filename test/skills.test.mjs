import assert from 'node:assert/strict';
import test from 'node:test';
import { sizeGuide, sizeGuideFaults } from '../src/skills.mjs';

const model = (changes) => ({ name: 'A', does: ['chat'], status: 'current', size: 'Not published', ...changes });
// Stands in for the site's own reading of a size, so that the rule is tried
// without the drawing that reading belongs to.
const count = (size) => (size === '7B' ? 7e9 : null);
const faults = (...models) => sizeGuideFaults([{ model: 'A' }], models, count);

test('an example that is current, chats and has no published size is let through', () => {
  assert.deepEqual(faults(model()), []);
});

test('an example the directory does not list is named', () => {
  assert.deepEqual(faults(model({ name: 'B' })), ['A is not in the directory']);
});

test('an example that cannot chat is refused', () => {
  assert.deepEqual(faults(model({ does: ['images'] })), ['A does not chat']);
});

test('an example that has been superseded or retired is refused', () => {
  assert.deepEqual(faults(model({ status: 'superseded' })), ['A is superseded, not current']);
  assert.deepEqual(faults(model({ status: 'retired' })), ['A is retired, not current']);
});

test('an example with a parameter count is refused, since the guide says there is none', () => {
  assert.deepEqual(faults(model({ size: '7B' })), ['A has a parameter count, and the guide says it has none']);
});

test('every fault is given at once', () => {
  assert.equal(faults(model({ does: [], status: 'retired', size: '7B' })).length, 3);
});

test('the guide has three examples to hold', () => {
  assert.equal(sizeGuide.examples.length, 3);
});
