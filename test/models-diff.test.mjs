// The rules by which two drafts of the directory are paired and compared, held
// on made-up entries, since a test that read git would change with history.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compare, isRevision, mutateStatus } from '../scripts/models-diff.mjs';

// Only the fields the comparison looks at matter, so an entry is as small as
// will tell two apart.
const model = (name, more = {}) => ({ name, status: 'current', source: `https://example.com/${name}`, ...more });
const file = (...models) => ({ models });

test('a model with the same name is paired, and each field that differs is listed', () => {
  const r = compare(
    file(model('Alpha', { size: '7B', does: ['chat'] })),
    file(model('Alpha', { size: '8B', does: ['chat'], status: 'retired' })),
  );
  assert.equal(r.byName.length, 1);
  assert.deepEqual(r.byName[0].differences, [
    { field: 'size', ours: '7B', theirs: '8B' },
    { field: 'status', ours: 'current', theirs: 'retired' },
  ]);
  assert.equal(r.drafted, null);
});

test('a field missing on one side is a difference', () => {
  const r = compare(file(model('Alpha', { price: '$1' })), file(model('Alpha', { flagship: true })));
  assert.deepEqual(r.byName[0].differences, [
    { field: 'flagship', ours: null, theirs: true },
    { field: 'price', ours: '$1', theirs: null },
  ]);
});

test('names left over are paired by spelling, and their fields compared', () => {
  const r = compare(file(model('GPT-4o mini', { size: 'a' })), file(model('GPT 4o Mini', { size: 'b' })));
  assert.equal(r.byName.length, 0);
  assert.equal(r.bySpelling.length, 1);
  assert.equal(r.bySpelling[0].name, 'GPT-4o mini');
  assert.equal(r.bySpelling[0].theirName, 'GPT 4o Mini');
  assert.deepEqual(
    r.bySpelling[0].differences.map((d) => d.field),
    ['name', 'size', 'source'],
  );
});

test('a plus is spelled out, so Command R and Command R+ stay apart', () => {
  const r = compare(file(model('Command R'), model('Command R+')), file(model('command-r plus'), model('command-r')));
  assert.deepEqual(
    r.bySpelling.map((p) => [p.name, p.theirName]),
    [
      ['Command R', 'command-r'],
      ['Command R+', 'command-r plus'],
    ],
  );
});

test('a spelling that fits two models is left unpaired, from either side', () => {
  const two = compare(file(model('Phi-4'), model('Phi 4')), file(model('phi4')));
  assert.equal(two.bySpelling.length, 0);
  assert.deepEqual(two.unpaired, ['phi4']);
  const other = compare(file(model('phi4')), file(model('Phi-4'), model('Phi 4')));
  assert.equal(other.bySpelling.length, 0);
  assert.deepEqual(other.unpaired, ['Phi 4', 'Phi-4']);
});

test('a name already paired exactly is not offered to a spelling', () => {
  const r = compare(file(model('Phi-4')), file(model('Phi-4'), model('phi 4')));
  assert.equal(r.byName.length, 1);
  assert.equal(r.bySpelling.length, 0);
});

test('a shared source makes a candidate, which is never compared', () => {
  const source = 'https://example.com/family';
  const r = compare(
    file(model('Big', { source }), model('Alone')),
    file(model('Large', { source, status: 'retired' }), model('Stranger')),
  );
  assert.deepEqual(r.candidates, [{ name: 'Large', ours: ['Big'], source }]);
  assert.deepEqual(r.unpaired, ['Stranger']);
  assert.equal(r.byName.length + r.bySpelling.length, 0);
});

test('drafted twice: absent from the base and present in both', () => {
  const r = compare(
    file(model('New', { status: 'retired' })),
    file(model('New', { status: 'superseded' })),
    file(model('Old')),
  );
  assert.equal(r.drafted.total, 1);
  assert.deepEqual(r.drafted.fields, { status: 1 });
  assert.deepEqual(r.drafted.status, { 'retired/superseded': 1 });
});

test('drafted twice: changed from the base on both sides, and only then', () => {
  const base = file(model('Both'), model('Ours'), model('Theirs'), model('Neither'));
  const ours = file(
    model('Both', { size: '1' }),
    model('Ours', { status: 'retired' }),
    model('Theirs'),
    model('Neither'),
  );
  const theirs = file(
    model('Both', { size: '2' }),
    model('Ours'),
    model('Theirs', { status: 'retired' }),
    model('Neither'),
  );
  const r = compare(ours, theirs, base);
  assert.equal(r.drafted.total, 1);
  assert.deepEqual(r.drafted.fields, { size: 1 });
  assert.deepEqual(r.drafted.status, {});
});

test('a pair by spelling is not counted as drafted twice', () => {
  const r = compare(file(model('A b')), file(model('a-b')), file());
  assert.equal(r.drafted.total, 0);
});

test('the status mutation raises the count of differing statuses by exactly one', () => {
  // The base's status is the one a careless flip would fall back to, which
  // would take the model out of the count instead.
  const base = file(model('A', { status: 'superseded' }));
  const ours = file(model('A', { status: 'current' }));
  const theirs = file(model('A', { status: 'current' }));
  const before = compare(ours, theirs, base).drafted;
  const after = compare(ours, mutateStatus(ours, theirs, base), base).drafted;
  assert.equal(before.fields.status ?? 0, 0);
  assert.equal(after.fields.status, 1);
  assert.equal(after.total, before.total);
  assert.equal(theirs.models[0].status, 'current');
});

test('a revision is a plain name, never an option or a second command', () => {
  for (const good of ['98483b9', 'HEAD~2', 'HEAD^', 'origin/main', 'v1.2.0', 'a_b-c'])
    assert.equal(isRevision(good), true, good);
  for (const bad of ['--output=x', '-p', 'a;b', 'a b', 'HEAD:content', '$(x)', '', undefined])
    assert.equal(isRevision(bad), false, String(bad));
});
