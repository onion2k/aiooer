// Builds the course into an ordinary website, in dist/site: the home page at
// the root and each part in a folder of its own, plus reader.js. Run it after
// any change to the markdown or the design; nothing in dist/ is edited by hand.
//
// It runs in plain Node, with no browser and nothing that is not in this
// repository, so a build server can run it on a push.
//
// A page is written in three steps. pages.mjs makes its markup, with holes
// where a value goes and loops where a list does; logic.mjs says what those
// values are as the page loads; template.mjs fills them in. What happens once
// a reader touches anything is src/reader.js, which the page loads.
import { createHash } from 'node:crypto';
import { compilePaths } from './reading-paths.mjs';
import { searchIndex } from './search.mjs';
import { readSkill, skillGuide, sizeGuide, sizeGuideFaults } from './skills.mjs';
import { checkPublication } from './check-publication.mjs';
import { askGuide, reference, site, editions } from './editions.mjs';
import { metadata, discovery } from './discovery.mjs';
import { PAGE_FILES, unescapeEntities } from './inline.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { parsePart, parseIntro } from './content.mjs';
import { parseModels } from './models.mjs';
import { parseLearning } from './learning.mjs';
import { workflowGroups } from './navigation.mjs';
import {
  guideFile,
  routesFile,
  workflowFile,
  skillsFile,
  homeFile,
  changelogFile,
  partFile,
  moduleFile,
  directoryFile,
  learningFile,
} from './pages.mjs';
import { DIAGRAMS } from './diagrams.mjs';
import { expand } from './template.mjs';
import { CONTENT_DIR, STATIC_SITE as OUT, ROOT } from './paths.mjs';
import * as rule from './calculator.mjs';
import { downloads, drawingSource, parameters } from './timeline.mjs';

const READER = path.join(ROOT, 'src', 'reader.js');

const intro = parseIntro(CONTENT_DIR);
const parts = intro.parts;
const models = parts.filter((p) => p.written).map((src) => parsePart(CONTENT_DIR, src));
const previews = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'section-previews.json'), 'utf8'));
const summaries = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'summaries.json'), 'utf8'));
const questions = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'questions.json'), 'utf8'));
const reviews = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'reviews.json'), 'utf8'));
for (const [key, entry] of Object.entries(reviews)) {
  const lesson = models.find((m) => m.out === key);
  if (!lesson || !entry || typeof entry !== 'object' || Array.isArray(entry))
    throw new Error('Unknown or invalid lesson review: ' + key);
  for (const [kind, date] of Object.entries(entry)) {
    if (
      !['factual', 'editorial'].includes(kind) ||
      typeof date !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date ||
      date < lesson.date
    )
      throw new Error('Invalid review date: ' + key + ' ' + kind);
  }
  lesson.review = entry;
}

for (const m of models) {
  for (const b of m.sections.flatMap((s) => s.blocks)) {
    if (b.type !== 'myth') continue;
    b.question = questions[b.id];
    if (!b.question?.endsWith('?')) throw new Error('Missing question for ' + m.out + ' ' + b.id);
  }
  for (const s of m.sections) {
    if (!s.number) continue;
    s.preview = previews[m.out]?.[s.id];
    if (!s.preview || s.preview.length > 175) throw Error('Missing or long section preview for ' + m.out + ' ' + s.id);
    delete previews[m.out][s.id];
  }
  m.summary = summaries[m.out];
  if (!m.summary) throw new Error('Missing summary for ' + m.out);
}
if (Object.values(previews).some((entries) => Object.keys(entries).length)) throw Error('Unused section preview');
const catalogue = parseModels(CONTENT_DIR);
const sizeFaults = sizeGuideFaults(sizeGuide.examples, catalogue.models, parameters);
if (sizeFaults.length) throw Error('Review the model size examples in src/skills.mjs: ' + sizeFaults.join('; '));
const learning = parseLearning(CONTENT_DIR);

// Every diagram in the course must have a drawing, and every drawing a diagram.
const used = new Set();
for (const m of models)
  for (const s of m.sections)
    for (const b of s.blocks.flatMap((x) => (x.type === 'deep' ? x.blocks : [x])))
      if (b.type === 'diagram') used.add(b.key);
