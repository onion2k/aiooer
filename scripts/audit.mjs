// The accessibility audit. Renders the pages that ship, in dist/site, and
// holds them to WCAG 2.2 AAA (bar the reading-level criteria), with a
// figure for each check so a regression shows as a number that moved:
//   axe       axe-core's WCAG A, AA and AAA rules and its best practices,
//             in every theme, with every panel and deep dive open
//   measure   the longest line at each line length: Short within AAA's 80
//             characters (1.4.8), Standard and Long wider on purpose, and
//             the three widths held at 1, 1.5 and 2 times Short
//   targets   buttons and links outside sentences under 44 by 44 (2.5.5)
//   reflow    horizontal scrolling at 320px wide and at 200% zoom (1.4.10)
//   spacing   clipped text with the 1.4.12 spacing overrides applied
//   keyboard  a Tab walk: focus visible, ring 2px or more, never covered,
//             and focused text 7:1 or better, in every theme
//   headings  one h1, and no skipped levels
//   corners   no corner rounder than 2px, on any block or control
//   grids     every block in a grid the same height, at desktop and phone
//             widths, and the page's layout on twelve columns at desktop
//   storage   every shape of saved reading settings still loads
//   panels    the reading settings' own buttons: Close shuts the panel and
//             hands the focus back, and Reset puts every setting back
//   numerals  the home page's four ideas numbered in the text colour
//   spy       the contents list marks the section the reader is in, bold,
//             and dims the ones already passed
//   modules   every part page says which module it is in and where, the
//             previous and next links run through every written part and
//             end at the introduction, nothing links to an unwritten part,
//             and the home page and the parts panel group parts by module
//   hues      a module's hue is never the only signal: everywhere one is
//             drawn, the module is also named in words, and in the high
//             contrast theme every hue is the ink, so nothing there needs
//             telling apart
//   calculator  a part's calculator shows what calculator.mjs works out from
//             the values on the page: as it opens, after each example, after
//             a slider is moved from the keyboard and a day count typed, and
//             after Start again
//   name      the course called by one name, its introduction's heading, in
//             the wordmark, the footer and every page title
//   decor     the page's decoration sits in no reader's way: no mark is ever
//             over a word, at any width or text size, none of it is reachable
//             by the keyboard or read out, and none of it is lettering the
//             page itself sets
// Exits non-zero if any check fails, and writes test-results/audit-report.md.
//   node scripts/audit.mjs [--quick] [--only axe,measure,...] [--pages File.html,...] [--mutate name]
//                           [--jobs 4] [--all]
//
// Pages are audited several at a time, since each opens in its own browser
// context and shares nothing with the others, and their results are put back
// in page order, so the report reads the same however the work fell out.
//
// A page that passed is not audited again until something that could change
// its result has changed: its own built file, this script, the harness, the
// reader script, the installed packages, the introduction, the list of built
// pages, or the flags. The key is a hash of all of those, and the results kept
// under it are the very lines the last run wrote. A failure is never kept, a
// mutated run neither reads nor writes what is kept, and --all audits every
// page whatever is kept. The typefaces come from the network and are not in
// the key; a page stops the run if its face did not load, so a bad one is
// never kept either.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { AsyncLocalStorage } from 'node:async_hooks';
import {
  startSite,
  openPage,
  setSetting,
  AXE_PATH,
  course,
  sitePages,
  pageMap,
  pageFile,
  workflowPages,
} from './harness.mjs';
import { RESULTS, STATIC_SITE, ROOT, CONTENT_DIR } from '../src/paths.mjs';
import { STORE_KEY, DEFAULTS, SETTINGS } from '../src/logic.mjs';
import { parseModels, CAPABILITIES, STATUS } from '../src/models.mjs';
import { drawable, parameters, pictures } from '../src/timeline.mjs';
import { parseLearning } from '../src/learning.mjs';
import { smartPlain } from '../src/inline.mjs';
import { delivery } from '../src/calculator.mjs';
const quick = process.argv.includes('--quick');
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null;
// --only measure,reflow runs just those checks, for quick iteration.
const run = (check) => !only || only.includes(check);
const jobs = process.argv.includes('--jobs') ? Number(process.argv[process.argv.indexOf('--jobs') + 1]) : 4;
const all = process.argv.includes('--all');
const pagesArg = process.argv.includes('--pages') ? process.argv[process.argv.indexOf('--pages') + 1].split(',') : null;
// --mutate <name> puts a known defect into every page, to prove the check
// that should catch it does catch it.
const mutation = process.argv.includes('--mutate') ? process.argv[process.argv.indexOf('--mutate') + 1] : null;
const MUTATIONS = {
  contrast: { css: '.reader{--ink-2:#8f8a80!important}' },
  focus: {
    css: '.reader :focus-visible{outline:none!important}.part-card:focus-within,.learn-card:focus-within,.choice:has(input:focus-visible){outline:none!important}',
  },
  targets: { css: '.header-btn{min-height:0!important;padding-block:1px!important;line-height:1!important}' },
  measure: { css: '.reader{--measure-em:40em!important}' },
  reflow: { css: '.plain{min-width:400px}' },
  spacing: { css: '.plain-label{height:1.2em;overflow:hidden}' },
  corners: { css: '.header-btn{border-radius:999px!important}' },
  widths: { css: '.reader{--measure-em:30em!important}' },
  // Smallest and Smaller losing their rules, which would leave both reading
  // as Standard.
  sizes: { css: '.reader.size-smallest,.reader.size-smaller{--scale:1!important}' },
  numerals: { css: '.idea-num{color:var(--link)!important}' },
  // A part that claims to be in the other module, a way on that stops short,
  // and an unwritten part linked as if it were there.
  modulelabel: {
    js: () => {
      const e = document.querySelector('.eyebrow');
      if (e) e.textContent = 'Some other module · Lesson 1 of 3';
    },
  },
  pagerchain: {
    js: () => {
      const a = document.querySelector('.pager-link.is-next');
      if (a) a.setAttribute('href', 'index.html');
    },
  },
  cominglink: {
    js: () => {
      const a = document.querySelector('.footer-links a');
      if (a) a.setAttribute('href', 'Nowhere9.html');
    },
  },
  // A module's page losing one of the parts it is supposed to list, which
  // would leave a reader who came to it no way to reach that part.
  modulecards: {
    js: () => {
      document.querySelector('.part-card')?.remove();
    },
  },
  // A model dropped from the directory, which is the one thing a directory
  // must never do quietly.
  models: {
    js: () => {
      document.querySelector('.model-row')?.remove();
    },
  },
  // Every card in the directory drawn at once, as though the list were short.
  // The list of announced dates loses its first, and the next leads to a model
  // that is not the one it names.
  dates: {
    js: () => {
      const rows = [...document.querySelectorAll('.directory-dates [data-what]')];
      rows[0]?.remove();
      const link = rows[1]?.querySelector('a');
      if (link) link.hash = document.querySelector('.model-row:last-of-type, .model-row').id;
    },
  },
  // One row says a model is something its file does not.
  modelstatus: {
    js: () => {
      const cell = document.querySelector('.model-row .model-state');
      if (cell) cell.textContent = cell.textContent.includes('Retired') ? 'Current' : 'Retired';
    },
  },
  modelrows: { css: '.models .model-row,.models .model-extra{content-visibility:visible!important}' },
  // The rule that keeps every panel shut until the script is ready, put on a
  // page that has no script.
  modelpanels: { css: '.models:not([data-ready]) .model-extra{display:none}' },
  // A panel that says a provider will not tell, when it is only that nobody
  // asked.
  modelfacts: {
    js: () => {
      document.querySelector('.model-facts')?.insertAdjacentHTML('beforeend', '<dt>Speed</dt><dd>Not published</dd>');
    },
  },
  // A provider's box gone from the filters, with nothing to say so.
  providers: {
    js: () => {
      document.querySelector('.filters input[name="provider"]')?.closest('label').remove();
    },
  },
  // Every name in the directory kept whole, however long.
  modelnames: { css: '.models tbody th,.model-provider,.model-size{overflow-wrap:normal!important}' },
  // A model missing from the picture it belongs in, and from every picture
  // drawn after it, another drawn off the edge, a second view left on show
  // beside the first, and a download that is not the data.
  timeline: {
    js: () => {
      const marks = document.querySelectorAll('.tl-sizes .tl-plot i');
      marks[0]?.remove();
      marks[1]?.style.setProperty('--x', '1.2');
      const real = window.TIMELINE?.picture;
      if (real) window.TIMELINE.picture = (...asked) => real(...asked).replace(/<i [^>]*data-m="[^>]*><\/i>/, '');
      document.getElementById('by-list')?.removeAttribute('hidden');
      document.querySelector('.model-take a')?.setAttribute('href', 'index.md');
    },
  },
  // Marks too large for the room a month gives them, as they were when the
  // directory first reached two thousand models.
  crowd: { css: '.tl-sizes .tl-plot i{--mark-size:0.5em!important}' },
  // A link dropped from the learning directory, and another marked as the
  // header's current page, which would say the reader is somewhere they are
  // not.
  learning: {
    js: () => {
      document.querySelector('.learn-card')?.remove();
      document.querySelector('.header-actions a:not([aria-current])')?.setAttribute('aria-current', 'page');
    },
  },
  // The settings panel's buttons unbound, as they were once the canvas went:
  // a copy of a button carries none of its listeners.
  panels: {
    js: () => {
      for (const b of document.querySelectorAll('.settings-close, .settings-reset')) b.replaceWith(b.cloneNode(true));
    },
  },
  // A phone left at Standard's size, as though the page did not know it was
  // on one.
  phonesize: {
    js: () => {
      if (!matchMedia('(pointer: coarse)').matches) return;
      document.querySelector('.reader').classList.replace('size-smaller', 'size-standard');
      const standard = document.querySelector('input[name="setting-size"][value="standard"]');
      if (standard) standard.checked = true;
    },
  },
  // A wordmark that says something other than the introduction's heading.
  name: {
    js: () => {
      document.querySelector('.wordmark').textContent = 'Another course';
    },
  },
  // The spy's own scroll listener never hears the page scroll.
  spy: { js: () => window.addEventListener('scroll', (e) => e.stopImmediatePropagation(), true) },
  // The words are taken away from beside the hues, leaving the colour to say
  // on its own which module a thing belongs to, which is what must never
  // happen. Flattening the hues instead would prove nothing: nothing depends
  // on telling them apart, which is the whole point of them.
  hues: {
    js: () => {
      for (const el of document.querySelectorAll(
        '.module-title, .hero .eyebrow, .parts-group-title, .footer-group-title, .pager-link',
      ))
        el.textContent = '';
    },
  },
  // The calculator's result is swapped for a copy the page no longer updates.
  calc: {
    js: () => {
      const result = document.querySelector('.calc-result');
      if (result) result.replaceWith(result.cloneNode(true));
    },
  },
  // A mark slid over the prose, which is the one thing the decoration must
  // never do: text whose background cannot be worked out is text the audit
  // has to report as needing review.
  decor: {
    js: () => {
      const mark = [...document.querySelectorAll('.decor-mark')].find((el) => el.getClientRects().length);
      const words = [...document.querySelectorAll('.article p, .home-lede, .module-lede p, .directory-lede p, p')].find(
        (el) => el.getClientRects().length && el.textContent.trim().length > 20,
      );
      if (!mark || !words) return;
      const r = words.getBoundingClientRect();
      // A copy of a mark, dropped on the page over the words themselves. It
      // is hung on the body, which nothing positions, so the coordinates mean
      // what they say however the page around it is laid out.
      const slid = document.createElement('div');
      slid.className = 'decor';
      slid.setAttribute('aria-hidden', 'true');
      slid.style.position = 'absolute';
      slid.style.left = `${r.left + window.scrollX + 8}px`;
      slid.style.top = `${r.top + window.scrollY + 4}px`;
      slid.style.width = '6em';
      slid.style.height = '2em';
      slid.append(mark.cloneNode(true));
      document.body.append(slid);
    },
  },
  spybold: { css: '.reader .toc-list .is-current a{font-weight:400!important}' },
  spydim: { css: '.reader .toc-list .is-past a{color:var(--ink)!important}' },
  spyjump: { css: '.toc-text::after{display:none!important}' },
  pastfocus: { css: '.reader .toc-list .is-past a{color:var(--past)!important}' },
  focustext: { css: '.reader .toc-list a{color:var(--ink)!important}' },
  grids: {
    css: '.part-cards,.ideas,.legend,.routes,.parts-list,.settings-grid,.pager{grid-auto-rows:auto!important;align-items:start!important}',
  },
  twelve: { css: '.layout,.home-hero{grid-template-columns:15em minmax(0,1fr)!important}' },
  headings: {
    js: () => {
      const h = document.querySelector('.article h3:not(.deep-heading):not(.myth-claim)');
      if (h) {
        const h5 = document.createElement('h5');
        h5.textContent = h.textContent;
        h.replaceWith(h5);
      }
    },
  },
};

const FULL_PAGES = sitePages();
// Where each board is served, and the page a link to an address lands on: a
// folder is served by the index.html inside it.
const WHERE = pageMap();
const fileOf = (board) => pageFile(WHERE.get(board));
// A module's own page, which is neither the home page nor a part: it has no
// contents to follow and lists its module's parts rather than every module's.
// The directory of models: reference rather than reading, so it has no
// contents to follow and is neither the home page nor a part.
const CATALOGUE = parseModels(CONTENT_DIR);
const CHANGELOG = 'changelog/index.html';
const DIRECTORY = 'models/index.html';
// The learning directory: links out, grouped by kind. Reference like the
// models, so it has no contents to follow either.
const LEARNING = parseLearning(CONTENT_DIR);
const LEARNING_PAGE = 'resources/index.html';
const GUIDE = 'guide/index.html';
const ROUTES = 'guide/routes/index.html';
const workflowTitles = new Map(workflowPages.map((w) => [pageFile(w.path), w.title]));
const SKILLS = 'skills/index.html';
const collections = new Map([
  [LEARNING_PAGE, 'Resources'],
  [GUIDE, 'Guide'],
  [ROUTES, 'Reading routes'],
  ...workflowTitles,
  [SKILLS, 'Skills + Workflows'],
  [CHANGELOG, 'Changelog'],
]);
const MODULE_PAGES = new Map(
  course()
    .modules.filter((m) => m.parts.some((p) => p.written))
    .map((m) => [pageFile(m.url), m]),
);
const landing = (p) => {
  const clean = p.replace(/^\//, '');
  return clean === '' || clean.endsWith('/') ? `${clean}index.html` : clean;
};
const COURSE = course();
const THEMES = quick ? ['paper', 'dark'] : ['paper', 'white', 'dark', 'contrast'];
// The showcase boards: every board the build made that is not one of the
// site's own pages. Read from the built index, so a new module's phone board
// is checked without anyone adding it to a list.
const site = await startSite();
const KINDS = [
  'axe',
  'measure',
  'targets',
  'reflow',
  'spacing',
  'keyboard',
  'headings',
  'corners',
  'grids',
  'storage',
  'panels',
  'numerals',
  'spy',
  'name',
  'modules',
  'calculator',
  'hues',
  'directory',
  'timeline',
  'learning',
  'decor',
];
const emptyResults = () => Object.fromEntries(KINDS.map((k) => [k, []]));
const results = emptyResults();
// Each page being audited has results of its own, found through the async
// context, so that pages running side by side never write into one list.
// Anything checked outside a page writes straight into the run's results.
const current = new AsyncLocalStorage();
const fail = (kind, msg) => (current.getStore() || results)[kind].push('FAIL ' + msg);
const pass = (kind, msg) => (current.getStore() || results)[kind].push('ok   ' + msg);

async function open(file, { width = 1440, height = 900, asOpened = false } = {}) {
  const errors = [];
  const page = await openPage(site, file, { width, height, errors });
  if (errors.length) fail('axe', `${file}: page errors ${errors.join('; ')}`);
  // Exercise full articles for layout and interaction checks. Axe also checks the initial overview.
  await page.evaluate(() => {
    if (document.querySelector('.article.skimming')) document.querySelector('.skim').click();
    document.querySelectorAll('.myth details,.guide-notes').forEach((d) => (d.open = true));
  });
  // The model directory shows one view at a time, so every view is brought out
  // together, as they are for a reader without JavaScript. Otherwise the
  // checks would only ever see the one that it opens on. Each is looked at
  // first, since the page may draw it differently from the build. The list is
  // drawn too, since the browser leaves it until it is scrolled to, and its
  // words measure as being where they are not until then. The picture of one
  // ability takes another's place, so one is put beside them here, and the
  // timeline check looks at them all.
  if (!asOpened && file === DIRECTORY)
    await page.evaluate(
      (own) => {
        for (const view of ['lab', 'ability', 'size'])
          document.querySelector(`input[name=view][value=${view}]`).click();
        const section = document.createElement('section');
        section.className = 'model-view';
        section.setAttribute('aria-labelledby', 'view-own');
        section.innerHTML = own.replace('id="view-ability"', 'id="view-own"');
        document.getElementById('by-ability').after(section);
        document.querySelectorAll('.model-view').forEach((v) => v.removeAttribute('hidden'));
        document.querySelector('.model-view .table-wrap').style.setProperty('content-visibility', 'visible');
      },
      pictures(CATALOGUE)(drawable(CATALOGUE), { view: 'ability', ability: 'images', live: true }),
    );
  await mutate(page);
  return page;
}

// Puts the run's defect into a page. A check that moves the page about after
// it opens — by choosing a reading setting, say — asks for it again, since a
// defect placed from measurements is in the wrong place once the page reflows.
async function mutate(page) {
  if (!mutation) return;
  const m = MUTATIONS[mutation];
  // Put in by hand, since addStyleTag waits for the style to say it has loaded,
  // and on a page with JavaScript off it never does.
  if (m.css)
    await page.evaluate((css) => {
      const style = document.createElement('style');
      style.textContent = css;
      document.head.append(style);
    }, m.css);
  if (m.js) await page.evaluate(m.js);
}

async function runAxe(page, label) {
  await page.addScriptTag({ path: AXE_PATH });
  const r = await page.evaluate(async () => {
    const out = await window.axe.run(document, {
      runOnly: {
        type: 'tag',
        values: [
          'wcag2a',
          'wcag2aa',
          'wcag2aaa',
          'wcag21a',
          'wcag21aa',
          'wcag21aaa',
          'wcag22a',
          'wcag22aa',
          'wcag22aaa',
          'best-practice',
        ],
      },
      resultTypes: ['violations', 'incomplete'],
    });
    const brief = (list) =>
      list.map((v) => ({
        id: v.id,
        impact: v.impact,
        n: v.nodes.length,
        targets: v.nodes
          .slice(0, 3)
          .map((n) => n.target.join(' ') + ' :: ' + (n.failureSummary || '').split('\n').slice(1, 2).join('').trim()),
      }));
    return { violations: brief(out.violations), incomplete: brief(out.incomplete), passes: out.passes.length };
  });
  if (r.violations.length)
    fail('axe', `${label}: ${r.violations.map((v) => `${v.id} x${v.n} [${v.targets.join(' | ')}]`).join('; ')}`);
  else pass('axe', `${label}: no violations`);
  if (r.incomplete.length)
    (current.getStore() || results).axe.push(
      `note ${label}: needs review: ${r.incomplete.map((v) => `${v.id} x${v.n}`).join(', ')}`,
    );
}

// axe takes longer over a table the longer the table is, and by more than its
// length: the whole directory took it a minute, twelve times over. So the
// table is cut down to some of its rows first. Given a range, those are the
// rows; given none, enough of them to have one of every kind, which is what a
// change of theme or of width could tell apart.
const ROWS_AT_ONCE = 100;
async function cutRows(page, from, to) {
  return page.evaluate(
    ([start, end]) => {
      const body = document.querySelector('table.models tbody');
      window.allRows ??= [...body.querySelectorAll('.model-row')].map((row) => [row, row.nextElementSibling]);
      const met = new Set();
      const kept = window.allRows.filter(([row], i) => {
        if (start !== undefined) return i >= start && i < end;
        const { access, status, does } = row.dataset;
        const kinds = [access, status, ...does.split(' ')].filter((kind) => !met.has(kind));
        for (const kind of kinds) met.add(kind);
        return i < 20 || kinds.length > 0;
      });
      body.replaceChildren(...kept.flat());
      return window.allRows.length;
    },
    [from, to],
  );
}

// A date in words by the platform's own calendar, not the site's, so that the
// two can disagree.
function spoken(iso) {
  const [y, m = 1, d = 1] = iso.split('-').map(Number);
  const shape = {
    year: 'numeric',
    ...(iso.length > 4 && { month: 'long' }),
    ...(iso.length > 7 && { day: 'numeric' }),
  };
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', { ...shape, timeZone: 'UTC' });
}

// The longest line of running text, counted in characters, found by
// grouping each word under the line box it sits on.
async function longestLine(page) {
  return page.evaluate(() => {
    const blocks = document.querySelectorAll(
      '.article p, .prose-list > li, .article dd, .plain-summary, .plain-who, .home-section p, .home-lede, .module-lede p, .lesson-summary, .qa p, .tl-intro p, .directory-notes p, .directory-dates > p, .directory-dates [data-what]',
    );
    let max = 0;
    let where = '';
    const all = [];
    for (const el of blocks) {
      if (!el.offsetParent) continue;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const lines = new Map();
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentElement.closest('.sr-only')) continue;
        const text = node.textContent;
        // A hyphen is a place the browser may break a line, so each piece
        // of a hyphenated word is counted on the line it actually sits on.
        const re = /[^\s-]*-|[^\s-]+/g;
        let m;
        while ((m = re.exec(text))) {
          const range = document.createRange();
          range.setStart(node, m.index);
          range.setEnd(node, m.index + m[0].length);
          const rects = range.getClientRects();
          if (!rects.length) continue;
          const top = Math.round(rects[0].top);
          const key = [...lines.keys()].find((k) => Math.abs(k - top) < 6) ?? top;
          const spaced = m.index > 0 && /\s/.test(text[m.index - 1]);
          const prev = lines.get(key);
          lines.set(key, prev === undefined ? m[0].length : prev + m[0].length + (spaced ? 1 : 0));
        }
      }
      for (const n of lines.values()) {
        all.push(n);
        if (n > max) {
          max = n;
          where = el.textContent.slice(0, 60);
        }
      }
    }
    all.sort((a, b) => a - b);
    const p95 = all[Math.floor(all.length * 0.95)] || 0;
    const median = all[Math.floor(all.length / 2)] || 0;
    return { max, p95, median, lines: all.length, where };
  });
}

