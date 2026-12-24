// The model directory as a timeline: the same models as the list, drawn
// against time in three ways. By size, to show how they have grown; by
// ability, to show when each one arrived; and by lab, to show how often each
// brings out a new flagship.
//
// Every mark stands for one model and says which, in data-m, by its place in
// the list. So the build draws the pictures whole, a reader without
// JavaScript still has them, and src/reader.js needs no copy of the data to
// name a mark or to fade the ones a filter leaves out. The marks themselves
// are hidden from a screen reader, because the words beside each picture say
// what it shows, the slider beneath names every model in it, and the list
// holds everything.

import { esc, longMonth } from './inline.mjs';
import { ICONS } from './icons.mjs';
import { CAPABILITIES } from './models.mjs';

// ------------------------------------------------------------ the arithmetic

const UNIT = { T: 1e12, B: 1e9, M: 1e6 };

// How big a model is, from the words the directory gives its size in. The
// largest count wins, which is the whole of a mixture of experts and the
// biggest of a family. Words with no count in them say nothing, and the model
// goes with those whose makers never said.
export function parameters(size) {
  const counts = [...size.matchAll(/(\d+(?:\.\d+)?)\s?([TBM])\b/g)].map(([, n, unit]) => Number(n) * UNIT[unit]);
  return counts.length ? Math.max(...counts) : null;
}

// A count as people say it: 2.8T, 175B, 82M.
export function inWords(count) {
  const [unit, by] = Object.entries(UNIT).find(([, by]) => count >= by) ?? ['M', UNIT.M];
  return `${Number((count / by).toPrecision(3))}${unit}`;
}

// The middle of a list of numbers.
export function middle(numbers) {
  const sorted = [...numbers].sort((a, b) => a - b);
  const half = sorted.length >> 1;
  return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
}

const yearOf = (m) => Number(m.released.slice(0, 4));
const monthsIn = (released) => Number(released.slice(0, 4)) * 12 + Number(released.slice(5, 7)) - 1;

// Time across the page. The first years hold a handful of models, and drawn
// at full width they would take a third of the picture to show five of them,
// so every early year with fewer than QUIET models is drawn narrower. The
// page says so beside the picture, and the lines at the turn of each year
// show it.
const QUIET = 10;
const NARROW = 0.25;

export function timeScale(models) {
  const dated = models.filter((m) => m.released.length === 7).map((m) => m.released);
  const first = Math.min(...models.map(yearOf));
  const end = Math.max(...dated.map(monthsIn)) + 1;
  const lastYear = Math.floor((end - 1) / 12);
  const years = [];
  let quiet = true;
  let across = 0;
  for (let year = first; year <= lastYear; year++) {
    quiet = quiet && models.filter((m) => yearOf(m) === year).length < QUIET;
    const months = Math.min(12, end - year * 12);
    const month = quiet ? NARROW : 1;
    years.push({ year, quiet, months, month, start: across });
    across += months * month;
  }
  for (const y of years) {
    y.start /= across;
    y.month /= across;
    y.width = y.months * y.month;
  }
  // Where a month begins, and how wide it is. A model dated only by its year
  // sits in the middle of it.
  const at = (released) => {
    const y = years.find((y) => y.year === Number(released.slice(0, 4)));
    if (!y) throw new Error(`"${released}" is outside the timeline`);
    const month = released.length === 7 ? Number(released.slice(5, 7)) - 1 : (y.months - 1) >> 1;
    return { start: y.start + month * y.month, width: y.month };
  };
  return { years, at };
}

// Models that share a month, oldest month first and newest model last.
function byMonth(models, scale) {
  const months = new Map();
  for (const m of [...models].reverse()) {
    const { start, width } = scale.at(m.released);
    if (!months.has(start)) months.set(start, { start, width, models: [] });
    months.get(start).models.push(m);
  }
  return [...months.values()].sort((a, b) => a.start - b.start);
}

// Where each model of known size sits: across by its month, up by its size on
// a scale where each step is ten times the last. Dates are only good to a
// month, so models of a month spread out within it rather than on top of one
// another, the largest first.
const SLOTS = [0.27, 0.73, 0.5];
const APART = 0.022;

