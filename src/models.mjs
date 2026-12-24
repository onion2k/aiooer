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
    ['Context', m.context],
    ['Price', m.price],
    ['Cutoff', m.cutoff],
    ['Licence', m.licence],
  ].filter(([, v]) => v);

const REQUIRED = ['name', 'provider', 'access', 'size', 'released', 'does', 'notes', 'status', 'source'];
const ALLOWED = [...REQUIRED, 'licence', 'context', 'price', 'cutoff', 'flagship'];

// The ways of looking at the directory, in the order the page offers them.
// The words for each are in models.json, under "views", with the rest of what
// the page says about itself.
export const VIEWS = ['size', 'ability', 'lab', 'list'];

// A release date, as the provider gave it: a year, or a year and a month.
// Nothing here pretends to a day, because most providers do not give one.
const RELEASED = /^\d{4}(-\d{2})?$/;
const CHECKED = /^\d{4}-\d{2}-\d{2}$/;

export function parseModels(dir) {
  const file = path.join(dir, 'models.json');
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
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
    return { ...m, does: [...m.does] };
  });

  // Newest first, since a directory of models is read for what is new. Ties
  // fall back to the name so a build is byte-for-byte repeatable.
  models.sort((a, b) => b.released.localeCompare(a.released) || a.name.localeCompare(b.name));

  const providers = [...new Set(models.map((m) => m.provider))].sort();
  const statuses = Object.keys(STATUS).filter((k) => models.some((m) => m.status === k));
  const capabilities = Object.keys(CAPABILITIES).filter((k) => models.some((m) => m.does.includes(k)));
  return { checked: raw.checked, about: raw.about, views: raw.views, models, providers, capabilities, statuses };
}