// The width a paragraph of running text is allowed (its measure), the width
// it fills, and the column it sits in, in pixels.
async function textWidths(page) {
  return page.evaluate(() => {
    const p = [
      ...document.querySelectorAll(
        '.article > section > p, .split-body > p, .module-lede > p, .workflow > p, .directory-layout:has(+ .path-choices) .lesson-summary',
      ),
    ].find((e) => e.getClientRects().length);
    if (!p) throw new Error('No running text on this page to measure');
    // Compare the paragraph with the content area inside its card or column.
    const parent = getComputedStyle(p.parentElement);
    // An illustrated header's first grid track is the text column. On
    // phones the summary spans both tracks below the title and picture.
    const textTrack =
      p.matches('.hero > .lesson-summary') && parent.display === 'grid' && getComputedStyle(p).gridColumnEnd === 'auto';
    return {
      measure: Math.round(parseFloat(getComputedStyle(p).maxWidth)),
      rendered: Math.round(p.getBoundingClientRect().width),
      column: Math.round(
        textTrack
          ? parseFloat(parent.gridTemplateColumns)
          : p.parentElement.clientWidth - parseFloat(parent.paddingLeft) - parseFloat(parent.paddingRight),
      ),
    };
  });
}

// Scrolls to the top, the bottom, or just into section `index`, waits for the
// contents list to follow, and says what is wrong with it: there must be one
// current item, marked for screen readers and bold, every earlier item
// dimmed and every later one plain.
// Which section the rule says is current once section `index` has been
// scrolled to the top: the last heading above a line 30% down the window, or
// the last of all when the page cannot scroll that far.
async function expectedAt(page, index) {
  return page.evaluate((i) => {
    const heads = [...document.querySelectorAll('.article > section > h2')];
    const end = document.documentElement.scrollHeight - window.innerHeight;
    const y = Math.min(end, heads[i].getBoundingClientRect().top + window.scrollY - 40);
    if (y >= end - 2) return heads.length - 1;
    let current = 0;
    heads.forEach((h, k) => {
      if (h.getBoundingClientRect().top + window.scrollY - y <= window.innerHeight * 0.3) current = k;
    });
    return current;
  }, index);
}

async function spyAt(page, where, scrollTo, index = scrollTo) {
  await page.evaluate(
    ([w, i]) => {
      const heads = document.querySelectorAll('.article > section > h2');
      const y =
        w === 'top'
          ? 0
          : w === 'bottom'
            ? document.documentElement.scrollHeight
            : heads[i].getBoundingClientRect().top + window.scrollY - 40;
      window.scrollTo(0, y);
    },
    [where, scrollTo],
  );
  await page
    .waitForFunction((i) => document.querySelectorAll('.toc-list > li')[i]?.classList.contains('is-current'), index, {
      timeout: 3000,
    })
    .catch(() => {});
  return page.evaluate((i) => {
    const problems = [];
    const items = [...document.querySelectorAll('.toc-list > li')];
    const marked = items.filter((li) => li.querySelector('a').getAttribute('aria-current') === 'location');
    if (marked.length !== 1) problems.push(`${marked.length} items marked current`);
    items.forEach((li, k) => {
      const want = k < i ? 'is-past' : k === i ? 'is-current' : 'is-next';
      if (!li.classList.contains(want)) problems.push(`item ${k + 1} is "${li.className}", not ${want}`);
    });
    const link = items[i]?.querySelector('a');
    if (link && parseInt(getComputedStyle(link).fontWeight, 10) < 700) problems.push('the current item is not bold');
    if (i > 0 && i < items.length - 1) {
      const past = getComputedStyle(items[0].querySelector('a')).color;
      const next = getComputedStyle(items[items.length - 1].querySelector('a')).color;
      if (past === next) problems.push('passed items are not dimmed');
    }
    return problems.slice(0, 4);
  }, index);
}

async function targetSizes(page) {
  return page.evaluate(() => {
    const small = [];
    const els = document.querySelectorAll('a[href], button, input, [tabindex]:not([tabindex="-1"])');
    for (const el of els) {
      if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue;
      if (el.closest('.sr-only')) continue;
      // A link inside a sentence is exempt (2.5.5, "Inline").
      if (el.tagName === 'A') {
        const block = el.closest('p, li, td, dd, dt, th');
        const inSentence =
          block &&
          block.textContent.trim().length > el.textContent.trim().length + 2 &&
          getComputedStyle(el).display === 'inline';
        if (inSentence) continue;
      }
      let box = el.getBoundingClientRect();
      if (el.tagName === 'INPUT' && el.closest('label')) box = el.closest('label').getBoundingClientRect();
      if (el.classList.contains('skip-link')) continue;
      // A stretched link covers its whole card.
      const card = el.closest('.part-card, .learn-card');
      if (card) box = card.getBoundingClientRect();
      if (box.width < 44 || box.height < 44)
        small.push(
          `${el.tagName.toLowerCase()}.${[...el.classList].join('.')} "${(el.textContent || el.value || '').trim().slice(0, 40)}" ${Math.round(box.width)}x${Math.round(box.height)}`,
        );
    }
    return small;
  });
}