for (const key of used) if (!DIAGRAMS[key]) throw new Error('Diagram without a drawing: ' + key);
for (const key of Object.keys(DIAGRAMS)) if (!used.has(key)) throw new Error('Drawing without a diagram: ' + key);

// Where each page is served from: the home page at the site's root, and each
// part in a folder of its own under its module's, so an address says what it
// leads to. A page's markup links by key, as `page:Practical1`, because only
// this knows where both ends of a link are served from.
// Only a module with a written part gets a page: one with none has nothing
// to list and no address a reader could have reached.
const liveModules = intro.modules.filter((m) => m.parts.some((p) => p.written));
const changelog = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'changelog.json'), 'utf8'));
if (!changelog.length) throw new Error('Empty changelog');
for (const [i, { date, changes }] of changelog.entries()) {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    new Date(date).toISOString().slice(0, 10) !== date ||
    (i && date >= changelog[i - 1].date)
  )
    throw new Error('Expected valid changelog dates, newest first: ' + date);
  if (!changes.length || changes.some((c) => !c.title || !c.text || !/^[A-Za-z0-9-]+$/.test(c.page)))
    throw new Error('Incomplete changelog entry for ' + date);
}
const workflows = workflowGroups(models);
const workflowItems = workflows.flatMap((g) => g.items);
intro.paths = compilePaths(
  JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'reading-paths.json'), 'utf8')),
  models,
  workflowItems,
);
const pages = [
  { url: '', name: intro.courseTitle, latest: changelog[0], make: () => homeFile(intro, parts) },
  { url: 'guide/', name: 'Guide', guide: true, make: () => guideFile(intro) },
  { url: 'guide/routes/', name: 'Reading routes', routes: true, make: () => routesFile(intro) },
  { url: 'skills/', name: 'Skills + Workflows', workflows, make: () => skillsFile(workflows, intro) },
  ...workflowItems.map((workflow) => ({
    url: workflow.path,
    name: workflow.title,
    workflow,
    make: () => workflowFile(workflow, intro),
  })),
  { url: 'changelog/', name: 'Changelog', changelog, make: () => changelogFile(changelog, intro) },
  { url: 'resources/', name: 'Resources', directory: learning, make: () => learningFile(learning, intro) },
  { url: 'models/', name: 'Models', directory: catalogue, make: () => directoryFile(catalogue, intro) },
  ...liveModules.map((m) => ({ url: m.url, name: m.name, module: m, make: () => moduleFile(m, intro) })),
  ...models.map((m) => ({
    url: m.url,
    name: m.module + ' · ' + m.fullTitle,
    lesson: m,
    make: () => partFile(m, parts, intro, workflowItems),
  })),
];
// Only publish the individual skill files linked from the guide.
const catalog = new Map();
if (
  reference.metadata.homepage !== site ||
  reference.metadata.workflow !== site + '#ask-the-guide' ||
  !models.some((l) => l.sections.some((s) => site + l.url + '#' + s.id === reference.metadata.lesson))
)
  throw Error('Broken guide reference links');
const skills = new Map();
const skillLinks = new Map();
for (const key of [...Object.values(PAGE_FILES), 'skill-' + askGuide.skill]) {
  if (!key.startsWith('skill-')) continue;
  const name = key.slice('skill-'.length);
  const file = `skills/${name}/SKILL.md`;
  skillLinks.set(key, file);
  const skill = name === reference.name ? reference : readSkill(name);
  catalog.set(name, skill);
  skills.set(file, skill.source);
  if (skill.manual) {
    const policyFile = `skills/${name}/agents/openai.yaml`;
    skills.set(policyFile, skill.policy);
    skillLinks.set('policy-' + name, policyFile);
  }
}
for (const w of workflowItems) if (!w.external) w.guide = skillGuide(w, catalog.get(w.skill), workflowItems, site);
// One snapshot supplies the browser, ZIP and terminal installers.
const bundle = JSON.stringify(
  [...catalog.values()].map(({ name, title, metadata, source, policy }) => ({
    name,
    title,
    version: metadata.version,
    category: metadata.category,
    source,
    policy,
  })),
);
const digest = createHash('sha256').update(bundle).digest('hex');
const addresses = new Map([
  ...workflowItems.map((w) => [w.page, w.path]),
  ...skillLinks,
  ['Main', ''],
  ['Changelog', 'changelog/'],
  ['Guide', 'guide/'],
  ['Routes', 'guide/routes/'],
  ['Skills', 'skills/'],
  ['Learning', 'resources/'],
  ['Models', 'models/'],
  ...liveModules.map((m) => [`mod-${m.slug}`, m.url]),
  ...models.map((m) => [m.out, m.url]),
]);