export function sizes(dir, scale) {
  const known = dir.models.filter((m) => parameters(m.size));
  const counts = known.map((m) => parameters(m.size));
  const low = Math.log10(Math.min(...counts) * 0.6);
  const high = Math.log10(Math.max(...counts) * 1.9);
  const up = (count) => (Math.log10(count) - low) / (high - low);
  const placed = byMonth(known, scale).flatMap(({ start, width, models }) => {
    const taken = SLOTS.map(() => []);
    return [...models]
      .sort((a, b) => parameters(b.size) - parameters(a.size))
      .map((model) => {
        const count = parameters(model.size);
        const y = up(count);
        const room = taken.map((ys) => Math.min(1, ...ys.map((other) => Math.abs(other - y))));
        let slot = room.findIndex((gap) => gap >= APART);
        if (slot === -1) slot = room.indexOf(Math.max(...room));
        taken[slot].push(y);
        return { model, count, x: start + width * SLOTS[slot], y };
      });
  });
  const ticks = Object.values(UNIT)
    .flatMap((by) => [1, 10, 100].map((n) => n * by))
    .filter((count) => up(count) > 0.02 && up(count) < 0.99)
    .sort((a, b) => a - b)
    .map((count) => ({ count, y: up(count) }));
  return { placed, ticks, up };
}

// Each model that was the largest anybody had published the size of.
export function records(placed) {
  const found = [];
  for (const mark of [...placed].sort((a, b) => a.x - b.x || a.count - b.count))
    if (!found.length || mark.count > found.at(-1).count) found.push(mark);
  return found;
}

// The middle model of each year that has enough of them to have a middle.
export function middles(placed, scale) {
  return scale.years.flatMap((y) => {
    const counts = placed.filter((p) => yearOf(p.model) === y.year).map((p) => p.count);
    return counts.length < QUIET ? [] : [{ ...y, count: middle(counts) }];
  });
}

// What models can do, in the order each ability first appears.
export function abilities(dir) {
  return dir.capabilities
    .map((key) => {
      const models = dir.models.filter((m) => m.does.includes(key));
      const dated = models.filter((m) => m.released.length === 7);
      const earliest = Math.min(...dated.map((m) => monthsIn(m.released)));
      return { key, models, first: dated.filter((m) => monthsIn(m.released) === earliest).at(-1) };
    })
    .sort((a, b) => a.first.released.localeCompare(b.first.released));
}

// The labs with enough flagships to have a rhythm, the quickest first. The
// gap is the middle one, so that a single long wait does not speak for a lab.
const RHYTHM = 4;

export function labs(dir) {
  return dir.providers
    .map((name) => {
      const models = dir.models.filter((m) => m.provider === name);
      const flagships = models.filter((m) => m.flagship).reverse();
      const gaps = flagships.slice(1).map((m, i) => ({
        year: yearOf(m),
        months: monthsIn(m.released) - monthsIn(flagships[i].released),
      }));
      return { name, models, flagships, gaps };
    })
    .filter((lab) => lab.flagships.length >= RHYTHM)
    .map((lab) => ({ ...lab, gap: middle(lab.gaps.map((g) => g.months)) }))
    .sort((a, b) => a.gap - b.gap || b.flagships.length - a.flagships.length || a.name.localeCompare(b.name));
}

// --------------------------------------------------------------- the pictures

// A place across or up the picture, short enough to write six hundred times.
const spot = (n) => String(Number(n.toFixed(4)));
const months = (n) => `${n} ${n === 1 ? 'month' : 'months'}`;

function gridlines(scale) {
  return scale.years.map((y) => `<span class="tl-year" style="--x:${spot(y.start)}"></span>`).join('');
}

// The years along an edge of a picture. The narrow ones share a label, since
// there is no room for one each.
function yearLabels(scale, note = () => '') {
  const quiet = scale.years.filter((y) => y.quiet);
  const spans = scale.years
    .filter((y) => !y.quiet)
    .map((y) => ({ ...y, long: `${y.year}`, short: `’${y.year % 100}` }));
  if (quiet.length) {
    const [a, b] = [quiet[0], quiet.at(-1)];
    const text = a === b ? `${a.year}` : `${a.year}–${b.year % 100}`;
    spans.unshift({ ...a, long: text, short: `’${a.year % 100}`, width: b.start + b.width - a.start });
  }
  return `<div class="tl-years">${spans
    .map(
      (y) =>
        `<span class="tl-when" style="--x:${spot(y.start)};--w:${spot(y.width)}"><span class="tl-long">${
          y.long
        }</span><span class="tl-short">${y.short}</span>${note(y)}</span>`,
    )
    .join('')}</div>`;
}

