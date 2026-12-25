// The model directory, without its picture: content/models.json into a list
// the page can draw. It makes no HTML.
//
// A tool will keep this file up to date, so nothing here trusts it. Every
// field is checked, and anything unknown stops the build rather than reaching
// a reader as a blank cell or a missing icon. A directory that quietly loses
// a model is worse than one that will not build.

import fs from 'node:fs';
import path from 'node:path';
import { slugify } from './content.mjs';
import { dateWords, datesIn, isDate, namesDate, period } from './dates.mjs';

// What a model can do, and the icon that stands for it. The label is the
// words beside the icon, because an icon never says anything on its own here.
// A capability the page cannot draw is a capability it must not claim, so a
// name missing from this list stops the build.
export const CAPABILITIES = {
  chat: { label: 'Chat', icon: 'chat' },
  reasoning: { label: 'Reasoning', icon: 'idea' },
  tools: { label: 'Tool use', icon: 'api' },
  code: { label: 'Code', icon: 'code' },
  vision: { label: 'Reads images', icon: 'view' },
  images: { label: 'Makes images', icon: 'image' },
  audio: { label: 'Audio', icon: 'microphone' },
  video: { label: 'Video', icon: 'video' },
  music: { label: 'Music', icon: 'music' },
  '3d': { label: '3D', icon: 'cube' },
  embedding: { label: 'Embedding', icon: 'search' },
};

// How a model is got hold of, which is the division a reader most often wants
// to filter on: rent it from somebody, or download the weights.
export const ACCESS = {
  hosted: { label: 'Hosted', icon: 'cloud' },
  open: { label: 'Open weights', icon: 'download' },
};

// Whether a model is the one to reach for, or is still served but has been
// passed, or has been switched off. A directory that does not say so sends a
// reader to something that no longer exists.
export const STATUS = {
  current: 'Current',
  superseded: 'Superseded',
  retired: 'Retired',
};

// Where a model's row is on the page, which is what search, the size guide and
// a shared link all point at. The plus is spelled out because it is sometimes
// the whole of the difference: Command R and Command R+ are two models, and
// dropping it would send a reader looking for one to the other.
export const modelId = (name) => `entry-${slugify(name.replace(/\+/g, ' plus '))}`;

// The facts a model's details list, which are only the ones the file holds. A
// field left out is one nobody found, and saying "Not published" for it would
// be a claim about the maker that nobody checked. Where somebody looked and
// the maker does not say, the file says so itself.
export const modelFacts = (m) =>
  [
    ['End of service', m.ends && dateWords(m.ends)],
    ['Context', m.context],
    ['Price', m.price],
    ['Cutoff', m.cutoff],
    ['Licence', m.licence],
  ].filter(([, v]) => v);

const REQUIRED = ['name', 'provider', 'access', 'size', 'released', 'does', 'notes', 'status', 'source'];
const ALLOWED = [...REQUIRED, 'licence', 'context', 'price', 'cutoff', 'flagship', 'ends', 'priceChange'];

// The words of the list of dates, for the page and its Markdown edition alike.
// A price is quoted whole, since some name the last day of the old price and
// some the first of the new, and a summary would have to guess which.
export const datesTitle = (dir) => dir.dates.title.replace('{checked}', dateWords(dir.checked));
export const dateSays = (row) => (row.what === 'ends' ? 'end of service' : `price: ${row.model.price}`);

// The ways of looking at the directory, in the order the page offers them.
// The words for each are in models.json, under "views", with the rest of what
// the page says about itself.
export const VIEWS = ['size', 'ability', 'lab', 'list'];

// A release date, as the provider gave it: a year, or a year and a month.
// Nothing here pretends to a day, because most providers do not give one.
const RELEASED = /^\d{4}(-\d{2})?$/;
const CHECKED = /^\d{4}-\d{2}-\d{2}$/;
const TOP = ['checked', 'about', 'views', 'dates', 'models'];