// How far a link from a page has to climb to reach the site's root, and the
// link from one page to another. Every link is relative, so the site works at
// a domain's root, in a folder, or opened from a disk.
const upTo = (url) => '../'.repeat((url.match(/\//g) || []).length);
const linkFrom = (from, to) => `${upTo(from)}${to}` || './';

// The calculator's arithmetic, by its source, for the one page that has one:
// each function under its own name, since String(fn) gives "function name(…)".
// The page and reader.js work from one rule, so they cannot disagree.
const calcRule = `<script>window.CALC_RULE={${[rule.cleanDays, rule.cleanSaving, rule.delivery]
  .map((fn) => `${fn.name}:${String(fn)}`)
  .join(',')}};</script>`;

// The model directory's drawing, by its source, for the page to draw any of
// the pictures the build did not.
const timeline = `<script>window.TIMELINE=${drawingSource(catalogue)};</script>`;

function page({ title, description, helmet, body, vals, calculator }, record) {
  const from = record.url;
  const html = expand(body, vals)
    .replaceAll('src="art/', `src="${upTo(from)}art/`)
    .replace(/href="page:([A-Za-z0-9-]+)/g, (m, key) => {
      const to = addresses.get(key);
      if (to === undefined) throw new Error(`A link to ${key}, which is not a page of the site`);
      return `href="${linkFrom(from, to)}`;
    });
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
${metadata(record, intro)}
${helmet.replaceAll('url(art/', `url(${upTo(from)}art/`)}
<noscript><style>.deep-body[hidden],#main-nav[hidden],#lesson-list[hidden],#toc-list[hidden],.toc-static{display:block}.menu-toggle,.settings-toggle,.toc-toggle{display:none}.deep-state{display:none}</style></noscript>
</head>
<body>
${html}
${calculator ? calcRule : ''}${record.url === 'models/' ? timeline : ''}<script src="${upTo(from)}reader.js" defer></script>
${html.includes('data-install=') ? `<script src="${upTo(from)}install.js" data-digest="${digest}" defer></script>` : ''}
</body>
</html>
`;
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(path.join(ROOT, 'src', 'art'), path.join(OUT, 'art'), { recursive: true });
fs.writeFileSync(
  path.join(OUT, 'reader.js'),
  [
    'window.readingPaths = ' + JSON.stringify(intro.paths) + ';',
    fs.readFileSync(path.join(ROOT, 'src', 'route-reader.js'), 'utf8'),
    fs.readFileSync(READER, 'utf8'),
  ].join('\n'),
);

fs.copyFileSync(path.join(ROOT, 'src/install.js'), path.join(OUT, 'install.js'));
fs.writeFileSync(path.join(OUT, 'skills.json'), bundle);
const zip = path.join(ROOT, 'node_modules/fflate');
fs.writeFileSync(
  path.join(OUT, 'zip.js'),
  '/*\n' +
    fs.readFileSync(path.join(zip, 'LICENSE'), 'utf8') +
    '\n*/\n' +
    fs.readFileSync(path.join(zip, 'umd/index.js'), 'utf8'),
);

const written = [];
for (const record of pages) {
  const { url, make } = record;
  const data = make();
  record.description = unescapeEntities(data.description);
  const author = record.lesson ?? (!url ? intro : null);
  record.credit = author
    ? [author.author, author.date].filter(Boolean).join(' · ')
    : record.directory
      ? 'Checked ' + record.directory.checked
      : '';
  const name = `${url}index.html`;
  fs.mkdirSync(path.join(OUT, path.dirname(name)), { recursive: true });
  fs.writeFileSync(path.join(OUT, name), page(data, record));
  written.push(name);
}

const assets = new Map([...editions(pages, addresses, intro), ...discovery(pages), ...skills, ...downloads(catalogue)]);
for (const w of workflowItems)
  for (const [name, source] of Object.entries(w.files)) assets.set(w.path + name + '.txt', source + '\n');
assets.set('search.json', JSON.stringify(searchIndex(pages, intro)));
for (const [file, data] of assets) {
  fs.mkdirSync(path.join(OUT, path.dirname(file)), { recursive: true });
  fs.writeFileSync(path.join(OUT, file), data);
}

checkPublication(pages, assets);

// A hole or a loop still standing would be a piece of the page that never
// rendered, and a link that lands nowhere is one a reader would follow into a
// 404. Every link between pages is relative, so resolving one against the page
// it sits on is the only way to know where it lands.
for (const name of written) {
  const html = fs.readFileSync(path.join(OUT, name), 'utf8');
  for (const [re, what] of [
    [/\{\{[^}]{1,40}\}\}/, 'an unrendered hole'],
    [/<sc-(for|if)\b/, 'an unrendered loop or branch'],
    [/\son[A-Z][a-zA-Z]*=/, 'an unbound event attribute'],
    [/href="page:/, 'a link that was never rewritten'],
  ]) {
    const m = re.exec(html);
    if (m) throw new Error(`${name} still holds ${what}: "${m[0]}"`);
  }
  for (const m of html.matchAll(/href="([^"#:]*)(?:#[^"]*)?"/g)) {
    const href = m[1].split('?')[0];
    if (!href || /^(https?:)?\/\//.test(href)) continue;
    const landing = path.posix.normalize(path.posix.join(path.posix.dirname(name), href));
    if (assets.has(landing)) continue;
    const target = landing.endsWith('/') || !landing.endsWith('.html') ? `${landing}/index.html` : landing;
    const clean = path.posix.normalize(target).replace(/^\.\//, '');
    if (!written.includes(clean))
      throw new Error(`${name} links to ${href}, which lands on ${clean} and was not written`);
  }
}

// Every page tells a search result what it is, in the course's own words. A
// description that is missing, too thin to say anything, too long to be shown
// whole, or shared with another page is worth nothing, and none of that is
// visible on the page itself, so the build is the only thing that can catch
// it. The ceiling is loose because a description is never cut mid-sentence.
const SAID = new Map();
for (const name of written) {
  const html = fs.readFileSync(path.join(OUT, name), 'utf8');
  const said = /<meta name="description" content="([^"]*)">/.exec(html)?.[1];
  if (!said) throw new Error(`${name} has no description`);
  if (said.length < 50 || said.length > 170)
    throw new Error(`${name} has a description of ${said.length} characters, wanted 50 to 170: "${said}"`);
  const other = SAID.get(said);
  if (other) throw new Error(`${name} and ${other} share a description: "${said}"`);
  SAID.set(said, name);
}

// The deploy reads netlify.toml, so what it says has to be true here. This
// exists because it once was not: the build command lived only in Netlify's
// dashboard, a script was renamed, and nothing in the repository could know.
// Now a rename fails here, where it is cheap, instead of on a push.
const deploy = fs.readFileSync(path.join(ROOT, 'netlify.toml'), 'utf8');
const says = (key) => new RegExp(`^\\s*${key}\\s*=\\s*"([^"]+)"`, 'm').exec(deploy)?.[1];
const command = says('command');
const publish = says('publish');
const scripts = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).scripts;
const named = /^npm run (?:--silent )?([\w:-]+)$/.exec(command || '')?.[1];
if (!named || !scripts[named])
  throw new Error(`netlify.toml builds with "${command}", which is not a script in package.json`);
if (publish !== path.relative(ROOT, OUT))
  throw new Error(`netlify.toml publishes ${publish}, but the site is written to ${path.relative(ROOT, OUT)}`);

const sizes = written.map((f) => `${f} ${(fs.statSync(path.join(OUT, f)).size / 1024).toFixed(0)} KB`);
console.log(`Built ${written.length} pages in dist/site:\n  ${sizes.join('\n  ')}`);
console.log(`\nServe that folder with any web server. Its front page is index.html.`);