const columns = (list, scale, place) =>
  byMonth(list, scale)
    .map(
      ({ start, width, models }) =>
        `<span class="tl-col" style="--x:${spot(start)};--w:${spot(width)}">${models
          .map((m) => `<i data-m="${place.get(m)}"></i>`)
          .join('')}</span>`,
    )
    .join('');

const tallest = (list, scale) => Math.max(...byMonth(list, scale).map((c) => c.models.length));

const legend = (items) =>
  `<ul class="tl-legend" role="list">${items
    .map(([key, text]) => `<li><span class="tl-key ${key}" aria-hidden="true"></span>${text}</li>`)
    .join('')}</ul>`;

function sizeView(dir, scale, place) {
  const { placed, ticks } = sizes(dir, scale);
  const steps = records(placed);
  const years = middles(placed, scale);
  const unsaid = dir.models.filter((m) => !parameters(m.size));
  const hosted = unsaid.filter((m) => m.access === 'hosted').length;
  const [first, last] = [steps[0], steps.at(-1)];
  const [early, late] = [years[0], years.at(-1)];

  // The largest so far, as a stair: along at one model's size, then up at the
  // next. A step is named only where it is a real climb, since three models
  // within a few billion of one another would write over each other.
  let named = 0;
  const stair = steps
    .map((step, i) => {
      const next = steps[i + 1];
      const below = steps[i - 1];
      const climb = named ? step.count / named : Infinity;
      const label = climb >= 1.5 || step === last;
      if (label) named = step.count;
      // The first has nothing to its left, so its name goes beneath it. An
      // early one starts at its step, and one that climbs too little to clear
      // the step before goes above.
      const where = !below
        ? ' is-below'
        : step.x < 0.2
          ? ' is-start'
          : step.count / below.count < 1.3
            ? ' is-above'
            : '';
      const kind = `${where}${step === last ? ' is-last' : climb < 3 ? ' is-minor' : ''}`;
      return `<span class="tl-along" style="--x:${spot(step.x)};--w:${spot((next ? next.x : 1) - step.x)};--y:${spot(
        step.y,
      )}"></span>${
        below
          ? `<span class="tl-rise" style="--x:${spot(step.x)};--y:${spot(below.y)};--h:${spot(step.y - below.y)}"></span>`
          : ''
      }${
        label
          ? `<span class="tl-name${kind}" style="--x:${spot(step.x)};--y:${spot(step.y)}">${esc(
              step.model.name,
            )} <b>${inWords(step.count)}</b></span>`
          : ''
      }`;
    })
    .join('');

  const fact = `The largest size anybody has published went from ${inWords(first.count)} in ${esc(
    first.model.name,
  )}, in ${longMonth(first.model.released)}, to ${inWords(last.count)} in ${esc(last.model.name)}, in ${longMonth(
    last.model.released,
  )}. The middle model of ${early.year} was ${inWords(early.count)}. In ${late.year} it is ${inWords(late.count)}.`;

  const chart = `${legend([
    ['is-mark', 'One model'],
    ['is-stair', 'The largest so far'],
    ['is-middle', 'The middle model of the year'],
  ])}<div class="tl-chart tl-sizes" aria-hidden="true"><div class="tl-ticks">${ticks
    .map((t) => `<span class="tl-tick" style="--y:${spot(t.y)}">${inWords(t.count)}</span>`)
    .join('')}</div><div class="tl-plot">${gridlines(scale)}${ticks
    .map((t) => `<span class="tl-line" style="--y:${spot(t.y)}"></span>`)
    .join('')}${placed
    .map((p) => `<i data-m="${place.get(p.model)}" style="--x:${spot(p.x)};--y:${spot(p.y)}"></i>`)
    .join('')}${years
    .map(
      (y) =>
        `<span class="tl-middle" style="--x:${spot(y.start)};--w:${spot(y.width)};--y:${spot(
          sizes(dir, scale).up(y.count),
        )}"></span>`,
    )
    .join('')}${stair}</div>${yearLabels(scale, (y) => {
    const found = years.find((m) => m.year === y.year);
    return found ? `<span class="tl-note"><span class="tl-wide">middle </span>${inWords(found.count)}</span>` : '';
  })}</div><h3 class="tl-sub">Size not published</h3><p class="tl-fact">${unsaid.length} models, ${hosted} of them hosted. Each mark is one model in the month it came out.</p><div class="tl-chart tl-unsaid" aria-hidden="true"><div class="tl-plot" style="--n:${tallest(
    unsaid,
    scale,
  )}">${gridlines(scale)}${columns(unsaid, scale, place)}</div>${yearLabels(scale)}</div>`;
  return { fact, chart };
}