async function horizontalOverflow(page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const sw = document.scrollingElement.scrollWidth;
    const culprits = [];
    if (sw > vw) {
      for (const el of document.querySelectorAll('.reader *')) {
        const r = el.getBoundingClientRect();
        if (r.right > vw + 1 && !el.closest('pre') && !el.closest('.sr-only'))
          culprits.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} right=${Math.round(r.right)}`);
        if (culprits.length > 5) break;
      }
    }
    return { vw, sw, culprits };
  });
}

async function clippedText(page) {
  return page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll('.reader *')) {
      if (el.closest('.sr-only') || el.closest('pre') || !el.offsetParent) continue;
      // Content hidden with the visually-hidden pattern is meant for screen
      // readers only; its 1px box clips it on purpose.
      if (el.clientWidth <= 1 && el.clientHeight <= 1) continue;
      const cs = getComputedStyle(el);
      if (!/hidden|clip/.test(cs.overflowX + cs.overflowY)) continue;
      if (el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2)
        out.push(
          `${el.tagName.toLowerCase()}.${[...el.classList].join('.')} ${el.scrollWidth}x${el.scrollHeight} in ${el.clientWidth}x${el.clientHeight}`,
        );
    }
    return out;
  });
}

async function headingOutline(page) {
  return page.evaluate(() => {
    const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(
      (h) => h.offsetParent || h.getClientRects().length,
    );
    const problems = [];
    const h1s = hs.filter((h) => h.tagName === 'H1').length;
    if (h1s !== 1) problems.push(`${h1s} h1 elements`);
    let prev = 0;
    for (const h of hs) {
      const lvl = Number(h.tagName[1]);
      if (prev && lvl > prev + 1) problems.push(`h${prev} then h${lvl}: "${h.textContent.trim().slice(0, 50)}"`);
      prev = lvl;
    }
    return { count: hs.length, problems };
  });
}

async function keyboardWalk(page, steps) {
  const issues = [];
  let seen = 0;
  for (let i = 0; i < steps; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      let ring = parseFloat(cs.outlineWidth) || 0;
      let style = cs.outlineStyle;
      // Some controls show focus on a parent (the radio's label, the card).
      const holder = el.closest('.choice, .part-card, .learn-card');
      if ((style === 'none' || ring === 0) && holder) {
        const hs = getComputedStyle(holder);
        ring = parseFloat(hs.outlineWidth) || 0;
        style = hs.outlineStyle;
      }
      const r = el.getBoundingClientRect();
      const cx = Math.min(Math.max(r.left + r.width / 2, 1), innerWidth - 1);
      const cy = Math.min(Math.max(r.top + r.height / 2, 1), innerHeight - 1);
      const top = document.elementFromPoint(cx, cy);
      const covered = top && !(el === top || el.contains(top) || top.contains(el) || (holder && holder.contains(top)));
      const inView = r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
      // Every piece of text in the focused control, and what is behind it: the
      // nearest background that is not transparent (a part-transparent one
      // counts as solid, which this site never uses).
      const pieces = [];
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const text = node.parentElement;
        if (!node.textContent.trim() || text.closest('.sr-only, svg')) continue;
        const ts = getComputedStyle(text);
        let back = null;
        for (let n = text; n && !back; n = n.parentElement) {
          const c = getComputedStyle(n).backgroundColor;
          if (c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') back = c;
        }
        const size = parseFloat(ts.fontSize);
        const large = size >= 24 || (size >= 18.66 && parseInt(ts.fontWeight, 10) >= 700);
        if (back) pieces.push({ color: ts.color, back, large });
      }
      return {
        name: `${el.tagName.toLowerCase()} "${(el.textContent || el.value || '').trim().slice(0, 30)}"`,
        ring,
        style,
        covered,
        inView,
        pieces,
      };
    });
    if (!info) continue;
    seen++;
    if (info.style === 'none' || info.ring < 2) issues.push(`no visible ring on ${info.name}`);
    if (info.covered) issues.push(`covered: ${info.name}`);
    if (!info.inView) issues.push(`off screen: ${info.name}`);
    const faint = faintest(info.pieces);
    if (faint) issues.push(`focused text at ${faint}: ${info.name}`);
  }
  return { seen, issues };
}

// The contrast between two computed colours, rgb() or rgba() strings, as
// WCAG works it out.
const channels = (c) => (c.match(/[\d.]+/g) || []).map(Number);
function luminance(c) {
  return [0.2126, 0.7152, 0.0722].reduce((sum, weight, i) => {
    const v = channels(c)[i] / 255;
    return sum + weight * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  }, 0);
}
function contrastOf(fg, bg) {
  const [a, b] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

// The piece of text furthest short of AAA's 7:1 (4.5:1 when large), said as
// its ratio and colours, or null when every piece clears it. A focus style
// that paints a background has to recolour the text on it too, and a later
// rule that sets a colour can quietly undo that.
function faintest(pieces) {
  let worst = null;
  for (const p of pieces) {
    const ratio = contrastOf(p.color, p.back);
    const short = (p.large ? 4.5 : 7) - ratio;
    if (short > 0 && (!worst || short > worst.short))
      worst = { short, text: `${ratio.toFixed(2)}:1, ${p.color} on ${p.back}` };
  }
  return worst && worst.text;
}

// Any element, or its ::before or ::after, whose corners are rounder than
// 2px. Radio buttons are left out: the browser draws those itself.
async function roundCorners(page) {
  return page.evaluate(() => {
    const out = [];
    const sides = ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius'];
    for (const el of document.querySelectorAll('.reader, .reader *')) {
      if (el.matches('input[type="radio"]') || !el.getClientRects().length) continue;
      for (const pseudo of [null, '::before', '::after']) {
        const cs = getComputedStyle(el, pseudo);
        if (pseudo && (cs.content === 'none' || cs.content === 'normal')) continue;
        const r = Math.max(...sides.map((k) => parseFloat(cs[k]) || 0));
        if (r > 2)
          out.push(
            `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}${pseudo || ''} ${cs.borderTopLeftRadius}`,
          );
      }
    }
    return [...new Set(out)];
  });
}

// Every mark the decoration draws, and every word on the page, measured
// against each other. The decoration promises to sit in no reader's way, and
// a mark over a word would break that twice over: it would put a background
// under text that nothing can work out the colour of, which axe has to report
// as needing review, and it would make a reader work to read the guide.
//
// Words are measured as the glyphs themselves, through a range over each text
// node, rather than as the boxes around them: a mark beside a paragraph sits
// inside that paragraph's box quite legitimately, and it is the letters it
// must not touch. A mark that is fixed to the window is measured across the
// page's whole height, since anything it clears now it would meet as soon as
// the reader scrolled.
async function decorClashes(page) {
  return page.evaluate(() => {
    const name = (el) => (typeof el.className === 'string' ? el.className : el.className.baseVal) || el.tagName;
    // A word the decoration cannot be behind: something between it and the
    // page has lifted it above the decoration on its own opaque ground. The
    // skip link is the one thing on the site that does this — it lands over
    // whatever is beneath it when a reader tabs to it, in its own yellow
    // block. Everything else is measured strictly, since the decoration is
    // drawn under the page and a mark under a word is a mark over it.
    const liftedAbove = (el) => {
      for (let at = el; at && at !== document.body; at = at.parentElement) {
        const cs = getComputedStyle(at);
        const alpha = /^rgba\([^)]*,\s*([\d.]+)\)$/.exec(cs.backgroundColor);
        const opaque = cs.backgroundColor !== 'transparent' && (!alpha || Number(alpha[1]) > 0.9);
        if (cs.position !== 'static' && cs.zIndex !== 'auto' && Number(cs.zIndex) > 0 && opaque) return true;
      }
      return false;
    };
    // What of a word is actually on the screen. A code block scrolls sideways,
    // so the line inside it runs on well past the edge of its box: those
    // letters are not on the page at all, and a mark out there is behind
    // nothing. Every box that clips takes its bite out of the rectangle.
    const onScreen = (rect, el) => {
      let box = { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
      for (let at = el; at && at !== document.documentElement; at = at.parentElement) {
        const cs = getComputedStyle(at);
        if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
        const clip = at.getBoundingClientRect();
        box = {
          left: Math.max(box.left, clip.left),
          right: Math.min(box.right, clip.right),
          top: Math.max(box.top, clip.top),
          bottom: Math.min(box.bottom, clip.bottom),
        };
      }
      return box.right - box.left > 0.5 && box.bottom - box.top > 0.5 ? box : null;
    };
    const marks = [];
    for (const el of document.querySelectorAll('.decor, .decor *')) {
      const fixed = getComputedStyle(el).position === 'fixed' || !!el.closest('.decor-rail');
      for (const r of el.getClientRects()) {
        if (r.width < 0.5 || r.height < 0.5) continue;
        marks.push({
          left: r.left,
          right: r.right,
          top: fixed ? -1e6 : r.top,
          bottom: fixed ? 1e6 : r.bottom,
          what: name(el),
        });
      }
    }
    const words = [];
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walk.nextNode(); node; node = walk.nextNode()) {
      if (!node.nodeValue.trim()) continue;
      const el = node.parentElement;
      // The decoration itself, and the text kept for a screen reader alone,
      // which is a clipped speck of a box and would collide by accident.
      if (!el || el.closest('.decor') || el.closest('.sr-only')) continue;
      // The skip link, which a reader tabs to and which lands on top of
      // whatever is under it in a block of its own.
      // Chromium can report text ranges inside a closed disclosure after it was opened.
      if (!el.checkVisibility() || liftedAbove(el)) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const r of range.getClientRects()) {
        const seen = onScreen(r, el);
        if (!seen) continue;
        words.push({ r: seen, text: node.nodeValue.trim().slice(0, 30) });
      }
    }
    const over = [];
    for (const m of marks)
      for (const w of words) {
        const across = Math.min(m.right, w.r.right) - Math.max(m.left, w.r.left);
        const down = Math.min(m.bottom, w.r.bottom) - Math.max(m.top, w.r.top);
        if (across > 0.5 && down > 0.5) over.push(`${m.what} over "${w.text}"`);
      }
    // The decoration says nothing and goes nowhere: nothing in it is a tab
    // stop, everything in it is hidden from a screen reader, and the only
    // lettering it carries is drawn inside a picture, never set as text.
    const loud = [];
    for (const d of document.querySelectorAll('.decor')) {
      if (d.getAttribute('aria-hidden') !== 'true') loud.push(`${name(d)} is not hidden from a screen reader`);
      if (d.querySelector('a, button, input, select, textarea, [tabindex]')) loud.push(`${name(d)} can be tabbed to`);
      for (const el of [d, ...d.querySelectorAll('*')]) {
        const z = getComputedStyle(el).zIndex;
        if (z !== 'auto' && Number(z) > 0) loud.push(`${name(el)} is raised above the page at z-index ${z}`);
      }
      for (const el of d.querySelectorAll('*'))
        if (el.tagName !== 'text')
          for (const kid of el.childNodes)
            if (kid.nodeType === 3 && kid.nodeValue.trim()) loud.push(`${name(el)} sets words as text`);
    }
    return { marks: marks.length, words: words.length, over: [...new Set(over)], loud: [...new Set(loud)] };
  });
}

// The grids of blocks, and how far apart the tallest and shortest block in
// each are. A grid that is shut away in a closed panel is not measured.
const GRIDS = ['.part-cards', '.ideas', '.legend', '.routes', '.pager', '.settings-grid', '.learn-cards'];
async function gridSpreads(page, selectors = GRIDS) {
  return page.evaluate((selectors) => {
    const out = [];
    for (const sel of selectors) {
      for (const grid of document.querySelectorAll(sel)) {
        if (!grid.getClientRects().length) continue;
        const heights = [...grid.children]
          .filter((c) => c.getClientRects().length)
          .map((c) => c.getBoundingClientRect().height);
        if (heights.length < 2) continue;
        out.push({ sel, n: heights.length, spread: Math.max(...heights) - Math.min(...heights) });
      }
    }
    return out;
  }, selectors);
}

// The containers that must lay out on twelve columns at desktop width, by
// kind of page. Each is checked open; the panels' grids with the panel open.
const TWELVE = {
  home: ['.header-bar', '.home-hero', '.home-section > .shell', '.entry-grid', '.site-footer > .shell'],
  guide: ['.header-bar', '.directory-layout', '.area-grid', '.ideas', '.legend', '.site-footer > .shell'],
  routes: ['.header-bar', '.directory-layout', '.routes', '.site-footer > .shell'],
  part: ['.header-bar', '.layout', '.site-footer > .shell'],
  module: ['.header-bar', '.module-layout', '.site-footer > .shell'],
  directory: ['.header-bar', '.directory-layout', '.site-footer > .shell'],
  learning: ['.header-bar', '.learning-layout', '.learn-cards', '.site-footer > .shell'],
  panels: ['.settings-grid'],
};
// A container is on twelve columns when its grid has exactly twelve tracks
// of one width. Counting tracks alone is not enough: an item placed at column
// 9 of a grid that has lost its twelve columns makes the browser add columns
// of its own, some of them empty, and the count comes back twelve anyway.
async function columnCounts(page, selectors) {
  return page.evaluate((sels) => {
    const out = [];
    for (const sel of sels) {
      const els = [...document.querySelectorAll(sel)].filter((e) => e.getClientRects().length);
      if (!els.length) out.push({ sel, tracks: 0, equal: false, missing: true });
      for (const el of els) {
        const cs = getComputedStyle(el);
        const widths = cs.display.includes('grid')
          ? cs.gridTemplateColumns
              .split(' ')
              .filter(Boolean)
              .map((w) => parseFloat(w))
          : [];
        const equal = widths.length > 0 && Math.max(...widths) - Math.min(...widths) <= 1;
        out.push({ sel, tracks: widths.length, equal });
      }
    }
    return out;
  }, selectors);
}

// Every shape of saved settings a reader's browser may hold. A new setting
// adds a shape here; an old one is never taken away, so a returning reader's
// choices always load. Values the panel could not have written fall back to
// the defaults instead of breaking the page.
const SAVED_SHAPES = [
  { name: 'nothing saved', value: null, expect: {} },
  { name: 'one setting', value: { theme: 'dark' }, expect: { theme: 'dark' } },
  {
    name: 'every setting',
    value: { theme: 'contrast', size: 'largest', spacing: 'widest', measure: 'short', font: 'serif', deep: 'open' },
    expect: { theme: 'contrast', size: 'largest', spacing: 'widest', measure: 'short', font: 'serif', deep: 'open' },
  },
  { name: 'the smaller text size', value: { size: 'smaller' }, expect: { size: 'smaller' } },
  { name: 'the smallest text size', value: { size: 'smallest' }, expect: { size: 'smallest' } },
  { name: 'Smallest saved, on a phone', on: 'phone', value: { size: 'smallest' }, expect: { size: 'smallest' } },
  { name: 'unknown values', value: { theme: 'sepia', size: 7, colour: 'red' }, expect: {} },
  { name: 'not JSON', value: '{theme:', expect: {} },
  // A phone starts at the smaller text size unless its reader chose another,
  // and says so in the panel without saving it, so that the choice stays the
  // reader's. A desktop window zoomed to phone width is not a phone: its
  // reader zoomed in to make the text bigger.
  { name: 'nothing saved, on a phone', on: 'phone', value: null, expect: { size: 'smaller' } },
  {
    name: 'another setting saved, on a phone',
    on: 'phone',
    value: { theme: 'dark' },
    expect: { theme: 'dark', size: 'smaller' },
  },
  { name: 'Standard saved, on a phone', on: 'phone', value: { size: 'standard' }, expect: { size: 'standard' } },
  { name: 'nothing saved, at 200% zoom', on: 'zoom', value: null, expect: {} },
];
const SCREENS = { desktop: {}, phone: { width: 390, height: 844, touch: true }, zoom: { width: 640, height: 450 } };

// What each text size multiplies Standard's text by. Every size the panel
// offers has to be here, so a new one cannot arrive unmeasured.
const SIZE_SCALES = { smallest: 0.7, smaller: 0.85, standard: 1, large: 1.15, larger: 1.3, largest: 1.5 };
{
  const offered = SETTINGS.size.map(([v]) => v).join(',');
  if (offered !== Object.keys(SIZE_SCALES).join(','))
    throw new Error(`The text sizes offered (${offered}) are not the ones SIZE_SCALES measures`);
}

const SPACING_CSS = `.reader *{line-height:1.5!important;letter-spacing:0.12em!important;word-spacing:0.16em!important}.reader p{margin-bottom:2em!important}`;

async function auditPage(file) {
  // axe in every theme, first as the page opens, then with the settings
  // panel and every deep dive open so nothing hidden escapes the check.
  const inTheme = async (theme) => {
    const page = await open(file);
    if (theme !== 'paper') {
      await setSetting(page, 'theme', theme);
      await page.locator('button[aria-controls="settings-panel"]').click();
    }
    if (await page.locator('.skim').count()) {
      await page.locator('.skim').click();
      await runAxe(page, `${file} ${theme} overview`);
      await page.locator('.skim').click();
    }
    if (file === DIRECTORY) {
      // Every row is read once, in the first theme, a hundred at a time.
      const rows = theme === THEMES[0] ? await cutRows(page, 0, ROWS_AT_ONCE) : 0;
      for (let from = 0; from < rows; from += ROWS_AT_ONCE) {
        const to = Math.min(from + ROWS_AT_ONCE, rows);
        await cutRows(page, from, to);
        await runAxe(page, `${file} ${theme}, models ${from + 1} to ${to}`);
      }
      await cutRows(page);
    }
    await runAxe(page, `${file} ${theme}`);
    await setSetting(page, 'deep', 'open');
    await runAxe(page, `${file} ${theme}, settings and deep dives open`);
    await page.locator('button[aria-controls="settings-panel"]').click();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('.menu-toggle').click();
    for (const toggle of await page.locator('.toc-toggle').all()) await toggle.click();
    await runAxe(page, `${file} ${theme}, mobile navigation open`);
    await page.close();
  };
  // The model directory is by far the largest page, and axe takes half a
  // minute over each look at it, so its themes are read side by side.
  if (run('axe') && file === DIRECTORY) await Promise.all(THEMES.map(inTheme));
  else for (const theme of run('axe') ? THEMES : []) await inTheme(theme);

  // Line length. Short is the setting that holds AAA's 80 characters (1.4.8),
  // in both typefaces and at the largest text: offering it is the mechanism
  // the criterion asks for. Standard and Long are wider on purpose, so their
  // lines are reported, not capped, and their widths are held to Short's:
  // Standard half as wide again, Long twice, or the column where it is less.
  for (const [size, font] of run('measure')
    ? [
        ['standard', 'sans'],
        ['largest', 'sans'],
        ['smallest', 'sans'],
        ['standard', 'serif'],
      ]
    : []) {
    const widths = {};
    for (const measure of ['short', 'standard', 'long']) {
      const page = await open(file);
      await setSetting(page, 'measure', measure);
      await setSetting(page, 'size', size);
      await setSetting(page, 'font', font);
      await setSetting(page, 'deep', 'open');
      await page.locator('button[aria-controls="settings-panel"]').click();
      const m = await longestLine(page);
      widths[measure] = await textWidths(page);
      const label = `${file} measure=${measure} size=${size} font=${font}: longest ${m.max} chars, 95th pct ${m.p95}, median ${m.median} over ${m.lines} lines`;
      if (measure === 'short' && m.max > 80) fail('measure', `${label} ("${m.where}")`);
      else pass('measure', measure === 'short' ? label : `${label} (wider on purpose)`);
      await page.close();
    }
    const [s, st, l] = ['short', 'standard', 'long'].map((k) => widths[k].measure);
    const proportions = Math.abs(l / s - 2) < 0.01 && Math.abs(st / s - 1.5) < 0.01;
    const filled = Object.values(widths).every((w) => Math.abs(w.rendered - Math.min(w.measure, w.column)) <= 1);
    const label = `${file} size=${size} font=${font}: text widths short ${s}px, standard ${st}px, long ${l}px, in a ${widths.long.column}px column`;
    if (proportions && filled) pass('measure', `${label}; standard 1.5 and long 2 times short`);
    else
      fail(
        'measure',
        `${label}; standard ${(st / s).toFixed(2)} and long ${(l / s).toFixed(2)} times short, wanted 1.5 and 2`,
      );
  }

  // Text size. Each size scales the whole page from Standard's by its own
  // factor, and Smaller exists because Standard's 20px is a lot on a large
  // screen: a size whose rule went missing would silently read as Standard.
  if (run('measure')) {
    const px = {};
    for (const size of Object.keys(SIZE_SCALES)) {
      const page = await open(file);
      await setSetting(page, 'size', size);
      px[size] = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.reader')).fontSize));
      await page.close();
    }
    for (const [size, scale] of Object.entries(SIZE_SCALES)) {
      const got = px[size] / px.standard;
      const label = `${file} size=${size}: text ${px[size]}px, ${got.toFixed(3)} times Standard's ${px.standard}px`;
      if (Math.abs(got - scale) > 0.005) fail('measure', `${label}, wanted ${scale}`);
      else pass('measure', label);
    }
  }

  // Modules. A part page names its module and its place in it, in the label
  // over its title, its breadcrumb and its page title; its way on leads to the
  // next written part, or from the last one back to the introduction; and no
  // page links to a page that was not built.
  if (run('modules')) {
    const written = COURSE.parts.filter((p) => p.written);
    const built = new Set([
      ...FULL_PAGES,
      ...fs.readdirSync(STATIC_SITE, { recursive: true }).filter((f) => /\.(md|txt|yaml|csv|json)$/.test(f)),
    ]);
    const part = written.find((p) => fileOf(p.out) === file);
    const page = await open(file);
    const seen = await page.evaluate(() => ({
      label: document.querySelector('.eyebrow')?.textContent.trim() ?? null,
      crumbs: [...document.querySelectorAll('.crumbs li')].map((li) => li.querySelector('a')?.textContent.trim()),
      title: document.title,
      next: document.querySelector('.pager-link.is-next')?.href ?? null,
      prev: document.querySelector('.pager-link.is-prev')?.href ?? null,
      // Every link between pages is relative, so the browser's own resolution
      // of it is what a reader would follow. Anything off this origin is
      // somebody else's site and is the link checker's business, not this.
      links: [...document.querySelectorAll('a[href]')]
        .filter((a) => a.href.startsWith(location.origin))
        .map((a) => new URL(a.href).pathname),
      groups: [...document.querySelectorAll('.parts-group')].map((g) => ({
        name: g.querySelector('.parts-group-title')?.textContent.trim(),
        items: g.querySelectorAll('.parts-item').length,
        coming: g.querySelectorAll('.parts-item.is-coming').length,
      })),
      h1: document.querySelector('h1')?.textContent.trim() ?? null,
      // Current top-level destination.
      headerHere: [...document.querySelectorAll('.header-actions [aria-current="page"]')].map((a) =>
        a.textContent.trim(),
      ),
      cards: document.querySelectorAll('.part-card').length,
      comingCards: document.querySelectorAll('.part-card.is-coming').length,
      comingCardLinks: document.querySelectorAll('.part-card.is-coming a').length,
      guideLinks: [...document.querySelectorAll('.home-hero + .choices + .guide-feature a')].map((a) => a.pathname),
      home: [...document.querySelectorAll('.area-card')].map((m) => ({
        name: m.querySelector('.module-title')?.textContent.trim(),
        level: m.querySelector('.module-title')?.tagName,
        numericMeta:
          /\b\d+ lessons?(?:, \d+ more to come)?\s+· about \d+(?:\.5)? (?:hours?|minutes?)$/.test(
            m.querySelector('.label')?.textContent,
          ) || !m.querySelector('.guide-lessons a'),
        cards: m.querySelectorAll('.guide-lessons li').length,
        coming: m.querySelectorAll('.guide-lessons .is-coming').length,
        comingLinks: m.querySelectorAll('.guide-lessons .is-coming a').length,
      })),
    }));
    await page.close();
    const wrong = [];
    // A folder address is served by the index.html inside it, so that is the
    // page a link to it lands on.
    const dead = [...new Set(seen.links.map(landing).filter((h) => !built.has(h)))];
    if (dead.length) wrong.push(`links to pages that were not built: ${dead.join(', ')}`);
    const wantGroups = COURSE.modules.map((m) => ({
      name: m.name,
      items: m.parts.length,
      coming: m.parts.filter((p) => !p.written).length,
    }));
    wantGroups.sort((a, b) => a.name.localeCompare(b.name));
    seen.groups.sort((a, b) => a.name.localeCompare(b.name));
    if (part && JSON.stringify(seen.groups) !== JSON.stringify(wantGroups))
      wrong.push(`the parts panel groups ${JSON.stringify(seen.groups)}, wanted ${JSON.stringify(wantGroups)}`);
    const wantHere =
      file === DIRECTORY ? ['Models'] : [LEARNING_PAGE, GUIDE, SKILLS].includes(file) ? [collections.get(file)] : [];
    if (JSON.stringify(seen.headerHere) !== JSON.stringify(wantHere))
      wrong.push(
        `the header marks ${JSON.stringify(seen.headerHere)} as this page, wanted ${JSON.stringify(wantHere)}`,
      );
    if (part) {
      const i = written.indexOf(part);
      const label = `${part.module} · Lesson ${part.n} of ${part.of}`;
      if (seen.label !== label) wrong.push(`label "${seen.label}", wanted "${label}"`);
      const crumbs = ['Home', 'Guide', part.module, `Lesson ${part.n}: ${part.shortTitle}`];
      if (JSON.stringify(seen.crumbs) !== JSON.stringify(crumbs))
        wrong.push(`breadcrumb ${JSON.stringify(seen.crumbs)}`);
      if (!seen.title.includes(`${part.module}, lesson ${part.n}: `)) wrong.push(`page title "${seen.title}"`);
      const next = fileOf(written[i + 1]?.out ?? 'Main');
      const prev = fileOf(written[i - 1]?.out ?? 'Main');
      const went = (h) => (h ? landing(new URL(h).pathname) : null);
      if (went(seen.next) !== next) wrong.push(`next lands on ${went(seen.next)}, wanted ${next}`);
      if (went(seen.prev) !== prev) wrong.push(`previous lands on ${went(seen.prev)}, wanted ${prev}`);
    } else if (file === DIRECTORY) {
      // The directory names itself in its breadcrumb, its heading and its
      // page title, the way every other page does.
      const crumbs = ['Home', 'Models'];
      if (JSON.stringify(seen.crumbs) !== JSON.stringify(crumbs))
        wrong.push(`breadcrumb ${JSON.stringify(seen.crumbs)}`);
      if (seen.h1 !== 'Models') wrong.push(`heading "${seen.h1}"`);
      if (!seen.title.startsWith('Models · ')) wrong.push(`page title "${seen.title}"`);
    } else if (collections.has(file) && file !== GUIDE) {
      const name = collections.get(file);
      const crumbs = workflowTitles.has(file) ? ['Home', 'Skills + Workflows', name] : ['Home', name];
      if (JSON.stringify(seen.crumbs) !== JSON.stringify(crumbs))
        wrong.push(`breadcrumb ${JSON.stringify(seen.crumbs)}`);
      if (seen.h1 !== name) wrong.push(`heading "${seen.h1}"`);
      if (!seen.title.startsWith(name + ' · ')) wrong.push(`page title "${seen.title}"`);
    } else if (MODULE_PAGES.has(file)) {
      // A module's page names the module in its breadcrumb, its heading and
      // its page title, lists every one of its parts, and leads on to the
      // modules either side of it.
      const mod = MODULE_PAGES.get(file);
      const modules = COURSE.modules;
      const i = modules.findIndex((x) => x.name === mod.name);
      const crumbs = ['Home', 'Guide', mod.name];
      if (JSON.stringify(seen.crumbs) !== JSON.stringify(crumbs))
        wrong.push(`breadcrumb ${JSON.stringify(seen.crumbs)}`);
      if (seen.h1 !== mod.name) wrong.push(`heading "${seen.h1}", wanted "${mod.name}"`);
      if (!seen.title.startsWith(`${mod.name} · `)) wrong.push(`page title "${seen.title}"`);
      if (seen.cards !== mod.parts.length) wrong.push(`${seen.cards} cards, wanted ${mod.parts.length}`);
      const coming = mod.parts.filter((p) => !p.written).length;
      if (seen.comingCards !== coming) wrong.push(`${seen.comingCards} cards marked coming, wanted ${coming}`);
      if (seen.comingCardLinks) wrong.push(`${seen.comingCardLinks} parts still to come are linked`);
      const side = (m) => (m ? fileOf(`mod-${m.slug}`) : 'index.html');
      const went = (h) => (h ? landing(new URL(h).pathname) : null);
      const before = modules
        .slice(0, i)
        .reverse()
        .find((x) => x.parts.some((p) => p.written));
      const after = modules.slice(i + 1).find((x) => x.parts.some((p) => p.written));
      if (went(seen.prev) !== side(before)) wrong.push(`previous lands on ${went(seen.prev)}, wanted ${side(before)}`);
      if (went(seen.next) !== side(after)) wrong.push(`next lands on ${went(seen.next)}, wanted ${side(after)}`);
    } else if (file === GUIDE) {
      if (seen.h1 !== 'Guide' || seen.crumbs.join('/') !== 'Home/Guide')
        wrong.push('Guide heading or breadcrumb missing');
      const wantHome = COURSE.modules.map((m) => {
        const coming = m.parts.filter((p) => !p.written).length;
        return { name: m.name, level: 'H2', numericMeta: true, cards: m.parts.length, coming, comingLinks: 0 };
      });
      wantHome.sort((a, b) => a.name.localeCompare(b.name));
      seen.home.sort((a, b) => a.name.localeCompare(b.name));
      if (JSON.stringify(seen.home) !== JSON.stringify(wantHome))
        wrong.push(`home modules ${JSON.stringify(seen.home)}, wanted ${JSON.stringify(wantHome)}`);
    }
    if (
      file === 'index.html' &&
      (seen.home.length || seen.guideLinks.join(',') !== '/guide/,/guide/routes/' || !seen.links.includes('/skills/'))
    )
      wrong.push('Home must link to the guide and reading routes together, straight after the starting choices');
    if (wrong.length) fail('modules', `${file}: ${wrong.join('; ')}`);
    else
      pass(
        'modules',
        part
          ? `${file}: ${part.module}, lesson ${part.n} of ${part.of}, in its label, breadcrumb and title; ways on and back right`
          : file === DIRECTORY || file === LEARNING_PAGE || file === CHANGELOG
            ? `${file}: ${seen.h1}, named in its breadcrumb, heading and title; no dead links`
            : MODULE_PAGES.has(file)
              ? `${file}: ${MODULE_PAGES.get(file).name}, ${seen.cards} parts listed, named in its breadcrumb, heading and title; ways on and back right`
              : `${file}: ${seen.home.map((m) => `${m.name} ${m.cards} cards (${m.coming} coming)`).join(', ')}; no dead links`,
      );
  }

  // The course's name is the introduction's heading, and every page says it
  // the same way: in the wordmark, the footer, the page title, and on the
  // home page as its heading.
  if (run('name')) {
    const course = COURSE.courseTitle;
    const page = await open(file);
    const seen = await page.evaluate(() => {
      const text = (sel) => document.querySelector(sel)?.textContent.trim() ?? null;
      return {
        wordmark: text('.wordmark'),
        footer: text('.footer-title'),
        home: text('.home-title'),
        title: document.title,
      };
    });
    await page.close();
    const wrong = [];
    if (seen.wordmark !== course) wrong.push(`wordmark "${seen.wordmark}"`);
    if (seen.footer !== course) wrong.push(`footer "${seen.footer}"`);
    if (file === 'index.html' && seen.home !== course) wrong.push(`heading "${seen.home}"`);
    if (!seen.title.startsWith(`${course}: `) && !seen.title.endsWith(` · ${course}`))
      wrong.push(`page title "${seen.title}"`);
    if (wrong.length) fail('name', `${file}: ${wrong.join('; ')}, not "${course}"`);
    else pass('name', `${file}: "${course}" in the wordmark, footer and page title`);
  }

  // The four ideas' numerals are the text colour, in every theme.
  for (const theme of run('numerals') && file === GUIDE ? THEMES : []) {
    const page = await open(file);
    if (theme !== 'paper') {
      await setSetting(page, 'theme', theme);
      await page.locator('button[aria-controls="settings-panel"]').click();
    }
    const r = await page.evaluate(() => ({
      ink: getComputedStyle(document.querySelector('.reader')).color,
      nums: [...document.querySelectorAll('.idea-num')].map((n) => getComputedStyle(n).color),
    }));
    const off = r.nums.filter((c) => c !== r.ink);
    if (!r.nums.length) fail('numerals', `${file} ${theme}: no numerals found`);
    else if (off.length)
      fail('numerals', `${file} ${theme}: ${off.length} numerals are ${off[0]}, not the text colour ${r.ink}`);
    else pass('numerals', `${file} ${theme}: all ${r.nums.length} numerals in the text colour`);
    await page.close();
  }

  // The directory lists every model in models.json, says how many it is
  // showing, and filters down to exactly the models that match. The
  // expectation is worked out from the data, not written down here, so a
  // model added to models.json is checked from the day it is added.
  if (run('directory') && file === DIRECTORY) {
    const page = await open(file);
    const seen = await page.evaluate(() => ({
      names: [...document.querySelectorAll('.model-row .model-name-text')].map((el) => el.textContent.trim()),
      details: document.querySelectorAll('.model-extra .model-body').length,
      toggles: document.querySelectorAll('.model-row .model-toggle').length,
      shut: document.querySelectorAll('.model-extra[data-shut]').length,
      count: document.querySelector('.model-count')?.textContent.trim() ?? null,
      filtersFolded: !document.querySelector('details.filter-panel')?.open,
    }));
    const wrong = [];
    const want = CATALOGUE.models.map((m) => m.name);
    const missing = want.filter((n) => !seen.names.includes(n));
    if (missing.length) wrong.push(`missing ${missing.join(', ')}`);
    if (seen.names.length !== want.length) wrong.push(`${seen.names.length} rows, wanted ${want.length}`);
    if (seen.details !== want.length) wrong.push(`${seen.details} details panels, wanted ${want.length}`);
    if (seen.toggles !== want.length) wrong.push(`${seen.toggles} details buttons, wanted ${want.length}`);
    // Every panel starts shut, and each one's button says so.
    if (seen.shut !== want.length) wrong.push(`${seen.shut} panels shut at rest, wanted ${want.length}`);
    if (seen.count !== `Showing all ${want.length} models.`) wrong.push(`count says "${seen.count}"`);
    // A reader without JavaScript has no way to open a panel, so has to find
    // every one of them open already.
    const plain = await site.browser.newPage({ javaScriptEnabled: false });
    await plain.goto(site.url(file));
    await mutate(plain);
    const unfolded = await plain.locator('.model-extra:visible').count();
    const datesPlain = await plain.locator('.directory-dates [data-what]:visible').count();
    await plain.close();
    if (unfolded !== want.length) wrong.push(`${unfolded} panels open without JavaScript, wanted ${want.length}`);
    // Each panel gives the facts the file holds and no others. A field the file
    // leaves out is one nobody found, and a panel that filled the gap with
    // "Not published" would be putting words in the maker's mouth.
    const facts = await page.evaluate(() =>
      [...document.querySelectorAll('.model-extra')].map((row) =>
        [...row.querySelectorAll('.model-facts dt')].map((dt) => [dt.textContent, dt.nextElementSibling.textContent]),
      ),
    );
    const FACTS = {
      'End of service': (m) => m.ends && spoken(m.ends),
      Context: (m) => m.context,
      Price: (m) => m.price,
      Cutoff: (m) => m.cutoff,
      Licence: (m) => m.licence,
    };
    const astray = CATALOGUE.models.filter((m, i) => {
      const held = Object.entries(FACTS).flatMap(([label, value]) => (value(m) ? [[label, value(m)]] : []));
      return JSON.stringify(facts[i]) !== JSON.stringify(held);
    });
    if (astray.length)
      wrong.push(`${astray.length} panels give facts the file does not, the first of them ${astray[0].name}`);
    // The dates makers have announced, each under its own, worked out here from
    // the file and not by the code that drew them. Read without JavaScript as
    // well, since a list of dates is no use to a reader who cannot see it.
    const announced = CATALOGUE.models
      .filter((m) => m.status !== 'retired')
      .flatMap((m) => [
        ...(m.ends ? [{ on: m.ends, what: 'ends', m, says: `${m.name}, end of service` }] : []),
        ...(m.priceChange ? [{ on: m.priceChange, what: 'price', m, says: `${m.name}, price: ${m.price}` }] : []),
      ])
      // Filling a month or a year out to a 31st sorts it by its end.
      .map((d) => ({ ...d, by: d.on + '-12-31'.slice(d.on.length - 4) }))
      .sort((a, b) =>
        a.by !== b.by
          ? a.by < b.by
            ? -1
            : 1
          : b.on.length - a.on.length || a.m.name.localeCompare(b.m.name) || (a.what < b.what ? -1 : 1),
      )
      .map((d) => [d.on, spoken(d.on), d.what, d.says, d.m.name]);
    const readDates = () =>
      [...document.querySelectorAll('.directory-dates [data-what]')].map((el) => {
        const time = el.closest('[data-on]').querySelector('time');
        const target = document.getElementById(el.querySelector('a').hash.slice(1));
        return [
          time.dateTime,
          time.textContent,
          el.dataset.what,
          el.textContent,
          target?.querySelector('.model-name-text')?.textContent.trim() ?? null,
        ];
      });
    const listed = await page.evaluate(readDates);
    if (JSON.stringify(listed) !== JSON.stringify(announced)) {
      const at = announced.findIndex((d, i) => JSON.stringify(d) !== JSON.stringify(listed[i]));
      wrong.push(
        `${listed.length} announced dates, wanted ${announced.length}, astray from ${announced[at]?.at(-1) ?? 'the end'}`,
      );
    }
    const heading = await page.evaluate(() => document.querySelector('.directory-dates h2')?.textContent ?? null);
    if (announced.length ? !heading?.includes(spoken(CATALOGUE.checked)) : heading !== null)
      wrong.push(`the dates are headed "${heading}", with ${announced.length} to list`);
    if (datesPlain !== announced.length)
      wrong.push(`${datesPlain} announced dates without JavaScript, wanted ${announced.length}`);

    // The status a row gives is the first thing a reader goes on, and it is
    // what the filter of the same name has to agree with.
    const states = await page.evaluate(() =>
      [...document.querySelectorAll('.model-row')].map((row) => {
        const cell = row.querySelector('.model-state').cloneNode(true);
        cell.querySelector('.cell-label')?.remove();
        return cell.textContent.trim();
      }),
    );
    const misstated = CATALOGUE.models.filter((m, i) => states[i] !== STATUS[m.status]);
    if (misstated.length) wrong.push(`${misstated.length} rows give the wrong status, first ${misstated[0].name}`);
    // The filters start folded, so a reader meets the table and not a screen
    // of controls. The count sits outside the fold and stays visible.
    if (!seen.filtersFolded) wrong.push('the filters are not folded as the page opens');

    // Everything below works the list, as a reader who has chosen it would,
    // and drives the filters, which means opening them first.
    await page.check('input[name=view][value=list]');
    await page.click('.filter-toggle');
    await page.waitForTimeout(40);

    // Filtering, driven as a reader drives it. Every capability in the data
    // is tried, so a new one cannot arrive unchecked.
    for (const key of CATALOGUE.capabilities) {
      await page.evaluate(() => document.querySelector('.filters').reset());
      await page.check(`#filter-does-${key}`);
      await page.waitForTimeout(30);
      const got = await page.evaluate(
        () => [...document.querySelectorAll('.model-row')].filter((r) => !r.hidden).length,
      );
      const expected = CATALOGUE.models.filter((m) => m.does.includes(key)).length;
      if (got !== expected) wrong.push(`${CAPABILITIES[key].label} shows ${got}, wanted ${expected}`);
    }
    for (const key of CATALOGUE.statuses) {
      await page.evaluate(() => document.querySelector('.filters').reset());
      await page.check(`#filter-status-${key}`);
      await page.waitForTimeout(30);
      const got = await page.evaluate(() =>
        [...document.querySelectorAll('.model-row')].flatMap((r, i) => (r.hidden ? [] : [i])),
      );
      const expected = CATALOGUE.models.flatMap((m, i) => (m.status === key ? [i] : []));
      if (JSON.stringify(got) !== JSON.stringify(expected))
        wrong.push(`${STATUS[key]} shows ${got.length}, wanted ${expected.length}`);
    }
    // The providers with the most models have a box each, and there are never
    // more of them than a reader can take in: a box for every provider would
    // be hundreds to tab through and a panel many screens long on a phone. The
    // rest are found by name, so the page has to say so, and the search has to
    // bring back every one of a provider's models.
    const tally = new Map();
    for (const m of CATALOGUE.models) tally.set(m.provider, (tally.get(m.provider) ?? 0) + 1);
    const biggest = [...tally].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name]) => name);
    const boxed = biggest.slice(0, 25).sort();
    const others = biggest.slice(25);
    const given = await page.evaluate(() => ({
      boxes: [...document.querySelectorAll('.filters input[name="provider"]')].map((el) =>
        el.closest('label').textContent.trim(),
      ),
      hint: document.querySelector('.filter-rest')?.textContent.trim() ?? '',
    }));
    if (JSON.stringify(given.boxes) !== JSON.stringify(boxed))
      wrong.push(`${given.boxes.length} provider boxes, wanted the ${boxed.length} with the most models`);
    if (others.length ? !given.hint.includes(` ${others.length} `) : given.hint)
      wrong.push(`${others.length} providers have no box, and the page says "${given.hint}"`);
    const smallest = others.at(-1);
    if (smallest) {
      await page.evaluate(() => document.querySelector('.filters').reset());
      await page.fill('#model-search', smallest);
      await page.waitForTimeout(30);
      const found = await page.evaluate(
        (name) =>
          [...document.querySelectorAll('.model-row')].filter((r) => !r.hidden && r.dataset.provider === name).length,
        smallest.toLowerCase(),
      );
      if (found !== tally.get(smallest))
        wrong.push(`a search for ${smallest} shows ${found} of its ${tally.get(smallest)} models`);
    }

    // The button in a model's row opens the area beneath it, and says so.
    // The loop above leaves its last filter on, so the rows come back first:
    // clicking a row a filter is hiding would wait for a button that is not
    // there, which is what this check did when it was first written.
    await page.evaluate(() => document.querySelector('.filters').reset());
    await page.waitForTimeout(40);
    await page.locator('.model-row .model-toggle').first().click();
    await page.waitForTimeout(40);
    const opened = await page.evaluate(() => {
      const button = document.querySelector('.model-row .model-toggle');
      const area = document.getElementById(button.getAttribute('aria-controls'));
      return {
        says: button.getAttribute('aria-expanded'),
        shown: !area.hasAttribute('data-shut') && !!area.offsetParent,
        wide: Math.round(area.getBoundingClientRect().width),
        table: Math.round(document.querySelector('table.models').getBoundingClientRect().width),
      };
    });
    if (opened.says !== 'true' || !opened.shown)
      wrong.push(`the first details button says ${opened.says}, shown ${opened.shown}`);
    // The area spans the table, which is the point of it being a row.
    if (Math.abs(opened.wide - opened.table) > 2)
      wrong.push(`the opened area is ${opened.wide}px against a ${opened.table}px table`);

    // A search that matches nothing says so rather than showing an empty table.
    await page.evaluate(() => document.querySelector('.filters').reset());
    await page.fill('#model-search', 'zzzzzz');
    await page.waitForTimeout(30);
    const empty = await page.evaluate(() => ({
      rows: [...document.querySelectorAll('.model-row')].filter((r) => !r.hidden).length,
      told: !document.querySelector('.model-none').hidden,
    }));
    if (empty.rows !== 0 || !empty.told)
      wrong.push(`a search matching nothing shows ${empty.rows} rows, told ${empty.told}`);
    await page.close();

    // Between a phone and a wide desktop the columns are at their tightest,
    // and one long word for a name is enough to push the table off the side.
    // Reflow looks at 320px and at a zoomed window, where the rows are cards.
    for (const width of [890, 1024, 1280]) {
      const between = await open(file, { width, height: 900 });
      const over = await between.evaluate(() => {
        const table = document.querySelector('table.models').getBoundingClientRect();
        return Math.round(table.right - document.querySelector('.models').parentElement.getBoundingClientRect().right);
      });
      if (over > 1) wrong.push(`at ${width}px the table runs ${over}px past its column`);
      await between.close();
    }

    // A date's link has to reach its model even from a picture, with a filter
    // on that hides it, at both ends of the list and both sizes of screen.
    for (const width of announced.length ? [1440, 390] : [])
      for (const end of ['first', 'last']) {
        const away = await open(file, { width, height: 900 });
        const name = (end === 'first' ? announced[0] : announced.at(-1)).at(-1);
        await away.evaluate(() => {
          document.querySelector('details.filter-panel').open = true;
        });
        await away.fill('#model-search', 'zzzzzz');
        await away.waitForTimeout(40);
        await away.locator('.directory-dates [data-what] a')[end]().click();
        await away.waitForTimeout(300);
        const landed = await away.evaluate((name) => {
          const text = [...document.querySelectorAll('.model-row .model-name-text')].find(
            (el) => el.textContent.trim() === name,
          );
          const { top, bottom } = text.getBoundingClientRect();
          return { shown: !text.closest('.model-row').hidden, inView: top >= 0 && bottom <= innerHeight && bottom > 0 };
        }, name);
        if (!landed.shown || !landed.inView)
          wrong.push(`at ${width}px the ${end} date does not land on ${name}: ${JSON.stringify(landed)}`);
        await away.close();
      }

    // On a phone each model is a card, and there are far too many to lay out
    // at once: a card out of sight has to be left undrawn, or the page stops
    // answering while it opens. It still has to be found, so a link to the
    // last model in the list has to land on it, and draw it.
    const phone = await open(file, { width: 390, height: 844 });
    const last = await phone.evaluate(async () => {
      const row = [...document.querySelectorAll('.model-row')].at(-1);
      // Asked of the name and not the card: the card is there either way, and
      // it is what is inside it that is left undrawn.
      const name = row.querySelector('.model-name-text');
      const drawn = () => name.checkVisibility({ contentVisibilityAuto: true });
      const before = drawn();
      location.hash = row.id;
      for (let n = 0; n < 5; n++) await new Promise((r) => requestAnimationFrame(r));
      const { top, bottom } = name.getBoundingClientRect();
      return { name: row.id, before, after: drawn(), inView: top >= 0 && bottom <= innerHeight };
    });
    if (last.before) wrong.push(`at 390px ${last.name} is drawn while it is out of sight`);
    if (!last.after || !last.inView)
      wrong.push(`at 390px a link to ${last.name} does not land on it: drawn ${last.after}, in view ${last.inView}`);
    await phone.close();
    if (wrong.length) fail('directory', `${file}: ${wrong.join('; ')}`);
    else
      pass(
        'directory',
        `${file}: ${want.length} models, each with details; ${CATALOGUE.capabilities.length} filters show what the data says`,
      );
  }

  // The timeline draws the models the data holds: every one once by size, on
  // the row of each thing it does by ability, and in its maker's row by lab,
  // for everything and for each ability, year and scale. The expectation comes
  // from models.json. Then it is worked as a reader works it: one view at a
  // time, the filters, the slider, a click, Escape, an address, the download
  // and the way into the list.
  if (run('timeline') && file === DIRECTORY) {
    const wrong = [];
    const { models } = CATALOGUE;
    const same = (got, want) => got.length === want.length && got.every((m, i) => m === want[i]);
    const where = (test) => models.flatMap((m, i) => (test(m) ? [i] : []));
    const count = (m) => parameters(m.size);
    const years = [...new Set(models.map((m) => m.released.slice(0, 4)))].sort();
    const of = (year) => (m) => year === 'all' || m.released.startsWith(year);
    const page = await open(file, { asOpened: true });
    const showing = () =>
      page.evaluate(() =>
        [...document.querySelectorAll('.model-view')].filter((v) => v.offsetParent).map((v) => v.id.replace('by-', '')),
      );
    // Presses the buttons that differ from what is wanted, then reads what is
    // drawn, by row where the picture has rows.
    const lookAt = (view, ability = 'all', year = 'all', scale = 'tenfold', on = page) =>
      on.evaluate(
        (wanted) => {
          for (const [name, value] of Object.entries(wanted)) {
            const button = document.querySelector(`input[name=${name}][value="${value}"]`);
            if (!button.checked) button.click();
          }
          const view = document.getElementById(`by-${wanted.view}`);
          const ids = (root, sel) =>
            [...root.querySelectorAll(sel)].map((i) => Number(i.dataset.m)).sort((a, b) => a - b);
          return {
            title: view.querySelector('.tl-heading').textContent,
            facts: view.querySelectorAll('.tl-fact').length,
            fact: view.querySelector('.tl-intro .tl-fact')?.textContent ?? '',
            all: ids(view, 'i[data-m]'),
            lit: ids(view, 'i:not(.is-out)[data-m]'),
            sized: ids(view, '.tl-sizes i[data-m]'),
            unsaid: ids(view, '.tl-unsaid i[data-m]'),
            most: [...view.querySelectorAll('.tl-name.is-last')].map((n) => n.textContent),
            rows: [...view.querySelectorAll('.tl-rows .tl-lane')]
              .filter((l) => l.offsetParent)
              .map((l) => ({
                name: l.querySelector('.tl-title').textContent.trim(),
                all: ids(l, 'i[data-m]'),
                flagships: ids(l, 'i.is-flagship'),
              })),
            count: document.querySelector('.model-count').textContent,
            address: location.hash,
            listed: [...document.querySelectorAll('.model-row')].flatMap((r, i) => (r.hidden ? [] : [i])),
          };
        },
        { view, ability, year, scale },
      );
    const first = await showing();
    if (!same(first, ['size'])) wrong.push(`opens on ${first.join(' and ')}, wanted size alone`);
    for (const key of ['ability', 'lab', 'list', 'size']) {
      await page.check(`input[name=view][value=${key}]`);
      const got = await showing();
      if (!same(got, [key])) wrong.push(`choosing ${key} shows ${got.join(' and ')}`);
    }

    // What is drawn, against what the data says, for all the years together
    // and for each on its own.
    const leaders = CATALOGUE.providers.filter((p) => where((m) => m.provider === p && m.flagship).length >= 4);
    for (const year of ['all', ...years]) {
      const mine = of(year);
      const size = await lookAt('size', 'all', year);
      const sized = where((m) => mine(m) && count(m));
      const unsaid = where((m) => mine(m) && !count(m));
      if (!same(size.sized, sized))
        wrong.push(`${size.sized.length} models by size in ${year}, wanted ${sized.length}`);
      if (!same(size.unsaid, unsaid))
        wrong.push(`${size.unsaid.length} models without a size in ${year}, wanted ${unsaid.length}`);
      if (!same(size.listed, where(mine))) wrong.push(`the list has ${size.listed.length} models for ${year}`);
      const said = year === 'all' ? `all ${models.length}` : `${where(mine).length} of ${models.length}`;
      if (size.count !== `Showing ${said} models.`) wrong.push(`${year}: "${size.count}"`);
      if (size.address !== (year === 'all' ? '#by-size' : `#by-size-${year}`) && year !== 'all')
        wrong.push(`choosing ${year} leaves the address at ${size.address}`);
      const { rows: abilities } = await lookAt('ability', 'all', year);
      for (const key of CATALOGUE.capabilities) {
        const { label } = CAPABILITIES[key];
        const want = where((m) => mine(m) && m.does.includes(key));
        if (!same(abilities.find((l) => l.name === label)?.all ?? [], want))
          wrong.push(`the row for ${label} in ${year} is not the models that do it`);
      }
      const { rows: labs } = await lookAt('lab', 'all', year);
      for (const lab of leaders) {
        const row = labs.find((l) => l.name === lab) ?? { all: [], flagships: [] };
        const theirs = (m) => mine(m) && m.provider === lab;
        if (
          !same(row.all, where(theirs)) ||
          !same(
            row.flagships,
            where((m) => theirs(m) && m.flagship),
          )
        )
          wrong.push(`the row for ${lab} in ${year} is not its models and flagships`);
      }
      if (labs.some((l) => !leaders.includes(l.name))) wrong.push(`a lab too many in ${year}`);
    }

    // Each scale puts every model where its size says, up a side that is
    // even in what it measures, and leaves out only what it says it does.
    const median = (list) => {
      const s = list.toSorted((a, b) => a - b);
      return (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2;
    };
    const middles = Object.fromEntries(
      years
        .map((y) => [y, models.filter((m) => of(y)(m) && count(m)).map(count)])
        .filter(([, all]) => all.length >= 10),
    );
    for (const y in middles) middles[y] = median(middles[y]);
    const against = (m) => count(m) / middles[m.released.slice(0, 4)];
    for (const year of ['all', years.at(-2)])
      for (const [scale, value] of [
        ['tenfold', (m) => Math.log10(count(m))],
        ['even', count],
        ['middle', (m) => Math.log10(against(m))],
      ]) {
        const got = await lookAt('size', 'all', year, scale);
        const want = where((m) => of(year)(m) && count(m) && (scale !== 'middle' || against(m)));
        if (!same(got.sized, want))
          wrong.push(`${scale} in ${year} has ${got.sized.length} marks, wanted ${want.length}`);
        const up = await page.evaluate(() =>
          Object.fromEntries(
            [...document.querySelectorAll('#by-size .tl-sizes i')].map((i) => {
              const box = i.getBoundingClientRect();
              return [i.dataset.m, (box.top + box.bottom) / 2];
            }),
          ),
        );
        const order = want.toSorted((a, b) => value(models[a]) - value(models[b]));
        const [low, high] = [order[0], order.at(-1)];
        const share = (m) => (value(models[m]) - value(models[low])) / (value(models[high]) - value(models[low]));
        const off = order.filter((m) => Math.abs(up[low] + share(m) * (up[high] - up[low]) - up[m]) > 1.5);
        if (off.length) wrong.push(`${scale} in ${year}: ${off.length} models not where their size says`);
        if (scale === 'middle') {
          const line = await page.evaluate(() =>
            [...document.querySelectorAll('#by-size .tl-middle')].map((l) => l.getBoundingClientRect().top + 1),
          );
          const zero =
            up[low] + (-value(models[low]) / (value(models[high]) - value(models[low]))) * (up[high] - up[low]);
          if (!line.length || line.some((y) => Math.abs(y - zero) > 2)) wrong.push('the median is not drawn at 1');
        }
      }

    // Each ability's own picture holds every model that does it, once, and a
    // row under a lab's name holds only that lab's, in the order they arrived.
    // Every view follows the choice, and the picture of sizes names that
    // ability's own largest model.
    for (const key of CATALOGUE.capabilities) {
      const mine = where((m) => m.does.includes(key));
      const own = await lookAt('ability', key);
      if (!same(own.all, mine)) wrong.push(`the picture of ${key} has ${own.all.length} models, wanted ${mine.length}`);
      if (own.title !== `${CAPABILITIES[key].label}, lab by lab`) wrong.push(`choosing ${key} shows "${own.title}"`);
      if (own.address !== `#by-ability-${key}`) wrong.push(`choosing ${key} leaves the address at ${own.address}`);
      const named = own.rows.filter((r) => r.all.length && r.name !== 'Everyone else');
      if (named.some((r) => r.all.some((m) => models[m].provider !== r.name)))
        wrong.push(`the picture of ${key} has a model in another lab's row`);
      const arrived = named.map((r) => models[r.all.at(-1)].released.slice(0, 7));
      if (arrived.some((when, i) => i && when.length === 7 && arrived[i - 1].length === 7 && when < arrived[i - 1]))
        wrong.push(`the picture of ${key} is not in the order its labs arrived`);
      const told = await lookAt('size', key);
      if (!same(told.lit, mine)) wrong.push(`choosing ${key} leaves ${told.lit.length} marks, wanted ${mine.length}`);
      if (told.count !== `Showing ${mine.length} of ${models.length} models.`) wrong.push(`${key}: "${told.count}"`);
      const top = Math.max(...mine.map((m) => count(models[m]) ?? 0));
      if (
        told.most.length !== 1 ||
        !mine.some((m) => count(models[m]) === top && told.most[0].startsWith(models[m].name))
      )
        wrong.push(`the largest for ${key} is said to be ${told.most.join(' and ')}`);
      const both = await lookAt('ability', key, years.at(-1));
      const want = mine.filter((m) => of(years.at(-1))(models[m]));
      if (!same(both.all, want)) wrong.push(`${key} in ${years.at(-1)} has ${both.all.length}, wanted ${want.length}`);
    }
    await lookAt('ability');
    await page.click('.tl-way[href="#by-ability-music"]');
    await page.waitForTimeout(60);
    const [gone] = await page.evaluate(() => [document.activeElement.textContent]);
    if (gone !== 'Music, lab by lab') wrong.push(`the name Music leads to "${gone.slice(0, 40)}"`);

    // The buttons and the filters say the same thing. Two abilities at once
    // are no single button, and the pictures go back to being of every model.
    const pressed = (name = 'ability') =>
      page.evaluate((n) => document.querySelector(`input[name=${n}]:checked`)?.value ?? 'none', name);
    const heading = () => page.evaluate(() => document.querySelector('#by-ability .tl-heading').textContent);
    await page.click('.filter-toggle');
    if (!(await page.isChecked('#filter-does-music'))) wrong.push('the filters do not follow the ability chosen');
    await page.check('#filter-does-audio');
    if ((await pressed()) !== 'none' || (await heading()) !== CATALOGUE.views.ability.title)
      wrong.push(`two abilities at once show "${await heading()}" with ${await pressed()} chosen`);
    await page.uncheck('#filter-does-music');
    if ((await pressed()) !== 'audio') wrong.push(`the buttons do not follow the filters: ${await pressed()}`);
    await page.check('input[name=year][value="2024"]');
    await page.click('.filter-actions button');
    await page.waitForTimeout(60);
    if ((await pressed()) !== 'all' || (await pressed('year')) !== 'all')
      wrong.push('clearing the filters does not go back to everything in every year');

    // A lab with nothing left to show gives up its row.
    // Only the labs with the most models have a box, so it is one of those.
    const inPicture = (await lookAt('lab')).rows.map((r) => r.name);
    const boxes = await page.$$eval('input[name=provider]', (all) => all.map((box) => box.value));
    const lab = inPicture.find((name) => boxes.includes(name.toLowerCase()) || boxes.includes(name));
    await page
      .locator('input[name=provider]')
      .nth(boxes.findIndex((box) => [lab, lab.toLowerCase()].includes(box)))
      .check();
    const left = (await lookAt('lab')).rows.map((r) => r.name);
    if (!same(left, [lab])) wrong.push(`${lab} alone leaves ${left.length} rows`);
    await page.click('.filter-actions button');
    await page.click('.filter-toggle');
    await page.waitForTimeout(60);

    // An address brings back what it was copied from.
    const shared = await open(`${file}#by-size-images-2025-even`, { asOpened: true });
    const back = await shared.evaluate(() =>
      ['view', 'ability', 'year', 'scale'].map((n) => document.querySelector(`input[name=${n}]:checked`)?.value),
    );
    if (!same(back, ['size', 'images', '2025', 'even'])) wrong.push(`an address brings back ${back.join(', ')}`);
    await shared.close();

    // The downloads are the data: every model in both, with the number that
    // the picture of sizes is drawn from.
    const [table, data] = await page.evaluate(() =>
      Promise.all([...document.querySelectorAll('.model-take a')].map((a) => fetch(a.href).then((r) => r.text()))),
    );
    const cells = [...table.matchAll(/("(?:[^"]|"")*"|[^,\r\n]*)(,|\r\n)/g)].map(([, cell, end]) => [
      cell.replace(/^"|"$/g, '').replaceAll('""', '"'),
      end,
    ]);
    const lines = [[]];
    for (const [cell, end] of cells) {
      lines.at(-1).push(cell);
      if (end !== ',') lines.push([]);
    }
    const [fields, ...body] = lines.slice(0, -1);
    const column = (name) => body.map((line) => line[fields.indexOf(name)]);
    if (body.length !== models.length || body.some((line) => line.length !== fields.length))
      wrong.push(`the CSV has ${body.length} models, wanted ${models.length}`);
    else
      for (const [name, value] of [
        ['notes', (m) => m.notes],
        ['released', (m) => m.released],
        ['does', (m) => m.does.join('; ')],
        ['parameters', (m) => String(count(m) ?? '')],
        ['status', (m) => m.status],
        ['ends', (m) => m.ends ?? ''],
        ['priceChange', (m) => m.priceChange ?? ''],
      ])
        if (!same(column(name), models.map(value))) wrong.push(`the CSV has the wrong ${name}`);
    if (!same(fields.slice(-2), ['ends', 'priceChange']))
      wrong.push(`the CSV ends with ${fields.slice(-2).join(', ')}`);
    const parsed = data.startsWith('{') ? JSON.parse(data).models : [];
    if (
      parsed.length !== models.length ||
      parsed.some(
        (m, i) =>
          m.parameters !== count(models[i]) ||
          Object.keys(models[i]).some((k) => JSON.stringify(m[k]) !== JSON.stringify(models[i][k])),
      )
    )
      wrong.push(`the JSON is not the ${models.length} models`);

    // Where it is drawn. A later model is never left of an earlier one, no
    // mark leaves its picture, and no name or year is over another, at any
    // width or at the largest text, each in a page of its own.
    const [last, before] = [years.at(-1), years.at(-2)];
    const everyWay = [
      ...['all', ...years].flatMap((year) => [
        ['size', 'all', year],
        ['size', 'all', year, 'middle'],
      ]),
      ['size', 'all', 'all', 'even'],
      ['size', 'all', before, 'even'],
      ['ability'],
      ['ability', 'all', last],
      ['lab'],
      ['lab', 'all', last],
      ...CATALOGUE.capabilities.flatMap((key) => [
        ['size', key],
        ['size', key, 'all', 'even'],
        ['size', key, 'all', 'middle'],
        ['size', key, before],
        ['ability', key],
        ['ability', key, before],
      ]),
    ];
    const months = models.map((m) => m.released);
    const placed = async (width, text) => {
      const own = await open(file, { asOpened: true, width });
      if (text) {
        await setSetting(own, 'size', text);
        await own.keyboard.press('Escape');
      }
      for (const way of everyWay) {
        const [view, ability = 'all', year = 'all', scale = 'tenfold'] = way;
        await lookAt(view, ability, year, scale, own);
        const bad = await own.evaluate((months) => {
          const out = [];
          const view = [...document.querySelectorAll('.model-view')].find((v) => v.offsetParent);
          for (const plot of view.querySelectorAll('.tl-plot')) {
            const edge = plot.getBoundingClientRect();
            const marks = [...plot.querySelectorAll('i')].map((i) => {
              const b = i.getBoundingClientRect();
              return { when: months[i.dataset.m], b, x: (b.left + b.right) / 2 };
            });
            const stray = marks.filter(
              ({ b }) =>
                b.left < edge.left - 9 ||
                b.right > edge.right + 9 ||
                b.top < edge.top - 9 ||
                b.bottom > edge.bottom + 9,
            );
            if (stray.length) out.push(`${stray.length} marks outside their picture`);
            // A model dated only by its year sits in the middle of it, so the
            // order is held for the ones that have a month.
            const by = {};
            for (const m of marks) if (m.when.length === 7) (by[m.when] ??= []).push(m.x);
            const inTime = Object.keys(by).sort();
            if (inTime.some((k, i) => i && Math.min(...by[k]) < Math.max(...by[inTime[i - 1]]) - 1))
              out.push('a later model is drawn before an earlier one');
          }
          const words = [
            ...view.querySelectorAll('.tl-name, .tl-tag b, .tl-long, .tl-short, .tl-note, .tl-tick'),
          ].filter((w) => w.offsetParent);
          const boxes = words.map((w) => {
            const range = document.createRange();
            range.selectNodeContents(w);
            return { b: range.getBoundingClientRect(), text: w.textContent };
          });
          boxes.forEach((p, i) => {
            // A box is a little taller than the letters in it, so two may
            // meet at their edges without a word being touched.
            for (const q of boxes.slice(i + 1)) {
              const across = Math.min(p.b.right, q.b.right) - Math.max(p.b.left, q.b.left);
              const down = Math.min(p.b.bottom, q.b.bottom) - Math.max(p.b.top, q.b.top);
              if (across > 1 && down > p.b.height / 4) out.push(`"${p.text}" is over "${q.text}"`);
            }
            if (p.b.left < 0 || p.b.right > innerWidth) out.push(`"${p.text}" leaves the page`);
          });
          return out;
        }, months);
        // Every model can be seen for itself: no mark is wholly covered by another,
        // and on a wide window hardly any lies half under one. Even steps are
        // let off, since they press the small models onto the floor to show how
        // far the giants have pulled away.
        if (view === 'size' && ability === 'all' && scale !== 'even') {
          const { marks, half, whole } = await own.evaluate(() => {
            // From left to right, so each is measured only against the few
            // that begin before it ends. What is drawn later is on top.
            const marks = [...document.querySelectorAll('#by-size .tl-sizes i')]
              .map((i, drawn) => {
                const { left, right, top, bottom } = i.getBoundingClientRect();
                return { left, right, top, bottom, drawn, under: 0 };
              })
              .sort((a, b) => a.left - b.left);
            const covers = (a, area) => {
              const share = area / ((a.right - a.left) * (a.bottom - a.top));
              if (share > a.under) a.under = share;
            };
            marks.forEach((a, at) => {
              for (let n = at + 1; n < marks.length && marks[n].left < a.right; n++) {
                const b = marks[n];
                const down = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
                if (down <= 0) continue;
                const area = (Math.min(a.right, b.right) - b.left) * down;
                covers(a.drawn < b.drawn ? a : b, area);
              }
            });
            const over = (share) => marks.filter((m) => m.under > share).length;
            return { marks: marks.length, half: over(0.5), whole: over(0.95) };
          });
          if (whole) bad.push(`${whole} marks lie wholly under another`);
          if (width >= 1024 && half > marks / 50) bad.push(`${half} of ${marks} marks lie half under another`);
        }
        if (bad.length)
          wrong.push(`${way.join(', ')}, at ${width}px${text ? ` ${text}` : ''}: ${bad.slice(0, 3).join(', ')}`);
      }
      await own.close();
    };
    await Promise.all([
      ...[1440, 1024, 768, 390, 320].map((width) => placed(width)),
      ...[1440, 390].map((width) => placed(width, 'largest')),
    ]);

    // The slider names every model in turn, oldest first.
    await lookAt('size');
    const walk = () =>
      page.evaluate(() => {
        const slider = document.getElementById('tl-slider');
        const said = [];
        for (let v = 1; v <= Number(slider.max); v++) {
          slider.value = v;
          slider.dispatchEvent(new Event('input', { bubbles: true }));
          const name = document.querySelector('.tl-model').textContent;
          const lit = document.querySelectorAll('#by-size i.is-on');
          said.push(
            slider.getAttribute('aria-valuetext').startsWith(name + ',') && lit.length === 1 ? name : `(${name})`,
          );
        }
        return said;
      });
    const oldest = models.map((m) => m.name).reverse();
    if (!same(await walk(), oldest)) wrong.push('the slider does not name every model, oldest first');

    // A filter fades what it leaves out, and the slider passes over it.
    await page.click('.filter-toggle');
    await page.check('#filter-access-open');
    const faded = (await lookAt('size')).lit;
    if (
      !same(
        faded,
        where((m) => m.access === 'open'),
      )
    )
      wrong.push(`the open weights filter leaves ${faded.length} marks`);
    const opened = models.filter((m) => m.access === 'open').map((m) => m.name);
    if (!same(await walk(), opened.reverse())) wrong.push('the slider stops at models that the filter leaves out');
    await page.evaluate(() => document.querySelector('.filters').reset());
    await page.click('.filter-toggle');
    await page.waitForTimeout(40);

    // A click on a mark names it, Escape lets it go, and the button leads to
    // that model in the list with its details open and the focus on it.
    const target = where((m) => m.name === 'GPT-3')[0];
    const mark = page.locator(`#by-size i[data-m="${target}"]`);
    const named = () => page.evaluate(() => document.querySelector('.tl-model').textContent);
    await mark.click({ force: true });
    if ((await named()) !== 'GPT-3') wrong.push(`clicking GPT-3 names ${await named()}`);
    await page.keyboard.press('Escape');
    if (!(await page.locator('.tl-open').isHidden())) wrong.push('Escape does not let a model go');
    await mark.click({ force: true });
    await page.click('.tl-open');
    const led = await page.evaluate(() => {
      const row = document.activeElement.closest('.model-row');
      return [
        row?.querySelector('.model-name-text').textContent,
        document.activeElement.getAttribute('aria-expanded'),
        document.querySelector('.model-view:not([hidden])').dataset.view,
      ].join(', ');
    });
    if (led !== 'GPT-3, true, list') wrong.push(`opening GPT-3 in the list leads to ${led}`);
    await page.close();
    if (wrong.length) fail('timeline', `${file}: ${wrong.length} wrong: ${wrong.slice(0, 40).join('; ')}`);
    else
      pass(
        'timeline',
        `${file}: ${models.length} models, ${CATALOGUE.capabilities.length} abilities, ${leaders.length} labs, ${years.length} years and 3 scales, all as the data says; ${everyWay.length} pictures at 7 sizes with no name over another; filters, slider, click, address, downloads and the way to the list work`,
      );
  }

  // The learning directory shows every link in learning.json, under the
  // heading of the section it is filed in, in the file's order, each card a
  // single way out that says it opens a new tab. The expectation is worked
  // out from the data, so a link added tomorrow is checked the day it is.
  if (run('learning') && file === LEARNING_PAGE) {
    const page = await open(file);
    const seen = await page.evaluate(() => ({
      sections: [...document.querySelectorAll('.learn-section')].map((s) => ({
        heading: s.querySelector('h2')?.textContent.trim() ?? null,
        links: [...s.querySelectorAll('.learn-card')].map((c) => {
          const outs = [...c.querySelectorAll('a[href], button, input, [tabindex]')];
          const a = c.querySelector('a[href]');
          return {
            url: a?.getAttribute('href') ?? null,
            name: a?.textContent.replace(/\s+/g, ' ').trim() ?? null,
            stops: outs.length,
            tab: a?.target === '_blank' && /noopener/.test(a.rel),
            level: c.querySelector('.learn-title')?.tagName ?? null,
          };
        }),
      })),
      stray: document.querySelectorAll('.learn-card').length,
    }));
    await page.close();
    const wrong = [];
    const want = LEARNING.sections.map((s) => ({ heading: s.heading, urls: s.links.map((l) => l.url) }));
    const got = seen.sections.map((s) => ({ heading: s.heading, urls: s.links.map((l) => l.url) }));
    if (JSON.stringify(got) !== JSON.stringify(want))
      wrong.push(`sections ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`);
    if (seen.stray !== LEARNING.count) wrong.push(`${seen.stray} cards, wanted ${LEARNING.count}`);
    const byUrl = new Map(LEARNING.sections.flatMap((s) => s.links.map((l) => [l.url, l])));
    for (const l of seen.sections.flatMap((s) => s.links)) {
      // The page sets a title as a typesetter would, with curly quotes, so
      // that is what its name is held to.
      const title = smartPlain(byUrl.get(l.url)?.title ?? '');
      if (l.stops !== 1) wrong.push(`"${title}" has ${l.stops} stops, wanted 1`);
      if (!l.tab) wrong.push(`"${title}" does not open a new tab safely`);
      if (!l.name?.startsWith(title) || !l.name.endsWith('(opens in a new tab)'))
        wrong.push(`"${title}" is named "${l.name}"`);
      if (l.level !== 'H3') wrong.push(`"${title}" is titled with ${l.level}, wanted H3 under its section`);
    }
    if (wrong.length) fail('learning', `${file}: ${wrong.join('; ')}`);
    else
      pass(
        'learning',
        `${file}: ${LEARNING.count} links in ${LEARNING.sections.length} sections, in the file's order, each one stop that says it opens a new tab`,
      );
  }

  // The contents list follows the reader: at the top, in the middle and at
  // the bottom of a part, at desktop and phone size, and in a tall
  // 1440 by 3200 frame, where a short last section never reaches the line.
  const frames = [
    [1440, 900],
    [390, 844],
    [1440, 3200],
  ];
  const follows = file !== 'index.html' && file !== DIRECTORY && !collections.has(file) && !MODULE_PAGES.has(file);
  for (const [width, height] of run('spy') && follows ? frames : []) {
    const page = await open(file, { width, height });
    const count = await page.evaluate(() => document.querySelectorAll('.article > section > h2').length);
    for (const [where, index] of [
      ['top', 0],
      ['middle', Math.floor(count / 2)],
      ['bottom', count - 1],
    ]) {
      // Scrolling a heading to the top makes it current only if the next one
      // is still below the reading line. On a short page in a tall frame
      // several headings sit above the line at once, and the rule is that
      // the last of them is current, or the last of all at the page's end.
      const expected = where === 'middle' ? await expectedAt(page, index) : index;
      const problems = await spyAt(page, where, index, expected);
      const label = `${file} @${width}x${height} ${where}`;
      if (where === 'middle' && expected === 0)
        fail('spy', `${label}: the test never left the first section, so it proves nothing`);
      else if (problems.length) fail('spy', `${label}: ${problems.join('; ')}`);
      else pass('spy', `${label}: section ${expected + 1} of ${count} current, ${expected} passed`);
    }
    // Headings that move without any scrolling: deep dives above the reader
    // open, in a browser that does not hold the view still around them, as
    // Chromium's scroll anchoring would. The spy looks again after the redraw.
    if (width === 1440 && height === 900) {
      // The middle section, or if no deep dive comes before it, the one after
      // the first section that has one.
      const target = await page.evaluate((count) => {
        const sections = [...document.querySelectorAll('.article > section')];
        const first = sections.findIndex((sec) => sec.querySelector('.deep-toggle'));
        const middle = Math.floor(count / 2);
        return first === -1 ? -1 : first < middle ? middle : Math.min(first + 1, count - 2);
      }, count);
      if (target !== -1) await spyAt(page, 'middle', target);
      const moved = await page.evaluate(async () => {
        document.documentElement.style.overflowAnchor = 'none';
        document.body.style.overflowAnchor = 'none';
        const above = [...document.querySelectorAll('.deep-toggle[aria-expanded="false"]')].filter(
          (b) => b.getBoundingClientRect().bottom < 0,
        );
        for (const b of above) b.click();
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        let expected = 0;
        document.querySelectorAll('.article > section > h2').forEach((h, i) => {
          if (h.getBoundingClientRect().top <= innerHeight * 0.3) expected = i;
        });
        const shown = [...document.querySelectorAll('.toc-list > li')].findIndex((li) =>
          li.classList.contains('is-current'),
        );
        return { opened: above.length, expected, shown };
      });
      const label = `${file} @${width}x${height}, ${moved.opened} deep dives opened above the reader`;
      if (target === -1)
        (current.getStore() || results).spy.push(`note ${file}: no deep dives, so nothing moves without scrolling`);
      else if (moved.expected === target)
        fail('spy', `${label}: the reader's section did not change, so this proves nothing`);
      else if (moved.shown !== moved.expected)
        fail('spy', `${label}: section ${moved.shown + 1} shown, section ${moved.expected + 1} under the line`);
      else pass('spy', `${label}: section ${moved.shown + 1} current, as it now is under the line`);
    }
    // Bold is wider, so an item that wrapped differently when current would
    // make the whole list below it jump as the reader scrolls past.
    if (width === 1440 && height === 900) {
      await page.locator('[aria-controls=toc-list]').click();
      await spyAt(page, 'bottom', count - 1);
      const jumps = await page.evaluate(() =>
        [...document.querySelectorAll('.toc-list > li')].flatMap((li) => {
          const was = li.className;
          const heights = ['is-next', 'is-current', 'is-past'].map((state) => {
            li.className = state;
            return li.getBoundingClientRect().height;
          });
          li.className = was;
          return Math.max(...heights) - Math.min(...heights) > 0.5
            ? [`"${li.textContent.slice(0, 40)}" ${heights.map((h) => h.toFixed(0)).join('/')}px`]
            : [];
        }),
      );
      if (jumps.length) fail('spy', `${file} @${width}: items change height with their state: ${jumps.join('; ')}`);
      else pass('spy', `${file} @${width}: every item the same height whether passed, current or next`);
    }
    // A passed item given keyboard focus takes the focus colours, as every
    // link does. The walk never reaches one, since Tab from the top of the
    // page scrolls it back to the first section.
    if (width === 1440 && height === 900) {
      // Opening the contents with a pointer switched Chromium to mouse input.
      await page.keyboard.press('Shift');
      const f = await page.evaluate(() => {
        const a = document.querySelector('.toc-list > li.is-past a');
        if (!a) return null;
        a.focus({ preventScroll: true });
        const cs = getComputedStyle(a);
        return { visible: a.matches(':focus-visible'), color: cs.color, back: cs.backgroundColor };
      });
      const faint = !f ? null : f.back === 'rgba(0, 0, 0, 0)' ? 'on no background' : faintest([{ ...f, large: false }]);
      if (!f) fail('spy', `${file} @${width}: no passed item at the bottom of the page to give focus to`);
      else if (!f.visible) fail('spy', `${file} @${width}: a passed item given focus does not show it`);
      else if (faint) fail('spy', `${file} @${width}: a passed item with focus is ${faint}`);
      else pass('spy', `${file} @${width}: a passed item with focus at ${contrastOf(f.color, f.back).toFixed(2)}:1`);

      // A page that does not scroll at all, like a board drawn at its full
      // height, stays on the first section with none passed. Two frames let
      // the spy hear the resize and redraw.
      await page.evaluate(() => window.scrollTo(0, 0));
      const tall = await page.evaluate(() => document.documentElement.scrollHeight);
      await page.setViewportSize({ width, height: tall });
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const still = await page.evaluate(() => {
        const items = [...document.querySelectorAll('.toc-list > li')];
        return {
          scrolls: document.documentElement.scrollHeight > innerHeight,
          current: items.findIndex((li) => li.classList.contains('is-current')),
          past: items.filter((li) => li.classList.contains('is-past')).length,
        };
      });
      const label = `${file} @${width}x${tall}, not scrolling`;
      if (still.scrolls) fail('spy', `${label}: the page still scrolls`);
      else if (still.current !== 0 || still.past)
        fail(
          'spy',
          `${label}: section ${still.current + 1} current and ${still.past} passed, wanted the first and none`,
        );
      else pass('spy', `${label}: the first section current, none passed`);
    }
    await page.close();
  }

  // Targets, headings and the keyboard walk at desktop and phone widths, and
  // the walk again at desktop in each other theme, whose focus colours differ.
  const walks = [[1440, 'paper'], [390, 'paper'], ...THEMES.filter((t) => t !== 'paper').map((t) => [1440, t])];
  for (const [width, theme] of run('keyboard') ? walks : []) {
    const page = await open(file, { width, height: 900 });
    if (theme !== 'paper') await setSetting(page, 'theme', theme);
    await setSetting(page, 'deep', 'open');
    if (theme === 'paper') {
      const small = await targetSizes(page);
      if (small.length) fail('targets', `${file} @${width}: ${small.length} small: ${small.slice(0, 6).join('; ')}`);
      else pass('targets', `${file} @${width}: all targets 44x44 or larger`);
    }
    await page.locator('button[aria-controls="settings-panel"]').click();
    if (theme === 'paper') {
      const h = await headingOutline(page);
      if (h.problems.length) fail('headings', `${file} @${width}: ${h.problems.join('; ')}`);
      else pass('headings', `${file} @${width}: ${h.count} headings, one h1, no skipped levels`);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.mouse.click(5, 5);
    const k = await keyboardWalk(page, quick ? 40 : 120);
    const label = `${file} @${width} ${theme}`;
    if (k.issues.length) fail('keyboard', `${label}: ${k.issues.slice(0, 5).join('; ')}`);
    else pass('keyboard', `${label}: ${k.seen} tab stops, all ringed, none covered, focused text 7:1 or better`);
    await page.close();
  }

  // Targets again at the smallest text, since a control sized in em shrinks
  // with it and 44 by 44 has to hold at every size a reader can choose.
  for (const width of run('targets') ? [1440, 390] : []) {
    const page = await open(file, { width, height: 900 });
    await setSetting(page, 'size', 'smallest');
    await setSetting(page, 'deep', 'open');
    const small = await targetSizes(page);
    if (small.length)
      fail('targets', `${file} @${width} size=smallest: ${small.length} small: ${small.slice(0, 6).join('; ')}`);
    else pass('targets', `${file} @${width} size=smallest: all targets 44x44 or larger`);
    await page.close();
  }

  // Reflow at 320px, and at 200% zoom of a 1280px window (640 CSS px).
  for (const [width, label] of run('reflow')
    ? [
        [320, '320px'],
        [640, '200% zoom'],
      ]
    : []) {
    const page = await open(file, { width, height: 800 });
    await setSetting(page, 'deep', 'open');
    const o = await horizontalOverflow(page);
    await page.locator('button[aria-controls="settings-panel"]').click();
    const o2 = await horizontalOverflow(page);
    const worst = o.sw > o.vw ? o : o2;
    if (worst.sw > worst.vw)
      fail('reflow', `${file} @${label}: scroll width ${worst.sw} > ${worst.vw}: ${worst.culprits.join('; ')}`);
    else pass('reflow', `${file} @${label}: no horizontal scrolling`);
    await page.close();
  }

  // Text spacing overrides must not clip or overlap text.
  for (const width of run('spacing') ? [1440, 390] : []) {
    const page = await open(file, { width, height: 900 });
    await setSetting(page, 'deep', 'open');
    await page.locator('button[aria-controls="settings-panel"]').click();
    await page.addStyleTag({ content: SPACING_CSS });
    await page.waitForTimeout(100);
    const clipped = await clippedText(page);
    const o = await horizontalOverflow(page);
    if (clipped.length || o.sw > o.vw)
      fail(
        'spacing',
        `${file} @${width}: ${clipped.slice(0, 5).join('; ')} ${o.sw > o.vw ? 'overflow ' + o.culprits.join('; ') : ''}`,
      );
    else pass('spacing', `${file} @${width}: nothing clipped with 1.4.12 spacing`);
    await page.close();
  }
  // Corners, with every panel and deep dive open so nothing escapes.
  // A calculator shows what its own rule gives for the values on the page. The
  // expectation is worked out here from those values, never typed, so the
  // check holds whatever stages and days the markdown declares.
  // A hue is a design language, never a meaning: wherever one is drawn, the
  // module it stands for is named in words within the same block, so the
  // mutation that makes every hue alike takes nothing away.
  if (run('hues')) {
    const page = await open(file);
    const named = await page.evaluate(() => {
      const modules = [...document.querySelectorAll('.module')].map((el) => ({
        where: 'a module on the home page',
        hue: getComputedStyle(el).getPropertyValue('--hue').trim(),
        words: el.querySelector('.module-title')?.textContent.trim() || '',
      }));
      const hero = [...document.querySelectorAll('.hero .eyebrow')].map((el) => ({
        where: "a part's band",
        hue: getComputedStyle(el.closest('.hero')).getPropertyValue('--hue').trim(),
        words: el.textContent.trim(),
      }));
      const groups = [...document.querySelectorAll('.parts-group, .footer-group-title')].map((el) => ({
        where: 'a group of parts',
        hue: getComputedStyle(el).getPropertyValue('--hue').trim(),
        words: (el.querySelector('.parts-group-title') || el).textContent.trim(),
      }));
      const pagers = [...document.querySelectorAll('.pager-link')].map((el) => ({
        where: 'a way on',
        hue: getComputedStyle(el).getPropertyValue('--hue').trim(),
        words: el.textContent.trim(),
      }));
      return [...modules, ...hero, ...groups, ...pagers];
    });
    const mute = named.filter((h) => h.hue && !h.words);
    if (!named.length) fail('hues', `${file}: nothing carries a module's hue`);
    else if (mute.length) fail('hues', `${file}: ${mute.length} coloured without words, first ${mute[0].where}`);
    else pass('hues', `${file}: ${named.length} hues drawn, every one beside the words that say the same`);
    await page.close();
  }
  // The decoration, where it is widest and where it is narrowest, and at the
  // text size and line length that bring the words closest to it: the rails
  // only appear on a wide window, and the marks grow with the reader's text,
  // so a collision would show at one of these and not at the others.
  if (run('decor')) {
    // Largest and Long push the words out towards the marks. Smallest does
    // the opposite: the rails appear once a window is 87em wide, which at 14px
    // text is 1218px, so a 1280 window gets them with the least room beside
    // the text that any setting leaves.
    for (const [width, big, tiny] of [
      [1800, false, false],
      [1440, true, false],
      [1280, false, true],
      [390, false, false],
    ]) {
      const page = await open(file, { width });
      if (big) {
        await setSetting(page, 'size', 'largest');
        await setSetting(page, 'spacing', 'widest');
        await setSetting(page, 'measure', 'long');
      }
      if (tiny) await setSetting(page, 'size', 'smallest');
      if (big || tiny) {
        await page.locator('button[aria-controls="settings-panel"]').click();
        await mutate(page);
      }
      const seen = await decorClashes(page);
      const where = `${file} @${width}${big ? ', largest and long' : tiny ? ', smallest' : ''}`;
      if (!seen.marks) fail('decor', `${where}: the page draws no decoration`);
      else if (seen.over.length) fail('decor', `${where}: ${seen.over.length} marks over words, first ${seen.over[0]}`);
      else if (seen.loud.length) fail('decor', `${where}: ${seen.loud[0]}`);
      else pass('decor', `${where}: ${seen.marks} marks, clear of all ${seen.words} words`);
      await page.close();
    }
  }
  if (run('calculator')) {
    const page = await open(file);
    if (await page.locator('.calc').count()) {
      const shown = () =>
        page.evaluate(() => ({
          days: [...document.querySelectorAll('.calc-days')].map((e) => Number(e.value)),
          saved: [...document.querySelectorAll('.calc-saved')].map((e) => Number(e.value)),
          after: [...document.querySelectorAll('.calc-after-n')].map((e) => e.textContent.trim()),
          totals: [...document.querySelectorAll('.calc-total strong')].map((e) => e.textContent.trim()),
        }));
      const problems = [];
      const check = async (when, wantSaved) => {
        const s = await shown();
        const d = delivery(s.days.map((days, i) => ({ days, saved: s.saved[i] })));
        const unit = s.totals[0].split(' ').slice(1).join(' ');
        const want = [`${d.before} ${unit}`, `${d.after} ${unit}`];
        if (s.totals[0] !== want[0] || s.totals[1] !== want[1])
          problems.push(`${when}: shows ${s.totals[0]} and ${s.totals[1]}, the rule gives ${want[0]} and ${want[1]}`);
        if (d.faster > 0 && !s.totals[2].includes(`${d.faster}%`))
          problems.push(`${when}: says "${s.totals[2]}", the rule gives ${d.faster}% faster`);
        d.rows.forEach((r, i) => {
          if (s.after[i] !== `${r.after} ${unit}`)
            problems.push(`${when}: stage ${i + 1} shows ${s.after[i]}, not ${r.after} ${unit}`);
        });
        if (wantSaved && !wantSaved(s.saved)) problems.push(`${when}: the savings are ${s.saved.join(', ')}`);
      };
      await check('as it opens', (saved) => saved.every((v) => v === 0));
      const presets = page.locator('.calc-preset:not(.calc-reset)');
      for (let i = 0; i < (await presets.count()); i++) {
        await presets.nth(i).click();
        await check(`after example ${i + 1}`, (saved) => saved.some((v) => v > 0));
      }
      await page.locator('.calc-reset').click();
      await check('after Start again', (saved) => saved.every((v) => v === 0));
      await page.locator('.calc-saved').first().focus();
      await page.keyboard.press('ArrowRight');
      await check('after an arrow key on the first slider', (saved) => saved[0] > 0);
      await page.locator('.calc-days').nth(1).fill('12.5');
      await check('after typing 12.5 days', null);
      if ((await shown()).days[1] !== 12.5) problems.push('a typed day count did not take');
      if (problems.length) fail('calculator', `${file}: ${problems.slice(0, 4).join('; ')}`);
      else
        pass(
          'calculator',
          `${file}: ${await presets.count()} examples, the keyboard, typing and Start again all show what the rule gives`,
        );
    }
    await page.close();
  }
  if (run('corners')) {
    const page = await open(file);
    await setSetting(page, 'deep', 'open');
    const round = await roundCorners(page);
    await page.locator('button[aria-controls="settings-panel"]').click();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('.menu-toggle').click();
    round.push(...(await roundCorners(page)));
    const unique = [...new Set(round)];
    if (unique.length) fail('corners', `${file}: ${unique.length} rounder than 2px: ${unique.slice(0, 6).join('; ')}`);
    else pass('corners', `${file}: no corner rounder than 2px`);
    await page.close();
  }

  // Equal blocks in every grid, at both widths; twelve columns at desktop.
  for (const width of run('grids') ? [1440, 390] : []) {
    const page = await open(file, { width, height: 900 });
    const spreads = await gridSpreads(page);
    // Between phone and desktop widths the Skills illustration used to
    // occupy part of the space reserved for the introduction.
    if (file === SKILLS && width === 1440) {
      for (const w of [320, 640, 799, 800, 960, 1100, 1280, width]) {
        await page.setViewportSize({ width: w, height: 900 });
        const clear = await page.locator('.hero').evaluate((hero) => {
          const img = hero.querySelector('.workshop').getBoundingClientRect();
          return (
            img.width > 0 &&
            [...hero.querySelectorAll('.title,.lesson-summary')].every((el) => {
              const text = el.getBoundingClientRect();
              return text.bottom <= img.top || text.top >= img.bottom || text.right <= img.left;
            })
          );
        });
        if (!clear) fail('grids', `${file} @${w}: illustration overlaps heading or summary`);
      }
    }
    if (file === GUIDE && width === 1440) {
      spreads.push(...(await gridSpreads(page, ['.area-grid'])));
      const misaligned = await page.locator('.area-title').evaluateAll((titles) =>
        titles
          .filter((title) => {
            const [art, text] = [...title.children].map((el) => el.getBoundingClientRect());
            return !art.width || Math.abs(art.top + art.height / 2 - text.top - text.height / 2) > 1;
          })
          .map((title) => title.textContent),
      );
      if (misaligned.length) fail('grids', 'Guide illustration alignment ' + misaligned.join(', '));
    }
    const panelTracks = [];
    await page.locator('button[aria-controls="settings-panel"]').click();
    spreads.push(...(await gridSpreads(page, ['.settings-grid'])));
    if (width === 1440) panelTracks.push(...(await columnCounts(page, ['.settings-grid'])));
    await page.locator('button[aria-controls="settings-panel"]').click();
    const uneven = spreads.filter((g) => g.spread > 1);
    const label = spreads.map((g) => `${g.sel} ${g.n} blocks`).join(', ');
    if (!spreads.length) fail('grids', `${file} @${width}: no grids of blocks found`);
    else if (uneven.length)
      fail(
        'grids',
        `${file} @${width}: uneven ${uneven.map((g) => `${g.sel} by ${Math.round(g.spread)}px`).join(', ')}`,
      );
    else pass('grids', `${file} @${width}: every block the same height (${label})`);
    if (width === 1440) {
      const kind =
        file === 'index.html'
          ? 'home'
          : file === GUIDE
            ? 'guide'
            : file === ROUTES
              ? 'routes'
              : file === DIRECTORY || file === CHANGELOG || file === SKILLS || workflowTitles.has(file)
                ? 'directory'
                : file === LEARNING_PAGE
                  ? 'learning'
                  : MODULE_PAGES.has(file)
                    ? 'module'
                    : 'part';
      const counts = [...(await columnCounts(page, TWELVE[kind])), ...panelTracks];
      const wrong = counts.filter((c) => c.tracks !== 12 || !c.equal);
      if (wrong.length)
        fail(
          'grids',
          `${file} @1440: not on twelve columns: ${wrong.map((c) => `${c.sel} (${c.missing ? 'missing' : c.tracks + (c.equal ? ' columns' : ' columns of unequal widths')})`).join(', ')}`,
        );
      else pass('grids', `${file} @1440: ${counts.length} containers on twelve columns`);
    }
    await page.close();
  }
}

