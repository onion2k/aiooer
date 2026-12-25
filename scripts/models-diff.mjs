// Sets one revision of content/models.json beside another, field by field, so
// that two drafts of the same directory can be told apart: where they agree,
// where they do not, and which entries are the same model under another name.
//   node scripts/models-diff.mjs <revision> [--ours <revision>]
//     [--base <revision>] [--field <name>] [--only <text in the name>]
//     [--mutate status]
//
// <revision> is the other draft. Ours is the working file unless --ours says
// otherwise, and --base is what both drafts started from. --field and --only
// narrow what the report lists, never what it counts, so that a narrowed run
// cannot be mistaken for a smaller directory.
//
// It is a report and not a gate: two drafts that disagree are a thing to read,
// not a fault, so it exits 0 whatever it finds and 2 only when it could not
// look.
//
// Names are paired three ways, each weaker than the last:
//   by name      the same text, and compared
//   by spelling  the same once case and punctuation are dropped, when only one
//                model on each side fits, and compared
//   candidates   the other draft's model shares a source with one of ours,
//                which is a hint for a reader and never compared
// What is left is unpaired.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { CONTENT_DIR, RESULTS, ROOT } from '../src/paths.mjs';

const FILE = 'content/models.json';
// The file is over a megabyte, which is more than execFileSync holds unless
// it is told to.
const MAX_BUFFER = 64 * 1024 * 1024;

// A revision goes to git as one argument, so no shell can read it, but git
// would still read a leading dash as an option. Only plain names get through.
export function isRevision(text) {
  return typeof text === 'string' && /^(?!-)[A-Za-z0-9._/~^-]+$/.test(text);
}

// The plus is spelled out, as modelId in src/models.mjs does, because it is
// sometimes the whole of the difference between two models.
const spelling = (name) =>
  name
    .replace(/\+/g, ' plus ')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '');

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// Every field either entry has, so that one left out on a side is seen. The
// order of the fields in the file means nothing, so they are sorted.
function differences(a, b) {
  return [...new Set([...Object.keys(a), ...Object.keys(b)])]
    .sort()
    .filter((field) => !same(a[field], b[field]))
    .map((field) => ({ field, ours: a[field] ?? null, theirs: b[field] ?? null }));
}

function groupBy(list, key) {
  const groups = new Map();
  for (const item of list) {
    const k = key(item);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(item);
  }
  return groups;
}

// Sorted by code units, which unlike the locale's order is the same on every
// machine, so that the report is too.
const byText = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const byName = (a, b) => byText(a.name, b.name);

// Whether a model was written, or rewritten, by both drafts without sight of
// each other: new to both, or moved from the base on both sides.
function draftedTwice(ours, theirs, base) {
  return !base || (differences(base, ours).length > 0 && differences(base, theirs).length > 0);
}

function tally(keys) {
  const counts = {};
  for (const key of keys) counts[key] = (counts[key] || 0) + 1;
  // Largest first, since that is where a reader should look.
  return Object.fromEntries(Object.entries(counts).sort(([a, m], [b, n]) => n - m || byText(a, b)));
}

