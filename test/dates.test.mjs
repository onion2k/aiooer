// The rules for dates, one behaviour to a test. A date rule that is wrong
// passes the build in silence, so each one is held here.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MONTHS, dateWords, datesIn, isDate, longDate, longMonth, namesDate, period } from '../src/dates.mjs';
import * as inline from '../src/inline.mjs';

test('A year, a month and a day are each a date.', () => {
  for (const iso of ['2027', '2027-02', '2027-02-28', '2027-12-31']) assert.equal(isDate(iso), true, iso);
});

test('A month or a day that does not exist is not a date.', () => {
  for (const iso of ['2027-13', '2027-00', '2027-02-30', '2027-04-31', '2027-01-00', '0000']) {
    assert.equal(isDate(iso), false, iso);
  }
});

test('The twenty-ninth of February is a date only in a leap year.', () => {
  assert.equal(isDate('2028-02-29'), true);
  assert.equal(isDate('2000-02-29'), true);
  assert.equal(isDate('2027-02-29'), false);
  assert.equal(isDate('2100-02-29'), false);
});

test('Anything that is not exactly the written shape is not a date.', () => {
  for (const value of [2027, undefined, null, ' 2027', '2027 ', '2027-1', '2027-01-1', '27-01-01', '2027-01-01T00']) {
    assert.equal(isDate(value), false, String(value));
  }
});

test('A day covers only itself.', () => {
  assert.deepEqual(period('2027-01-14'), { first: '2027-01-14', last: '2027-01-14' });
});

test('A month covers from its first day to its last, February in a leap year included.', () => {
  assert.deepEqual(period('2027-04'), { first: '2027-04-01', last: '2027-04-30' });
  assert.deepEqual(period('2027-02'), { first: '2027-02-01', last: '2027-02-28' });
  assert.deepEqual(period('2028-02'), { first: '2028-02-01', last: '2028-02-29' });
});

test('A year covers from 1 January to 31 December.', () => {
  assert.deepEqual(period('2027'), { first: '2027-01-01', last: '2027-12-31' });
});

test('The period of something that is not a date is refused.', () => {
  assert.throws(() => period('2027-02-30'), /2027-02-30/);
});

test('A date is said in words as precisely as it is written.', () => {
  assert.equal(dateWords('2027-01-14'), '14 January 2027');
  assert.equal(dateWords('2027-02-05'), '5 February 2027');
  assert.equal(dateWords('2027-02'), 'February 2027');
  assert.equal(dateWords('2027'), '2027');
});

test('Words for something that is not a date are refused.', () => {
  assert.throws(() => dateWords('2027-13'), /2027-13/);
});

test('A text that gives a date in words names it.', () => {
  assert.equal(namesDate('It ends on 14 January 2027.', '2027-01-14'), true);
  assert.equal(namesDate('It ends in February 2027.', '2027-02'), true);
  assert.equal(namesDate('It ends during 2027.', '2027'), true);
  assert.equal(namesDate('It ends on 15 January 2027.', '2027-01-14'), false);
});

test('A day is not found inside a later day that ends in the same figure.', () => {
  assert.equal(namesDate('It ends on 14 January 2027.', '2027-01-04'), false);
});

test('A date is not found where more digits follow it.', () => {
  assert.equal(namesDate('Build 4 January 20270 ships.', '2027-01-04'), false);
  assert.equal(namesDate('Part number 120270.', '2027'), false);
});

test('A date is not found where more digits come before it.', () => {
  assert.equal(namesDate('Build 114 January 2027 ships.', '2027-01-14'), false);
  assert.equal(namesDate('Part number 12027.', '2027'), false);
});

test('A month is not named by a day within it.', () => {
  assert.equal(namesDate('It ends on 3 February 2027.', '2027-02'), false);
  assert.equal(namesDate('It ends on 3rd February 2027.', '2027-02'), false);
});

test('A year is not named where the text only gives it more exactly.', () => {
  for (const text of [
    'It ends in May 2027.',
    'It ends on 3 May 2027.',
    'It ends on May 3, 2027.',
    'It ends in Sept 2027.',
    'It ends on 2027-05-03.',
    'It ends in Q2 2027.',
    'It ends at the end of 2027.',
  ]) {
    assert.equal(namesDate(text, '2027'), false, text);
  }
});

test('A month or a year is named where the text also gives it on its own.', () => {
  assert.equal(namesDate('Cut on 3 February 2027, and gone in February 2027.', '2027-02'), true);
  assert.equal(namesDate('Cut in May 2027, and gone during 2027.', '2027'), true);
});

test('Each written form of a date is read.', () => {
  const forms = {
    'on 17 May 2027': '2027-05-17',
    'in May 2027': '2027-05',
    'on 17 Jan 2027': '2027-01-17',
    'in Jan. 2027': '2027-01',
    'in Sept 2027': '2027-09',
    'on Jan 17, 2027': '2027-01-17',
    'on January 17, 2027': '2027-01-17',
    'on 2027-01-17': '2027-01-17',
    'in 2027-01': '2027-01',
    'in Q1 2027': '2027-03',
    'in Q4 2027': '2027-12',
    'at the end of 2026': '2026-12-31',
    'The end of 2026 is near': '2026-12-31',
    'until 2027': '2027',
    'from 2027, at a new rate': '2027',
    'moves to 2027.': '2027',
    'gone by 2027': '2027',
  };
  for (const [text, iso] of Object.entries(forms)) assert.deepEqual(datesIn(text), [iso], text);
});

test('Dates are listed in the order the text names them, each once.', () => {
  const text = 'Until the end of 2026 it is $1, then from 17 May 2027 it is $2, and it ends in March 2028.';
  assert.deepEqual(datesIn(text), ['2026-12-31', '2027-05-17', '2028-03']);
});

test('A price, a count or a model name is not read as a date.', () => {
  for (const text of [
    '$2,026 a month',
    'from $2,026 a month',
    'up to 2,026 requests',
    'Codestral 2501',
    'upgrade to Codestral 2501',
    '2026 tokens',
    'from 1000 to 2048 tokens',
    'vectors of 256 to 2048 numbers',
    'cut from 3072 to 2048 dimensions',
    'gpt-4o-2024-08-06',
    'the 2027-28 season',
  ]) {
    assert.deepEqual(datesIn(text), [], text);
  }
});

test('A day that does not exist is not read as its month instead.', () => {
  assert.deepEqual(datesIn('on 30 February 2027'), []);
});

test('The long forms of a day and a month read as they did.', () => {
  assert.equal(MONTHS.length, 12);
  assert.equal(longDate('2026-09-20'), '20 September 2026');
  assert.equal(longMonth('2026-09'), 'September 2026');
  assert.equal(longMonth('2026'), '2026');
});

test('The typesetting module still offers the long forms, from the one place they are written.', () => {
  assert.equal(inline.longDate, longDate);
  assert.equal(inline.longMonth, longMonth);
});
