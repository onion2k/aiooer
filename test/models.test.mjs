import assert from 'node:assert/strict';
import test from 'node:test';
import { checkModels, comingDates, modelFacts } from '../src/models.mjs';
import { directoryWith, model } from './directory-with.mjs';

const check = (...changes) => checkModels(directoryWith(changes.map((c, i) => model({ name: `M${i + 1}`, ...c }))));
const ending = (ends, words, more) => ({ ends, notes: `Its maker ends the service on ${words}.`, ...more });
const priced = (priceChange, price, more) => ({ priceChange, price, ...more });

test('the smallest file is let through', () => {
  assert.equal(check({}).models.length, 1);
});

test('a key the file should not have, at its top, is refused', () => {
  assert.throws(() => checkModels(directoryWith([model()], { extra: 1 })), /unknown "extra"/);
});

test('the list of dates needs its words, and a place in the title for the day', () => {
  for (const dates of [
    undefined,
    { title: 'By {checked}' },
    { title: ' ', about: 'x' },
    { title: 'By {checked}', about: ' ' },
  ])
    assert.throws(() => checkModels(directoryWith([model()], { dates })), /"dates"/);
  assert.throws(() => checkModels(directoryWith([model()], { dates: { title: 'Dates', about: 'x' } })), /\{checked\}/);
});

test('an end of service is a year, a month or a day', () => {
  check(ending('2027', '2027'), ending('2027-02', 'February 2027'), ending('2027-01-14', '14 January 2027'));
  for (const ends of ['2027-13', '2027-02-30', 'soon', 2027]) assert.throws(() => check(ending(ends, 'x')), /M1.*ends/);
});

test('open weights have no service to end', () => {
  assert.throws(() => check(ending('2027', '2027', { access: 'open', licence: 'MIT' })), /open weights/);
});

test('a service cannot end before its model came out', () => {
  assert.throws(() => check(ending('2025-05', 'May 2025', { status: 'retired' })), /before it was released/);
  check(ending('2025-06', 'June 2025', { status: 'retired' }));
});

test('an end of service has to be in the notes, whole', () => {
  assert.throws(() => check({ ends: '2027-01-14' }), /notes do not say "14 January 2027"/);
  assert.throws(() => check(ending('2027-01-04', '14 January 2027')), /notes do not say/);
  assert.throws(() => check(ending('2027-01', '14 January 2027')), /notes do not say/);
});

test('a model whose end is still to come is not retired', () => {
  assert.throws(() => check(ending('2027', '2027', { status: 'retired' })), /retired, but .* still to come/);
});

test('a date on the checked day, or in a month or year not yet over, has not passed', () => {
  check(ending('2026-12-24', '24 December 2026'), ending('2026-12', 'December 2026'), ending('2026', '2026'));
  check(ending('2026-12-24', '24 December 2026', { status: 'retired' }));
  check(priced('2026-12-24', '$1 until 24 December 2026'));
});

test('everything overdue is given at once, endings and prices alike', () => {
  assert.throws(
    () =>
      check(
        ending('2026-12-23', '23 December 2026'),
        ending('2026-11', 'November 2026'),
        priced('2026-12-01', '$1 until 1 December 2026'),
        {},
      ),
    (e) => ['"M1"', '"M2"', '"M3"'].every((n) => e.message.includes(n)) && !e.message.includes('"M4"'),
  );
});

test('an end that has passed is right on a retired model', () => {
  check(ending('2026-11', 'November 2026', { status: 'retired' }));
});

test('a price change is a month or a day, and in the price', () => {
  check(priced('2027-05', '$1 until May 2027'), priced('2027-05-17', '$1 from 17 May 2027'));
  assert.throws(() => check(priced('2027', '$1 until 2027')), /priceChange/);
  assert.throws(() => check(priced('2027-02-30', '$1')), /priceChange/);
  assert.throws(() => check({ priceChange: '2027-05' }), /no price/);
  assert.throws(() => check(priced('2027-05', '$1 until 17 May 2027')), /price does not say/);
});

test('a retired model has no price left to change', () => {
  assert.throws(() => check(priced('2027-05', 'Was $1 until May 2027', { status: 'retired' })), /retired.*priceChange/);
});

test('a price that names a date to come needs it typed, and one that names a past date does not', () => {
  for (const price of ['$1 until 17 May 2027', '$1 from Q1 2027', '$1 until the end of 2026', '$1 until 2027'])
    assert.throws(() => check({ price }), /needs a priceChange/, price);
  check({ price: '$1, cut in June 2026' });
});

test('a price follows the status', () => {
  assert.throws(() => check({ price: 'No longer sold' }), /not retired/);
  assert.throws(() => check({ price: '$1', status: 'retired' }), /retired.*Was/);
  check({ price: 'No longer sold', status: 'retired' }, { price: 'Was $1', status: 'retired' }, { status: 'retired' });
});

test('the end of service comes first among the facts, in words, and only where there is one', () => {
  assert.deepEqual(modelFacts({ price: '$1', ends: '2027-01-14' }), [
    ['End of service', '14 January 2027'],
    ['Price', '$1'],
  ]);
  assert.deepEqual(modelFacts({ price: '$1' }), [['Price', '$1']]);
});

test('the dates to come run by the last day each covers, the exact before the loose, then by name', () => {
  const dir = check(
    ending('2027', '2027', { name: 'Year' }),
    ending('2027-12-31', '31 December 2027', { name: 'Last day' }),
    ending('2027-02', 'February 2027', { name: 'Month' }),
    { ...ending('2027-02-10', '10 February 2027'), ...priced('2027-02-10', '$1 until 10 February 2027'), name: 'Both' },
    ending('2027-02-10', '10 February 2027', { name: 'Also' }),
    ending('2026-11', 'November 2026', { name: 'Gone', status: 'retired' }),
    { name: 'None' },
  );
  assert.deepEqual(
    comingDates(dir).map((r) => [r.on, r.what, r.model.name]),
    [
      ['2027-02-10', 'ends', 'Also'],
      ['2027-02-10', 'ends', 'Both'],
      ['2027-02-10', 'price', 'Both'],
      ['2027-02', 'ends', 'Month'],
      ['2027-12-31', 'ends', 'Last day'],
      ['2027', 'ends', 'Year'],
    ],
  );
});

test('a directory with nothing announced has no dates to come', () => {
  assert.deepEqual(comingDates(check({})), []);
});