// One row: what it is on the left, and its marks against time on the right.
const lane = (head, plot, n) =>
  `<li class="tl-lane grid-12"><div class="tl-head">${head}</div><div class="tl-plot" aria-hidden="true" style="--n:${n}">${plot}</div></li>`;

const lanes = (kind, scale, rows) => {
  const edge = `<div class="tl-edge grid-12" aria-hidden="true">${yearLabels(scale)}</div>`;
  return `<div class="tl-lanes ${kind}">${edge}<ol class="tl-rows" role="list">${rows}</ol>${edge}</div>`;
};

function abilityView(dir, scale, place) {
  const all = abilities(dir);
  const newest = all.at(-1);
  const year = scale.years.at(-1).year;
  const chat = (y) => dir.models.filter((m) => yearOf(m) === y && m.does.includes('chat'));
  const share = (y, key) => Math.round((chat(y).filter((m) => m.does.includes(key)).length / chat(y).length) * 100);
  const fact = `${CAPABILITIES[newest.key].label} came last: the first model here to have it is ${esc(
    newest.first.name,
  )}, from ${longMonth(newest.first.released)}. Of the chat models released in ${year}, ${share(
    year,
    'reasoning',
  )}% reason and ${share(year, 'vision')}% read images. In ${year - 2} it was ${share(
    year - 2,
    'reasoning',
  )}% and ${share(year - 2, 'vision')}%.`;
  const rows = all
    .map(({ key, models, first }) => {
      const icon = ICONS[`cap${key[0].toUpperCase()}${key.slice(1)}`];
      return lane(
        `<h3 class="tl-title">${icon}<span>${esc(CAPABILITIES[key].label)}</span></h3><p>First here: ${esc(
          first.name,
        )}, ${longMonth(first.released)}. ${models.length} models in all.</p>`,
        `${gridlines(scale)}${columns(models, scale, place)}`,
        tallest(models, scale),
      );
    })
    .join('');
  return { fact, chart: lanes('tl-abilities', scale, rows) };
}

function labView(dir, scale, place) {
  const all = labs(dir);
  const last = scale.years.at(-1).year;
  const waits = (y) => middle(all.flatMap((lab) => lab.gaps.filter((g) => g.year === y).map((g) => g.months)));
  const fact = `Across these ${all.length} labs, the usual wait for a flagship was ${months(waits(last - 2))} in ${
    last - 2
  }, ${months(waits(last - 1))} in ${last - 1} and ${months(waits(last))} in ${last}.`;
  const rows = all
    .map((lab) => {
      const spots = lab.flagships.map((m) => {
        const { start, width } = scale.at(m.released);
        return { m, x: start + width / 2 };
      });
      const others = lab.models.filter((m) => !m.flagship);
      const newest = lab.flagships.at(-1);
      return lane(
        `<h3 class="tl-title"><span>${esc(lab.name)}</span></h3><p>Every ${lab.gap === 1 ? 'month' : `${lab.gap} months`} or so. Latest: ${esc(newest.name)}.</p>`,
        `${gridlines(scale)}<span class="tl-line-up" style="--x:${spot(spots[0].x)};--w:${spot(
          spots.at(-1).x - spots[0].x,
        )}"></span>${others.length ? columns(others, scale, place) : ''}${spots
          .map((s) => `<i class="is-flagship" data-m="${place.get(s.m)}" style="--x:${spot(s.x)}"></i>`)
          .join('')}`,
        others.length ? tallest(others, scale) : 0,
      );
    })
    .join('');
  const chart = `${legend([
    ['is-flagship', 'A flagship'],
    ['is-wait', 'The wait for the next'],
    ['is-other', 'Another model from the same lab'],
  ])}${lanes('tl-labs', scale, rows)}`;
  return { fact, chart };
}

// The three pictures, by the name each view goes by, and the sentence that
// says what each one shows, worked out from the same models as the marks.
export function timeline(dir) {
  const scale = timeScale(dir.models);
  const place = new Map(dir.models.map((m, i) => [m, i]));
  return {
    size: sizeView(dir, scale, place),
    ability: abilityView(dir, scale, place),
    lab: labView(dir, scale, place),
  };
}