// A showcase board is a trimmed page at a fixed size, so axe is all it needs.
// Everything that could change a page's result, other than the page itself.
const sha = (...parts) => parts.reduce((h, p) => h.update(p), crypto.createHash('sha256')).digest('hex');
const SHARED = sha(
  fs.readFileSync(new URL(import.meta.url)),
  fs.readFileSync(new URL('./harness.mjs', import.meta.url)),
  fs.readFileSync(path.join(STATIC_SITE, 'reader.js')),
  fs.readFileSync(path.join(ROOT, 'package-lock.json')),
  fs.readFileSync(path.join(CONTENT_DIR, 'Introduction.md')),
  fs.readdirSync(STATIC_SITE).sort().join('|'),
  JSON.stringify({ quick, only }),
);
const keyOf = (file) => sha(SHARED, fs.readFileSync(path.join(STATIC_SITE, file)));
const KEPT_FILE = path.join(RESULTS, 'audit-kept.json');
const kept = !mutation && fs.existsSync(KEPT_FILE) ? JSON.parse(fs.readFileSync(KEPT_FILE, 'utf8')) : {};

// Every page, several at a time, each into results of its own. A page whose
// key is unchanged since it last passed gives back the lines it wrote then.
const work = (pagesArg || FULL_PAGES).map((file) => ({ file, audit: auditPage }));
let unchanged = 0;
let next = 0;
await Promise.all(
  Array.from({ length: Math.max(1, jobs) }, async () => {
    while (next < work.length) {
      const job = work[next++];
      const key = keyOf(job.file);
      if (!all && !mutation && kept[job.file]?.key === key) {
        job.results = kept[job.file].results;
        unchanged++;
        continue;
      }
      job.results = emptyResults();
      await current.run(job.results, () => job.audit(job.file));
      const passed = !Object.values(job.results).some((lines) => lines.some((l) => l.startsWith('FAIL')));
      if (passed && !mutation) kept[job.file] = { key, results: job.results };
      else delete kept[job.file];
      console.error(`audited ${job.file}`);
    }
  }),
);
// Pages first and boards last, each in its own order, as one run would have
// written them.
for (const job of work) for (const k of KINDS) results[k].push(...job.results[k]);

