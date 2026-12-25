// Dates as the guide and the model directory write them: a year, a month or a
// day, as text. It imports nothing and reads no clock, so that the same files
// give the same build on any day, and it never asks the Date object, whose
// local time would make an answer depend on where the build ran.

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

// A date as a reader says it: 20 September 2026. The guide writes dates in
// one shape, so the shape lives in one place.
export function longDate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

// A month, where that is as precise as the source is: September 2026.
export function longMonth(iso) {
  const [year, month] = iso.split('-').map(Number);
  return month ? `${MONTHS[month - 1]} ${year}` : String(year);
}

const ISO = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/;
const two = (n) => String(n).padStart(2, '0');

function daysIn(year, month) {
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  return [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
}

// Whether text is YYYY, YYYY-MM or YYYY-MM-DD and names something real. There
// was no year nought, and nothing but text is taken, since a number has
// already lost what precision it was written with.
export function isDate(iso) {
  if (typeof iso !== 'string') return false;
  const m = ISO.exec(iso);
  if (!m) return false;
  const [year, month, day] = m.slice(1).map((part) => (part === undefined ? undefined : Number(part)));
  if (year === 0) return false;
  if (month === undefined) return true;
  if (month < 1 || month > 12) return false;
  return day === undefined || (day >= 1 && day <= daysIn(year, month));
}

function parts(iso) {
  if (!isDate(iso)) throw new Error(`Not a date: ${JSON.stringify(iso)}`);
  return iso.split('-').map(Number);
}

// The first and last day a date covers, which is how two dates of different
// precision can be compared without pretending either is finer than it is.
export function period(iso) {
  const [year, month, day] = parts(iso);
  const y = iso.slice(0, 4);
  if (day !== undefined) return { first: iso, last: iso };
  if (month !== undefined) return { first: `${iso}-01`, last: `${iso}-${two(daysIn(year, month))}` };
  return { first: `${y}-01-01`, last: `${y}-12-31` };
}

export function dateWords(iso) {
  const [, , day] = parts(iso);
  return day === undefined ? longMonth(iso) : longDate(iso);
}

// The forms a date takes in running text. A month's short name may carry a
// full stop, and September is shortened both ways.
const MONTH = `(?:${MONTHS.join('|')}|(?:Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec)\\b\\.?)`;
const monthNumber = (word) => MONTHS.findIndex((name) => name.startsWith(word.slice(0, 3))) + 1;
// A figure that is part of a price or of a longer number is no day.
const START = '(?<![\\p{L}\\d$£€]|\\d[.,])';
// A year is not the front of a longer number, such as "2026,000".
const END = '(?!\\d|[.,]\\d)';
const DAY = '(\\d{1,2})(?:st|nd|rd|th)?';

const iso = (year, month, day) => [year, month, day].filter((n) => n !== undefined).join('-');

// In order of how much each form says, so that the fuller reading claims its
// words first and no shorter one can count them again.
const FORMS = [
  [`${START}${DAY}\\s+(${MONTH})\\s+(\\d{4})${END}`, ([d, m, y]) => iso(y, two(monthNumber(m)), two(d))],
  [`(?<!\\p{L})(${MONTH})\\s+${DAY},?\\s+(\\d{4})${END}`, ([m, d, y]) => iso(y, two(monthNumber(m)), two(d))],
  // An ISO date inside a model's name, as in gpt-4o-2024-08-06, is part of the
  // name, so nothing may be joined to either end of one.
  ['(?<![\\p{L}\\d$._/-])(\\d{4})-(\\d{2})(?:-(\\d{2}))?(?![\\p{L}\\d_/-]|\\.\\d)', ([y, m, d]) => iso(y, m, d)],
  // A quarter is given as its last month, the latest it can mean.
  [`(?<![\\p{L}\\d])Q([1-4])\\s+(\\d{4})${END}`, ([q, y]) => iso(y, two(q * 3))],
  [`(?<!\\p{L})[Tt]he\\s+end\\s+of\\s+(\\d{4})${END}`, ([y]) => iso(y, '12', '31')],
  [`(?<!\\p{L})(${MONTH})\\s+(\\d{4})${END}`, ([m, y]) => iso(y, two(monthNumber(m)))],
  // A year alone is a date only after a word that makes it one, and not when
  // what follows shows it was a count.
  [
    `(?<!\\p{L})(?:[Uu]ntil|[Ff]rom|[Tt]o|[Bb]y)\\s+((?:19|20)\\d{2})${END}` +
      '(?![\\p{L}-]|\\s+(?:tokens?|characters|words|numbers|dimensions|pixels|parameters|requests|bytes|hours|minutes|seconds|languages)\\b)',
    ([y]) => y,
  ],
].map(([source, read]) => ({ pattern: new RegExp(source, 'dgu'), read }));

// Every stretch of the text that is a date, in the order they appear. A year
// after "until" and its like covers the year alone, not the word before it. A
// day that does not exist still claims its words, so that "30 February 2027"
// is not read as February.
function spans(text) {
  const found = [];
  FORMS.forEach(({ pattern, read }, form) => {
    for (const m of text.matchAll(pattern)) {
      const yearOnly = form === FORMS.length - 1;
      const [start, end] = m.indices[yearOnly ? 1 : 0];
      if (found.some((other) => start < other.end && end > other.start)) continue;
      found.push({ start, end, date: read(m.slice(1)) });
    }
  });
  return found.sort((a, b) => a.start - b.start);
}

export function datesIn(text) {
  return spans(text)
    .map((span) => span.date)
    .filter(isDate);
}

// Whether the text says this date in words, whole. A month or a year does not
// count where its words are only part of something more exact, but does where
// the text also says it on its own.
export function namesDate(text, date) {
  const words = dateWords(date).replace(/ /g, '\\s+');
  const exact = spans(text);
  return [...text.matchAll(new RegExp(`(?<!\\d)${words}(?!\\d)`, 'g'))].some((m) => {
    const start = m.index;
    const end = start + m[0].length;
    return !exact.some((s) => s.start <= start && s.end >= end && s.end - s.start > end - start);
  });
}