// What is wrong with the dates a maker has announced for a model: the end of
// its service, and the date its price names. Both are held to the words a
// reader is shown, so that the typed date and the prose cannot part company.
function dateFault(m, checked) {
  if (m.ends !== undefined) {
    if (!isDate(m.ends)) return `has an "ends" of "${m.ends}", which is not a year, a month or a day`;
    if (m.access === 'open') return 'has open weights, which have no service to end';
    if (period(m.ends).last < period(m.released).first) return `ends "${m.ends}", before it was released`;
    if (!namesDate(m.notes, m.ends)) return `ends "${m.ends}", but its notes do not say "${dateWords(m.ends)}"`;
    if (m.status === 'retired' && period(m.ends).first > checked)
      return `is retired, but its end on ${dateWords(m.ends)} was still to come on the checked day`;
  }
  if (m.priceChange !== undefined) {
    if (!isDate(m.priceChange) || m.priceChange.length === 4)
      return `has a "priceChange" of "${m.priceChange}", which is not a month or a day`;
    if (m.status === 'retired') return 'is retired, so it has no price left for a priceChange';
    if (!m.price) return 'has a priceChange and no price';
    if (!namesDate(m.price, m.priceChange))
      return `has a priceChange of "${m.priceChange}", but its price does not say "${dateWords(m.priceChange)}"`;
  } else if (m.status !== 'retired') {
    // A price that is about to be wrong looks like any other until its date is
    // typed. One that only says when it was last cut is not about to change.
    const coming = datesIn(m.price ?? '').find((d) => period(d).last >= checked);
    if (coming) return `has a price that names ${dateWords(coming)}, so it needs a priceChange`;
  }
  // A price is the first thing a reader acts on, so it has to agree with the
  // status about whether the model can still be bought.
  if (m.price === 'No longer sold' && m.status !== 'retired') return 'is "No longer sold" but not retired';
  if (m.access === 'hosted' && m.status === 'retired' && m.price && !/^(No longer sold$|Was )/.test(m.price))
    return `is retired, so its price should be "No longer sold" or start with "Was"`;
  return null;
}

// What has passed by the checked day and the file has not caught up with. No
// clock is read: moving "checked" on is what brings these out, and they are
// given all at once because they come in batches.
function overdue(models, checked) {
  const passed = (d) => d !== undefined && period(d).last < checked;
  return models.flatMap((m) => [
    ...(passed(m.ends) && m.status !== 'retired'
      ? [`"${m.name}" ended on ${dateWords(m.ends)} and is not marked retired`]
      : []),
    ...(passed(m.priceChange) ? [`"${m.name}" has a price that changed on ${dateWords(m.priceChange)}`] : []),
  ]);
}

// The dates makers have announced for models still served, soonest first. A
// month or a year sorts by the last day it covers, since nothing is over until
// that day is, and after a day that falls on it, which says more.
export const comingDates = (dir) =>
  dir.models
    .filter((m) => m.status !== 'retired')
    .flatMap((model) => [
      ...(model.ends ? [{ on: model.ends, what: 'ends', model }] : []),
      ...(model.priceChange ? [{ on: model.priceChange, what: 'price', model }] : []),
    ])
    .sort(
      (a, b) =>
        period(a.on).last.localeCompare(period(b.on).last) ||
        b.on.length - a.on.length ||
        a.model.name.localeCompare(b.model.name) ||
        a.what.localeCompare(b.what),
    );

export function parseModels(dir) {
  const file = path.join(dir, 'models.json');
  return checkModels(JSON.parse(fs.readFileSync(file, 'utf8')));
}