// Saved settings of every shape load, once, on a part with deep dives, since
// one of the shapes has them open and a part without any would pass whatever
// the page did. Naming a page here would go stale the moment one was renamed,
// so it is found by what it holds.
// The class name alone would match the stylesheet, which every page inlines,
// so this looks for the attribute as the markup writes it.
const STORAGE_PAGE = FULL_PAGES.find(
  (f) => f !== 'index.html' && fs.readFileSync(path.join(STATIC_SITE, f), 'utf8').includes('class="deep-toggle"'),
);
if (run('storage') && !STORAGE_PAGE)
  throw new Error('No part has a deep dive, so the storage check would prove nothing');
for (const shape of run('storage') ? SAVED_SHAPES : []) {
  const page = await openPage(site, STORAGE_PAGE, {
    ...SCREENS[shape.on || 'desktop'],
    beforeLoad: (p) =>
      p.addInitScript(
        ([key, value]) => {
          if (value !== null) localStorage.setItem(key, value);
        },
        [
          STORE_KEY,
          shape.value === null || typeof shape.value === 'string' ? shape.value : JSON.stringify(shape.value),
        ],
      ),
  });
  await mutate(page);
  const want = { ...DEFAULTS, ...shape.expect };
  const seen = await page.evaluate(
    (key) => ({
      classes: document.querySelector('.reader').className,
      deepOpen: document.querySelector('.deep-toggle')?.getAttribute('aria-expanded') === 'true',
      ticked: document.querySelector('input[name="setting-size"]:checked')?.value,
      stored: localStorage.getItem(key),
    }),
    STORE_KEY,
  );
  const missing = ['theme', 'size', 'spacing', 'measure', 'font']
    .map((k) => `${k}-${want[k]}`)
    .filter((c) => !seen.classes.split(' ').includes(c));
  if (seen.deepOpen !== (want.deep === 'open')) missing.push(`deep dives ${want.deep}`);
  if (seen.ticked !== want.size) missing.push(`${want.size} ticked in the panel, not ${seen.ticked}`);
  if (shape.value === null && seen.stored !== null) missing.push(`nothing saved, not ${seen.stored}`);
  if (missing.length) fail('storage', `${shape.name}: expected ${missing.join(', ')}; page has "${seen.classes}"`);
  else
    pass(
      'storage',
      `${shape.name}: loads as ${Object.keys(shape.expect).length ? JSON.stringify(shape.expect) : 'the defaults'}`,
    );
  await page.close();
}

