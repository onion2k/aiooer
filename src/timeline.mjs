// The model directory as a timeline: the same models as the list, drawn
// against time in three ways. By size, to show how they have grown; by
// ability, to show when each one arrived; and by lab, to show how often each
// brings out a new flagship. Each can be drawn for one ability, for one year
// and, for sizes, on three scales.
//
// Every mark stands for one model and says which, in data-m, by its place in
// the list. The marks are hidden from a screen reader, because the words
// beside each picture say what it shows, the slider beneath names every model
// in it, and the list holds everything.
//
// The build draws the pictures a page opens with, so a reader without
// JavaScript has them whole. There are several hundred others, one for each
// mix of choices, and the page draws those as they are asked for, with the
// same code: drawing() is written into the page by its source, as the
// calculator's arithmetic is, so that the two cannot disagree. That is why
// everything is inside the one function. Nothing in it may name anything
// outside it, and drawingSource() stops the build if it does.

import { ICONS } from './icons.mjs';
import { esc, smartPlain } from './inline.mjs';
import { CAPABILITIES } from './models.mjs';

export function drawing({ labels, icons, views }) {
  const esc = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // ---------------------------------------------------------- the arithmetic

  const UNIT = { T: 1e12, B: 1e9, M: 1e6 };

  // How big a model is, from the words the directory gives its size in. The
  // largest count wins, which is the whole of a mixture of experts and the
  // biggest of a family. Words with no count in them say nothing, and the
  // model goes with those whose makers never said.
  const parameters = (size) => {
    const counts = [...size.matchAll(/(\d+(?:\.\d+)?)\s?([TBM])\b/g)].map(([, n, unit]) => Number(n) * UNIT[unit]);
    return counts.length ? Math.max(...counts) : null;
  };

  // A count as people say it: 2.8T, 175B, 82M.
  const inWords = (count) => {
    const [unit, by] = Object.entries(UNIT).find(([, by]) => count >= by) ?? ['M', UNIT.M];
    return `${Number((count / by).toPrecision(3))}${unit}`;
  };

  // The middle of a list of numbers.
  const middle = (numbers) => {
    const sorted = [...numbers].sort((a, b) => a - b);
    const half = sorted.length >> 1;
    return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
  };

  const MONTHS = 'January February March April May June July August September October November December'.split(' ');
  const yearOf = (m) => Number(m.released.slice(0, 4));
  const monthsIn = (released) => Number(released.slice(0, 4)) * 12 + Number(released.slice(5, 7)) - 1;
  const dated = (m) => m.released.length === 7;
  const when = (released) =>
    released.length === 7 ? `${MONTHS[Number(released.slice(5, 7)) - 1]} ${released.slice(0, 4)}` : released;

  // Time across the page. The first years hold a handful of models, and drawn
  // at full width they would take a third of the picture to show five of
  // them, so every early year with less than its SHARE of all the models is
  // drawn narrower, or with fewer than QUIET where the whole list is short.
  // The page says so beside the picture, and the lines at the turn of each
  // year show it. One year on its own has the whole width.
  const QUIET = 10;
  const SHARE = 1 / 25;
  const NARROW = 0.25;

  const timeScale = (models, only) => {
    const years = [];
    if (only) years.push({ year: only, quiet: false, months: 12, month: 1 / 12, start: 0, width: 1 });
    else {
      const first = Math.min(...models.map(yearOf));
      const end = Math.max(...models.filter(dated).map((m) => monthsIn(m.released))) + 1;
      const lastYear = Math.floor((end - 1) / 12);
      let quiet = true;
      let across = 0;
      for (let year = first; year <= lastYear; year++) {
        quiet = quiet && models.filter((m) => yearOf(m) === year).length < Math.max(QUIET, models.length * SHARE);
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
    }
    // Where a month begins, and how wide it is. A model dated only by its
    // year sits in the middle of it.
    const at = (released) => {
      const y = years.find((y) => y.year === Number(released.slice(0, 4)));
      if (!y) throw new Error(`"${released}" is outside the timeline`);
      const month = released.length === 7 ? Number(released.slice(5, 7)) - 1 : (y.months - 1) >> 1;
      return { start: y.start + month * y.month, width: y.month };
    };
    return { years, at, only };
  };

  // Models that share a month, oldest month first and newest model last.
  const byMonth = (models, scale) => {
    const months = new Map();
    for (const m of [...models].reverse()) {
      const { start, width } = scale.at(m.released);
      if (!months.has(start)) months.set(start, { start, width, models: [] });
      months.get(start).models.push(m);
    }
    return [...months.values()].sort((a, b) => a.start - b.start);
  };

  // The middle model of each year that has enough of them to have a middle.
  const middles = (known, scale) =>
    scale.years.flatMap((y) => {
      const counts = known.filter((m) => yearOf(m) === y.year).map((m) => m.count);
      return counts.length < QUIET ? [] : [{ ...y, count: middle(counts) }];
    });

  // The three ways up the side of the picture of sizes. In tenfold steps the
  // small models and the giants can both be read. In even steps the picture
  // shows how far the giants have pulled away. Against the middle, a model is
  // measured by the others of its own year.
  const tenfold = (values) => {
    const low = Math.log10(Math.min(...values) * 0.6);
    const high = Math.log10(Math.max(...values) * 1.9);
    const up = (value) => (Math.log10(value) - low) / (high - low);
    const steps = [];
    for (let n = Math.ceil(low); n <= high; n++) steps.push(10 ** n);
    return { up, steps: steps.filter((value) => up(value) > 0.02 && up(value) < 0.99) };
  };

  const even = (values) => {
    const high = Math.max(...values) * 1.08;
    const rough = high / 5;
    const by = 10 ** Math.floor(Math.log10(rough));
    const step = [1, 2, 5, 10].map((n) => n * by).find((n) => n >= rough);
    const steps = [];
    for (let value = step; value < high * 0.99; value += step) steps.push(value);
    return { up: (value) => value / high, steps };
  };

  const times = (ratio) => {
    if (ratio >= 0.999) return `${Number(ratio.toPrecision(ratio < 10 ? 2 : 3))}×`;
    return `1/${Math.round(1 / ratio)}`;
  };

  // Where each model of known size sits: across by its month, and up by its
  // size. Dates are only good to a month, so the models of a month that would
  // touch spread out from the middle of it, side by side, and one with nothing
  // near its size sits in the middle. A month has room for a few abreast, and
  // when there are more they share it evenly. Marks are apart when the gap
  // between them is the height of one, as a share of the picture at its
  // shortest. A year on its own has wider months and larger marks.
  const CROWD = { abreast: 5, apart: 0.0095 };
  const YEAR_CROWD = { abreast: 7, apart: 0.016 };

  const place = (known, scale, up) =>
    byMonth(known, scale).flatMap(({ start, width, models }) => {
      const { abreast, apart } = scale.only ? YEAR_CROWD : CROWD;
      const crowds = [];
      let last = Infinity;
      for (const m of [...models].sort((a, b) => b.count - a.count)) {
        const y = up(m);
        if (last - y >= apart) crowds.push({ marks: [], lanes: [] });
        const { marks, lanes } = crowds[crowds.length - 1];
        const free = lanes.findIndex((lowest) => lowest - y >= apart);
        const lane = free === -1 ? lanes.length : free;
        lanes[lane] = y;
        marks.push({ m, y, lane });
        last = y;
      }
      return crowds.flatMap(({ marks, lanes }) => {
        const step = width / Math.max(abreast, lanes.length);
        const centre = start + width / 2 - (lanes.length % 2 ? 0 : step / 2);
        return marks.map(({ m, y, lane }) => ({ m, x: centre + step * (lane % 2 ? (lane + 1) / 2 : -lane / 2), y }));
      });
    });

  // Each model that was the largest anybody had published the size of. Dates
  // are good to a month, so of the models that share one only the largest can
  // count, since nobody here knows which of them came first.
  const records = (placed) => {
    const found = [];
    const months = new Map();
    for (const mark of placed)
      if (!(months.get(mark.m.released)?.m.count >= mark.m.count)) months.set(mark.m.released, mark);
    for (const mark of [...months.values()].sort((a, b) => a.x - b.x))
      if (!found.length || mark.m.count > found[found.length - 1].m.count) found.push(mark);
    return found;
  };

  // What models can do, in the order each ability first appears.
  const abilities = (models) =>
    Object.keys(labels)
      .map((key) => {
        const mine = models.filter((m) => m.does.includes(key));
        const known = mine.filter(dated);
        const earliest = Math.min(...known.map((m) => monthsIn(m.released)));
        return { key, models: mine, first: known.filter((m) => monthsIn(m.released) === earliest).pop() };
      })
      .sort((a, b) => a.first.released.localeCompare(b.first.released));

  // The labs with enough flagships to have a rhythm, the quickest first. The
  // gap is the middle one, so that a single long wait does not speak for a
  // lab.
  const RHYTHM = 4;

  const labs = (models) =>
    [...new Set(models.map((m) => m.provider))]
      .sort()
      .map((name) => {
        const mine = models.filter((m) => m.provider === name);
        const flagships = mine.filter((m) => m.flagship).reverse();
        const gaps = flagships.slice(1).map((m, i) => ({
          year: yearOf(m),
          months: monthsIn(m.released) - monthsIn(flagships[i].released),
        }));
        return { name, models: mine, flagships, gaps };
      })
      .filter((lab) => lab.flagships.length >= RHYTHM)
      .map((lab) => ({ ...lab, gap: middle(lab.gaps.map((g) => g.months)) }))
      .sort((a, b) => a.gap - b.gap || b.flagships.length - a.flagships.length || a.name.localeCompare(b.name));

  // The labs whose models do one thing, in the order their first one came
  // out, so that the picture reads as who arrived when. A long list keeps a
  // row for each lab with more than one such model, the busiest twenty at
  // most, and the rest share the last row, so that no model is left out.
  const ROWS = 20;

  const makers = (does) => {
    const by = new Map();
    for (const m of [...does].reverse()) by.set(m.provider, [...(by.get(m.provider) ?? []), m]);
    const all = [...by].map(([name, models]) => ({ name, models }));
    const busiest = [...all].sort((a, b) => b.models.length - a.models.length);
    const own = all.length <= ROWS ? all : busiest.filter((lab) => lab.models.length > 1).slice(0, ROWS);
    return {
      all,
      busiest,
      rows: all.filter((lab) => own.includes(lab)),
      rest: all.filter((lab) => !own.includes(lab)),
    };
  };

  // ------------------------------------------------------------ the pictures

  // A place across or up the picture, short enough to write six hundred times.
  const spot = (n) => String(Number(n.toFixed(4)));
  const months = (n) => `${n} ${n === 1 ? 'month' : 'months'}`;
  const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

  const gridlines = (scale) =>
    (scale.only ? MONTHS.map((_, i) => i / 12) : scale.years.map((y) => y.start))
      .map((x) => `<span class="tl-year" style="--x:${spot(x)}"></span>`)
      .join('');

  // The years along an edge of a picture, or the months of one year. The
  // narrow years share a label, since there is no room for one each.
  const edgeLabels = (scale, note = () => '') => {
    let spans;
    if (scale.only)
      spans = MONTHS.map((name, i) => ({ start: i / 12, width: 1 / 12, long: name.slice(0, 3), short: name[0] }));
    else {
      const quiet = scale.years.filter((y) => y.quiet);
      spans = scale.years.filter((y) => !y.quiet).map((y) => ({ ...y, long: `${y.year}`, short: `’${y.year % 100}` }));
      if (quiet.length) {
        const [a, b] = [quiet[0], quiet[quiet.length - 1]];
        const text = a === b ? `${a.year}` : `${a.year}–${b.year % 100}`;
        spans.unshift({ ...a, long: text, short: `’${a.year % 100}`, width: b.start + b.width - a.start });
      }
    }
    return `<div class="tl-years${scale.only ? ' is-months' : ''}">${spans
      .map(
        (y) =>
          `<span class="tl-when" style="--x:${spot(y.start)};--w:${spot(y.width)}"><span class="tl-long">${
            y.long
          }</span><span class="tl-short">${y.short}</span>${note(y)}</span>`,
      )
      .join('')}</div>`;
  };

  const columns = (list, scale) =>
    byMonth(list, scale)
      .map(
        ({ start, width, models }) =>
          `<span class="tl-col" style="--x:${spot(start)};--w:${spot(width)}">${models
            .map((m) => `<i data-m="${m.i}"></i>`)
            .join('')}</span>`,
      )
      .join('');

  const tallest = (list, scale) => Math.max(0, ...byMonth(list, scale).map((c) => c.models.length));

  const swatch = (kind, text) => `<li><span class="tl-key ${kind}" aria-hidden="true"></span>${text}</li>`;
  const legend = (...items) => `<ul class="tl-legend" role="list">${items.join('')}</ul>`;

  // The picture of sizes at its smallest, in letters across and down: on a
  // wide window, on a narrower one, on a phone, and on the narrowest phone or
  // one with the largest text. Nothing here can measure a name, so each is
  // allowed wide letters on the smallest picture of its kind. The names that
  // do not fit one of them carry its word, and the stylesheet hides them there.
  const ROOMS = [
    { across: 0.41 / 58, down: 1 / 28 },
    { across: 0.41 / 38, down: 1 / 28, not: ' is-full' },
    { across: 0.41 / 17, down: 1 / 22, not: ' is-wide' },
    { across: 0.41 / 7.5, down: 1 / 22, not: ' is-roomy' },
  ];

  // Finds each name a place where it covers neither a line nor another name:
  // to the left of its mark, above it running back, above it running on, or
  // for the first of all, below. It takes the one that holds on the most
  // kinds of window, and the names given first have the pick. The marks to
  // avoid are for a picture in which the space beside a named one is not
  // empty.
  const nameMarks = (wanted, avoid = []) => {
    const taken = ROOMS.map(() => []);
    for (const { m, x, y } of avoid)
      for (const room of taken.slice(0, 2))
        room.push({ m, left: x - 0.004, right: x + 0.004, low: y - 0.008, high: y + 0.008 });
    const put = [];
    for (const { mark, said, floor, room, first, kind } of wanted) {
      const { x, y } = mark;
      const places = ROOMS.map(({ across, down }, i) => {
        const wide = (mark.m.name.length + said.length + 2) * across;
        return [
          ['', x - wide, x, y - 0.5 * down, y + 0.5 * down, y - floor >= 0.6 * down],
          [' is-above', x - wide, x, y + 0.35 * down, y + 1.35 * down, true],
          [' is-start', x, x + wide, y + 0.35 * down, y + 1.35 * down, x + wide <= room],
          [' is-below', x, x + wide, y - 1.1 * down, y - 0.1 * down, first && y > 2 * down],
        ].map(([where, left, right, low, high, ok]) => ({
          where,
          box: { left, right, low, high },
          free:
            ok &&
            left >= 0 &&
            right <= 1 &&
            !taken[i].some((t) => t.m !== mark.m && t.left < right && t.right > left && t.low < high && t.high > low),
        }));
      });
      const holds = places[0].map((p, at) => (p.free ? places.filter((all) => all[at].free).length : 0));
      const at = holds.indexOf(Math.max(...holds));
      if (!holds[at]) continue;
      const hidden = places.map((all, i) => {
        if (all[at].free) taken[i].push(all[at].box);
        return all[at].free ? '' : ROOMS[i].not;
      });
      put.push(
        `<span class="tl-name${places[0][at].where}${kind}${hidden.join('')}" style="--x:${spot(x)};--y:${spot(
          y,
        )}">${esc(mark.m.name)} <b>${said}</b></span>`,
      );
    }
    return put.join('');
  };

  // The largest so far, as a stair: along at one model's size, then up at the
  // next. A step is named only where it is a real climb, since three models
  // within a few billion of one another would write over each other. The last
  // has first pick of the space, then the greatest climbs.
  const stair = (steps) => {
    const lines = steps
      .map((step, i) => {
        const next = steps[i + 1];
        const below = steps[i - 1];
        return `<span class="tl-along" style="--x:${spot(step.x)};--w:${spot((next ? next.x : 1) - step.x)};--y:${spot(
          step.y,
        )}"></span>${
          below
            ? `<span class="tl-rise" style="--x:${spot(step.x)};--y:${spot(below.y)};--h:${spot(step.y - below.y)}"></span>`
            : ''
        }`;
      })
      .join('');
    let named = null;
    const wanted = steps.flatMap((mark, i) => {
      const last = i === steps.length - 1;
      const climb = named === null ? 1 : mark.y - named;
      if (climb < 0.0345 && !last) return [];
      named = mark.y;
      return [
        {
          mark,
          climb: last ? 2 : climb,
          said: inWords(mark.m.count),
          floor: i ? steps[i - 1].y : mark.y,
          room: last ? 1 : steps[i + 1].x,
          first: !i,
          kind: last ? ' is-last' : '',
        },
      ];
    });
    return lines + nameMarks(wanted.sort((a, b) => b.climb - a.climb));
  };

  const SCALES = ['tenfold', 'even', 'middle'];

  const sizeView = (all, { ability, year, scale: kind }) => {
    const here = year ? all.filter((m) => yearOf(m) === year) : all;
    const time = timeScale(all, year);
    const does = (m) => ability === 'all' || m.does.includes(ability);
    const known = here.filter((m) => m.count);
    const yearly = middles(known, time);
    const against = (m) => yearly.find((y) => y.year === yearOf(m))?.count;

    // Measured against the middle of its year, a model from a year with too
    // few to have a middle has no place, and the words say so.
    const drawn = kind === 'middle' ? known.filter(against) : known;
    const value = kind === 'middle' ? (m) => m.count / against(m) : (m) => m.count;
    const chosen = here.filter(does);
    const whole = ability === 'all' && !year;
    const mine = known.filter(does);
    const unsaid = here.filter((m) => !m.count);

    let plot = '';
    let ticks = '';
    let placed = [];
    let side = null;
    if (drawn.length) {
      side = (kind === 'even' ? even : tenfold)(drawn.map(value));
      placed = place(drawn, time, (m) => side.up(value(m)));
      const word = kind === 'middle' ? times : inWords;
      ticks = side.steps
        .map((step) => `<span class="tl-tick" style="--y:${spot(side.up(step))}">${word(step)}</span>`)
        .join('');
      plot = `${side.steps.map((step) => `<span class="tl-line" style="--y:${spot(side.up(step))}"></span>`).join('')}`;
    }
    const marks = placed.filter((p) => does(p.m));
    const steps = records(marks);
    const own = middles(mine, time);
    const dashes = (list) =>
      list
        .map(
          (y) =>
            `<span class="tl-middle" style="--x:${spot(y.start)};--w:${spot(y.width)};--y:${spot(side.up(y.up))}"></span>`,
        )
        .join('');
    const tops = yearly.flatMap((y) => {
      const best = marks.filter((p) => yearOf(p.m) === y.year).sort((a, b) => b.m.count - a.m.count)[0];
      return best ? [{ y, best }] : [];
    });
    // The marks the story is about are larger than the rest, and drawn first,
    // so that one of these never hides a smaller model beside it.
    const told = kind === 'middle' ? tops.map(({ best }) => best) : steps;
    const dot = (p, top) => `<i${top} data-m="${p.m.i}" style="--x:${spot(p.x)};--y:${spot(p.y)}"></i>`;
    plot += told.map((p) => dot(p, ' class="is-top"')).join('');
    plot += placed.flatMap((p) => (told.includes(p) ? [] : [dot(p, '')])).join('');

    let story = '';
    if (kind === 'middle' && side)
      story =
        dashes(yearly.map((y) => ({ ...y, up: 1 }))) +
        nameMarks(
          [...tops].reverse().map(({ best }, i) => ({
            mark: best,
            said: times(value(best.m)),
            floor: 0,
            room: 1,
            first: false,
            kind: i ? '' : ' is-last',
          })),
          placed,
        );
    else if (side) story = dashes(own.map((y) => ({ ...y, up: y.count }))) + stair(steps);

    // What it shows, in words.
    const say = [];
    const that = ability === 'all' ? 'models here' : 'models that do this';
    const [only] = chosen;
    if (!chosen.length) say.push(`No model here that does this came out in ${year}.`);
    else if (year && chosen.length === 1)
      say.push(
        `Only one model here${ability === 'all' ? '' : ' that does this'} came out in ${year}: ${esc(only.name)}, ${
          only.count ? `at ${inWords(only.count)}` : 'whose size was not published'
        }.`,
      );
    else if (!whole)
      say.push(
        `${year ? `In ${year}, ${mine.length || 'none'}` : mine.length || 'None'} of the ${chosen.length} ${that} ${
          year ? 'published' : mine.length === 1 ? 'publishes' : 'publish'
        } a size.`,
      );
    if (kind === 'middle') {
      const [a, b] = [tops[0], tops[tops.length - 1]];
      const far = ({ best }) => `${times(value(best.m))} the size of the middle model`;
      if (!yearly.length && year) say.push(`Too few models of ${year} published one for there to be a middle.`);
      else if (a && a !== b)
        say.push(
          `The largest of ${a.y.year}, ${esc(a.best.m.name)}, was ${far(a)} of that year. In ${b.y.year} it is ${esc(
            b.best.m.name,
          )}, at ${times(value(b.best.m))}.`,
        );
      else if (a) say.push(`The largest, ${esc(a.best.m.name)}, was ${far(a)} of the year.`);
    } else if (steps.length && chosen.length > 1) {
      const [a, b] = [steps[0].m, steps[steps.length - 1].m];
      const at = (m) => `${inWords(m.count)} in ${esc(m.name)}, in ${when(m.released)}`;
      const largest = whole ? 'The largest size anybody has published' : 'The largest';
      say.push(a === b ? `${largest} is ${at(a)}.` : `${largest} went from ${at(a)}, to ${at(b)}.`);
      const [early, late] = [own[0], own[own.length - 1]];
      if (early)
        say.push(
          `The middle model ${year ? '' : `of ${early.year} `}was ${inWords(early.count)}.${
            early === late ? '' : ` In ${late.year} it is ${inWords(late.count)}.`
          }`,
        );
    }

    // How to read the side, which is different for each scale.
    const quiet = time.years.filter((y) => y.quiet);
    const narrow = quiet.length
      ? ' The first years are drawn narrower than the rest, because so few of the models here come from them.'
      : '';
    const missing = time.years.filter((y) => !yearly.some((o) => o.year === y.year)).map((y) => y.year);
    const read = {
      tenfold: `Each step up the side is ten times the one below.${narrow}`,
      even: `Each step up the side adds the same amount, so most models sit close to the ground.${narrow}`,
      middle: `Each model is measured against the middle one, the median, of all those of its own year with a size, which is the dashed line at 1×. Each step up the side is ten times the one below.${
        missing.length && !year
          ? ` ${missing.length === 1 ? missing[0] : `${missing[0]} to ${missing[missing.length - 1]}`} had too few models to have a middle, so theirs are left out.`
          : ''
      }`,
    }[kind];

    const hosted = unsaid.filter((m) => does(m) && m.hosted).length;
    const quietly = unsaid.filter(does).length;
    const key =
      kind === 'middle'
        ? legend(swatch('is-mark', 'One model'), swatch('is-middle', 'The middle model of its year'))
        : legend(
            swatch('is-mark', 'One model'),
            swatch('is-stair', year ? 'The largest so far that year' : 'The largest so far'),
            own.length ? swatch('is-middle', 'The middle model of the year') : '',
          );
    const noted = kind === 'middle' ? yearly : own;
    // A year in which nothing can be placed has no picture, only the words.
    const sized = side
      ? `<div class="tl-chart tl-sizes${whole && kind !== 'middle' ? '' : ' is-busy'}${year ? ' is-year' : ''}" aria-hidden="true"><div class="tl-ticks">${ticks}</div><div class="tl-plot">${gridlines(
          time,
        )}${plot}${story}</div>${edgeLabels(time, (y) => {
          const found = time.only ? null : noted.find((m) => m.year === y.year);
          return found
            ? `<span class="tl-note"><span class="tl-wide">middle </span>${inWords(found.count)}</span>`
            : '';
        })}</div>`
      : '';
    const chart = `${sized}${
      unsaid.length
        ? `<h3 class="tl-sub">Size not published</h3><p class="tl-fact">${
            ability === 'all' ? many(quietly, 'model') : `${quietly} of the models that do this`
          }, ${hosted} of them hosted. Each mark is one model in the month it came out.</p><div class="tl-chart tl-unsaid" aria-hidden="true"><div class="tl-plot" style="--n:${tallest(
            unsaid,
            time,
          )}">${gridlines(time)}${columns(unsaid, time)}</div>${edgeLabels(time)}</div>`
        : ''
    }`;
    return { fact: say.join(' '), read: side ? read : '', legend: side ? key : '', chart };
  };

  // One row: what it is on the left, and its marks against time on the right.
  const lane = (head, plot, n, lines = 0) =>
    `<li class="tl-lane grid-12"><div class="tl-head">${head}</div><div class="tl-plot" aria-hidden="true" style="--n:${n};--lines:${lines}">${plot}</div></li>`;

  const lanes = (kind, scale, rows) => {
    const edge = `<div class="tl-edge grid-12" aria-hidden="true">${edgeLabels(scale)}</div>`;
    return `<div class="tl-lanes ${kind}">${edge}<ol class="tl-rows" role="list">${rows.join('')}</ol>${edge}</div>`;
  };

  const abilityView = (all, { year, live }) => {
    const time = timeScale(all, year);
    const every = abilities(all);
    const chat = (y) => all.filter((m) => yearOf(m) === y && m.does.includes('chat'));
    const share = (y, key) => Math.round((chat(y).filter((m) => m.does.includes(key)).length / chat(y).length) * 100);
    const newest = every[every.length - 1];
    const now = time.years[time.years.length - 1].year;
    let fact;
    if (year) {
      const here = all.filter((m) => yearOf(m) === year);
      const began = every.filter((a) => yearOf(a.first) === year).map((a) => labels[a.key]);
      fact = `${many(here.length, 'model')} here came out in ${year}.${
        began.length ? ` New that year: ${began.join(', ').toLowerCase().replace('3d', '3D')}.` : ''
      }${
        chat(year).length >= QUIET
          ? ` Of the chat models, ${share(year, 'reasoning')}% reason and ${share(year, 'vision')}% read images.`
          : ''
      }`;
    } else
      fact = `${labels[newest.key]} came last: the first model here to have it is ${esc(newest.first.name)}, from ${when(
        newest.first.released,
      )}. Of the chat models released in ${now}, ${share(now, 'reasoning')}% reason and ${share(
        now,
        'vision',
      )}% read images. In ${now - 2} it was ${share(now - 2, 'reasoning')}% and ${share(now - 2, 'vision')}%.`;
    const rows = every.flatMap(({ key, models, first }) => {
      const mine = year ? models.filter((m) => yearOf(m) === year) : models;
      if (!mine.length) return [];
      // The name leads to that ability's own picture, which only the page
      // can draw, so a reader without JavaScript is not offered it.
      const [open, shut] = live
        ? [`<a class="tl-way" href="#by-ability-${key}${year ? `-${year}` : ''}">`, '</a>']
        : ['<span class="tl-way">', '</span>'];
      return [
        lane(
          `<h3 class="tl-title">${open}${icons[key]}<span>${esc(labels[key])}</span>${shut}</h3><p>First here: ${esc(
            first.name,
          )}, ${when(first.released)}. ${many(mine.length, 'model')} ${year ? `in ${year}` : 'in all'}.</p>`,
          `${gridlines(time)}${columns(mine, time)}`,
          tallest(mine, time),
        ),
      ];
    });
    return { fact, chart: lanes('tl-abilities', time, rows) };
  };

  // The names written over a row of marks, as many as fit without one
  // touching another. A name ends at its own mark and runs back over the
  // earlier ones, so it is placed oldest first and climbs a line when the
  // space is taken. What does not fit in three lines is left to the pointer
  // and the slider, and the newest is in the words beside the row.
  const LINES = 3;
  const LETTER = 0.45 / 38;

  const tags = (name, models, scale) => {
    const put = [];
    const stacks = byMonth(models, scale).map((m) => ({ ...m, x: m.start + m.width / 2 }));
    stacks.forEach(({ x, models: together }, i) => {
      const model = together[together.length - 1];
      // Under Midjourney's own name, Midjourney V5 need only say V5.
      const short = model.name.startsWith(`${name} `) ? model.name.slice(name.length + 1) : model.name;
      const text = together.length > 1 ? `${short} +${together.length - 1}` : short;
      const wide = (text.length + 2) * LETTER;
      // An early one has no room behind it, so its name runs forward instead,
      // where that reaches no other mark.
      const ahead = x < wide;
      if (ahead && (stacks[i + 1]?.x ?? 1) < x + wide) return;
      const [from, to] = ahead ? [x, x + wide] : [x - wide, x];
      // A name higher up has a line down to its mark, which nothing may cross.
      const free = (line) => !put.some((t) => (t.line === line && t.to > from) || (t.line > line && t.x > from));
      const line = Array.from({ length: LINES }, (_, n) => n).find(free);
      if (line === undefined) return;
      const html = `<span class="tl-tag${ahead ? ' is-ahead' : ''}" data-m="${model.i}" style="--x:${spot(x)};--s:${
        together.length
      };--t:${line}"><b>${esc(text)}</b></span>`;
      put.push({ x, to, line, html });
    });
    return { html: put.map((t) => t.html).join(''), lines: Math.max(0, ...put.map((t) => t.line + 1)) };
  };

  // One ability's own picture: a row for each lab, and a mark for each model.
  const ownView = (all, { ability, year }) => {
    const time = timeScale(all, year);
    const does = all.filter((m) => m.does.includes(ability) && (!year || yearOf(m) === year));
    const title = `${labels[ability]}, lab by lab`;
    if (!does.length) return { title, about: '', fact: `No model here that does this came out in ${year}.`, chart: '' };
    const { all: every, busiest, rows, rest } = makers(does);
    const known = does.filter(dated);
    const first = known[known.length - 1] ?? does[does.length - 1];
    const [top, second] = busiest;
    const most =
      second && top.models.length === second.models.length
        ? ''
        : ` ${esc(top.name)} ${year ? 'made' : 'has made'} the most, with ${top.models.length}.`;
    const fact = `${many(does.length, 'model')}${year ? ` in ${year}` : ''}, from ${many(every.length, 'lab')}. The first ${
      year ? 'was' : 'here is'
    } ${esc(first.name)}, from ${when(first.released)}.${every.length > 1 ? most : ''}`;
    const about = `Each mark is a model, in the month it came out. The labs are in the order that their first one ${
      year ? 'of the year ' : ''
    }arrived.${rest.length ? ` The other ${rest.length} labs, with fewer models each, share the last row.` : ''}`;
    const row = (name, said, models) => {
      const newestFirst = [...models].reverse();
      const named = tags(name, newestFirst, time);
      return lane(
        `<h3 class="tl-title"><span>${esc(name)}</span></h3><p>${said}</p>`,
        `${gridlines(time)}${columns(newestFirst, time)}${named.html}`,
        tallest(models, time),
        named.lines,
      );
    };
    const drawn = rows.map(({ name, models }) => {
      const newest = models[models.length - 1];
      return row(
        name,
        models.length === 1
          ? `${esc(newest.name)}, ${when(newest.released)}.`
          : `${models.length} models. Latest: ${esc(newest.name)}.`,
        models,
      );
    });
    if (rest.length) {
      const others = rest.map((lab) => lab.name);
      const models = does.filter((m) => others.includes(m.provider)).reverse();
      drawn.push(
        row('Everyone else', `${models.length} models. Latest: ${esc(models[models.length - 1].name)}.`, models),
      );
    }
    return { title, about, fact, chart: lanes('tl-own', time, drawn) };
  };

  const labView = (all, { ability, year }) => {
    const time = timeScale(all, year);
    const every = labs(all);
    const waits = (y) => middle(every.flatMap((lab) => lab.gaps.filter((g) => g.year === y).map((g) => g.months)));
    const inYear = (m) => !year || yearOf(m) === year;
    const last = time.years[time.years.length - 1].year;
    let fact = '';
    if (year && ability === 'all') {
      const led = every.flatMap((lab) => lab.flagships).filter(inYear).length;
      const wait = waits(year);
      fact = `These labs brought out ${many(led, 'flagship')} in ${year}.${
        wait ? ` The usual wait for one was ${months(wait)}.` : ''
      }`;
    } else if (ability === 'all')
      fact = `Across these ${every.length} labs, the usual wait for a flagship was ${months(waits(last - 2))} in ${
        last - 2
      }, ${months(waits(last - 1))} in ${last - 1} and ${months(waits(last))} in ${last}.`;
    const rows = every.flatMap((lab) => {
      const mine = lab.models.filter(inYear);
      if (!mine.length) return [];
      const flagships = lab.flagships.filter(inYear);
      const spots = flagships.map((m) => {
        const { start, width } = time.at(m.released);
        return { m, x: start + width / 2 };
      });
      const others = mine.filter((m) => !m.flagship);
      const newest = flagships[flagships.length - 1];
      const pace = year
        ? `${flagships.length ? many(flagships.length, 'flagship') : 'No flagship'} in ${year}.`
        : `Every ${lab.gap === 1 ? 'month' : `${lab.gap} months`} or so.`;
      return [
        lane(
          `<h3 class="tl-title"><span>${esc(lab.name)}</span></h3><p>${pace}${
            newest ? ` Latest: ${esc(newest.name)}.` : ''
          }</p>`,
          `${gridlines(time)}${
            spots.length > 1
              ? `<span class="tl-line-up" style="--x:${spot(spots[0].x)};--w:${spot(
                  spots[spots.length - 1].x - spots[0].x,
                )}"></span>`
              : ''
          }${columns(others, time)}${spots
            .map((s) => `<i class="is-flagship" data-m="${s.m.i}" style="--x:${spot(s.x)}"></i>`)
            .join('')}`,
          tallest(others, time),
        ),
      ];
    });
    return {
      fact,
      legend: legend(
        swatch('is-flagship', 'A flagship'),
        swatch('is-wait', 'The wait for the next'),
        swatch('is-other', 'Another model from the same lab'),
      ),
      chart: lanes('tl-labs', time, rows),
    };
  };

  // The inside of one view: its heading, what it shows in words, worked out
  // from the same models as its marks, how to read it, and the picture.
  // Models are the list's, newest first: their place in it, name, provider,
  // date as year and month, count of parameters, whether they are hosted,
  // what they do and whether they are a flagship. `live` is true in the page,
  // where what a picture offers can be answered.
  const picture = (models, choice) => {
    const chosen = { ability: 'all', year: null, scale: SCALES[0], live: false, ...choice };
    const { view, ability } = chosen;
    const draw = view === 'size' ? sizeView : view === 'lab' ? labView : ability === 'all' ? abilityView : ownView;
    const { fact, read, legend: key, chart, ...own } = draw(models, chosen);
    const { title, about } = { ...views[view], ...own };
    return `<h2 class="tl-heading" id="view-${view}" tabindex="-1">${title}</h2><div class="tl-intro grid-12">${
      fact ? `<p class="tl-fact">${fact}</p>` : ''
    }<p class="tl-about">${[read, about].filter(Boolean).join(' ')}</p></div>${key ?? ''}${chart}`;
  };

  return { picture, parameters };
}

// How big a model is, for anything else that asks.
export const { parameters } = drawing({});

// The words and icons the drawing needs, which it cannot reach for itself.
const wordsOf = (dir) => ({
  labels: Object.fromEntries(Object.entries(CAPABILITIES).map(([key, c]) => [key, c.label])),
  icons: Object.fromEntries(
    Object.keys(CAPABILITIES).map((key) => [key, ICONS[`cap${key[0].toUpperCase()}${key.slice(1)}`]]),
  ),
  views: Object.fromEntries(
    Object.entries(dir.views).map(([key, v]) => [key, { title: esc(v.title), about: esc(smartPlain(v.about)) }]),
  ),
});

export const pictures = (dir) => drawing(wordsOf(dir)).picture;

// The directory's models as the drawing takes them.
export const drawable = (dir) =>
  dir.models.map((m, i) => ({
    i,
    name: m.name,
    provider: m.provider,
    released: m.released,
    count: parameters(m.size),
    hosted: m.access === 'hosted',
    does: m.does,
    flagship: m.flagship === true,
  }));

// The years a reader can look at one at a time.
export const yearsOf = (dir) => [...new Set(dir.models.map((m) => m.released.slice(0, 4)))].sort();

// The drawing as the page gets it, called with its words. Read back from its
// own source, with nothing around it, it has to draw what it draws here, or
// it leans on something the page does not have.
export function drawingSource(dir) {
  const source = `(${String(drawing)})(${JSON.stringify(wordsOf(dir))})`;
  const alone = new Function(`return ${source}`)().picture;
  const here = pictures(dir);
  const models = drawable(dir);
  const year = Number(yearsOf(dir).at(-1));
  for (const choice of [
    { view: 'size' },
    { view: 'size', scale: 'even', ability: 'images' },
    { view: 'size', scale: 'middle', year },
    { view: 'ability', live: true },
    { view: 'ability', ability: 'images', year },
    { view: 'lab', year },
  ])
    if (alone(models, choice) !== here(models, choice))
      throw new Error(`The timeline draws ${JSON.stringify(choice)} differently in the page`);
  if (source.includes('</script')) throw new Error('The timeline cannot be written into a page');
  return source;
}

// The data behind the pictures, for a reader to take away: every model, with
// the count of parameters the picture of sizes puts it at, which is worked out
// from the words its size is given in.
const FIELDS =
  'name provider released parameters size access does status flagship licence context price cutoff notes source ends priceChange'.split(
    ' ',
  );

export function downloads(dir) {
  const models = dir.models.map((m) => {
    const all = { ...m, parameters: parameters(m.size), flagship: m.flagship === true };
    return Object.fromEntries(FIELDS.map((field) => [field, all[field] ?? null]));
  });
  const cell = (value) => {
    const text = Array.isArray(value) ? value.join('; ') : String(value ?? '');
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  // The mark at the front is how a spreadsheet knows that the letters are
  // UTF-8, without which it garbles every accent.
  const table = [FIELDS, ...models.map((m) => Object.values(m))].map((line) => line.map(cell).join(',')).join('\r\n');
  return new Map([
    ['models/models.csv', `\uFEFF${table}\r\n`],
    ['models/models.json', `${JSON.stringify({ checked: dir.checked, models }, null, 1)}\n`],
  ]);
}