// Everything the directory holds the file to, apart from reading it, so that a
// test can hand it a file of two models that never touches a disk.
export function checkModels(raw) {
  for (const key of Object.keys(raw)) if (!TOP.includes(key)) throw new Error(`models.json has an unknown "${key}"`);
  if (!CHECKED.test(raw.checked ?? '')) throw new Error('models.json needs a "checked" date, as 2026-09-20');
  if (!Array.isArray(raw.models) || !raw.models.length) throw new Error('models.json has no models');
  // What the page says about itself, in the author's words and not the code's,
  // so that changing it is an edit to the content like any other.
  if (!Array.isArray(raw.about) || !raw.about.length) throw new Error('models.json has no "about" paragraphs');
  for (const p of raw.about)
    if (typeof p !== 'string' || p.trim().length < 20) throw new Error(`models.json has an empty "about" paragraph`);

  for (const key of Object.keys(raw.views ?? {}))
    if (!VIEWS.includes(key)) throw new Error(`models.json has words for a view called "${key}"`);
  for (const key of VIEWS)
    for (const field of ['choice', 'title', 'about'])
      if (typeof raw.views?.[key]?.[field] !== 'string' || !raw.views[key][field].trim())
        throw new Error(`models.json has no "${field}" for the view "${key}"`);

  for (const field of ['title', 'about'])
    if (typeof raw.dates?.[field] !== 'string' || !raw.dates[field].trim())
      throw new Error(`models.json has no "${field}" under "dates"`);
  // The list is only true of the day it was checked, so its title has to say
  // the day, and has to take it from the one place the day is kept.
  if (!raw.dates.title.includes('{checked}'))
    throw new Error('models.json needs {checked} in the title under "dates", where the checked day goes');

  const seen = new Set();
  const ids = new Map();
  const led = new Map();
  const models = raw.models.map((m, i) => {
    const where = m.name ? `"${m.name}"` : `the model at position ${i + 1}`;
    for (const key of Object.keys(m))
      if (!ALLOWED.includes(key)) throw new Error(`${where} has an unknown field "${key}"`);
    for (const key of REQUIRED) if (m[key] === undefined || m[key] === '') throw new Error(`${where} has no ${key}`);
    if (seen.has(m.name)) throw new Error(`${where} is listed twice`);
    seen.add(m.name);
    // Two names can differ and still land on one address, and then every link
    // to the second would open the first.
    const id = modelId(m.name);
    if (ids.has(id)) throw new Error(`${where} and "${ids.get(id)}" would share the address #${id}`);
    ids.set(id, m.name);
    if (!ACCESS[m.access])
      throw new Error(`${where} is "${m.access}", which is not ${Object.keys(ACCESS).join(' or ')}`);
    if (!RELEASED.test(m.released))
      throw new Error(`${where} was released "${m.released}", which is not a year or a year and a month`);
    if (!Array.isArray(m.does) || !m.does.length) throw new Error(`${where} says nothing about what it does`);
    for (const d of m.does)
      if (!CAPABILITIES[d])
        throw new Error(`${where} does "${d}", which is not one of ${Object.keys(CAPABILITIES).join(', ')}`);
    // Open weights without a licence is the one thing a reader must not be
    // left to guess: it decides whether they may use the model at all.
    if (m.access === 'open' && !m.licence) throw new Error(`${where} has open weights but no licence`);
    if (!STATUS[m.status]) throw new Error(`${where} is "${m.status}", which is not ${Object.keys(STATUS).join(', ')}`);
    // A flagship is the model its lab led with on the day it came out, and
    // the line between them is how the page shows a lab's rhythm. So a month
    // can hold one, and it has to say which month.
    if (m.flagship !== undefined) {
      if (m.flagship !== true) throw new Error(`${where} has a "flagship" that is not true; leave it out instead`);
      if (m.released.length !== 7) throw new Error(`${where} is a flagship, so its release needs a month`);
      const month = `${m.provider} ${m.released}`;
      if (led.has(month))
        throw new Error(`${where} and "${led.get(month)}" are both ${m.provider}'s flagship that month`);
      led.set(month, m.name);
    }
    // A claim about somebody else's product needs somewhere a reader can go
    // and check it, which is the whole difference between this and hearsay.
    if (!/^https:\/\/[^\s"]+$/.test(m.source)) throw new Error(`${where} has no source to check it against`);
    const fault = dateFault(m, raw.checked);
    if (fault) throw new Error(`${where} ${fault}`);
    return { ...m, does: [...m.does] };
  });

  const late = overdue(models, raw.checked);
  if (late.length) throw new Error(`models.json is behind its checked date:\n  ${late.join('\n  ')}`);

  // Newest first, since a directory of models is read for what is new. Ties
  // fall back to the name so a build is byte-for-byte repeatable.
  models.sort((a, b) => b.released.localeCompare(a.released) || a.name.localeCompare(b.name));

  const providers = [...new Set(models.map((m) => m.provider))].sort();
  const statuses = Object.keys(STATUS).filter((k) => models.some((m) => m.status === k));
  const capabilities = Object.keys(CAPABILITIES).filter((k) => models.some((m) => m.does.includes(k)));
  return {
    checked: raw.checked,
    about: raw.about,
    views: raw.views,
    dates: raw.dates,
    models,
    providers,
    capabilities,
    statuses,
  };
}