// The settings panel's own buttons. Both were once bound by the canvas,
// which is gone, and for a while after it neither did anything.
if (run('panels')) {
  const page = await open(STORAGE_PAGE);
  const opener = page.locator('button[aria-controls="settings-panel"]');
  await setSetting(page, 'theme', 'dark');
  await page.getByRole('button', { name: 'Close reading settings' }).click();
  const shut = await page.locator('#settings-panel').isHidden();
  const expanded = await opener.getAttribute('aria-expanded');
  const focused = await opener.evaluate((b) => b === document.activeElement);
  const label = `Close: panel ${shut ? 'shut' : 'still open'}, its button expanded=${expanded}, focus ${focused ? 'back on it' : 'elsewhere'}`;
  if (shut && expanded === 'false' && focused) pass('panels', label);
  else fail('panels', label);
  if ((await opener.getAttribute('aria-expanded')) !== 'true') await opener.click();
  const reloaded = page.waitForEvent('load', { timeout: 5000 }).then(
    () => true,
    () => false,
  );
  await page.getByRole('button', { name: 'Reset to defaults' }).click();
  const didReload = await reloaded;
  const after = await page.evaluate(
    (key) => ({
      theme: document.querySelector('.reader').className.match(/theme-(\w+)/)[1],
      stored: localStorage.getItem(key),
    }),
    STORE_KEY,
  );
  const resetLabel = `Reset: ${didReload ? 'reloaded' : 'no reload'}, theme ${after.theme}, saved ${after.stored}`;
  if (didReload && after.theme === DEFAULTS.theme && after.stored === null) pass('panels', resetLabel);
  else fail('panels', resetLabel);
  await page.close();
}