export function compare(ours, theirs, base) {
  const ourNames = new Map(ours.models.map((m) => [m.name, m]));
  const named = [];
  let left = [];
  for (const t of theirs.models) {
    const o = ourNames.get(t.name);
    if (o) named.push({ name: o.name, ours: o, theirs: t });
    else left.push(t);
  }
  named.sort(byName);

  const paired = new Set(named.map((p) => p.name));
  const oursByKey = groupBy(
    ours.models.filter((m) => !paired.has(m.name)),
    (m) => spelling(m.name),
  );
  const theirsByKey = groupBy(left, (m) => spelling(m.name));
  const spelt = [];
  left = left.filter((t) => {
    const key = spelling(t.name);
    const match = oursByKey.get(key);
    // Two that fit, on either side, would make the pairing a matter of which
    // came first in the file.
    if (match?.length !== 1 || theirsByKey.get(key).length !== 1) return true;
    spelt.push({ name: match[0].name, theirName: t.name, ours: match[0], theirs: t });
    return false;
  });
  spelt.sort(byName);

  const sources = groupBy(ours.models, (m) => m.source);
  const candidates = [];
  const unpaired = [];
  for (const t of [...left].sort(byName)) {
    const shares = sources.get(t.source);
    if (shares) candidates.push({ name: t.name, ours: shares.map((m) => m.name).sort(byText), source: t.source });
    else unpaired.push(t.name);
  }

  const withDifferences = ({ ours: o, theirs: t, ...pair }) => ({ ...pair, differences: differences(o, t) });
  let drafted = null;
  if (base) {
    const baseNames = new Map(base.models.map((m) => [m.name, m]));
    const twice = named.filter((p) => draftedTwice(p.ours, p.theirs, baseNames.get(p.name))).map(withDifferences);
    const all = twice.flatMap((p) => p.differences);
    drafted = {
      total: twice.length,
      fields: tally(all.map((d) => d.field)),
      status: tally(all.filter((d) => d.field === 'status').map((d) => `${d.ours}/${d.theirs}`)),
    };
  }

  return {
    byName: named.map(withDifferences),
    bySpelling: spelt.map(withDifferences),
    candidates,
    unpaired,
    drafted,
  };
}

// The other draft with one status changed, so that a count of disagreements
// which would not notice can be caught not noticing. The model is one already
// drafted twice and agreed, and its new status is neither what both gave it nor
// what the base did, so it cannot drop out of the count it is meant to raise.
export function mutateStatus(ours, theirs, base) {
  const ourNames = new Map(ours.models.map((m) => [m.name, m]));
  const baseNames = new Map(base.models.map((m) => [m.name, m]));
  const agreed = [...theirs.models].sort(byName).find((t) => {
    const o = ourNames.get(t.name);
    return o && o.status === t.status && draftedTwice(o, t, baseNames.get(t.name));
  });
  if (!agreed) throw new Error('No model is drafted twice with one status, so there is nothing to flip');
  const status = ['current', 'superseded', 'retired'].find(
    (s) => s !== agreed.status && s !== baseNames.get(agreed.name)?.status,
  );
  return { ...theirs, models: theirs.models.map((m) => (m === agreed ? { ...m, status } : m)) };
}

// A reason the run could not look at what it was asked to, as distinct from a
// fault in this script, which should show where it happened.
class Refusal extends Error {}

function args(argv) {
  const flags = ['--ours', '--base', '--field', '--only', '--mutate'];
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (flags.includes(a)) {
      if (i + 1 === argv.length || argv[i + 1].startsWith('--')) throw new Refusal(`${a} needs a value.`);
      out[a.slice(2)] = argv[++i];
    } else if (a.startsWith('-')) throw new Refusal(`There is no flag called "${a}".`);
    else if (out.theirs === undefined) out.theirs = a;
    else throw new Refusal(`Only one revision is compared at a time, and "${a}" is a second.`);
  }
  if (out.theirs === undefined) throw new Refusal('Say which revision to compare with, as: models-diff.mjs 98483b9.');
  for (const key of ['theirs', 'ours', 'base'])
    if (out[key] !== undefined && !isRevision(out[key]))
      throw new Refusal(`"${out[key]}" is not a plain revision name.`);
  if (out.mutate !== undefined && out.mutate !== 'status')
    throw new Refusal(`There is no mutation called "${out.mutate}"; there is only "status".`);
  if (out.mutate && !out.base)
    throw new Refusal('--mutate status needs --base, since it changes a drafted-twice model.');
  return out;
}

const working = () => JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'models.json'), 'utf8'));