// On a phone, a reader who chooses Standard keeps it after a reload, and
// Reset takes them back to the phone's own starting size.
if (run('storage')) {
  const page = await openPage(site, STORAGE_PAGE, SCREENS.phone);
  const size = () => page.evaluate(() => document.querySelector('.reader').className.match(/size-(\w+)/)[1]);
  await setSetting(page, 'size', 'standard');
  await page.reload();
  await page.waitForSelector('html[data-reader="on"]');
  const kept = await size();
  await page.locator('button[aria-controls="settings-panel"]').click();
  await Promise.all([page.waitForEvent('load'), page.locator('.settings-reset').click()]);
  await page.waitForSelector('html[data-reader="on"]');
  const reset = await size();
  const label = `on a phone: Standard chosen reads ${kept} after a reload, and ${reset} after Reset`;
  if (kept === 'standard' && reset === 'smaller') pass('storage', label);
  else fail('storage', `${label}; wanted standard, then smaller`);
  await page.close();
}

await site.close();
const report = Object.entries(results)
  .map(([k, lines]) => `## ${k}\n${lines.join('\n')}`)
  .join('\n\n');
fs.mkdirSync(RESULTS, { recursive: true });
fs.writeFileSync(path.join(RESULTS, 'audit-report.md'), report + '\n');
if (!mutation) fs.writeFileSync(KEPT_FILE, JSON.stringify(kept));
const failures = Object.values(results).reduce((n, lines) => n + lines.filter((l) => l.startsWith('FAIL')).length, 0);
console.log(report);
console.log(`\n${work.length - unchanged} audited, ${unchanged} unchanged since they last passed`);
console.log(`${failures ? failures + ' FAILURE(S)' : 'ALL CHECKS PASS'}`);
process.exit(failures ? 1 : 0);