function atRevision(revision) {
  try {
    const text = execFileSync('git', ['show', `${revision}:${FILE}`], {
      cwd: ROOT,
      encoding: 'utf8',
      maxBuffer: MAX_BUFFER,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return JSON.parse(text);
  } catch {
    throw new Refusal(`Git cannot read ${FILE} at "${revision}".`);
  }
}

// A value in a line of the report. A field one side does not have says so.
const shown = (v) => (v === null ? '(none)' : typeof v === 'string' ? v : JSON.stringify(v));

function counts(result) {
  const lines = [
    `${result.byName.length} by name, ${result.bySpelling.length} by spelling, ` +
      `${result.candidates.length} sharing a source, ${result.unpaired.length} unpaired`,
  ];
  const { drafted } = result;
  if (drafted) {
    lines.push(`${drafted.total} drafted twice, status differs on ${drafted.fields.status ?? 0}`);
    for (const [pair, n] of Object.entries(drafted.status)) lines.push(`  ${pair} ${n}`);
    for (const [field, n] of Object.entries(drafted.fields)) lines.push(`  ${field} differs on ${n}`);
  }
  return lines;
}

function report(result, today, options) {
  const { field, only } = options;
  const wanted = (...names) => !only || names.some((n) => n.toLowerCase().includes(only.toLowerCase()));
  const pairs = [...result.byName, ...result.bySpelling].sort(byName);
  const todays = new Map(today.models.map((m) => [m.name, m.status]));
  const named = (p) => (p.theirName ? `${p.name} (theirs: ${p.theirName})` : p.name);

  const lines = [
    '# Model directory drafts',
    '',
    `Ours: ${options.ours ?? 'the working file'}. Theirs: ${options.theirs}. ` +
      `Base: ${options.base ?? 'none'}.${options.mutate ? ` Mutated: ${options.mutate}.` : ''}`,
    '',
    'The counts are of the whole directory.' +
      (field || only ? ` The lists are narrowed to ${[field, only].filter(Boolean).join(' and ')}.` : ''),
    '',
    ...counts(result).map((l) => `- ${l.trim()}`),
    '',
  ];

  if (!field || field === 'status') {
    lines.push(
      '## Status differs',
      '',
      "Each as ours, theirs, and in today's working file.",
      '',
      ...pairs
        .filter((p) => wanted(p.name, p.theirName ?? p.name))
        .flatMap((p) =>
          p.differences
            .filter((d) => d.field === 'status')
            .map((d) => {
              const now = todays.get(p.name) ?? todays.get(p.theirName) ?? 'not in the file';
              return `- ${named(p)}: ours ${d.ours}, theirs ${d.theirs}, today ${now}`;
            }),
        ),
      '',
    );
  }

  lines.push('## Fields that differ', '');
  for (const p of pairs) {
    if (!wanted(p.name, p.theirName ?? p.name)) continue;
    const found = p.differences.filter((d) => !field || d.field === field);
    if (!found.length) continue;
    lines.push(
      `- ${named(p)}`,
      ...found.map((d) => `  - ${d.field}: ours ${shown(d.ours)}; theirs ${shown(d.theirs)}`),
    );
  }

  lines.push('', '## Paired by spelling', '');
  for (const p of result.bySpelling)
    if (wanted(p.name, p.theirName)) lines.push(`- ${p.name} (theirs: ${p.theirName})`);
  lines.push('', '## Candidates by source, not compared', '');
  for (const c of result.candidates)
    if (wanted(c.name, ...c.ours)) lines.push(`- ${c.name}: ${c.ours.join(', ')} (${c.source})`);
  lines.push('', '## Unpaired, not compared', '');
  for (const name of result.unpaired) if (wanted(name)) lines.push(`- ${name}`);
  lines.push('');
  return lines.join('\n');
}

function main() {
  const options = args(process.argv.slice(2));
  const today = working();
  const ours = options.ours ? atRevision(options.ours) : today;
  const base = options.base ? atRevision(options.base) : null;
  let theirs = atRevision(options.theirs);
  if (options.mutate) theirs = mutateStatus(ours, theirs, base);

  // A field nobody has would list nothing, which reads as agreement.
  const fields = new Set([...ours.models, ...theirs.models].flatMap((m) => Object.keys(m)));
  if (options.field && !fields.has(options.field)) throw new Refusal(`No model has a field called "${options.field}".`);

  const result = compare(ours, theirs, base);
  fs.mkdirSync(RESULTS, { recursive: true });
  fs.writeFileSync(path.join(RESULTS, 'models-diff.md'), report(result, today, options));
  for (const line of counts(result)) console.log(line);
  console.log('Report in test-results/models-diff.md');
}

// Run only when called as a script, so the working parts can be imported and
// tried on their own.
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  try {
    main();
  } catch (e) {
    if (!(e instanceof Refusal)) throw e;
    console.error(e.message);
    process.exitCode = 2;
  }
}
